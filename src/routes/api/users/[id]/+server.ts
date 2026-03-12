import { prisma } from '$lib/server/db';
import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ params }) => {
	const user = await prisma.user.findUnique({
		where: { id: params.id },
		select: {
			id: true,
			name: true,
			image: true,
			createdAt: true
		}
	});

	if (!user) {
		return json({ error: 'User not found' }, { status: 404 });
	}

	const [toReadCount, readingCount, completedCount] = await Promise.all([
		prisma.userBook.count({ where: { userId: params.id, status: 'TO_READ' } }),
		prisma.userBook.count({ where: { userId: params.id, status: 'READING' } }),
		prisma.userBook.count({ where: { userId: params.id, status: 'COMPLETED' } })
	]);

	return json({
		id: user.id,
		name: user.name,
		image: user.image,
		createdAt: user.createdAt,
		toReadCount,
		readingCount,
		completedCount
	});
};
