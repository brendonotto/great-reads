import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { prisma } from '$lib/server/db';
import { requireAuth } from '$lib/server/auth';

export const GET: RequestHandler = async (event) => {
	const session = await requireAuth(event);
	const listId = event.params.id;

	const list = await prisma.list.findUnique({
		where: { id: listId },
		select: { userId: true }
	});

	if (!list) {
		return json({ error: 'List not found' }, { status: 404 });
	}

	if (list.userId !== session.user?.id) {
		return json({ error: 'Forbidden' }, { status: 403 });
	}

	const listBooks = await prisma.listBook.findMany({
		where: { listId },
		orderBy: { position: 'asc' },
		include: { book: true }
	});

	return json(listBooks);
};

export const POST: RequestHandler = async (event) => {
	const session = await requireAuth(event);
	const listId = event.params.id;

	const list = await prisma.list.findUnique({
		where: { id: listId },
		select: { userId: true }
	});

	if (!list) {
		return json({ error: 'List not found' }, { status: 404 });
	}

	if (list.userId !== session.user?.id) {
		return json({ error: 'Forbidden' }, { status: 403 });
	}

	const { bookId } = await event.request.json();

	if (!bookId) {
		return json({ error: 'bookId is required' }, { status: 400 });
	}

	const existing = await prisma.listBook.findUnique({
		where: { listId_bookId: { listId, bookId } }
	});

	if (existing) {
		return json({ error: 'Book already in list' }, { status: 409 });
	}

	const maxPosition = await prisma.listBook.aggregate({
		where: { listId },
		_max: { position: true }
	});

	const newPosition = (maxPosition._max.position ?? 0) + 1;

	const listBook = await prisma.listBook.create({
		data: {
			listId,
			bookId,
			position: newPosition
		},
		include: { book: true }
	});

	return json(listBook, { status: 201 });
};
