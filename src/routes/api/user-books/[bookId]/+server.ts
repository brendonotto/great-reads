import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { prisma } from '$lib/server/db';
import { ReadingStatus } from '$lib/server/prisma';

export const PATCH: RequestHandler = async (event) => {
	const session = await event.locals.auth();
	if (!session?.user?.id) {
		return json({ error: 'Unauthorized' }, { status: 401 });
	}

	const { bookId } = event.params;

	const userBook = await prisma.userBook.findUnique({
		where: { userId_bookId: { userId: session.user.id, bookId } }
	});

	if (!userBook) {
		return json({ error: 'UserBook not found' }, { status: 404 });
	}

	const body = await event.request.json();
	const { status, progressPages, progressPercent, rating, notes } = body;

	if (status !== undefined && !Object.values(ReadingStatus).includes(status)) {
		return json({ error: 'Invalid status' }, { status: 400 });
	}

	if (rating !== undefined && (typeof rating !== 'number' || rating < 1 || rating > 5)) {
		return json({ error: 'Rating must be between 1 and 5' }, { status: 400 });
	}

	const now = new Date();
	let startedAt = userBook.startedAt;
	let completedAt = userBook.completedAt;

	if (status === ReadingStatus.READING && !startedAt) {
		startedAt = now;
	}
	if (status === ReadingStatus.COMPLETED) {
		completedAt = now;
		if (!startedAt) {
			startedAt = now;
		}
	}

	const updated = await prisma.userBook.update({
		where: { userId_bookId: { userId: session.user.id, bookId } },
		data: {
			...(status !== undefined && { status }),
			...(progressPages !== undefined && { progressPages }),
			...(progressPercent !== undefined && { progressPercent }),
			...(rating !== undefined && { rating }),
			...(notes !== undefined && { notes }),
			startedAt,
			completedAt
		},
		include: { book: true }
	});

	return json(updated);
};
