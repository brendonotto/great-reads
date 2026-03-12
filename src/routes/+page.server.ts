import type { PageServerLoad } from './$types';
import { prisma } from '$lib/server/db';

export const load: PageServerLoad = async (event) => {
	const session = await event.locals.auth();

	if (!session?.user?.id) {
		return { currentlyReading: [] };
	}

	const currentlyReading = await prisma.userBook.findMany({
		where: {
			userId: session.user.id,
			status: 'READING'
		},
		include: {
			book: true
		},
		orderBy: {
			updatedAt: 'desc'
		},
		take: 6
	});

	return { currentlyReading };
};
