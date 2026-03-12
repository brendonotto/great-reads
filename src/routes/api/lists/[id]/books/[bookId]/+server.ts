import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { prisma } from '$lib/server/db';
import { requireAuth } from '$lib/server/auth';

export const DELETE: RequestHandler = async (event) => {
	const session = await requireAuth(event);
	const { id: listId, bookId } = event.params;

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

	const listBook = await prisma.listBook.findUnique({
		where: { listId_bookId: { listId, bookId } }
	});

	if (!listBook) {
		return json({ error: 'Book not in list' }, { status: 404 });
	}

	await prisma.listBook.delete({
		where: { id: listBook.id }
	});

	return new Response(null, { status: 204 });
};
