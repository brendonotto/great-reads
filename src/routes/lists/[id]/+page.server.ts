import type { PageServerLoad } from './$types';
import { prisma } from '$lib/server/db';
import { requireAuth } from '$lib/server/auth';
import { error } from '@sveltejs/kit';

export const load: PageServerLoad = async (event) => {
	const session = await requireAuth(event);

	const list = await prisma.list.findUnique({
		where: { id: event.params.id },
		include: {
			books: {
				orderBy: { position: 'asc' },
				include: { book: true }
			}
		}
	});

	if (!list) {
		throw error(404, 'List not found');
	}

	if (list.userId !== session.user?.id) {
		throw error(403, 'Forbidden');
	}

	return { list };
};
