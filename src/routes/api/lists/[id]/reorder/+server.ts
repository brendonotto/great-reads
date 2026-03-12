import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { prisma } from '$lib/server/db';

export const PATCH: RequestHandler = async (event) => {
	const session = await event.locals.auth();
	if (!session?.user?.id) {
		return json({ error: 'Unauthorized' }, { status: 401 });
	}

	const { id } = event.params;

	const list = await prisma.list.findUnique({
		where: { id }
	});

	if (!list) {
		return json({ error: 'List not found' }, { status: 404 });
	}

	if (list.userId !== session.user.id) {
		return json({ error: 'Forbidden' }, { status: 403 });
	}

	const body = await event.request.json();
	const { bookIds } = body;

	if (!Array.isArray(bookIds)) {
		return json({ error: 'bookIds must be an array' }, { status: 400 });
	}

	await prisma.$transaction(
		bookIds.map((bookId: string, index: number) =>
			prisma.listBook.updateMany({
				where: { listId: id, bookId },
				data: { position: index }
			})
		)
	);

	return json({ success: true });
};
