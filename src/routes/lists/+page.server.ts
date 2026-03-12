import type { PageServerLoad } from './$types';
import { requireAuth } from '$lib/server/auth';
import { prisma } from '$lib/server/db';

export const load: PageServerLoad = async (event) => {
	const session = await requireAuth(event);

	const lists = await prisma.list.findMany({
		where: { userId: session.user.id },
		orderBy: { createdAt: 'asc' },
		include: {
			_count: {
				select: { books: true }
			}
		}
	});

	return { lists };
};
