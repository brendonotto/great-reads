import type { BookReference, BookSource } from '$lib/types/books';

const SOURCE_SLUGS: Record<BookSource, string> = {
	GOOGLE_BOOKS: 'google-books',
	OPEN_LIBRARY: 'open-library'
};

const SOURCE_BY_SLUG = Object.fromEntries(
	Object.entries(SOURCE_SLUGS).map(([source, slug]) => [slug, source])
) as Record<string, BookSource>;

function safeDecode(value: string): string {
	try {
		return decodeURIComponent(value);
	} catch {
		return value;
	}
}

function normalizeSourceId(source: BookSource, sourceId: string): string {
	const trimmed = sourceId.trim();
	if (source === 'OPEN_LIBRARY') {
		const withoutLeadingSlash = trimmed.replace(/^\/+/, '');
		return `/${withoutLeadingSlash}`;
	}

	return trimmed;
}

export function getBookRouteId({ source, sourceId }: BookReference): string {
	const slug = SOURCE_SLUGS[source];
	const normalizedSourceId = normalizeSourceId(source, sourceId);
	return `${slug}:${encodeURIComponent(normalizedSourceId)}`;
}

export function getBookHref(reference: BookReference): string {
	return `/books/${getBookRouteId(reference)}`;
}

export function parseBookRouteId(rawId: string): BookReference | null {
	const decodedId = safeDecode(rawId).trim();
	if (decodedId.length === 0) {
		return null;
	}

	const separatorIndex = decodedId.indexOf(':');
	if (separatorIndex > 0) {
		const slug = decodedId.slice(0, separatorIndex);
		const source = SOURCE_BY_SLUG[slug];
		if (!source) {
			return null;
		}

		const encodedSourceId = decodedId.slice(separatorIndex + 1);
		const sourceId = normalizeSourceId(source, safeDecode(encodedSourceId));
		if (sourceId.length === 0 || sourceId === '/') {
			return null;
		}

		return { source, sourceId };
	}

	const normalizedLegacyId = decodedId.startsWith('/') ? decodedId : `/${decodedId.replace(/^\/+/, '')}`;
	if (normalizedLegacyId.startsWith('/works/')) {
		return { source: 'OPEN_LIBRARY', sourceId: normalizedLegacyId };
	}

	return null;
}
