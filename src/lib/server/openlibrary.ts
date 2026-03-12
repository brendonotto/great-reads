const BASE_URL = 'https://openlibrary.org';

export interface OpenLibrarySearchResult {
	key: string; // e.g., "/works/OL45804W"
	title: string;
	author_name?: string[];
	first_publish_year?: number;
	cover_i?: number;
	number_of_pages_median?: number;
}

export interface OpenLibrarySearchResponse {
	numFound: number;
	start: number;
	docs: OpenLibrarySearchResult[];
}

export interface BookSearchResult {
	openLibraryId: string;
	title: string;
	authorName: string | null;
	firstPublishYear: number | null;
	coverUrl: string | null;
	pageCount: number | null;
	description: string | null;
}

export async function searchBooks(query: string, limit = 20): Promise<BookSearchResult[]> {
	const params = new URLSearchParams({
		q: query,
		limit: limit.toString(),
		fields: 'key,title,author_name,first_publish_year,cover_i,number_of_pages_median'
	});

	const response = await fetch(`${BASE_URL}/search.json?${params}`);

	if (!response.ok) {
		throw new Error(`Open Library API error: ${response.status}`);
	}

	const data: OpenLibrarySearchResponse = await response.json();

	return data.docs.map((doc) => ({
		openLibraryId: doc.key,
		title: doc.title,
		authorName: doc.author_name?.[0] ?? null,
		firstPublishYear: doc.first_publish_year ?? null,
		coverUrl: doc.cover_i
			? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg`
			: null,
		pageCount: doc.number_of_pages_median ?? null,
		description: null
	}));
}

export async function getBookByWorkId(workId: string): Promise<BookSearchResult | null> {
	const response = await fetch(`${BASE_URL}${workId}.json`);

	if (!response.ok) {
		if (response.status === 404) return null;
		throw new Error(`Open Library API error: ${response.status}`);
	}

	const data = await response.json();

	// Fetch author info if available
	let authorName: string | null = null;
	if (data.authors?.[0]?.author?.key) {
		const authorResponse = await fetch(`${BASE_URL}${data.authors[0].author.key}.json`);
		if (authorResponse.ok) {
			const authorData = await authorResponse.json();
			authorName = authorData.name ?? null;
		}
	}

	let description: string | null = null;
	if (data.description) {
		description = typeof data.description === 'string' 
			? data.description 
			: data.description.value ?? null;
	}

	// Fetch page count from editions
	let pageCount: number | null = null;
	try {
		const editionsResponse = await fetch(`${BASE_URL}${workId}/editions.json?limit=5`);
		if (editionsResponse.ok) {
			const editionsData = await editionsResponse.json();
			// Find the first edition with page count
			for (const edition of editionsData.entries || []) {
				if (edition.number_of_pages) {
					pageCount = edition.number_of_pages;
					break;
				}
			}
		}
	} catch {
		// Ignore errors fetching editions
	}

	return {
		openLibraryId: workId,
		title: data.title,
		authorName,
		firstPublishYear: null, // Not available in work endpoint
		coverUrl: data.covers?.[0]
			? `https://covers.openlibrary.org/b/id/${data.covers[0]}-M.jpg`
			: null,
		pageCount,
		description
	};
}
