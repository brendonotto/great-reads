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
	const { bookId, status } = body;

	if (!bookId || typeof bookId !== 'string') {
		return json({ error: 'bookId is required' }, { status: 400 });
	}

	if (!status || !Object.values(ReadingStatus).includes(status)) {
		return json({ error: 'Valid status is required' }, { status: 400 });
	}

	const book = await prisma.book.findUnique({ where: { id: bookId } });
	if (!book) {
		return json({ error: 'Book not found' }, { status: 404 });
	}

	const existing = await prisma.userBook.findUnique({
		where: { userId_bookId: { userId: session.user.id, bookId } }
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
		where: { userId_bookId: { userId: session.user.id, bookId } },
		create: {
			userId: session.user.id,
			bookId,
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
