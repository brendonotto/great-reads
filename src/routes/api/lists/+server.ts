import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { prisma } from '$lib/server/db';

export const GET: RequestHandler = async (event) => {
	const session = await event.locals.auth();
	if (!session?.user?.id) {
		return json({ error: 'Unauthorized' }, { status: 401 });
	}

	const lists = await prisma.list.findMany({
		where: { userId: session.user.id },
		orderBy: { createdAt: 'asc' },
		include: {
			_count: {
				select: { books: true }
			}
		}
	});

	return json(lists);
};

export const POST: RequestHandler = async (event) => {
	const session = await event.locals.auth();
	if (!session?.user?.id) {
		return json({ error: 'Unauthorized' }, { status: 401 });
	}

	const body = await event.request.json();
	const { name } = body;

	if (!name || typeof name !== 'string' || !name.trim()) {
		return json({ error: 'Name is required' }, { status: 400 });
	}

	const list = await prisma.list.create({
		data: {
			name: name.trim(),
			userId: session.user.id
		}
	});

	return json(list, { status: 201 });
};
