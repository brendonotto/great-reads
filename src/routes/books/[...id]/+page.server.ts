import type { PageServerLoad } from './$types';
import { prisma } from '$lib/server/db';
import { getBookByWorkId } from '$lib/server/openlibrary';
import { error } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ params, locals }) => {
	// Normalize the ID to always be /works/OLXXXXX format
	const rawId = params.id;
	const openLibraryId = '/' + rawId.replace(/^\/+/, '');
	const session = await locals.auth();

	let book = await prisma.book.findUnique({
		where: { openLibraryId }
	});

	if (!book) {
		const bookData = await getBookByWorkId(openLibraryId);

		if (!bookData) {
			throw error(404, 'Book not found');
		}

		book = await prisma.book.upsert({
			where: { openLibraryId },
			update: {
				title: bookData.title,
				authorName: bookData.authorName,
				coverUrl: bookData.coverUrl,
				firstPublishYear: bookData.firstPublishYear,
				pageCount: bookData.pageCount,
				description: bookData.description
			},
			create: {
				openLibraryId,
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
