import type { PageServerLoad } from './$types';
import { prisma } from '$lib/server/db';
import { getBookBySource } from '$lib/server/books';
import { parseBookRouteId } from '$lib/utils/book-links';
import { error } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ params, locals }) => {
	const routeBookRef = parseBookRouteId(params.id);
	if (!routeBookRef) {
		throw error(404, 'Book not found');
	}

	const session = await locals.auth();

	let book = await prisma.book.findUnique({
		where: {
			source_sourceId: {
				source: routeBookRef.source,
				sourceId: routeBookRef.sourceId
			}
		}
	});

	if (!book) {
		const bookData = await getBookBySource(routeBookRef.source, routeBookRef.sourceId);

		if (!bookData) {
			throw error(404, 'Book not found');
		}

		book = await prisma.book.upsert({
			where: {
				source_sourceId: {
					source: bookData.source,
					sourceId: bookData.sourceId
				}
			},
			update: {
				title: bookData.title,
				authorName: bookData.authorName,
				source: bookData.source,
				sourceId: bookData.sourceId,
				coverUrl: bookData.coverUrl,
				firstPublishYear: bookData.firstPublishYear,
				pageCount: bookData.pageCount,
				description: bookData.description
			},
			create: {
				source: bookData.source,
				sourceId: bookData.sourceId,
				title: bookData.title,
				authorName: bookData.authorName,
				coverUrl: bookData.coverUrl,
				firstPublishYear: bookData.firstPublishYear,
				pageCount: bookData.pageCount,
				description: bookData.description
			}
		});
	}

	let userBook = null;
	if (session?.user?.id) {
		userBook = await prisma.userBook.findUnique({
			where: {
				userId_bookId: {
					userId: session.user.id,
					bookId: book.id
				}
			}
		});
	}

	return { book, userBook };
};
