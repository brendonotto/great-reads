export const BOOK_SOURCES = ['GOOGLE_BOOKS', 'OPEN_LIBRARY'] as const;

export type BookSource = (typeof BOOK_SOURCES)[number];

export interface BookResult {
	source: BookSource;
	sourceId: string;
	title: string;
	authorName: string | null;
	firstPublishYear: number | null;
	coverUrl: string | null;
	pageCount: number | null;
	description: string | null;
}

export interface BookReference {
	source: BookSource;
	sourceId: string;
}
