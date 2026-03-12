import type { PageServerLoad } from './$types';
import { prisma } from '$lib/server/db';
import { error } from '@sveltejs/kit';

export const load: PageServerLoad = async (event) => {
	const list = await prisma.list.findUnique({
		where: { shareSlug: event.params.slug },
		include: {
			user: {
				select: { name: true }
			},
			books: {
				orderBy: { position: 'asc' },
				include: { book: true }
			}
		}
	});

	if (!list || !list.isPublic) {
		throw error(404, 'List not found');
	}

	return { list };
};
