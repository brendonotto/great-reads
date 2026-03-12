import type { PageServerLoad } from './$types';
import { requireAuth } from '$lib/server/auth';
import { prisma } from '$lib/server/db';

export const load: PageServerLoad = async (event) => {
	const session = await requireAuth(event);

	const userBooks = await prisma.userBook.findMany({
		where: { userId: session.user.id },
		orderBy: { updatedAt: 'desc' },
		include: { book: true }
	});

	return { userBooks };
};
