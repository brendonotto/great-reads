import { env } from '$env/dynamic/private';
import type { BookResult, BookSource } from '$lib/types/books';

const GOOGLE_BOOKS_BASE_URL = 'https://www.googleapis.com/books/v1';
const OPEN_LIBRARY_BASE_URL = 'https://openlibrary.org';

interface GoogleBooksResponse {
	items?: GoogleBookVolume[];
}

interface GoogleBookVolume {
	id: string;
	volumeInfo?: {
		title?: string;
		authors?: string[];
		publishedDate?: string;
		description?: string;
		pageCount?: number;
		imageLinks?: {
			thumbnail?: string;
			smallThumbnail?: string;
			small?: string;
			medium?: string;
			large?: string;
			extraLarge?: string;
		};
	};
}

interface OpenLibrarySearchResult {
	key: string;
	title: string;
	author_name?: string[];
	first_publish_year?: number;
	cover_i?: number;
	number_of_pages_median?: number;
}

interface OpenLibrarySearchResponse {
	docs: OpenLibrarySearchResult[];
}

function parsePublishedYear(publishedDate: string | undefined): number | null {
	if (!publishedDate) {
		return null;
	}

	const yearMatch = publishedDate.match(/\d{4}/);
	if (!yearMatch) {
		return null;
	}

	const parsedYear = Number.parseInt(yearMatch[0], 10);
	return Number.isNaN(parsedYear) ? null : parsedYear;
}

function normalizeGoogleCoverUrl(url: string | undefined): string | null {
	if (!url) {
		return null;
	}

	return url.replace(/^http:\/\//, 'https://');
}

function mapGoogleVolumeToBook(volume: GoogleBookVolume): BookResult | null {
	const title = volume.volumeInfo?.title?.trim();
	if (!volume.id || !title) {
		return null;
	}

	const imageLinks = volume.volumeInfo?.imageLinks;
	const bestCover =
		imageLinks?.extraLarge ??
		imageLinks?.large ??
		imageLinks?.medium ??
		imageLinks?.small ??
		imageLinks?.thumbnail ??
		imageLinks?.smallThumbnail;

	return {
		source: 'GOOGLE_BOOKS',
		sourceId: volume.id,
		title,
		authorName: volume.volumeInfo?.authors?.[0] ?? null,
		firstPublishYear: parsePublishedYear(volume.volumeInfo?.publishedDate),
		coverUrl: normalizeGoogleCoverUrl(bestCover),
		pageCount: volume.volumeInfo?.pageCount ?? null,
		description: volume.volumeInfo?.description ?? null
	};
}

function mapOpenLibraryDocToBook(doc: OpenLibrarySearchResult): BookResult | null {
	if (!doc.key || !doc.title) {
		return null;
	}

	return {
		source: 'OPEN_LIBRARY',
		sourceId: doc.key.startsWith('/') ? doc.key : `/${doc.key.replace(/^\/+/, '')}`,
		title: doc.title,
		authorName: doc.author_name?.[0] ?? null,
		firstPublishYear: doc.first_publish_year ?? null,
		coverUrl: doc.cover_i ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg` : null,
		pageCount: doc.number_of_pages_median ?? null,
		description: null
	};
}

function appendGoogleApiKey(params: URLSearchParams): void {
	if (env.GOOGLE_BOOKS_API_KEY) {
		params.set('key', env.GOOGLE_BOOKS_API_KEY);
	}
}

async function getGoogleBookById(volumeId: string): Promise<BookResult | null> {
	const params = new URLSearchParams();
	appendGoogleApiKey(params);
	const query = params.size ? `?${params}` : '';
	const response = await fetch(`${GOOGLE_BOOKS_BASE_URL}/volumes/${encodeURIComponent(volumeId)}${query}`);

	if (!response.ok) {
		if (response.status === 404) {
			return null;
		}

		throw new Error(`Google Books API error: ${response.status}`);
	}

	const volume = (await response.json()) as GoogleBookVolume;
	return mapGoogleVolumeToBook(volume);
}

async function getOpenLibraryBookByWorkId(workId: string): Promise<BookResult | null> {
	const normalizedWorkId = workId.startsWith('/') ? workId : `/${workId.replace(/^\/+/, '')}`;
	const response = await fetch(`${OPEN_LIBRARY_BASE_URL}${normalizedWorkId}.json`);

	if (!response.ok) {
		if (response.status === 404) {
			return null;
		}

		throw new Error(`Open Library API error: ${response.status}`);
	}

	const data = await response.json();

	let authorName: string | null = null;
	if (data.authors?.[0]?.author?.key) {
		const authorResponse = await fetch(`${OPEN_LIBRARY_BASE_URL}${data.authors[0].author.key}.json`);
		if (authorResponse.ok) {
			const authorData = await authorResponse.json();
			authorName = authorData.name ?? null;
		}
	}

	let description: string | null = null;
	if (data.description) {
		description = typeof data.description === 'string' ? data.description : data.description.value ?? null;
	}

	let pageCount: number | null = null;
	try {
		const editionsResponse = await fetch(`${OPEN_LIBRARY_BASE_URL}${normalizedWorkId}/editions.json?limit=5`);
		if (editionsResponse.ok) {
			const editionsData = await editionsResponse.json();
			for (const edition of editionsData.entries || []) {
				if (edition.number_of_pages) {
					pageCount = edition.number_of_pages;
					break;
				}
			}
		}
	} catch {
		// Ignore edition lookup failures for legacy Open Library records.
	}

	return {
		source: 'OPEN_LIBRARY',
		sourceId: normalizedWorkId,
		title: data.title,
		authorName,
		firstPublishYear: null,
		coverUrl: data.covers?.[0] ? `https://covers.openlibrary.org/b/id/${data.covers[0]}-M.jpg` : null,
		pageCount,
		description
	};
}

async function searchOpenLibraryBooks(query: string, limit: number): Promise<BookResult[]> {
	const params = new URLSearchParams({
		q: query,
		limit: limit.toString(),
		fields: 'key,title,author_name,first_publish_year,cover_i,number_of_pages_median'
	});

	const response = await fetch(`${OPEN_LIBRARY_BASE_URL}/search.json?${params}`);
	if (!response.ok) {
		throw new Error(`Open Library API error: ${response.status}`);
	}

	const data = (await response.json()) as OpenLibrarySearchResponse;
	return (data.docs ?? []).map(mapOpenLibraryDocToBook).filter((book): book is BookResult => book !== null);
}

export async function searchBooks(query: string, limit = 20): Promise<BookResult[]> {
	const normalizedLimit = Math.min(Math.max(limit, 1), 40);
	const params = new URLSearchParams({
		q: query,
		maxResults: normalizedLimit.toString(),
		printType: 'books'
	});
	appendGoogleApiKey(params);

	let response: Response;
	try {
		response = await fetch(`${GOOGLE_BOOKS_BASE_URL}/volumes?${params}`);
	} catch {
		return searchOpenLibraryBooks(query, normalizedLimit);
	}

	if (!response.ok) {
		if (response.status === 429 || response.status === 403) {
			return searchOpenLibraryBooks(query, normalizedLimit);
		}

		throw new Error(`Google Books API error: ${response.status}`);
	}

	const data = (await response.json()) as GoogleBooksResponse;
	return (data.items ?? []).map(mapGoogleVolumeToBook).filter((book): book is BookResult => book !== null);
}

export async function getBookBySource(source: BookSource, sourceId: string): Promise<BookResult | null> {
	if (source === 'GOOGLE_BOOKS') {
		return getGoogleBookById(sourceId);
	}

	if (source === 'OPEN_LIBRARY') {
		return getOpenLibraryBookByWorkId(sourceId);
	}

	return null;
}
