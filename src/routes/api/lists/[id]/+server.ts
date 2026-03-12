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
	const { name } = body;

	if (!name || typeof name !== 'string' || !name.trim()) {
		return json({ error: 'Name is required' }, { status: 400 });
	}

	const updatedList = await prisma.list.update({
		where: { id },
		data: { name: name.trim() }
	});

	return json(updatedList);
};

export const DELETE: RequestHandler = async (event) => {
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

	if (list.isDefault) {
		return json({ error: 'Cannot delete default list' }, { status: 400 });
	}

	await prisma.list.delete({
		where: { id }
	});

	return json({ success: true });
};
