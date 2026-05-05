import type { PageServerLoad } from './$types';
import { requireAuth } from '$lib/server/auth';
import { prisma } from '$lib/server/db';

export const load: PageServerLoad = async (event) => {
	const session = await requireAuth(event);
	const userId = session.user?.id;
	if (!userId) {
		return { userBooks: [] };
	}

	const userBooks = await prisma.userBook.findMany({
		where: { userId },
		orderBy: { updatedAt: 'desc' },
		include: { book: true }
	});

	return { userBooks };
};
