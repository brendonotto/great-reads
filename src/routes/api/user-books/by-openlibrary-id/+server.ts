import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { prisma } from '$lib/server/db';
import { ReadingStatus } from '$lib/server/prisma';

export const POST: RequestHandler = async (event) => {
	const session = await event.locals.auth();
	if (!session?.user?.id) {
		return json({ error: 'Unauthorized' }, { status: 401 });
	}

	const body = await event.request.json();
	const { openLibraryId, status, title, authorName, coverUrl, firstPublishYear, pageCount } = body;

	if (!openLibraryId || typeof openLibraryId !== 'string') {
		return json({ error: 'openLibraryId is required' }, { status: 400 });
	}

	if (!status || !Object.values(ReadingStatus).includes(status)) {
		return json({ error: 'Valid status is required' }, { status: 400 });
	}

	if (!title || typeof title !== 'string') {
		return json({ error: 'title is required' }, { status: 400 });
	}

	const book = await prisma.book.upsert({
		where: { openLibraryId },
		create: {
			openLibraryId,
			title,
			authorName: authorName ?? null,
			coverUrl: coverUrl ?? null,
			firstPublishYear: firstPublishYear ?? null,
			pageCount: pageCount ?? null
		},
		update: {}
	});

	const existing = await prisma.userBook.findUnique({
		where: { userId_bookId: { userId: session.user.id, bookId: book.id } }
	});

	const now = new Date();
	let startedAt = existing?.startedAt ?? null;
	let completedAt = existing?.completedAt ?? null;

	if (status === ReadingStatus.READING && !startedAt) {
		startedAt = now;
	}
	if (status === ReadingStatus.COMPLETED) {
		completedAt = now;
		if (!startedAt) {
			startedAt = now;
		}
	}

	const userBook = await prisma.userBook.upsert({
		where: { userId_bookId: { userId: session.user.id, bookId: book.id } },
		create: {
			userId: session.user.id,
			bookId: book.id,
			status,
			startedAt,
			completedAt
		},
		update: {
			status,
			startedAt,
			completedAt
		},
		include: { book: true }
	});

	return json(userBook, { status: existing ? 200 : 201 });
};
