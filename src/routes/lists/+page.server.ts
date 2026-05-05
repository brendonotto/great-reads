import type { PageServerLoad } from './$types';
import { requireAuth } from '$lib/server/auth';
import { prisma } from '$lib/server/db';

export const load: PageServerLoad = async (event) => {
	const session = await requireAuth(event);
	const userId = session.user?.id;
	if (!userId) {
		return { lists: [] };
	}

	const lists = await prisma.list.findMany({
		where: { userId },
		orderBy: { createdAt: 'asc' },
		include: {
			_count: {
				select: { books: true }
			}
		}
	});

	return { lists };
};
