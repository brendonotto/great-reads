import { json, error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { prisma } from '$lib/server/db';
import { requireAuth } from '$lib/server/auth';
import { generateShareSlug } from '$lib/utils/share';

export const POST: RequestHandler = async (event) => {
	const session = await requireAuth(event);
	const listId = event.params.id;

	const list = await prisma.list.findUnique({
		where: { id: listId }
	});

	if (!list) {
		throw error(404, 'List not found');
	}

	if (list.userId !== session.user?.id) {
		throw error(403, 'Forbidden');
	}

	const shareSlug = list.shareSlug || generateShareSlug();

	const updatedList = await prisma.list.update({
		where: { id: listId },
		data: {
			isPublic: true,
			shareSlug
		}
	});

	return json({
		shareUrl: `/shared/${updatedList.shareSlug}`
	});
};
