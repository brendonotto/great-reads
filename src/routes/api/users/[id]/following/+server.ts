import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { prisma } from '$lib/server/db';

export const GET: RequestHandler = async (event) => {
	const userId = event.params.id;

	const user = await prisma.user.findUnique({
		where: { id: userId }
	});

	if (!user) {
		return json({ error: 'User not found' }, { status: 404 });
	}

	const following = await prisma.friendship.findMany({
		where: { followerId: userId },
		include: {
			following: {
				select: {
					id: true,
					name: true,
					image: true
				}
			}
		}
	});

	const users = following.map((f) => f.following);

	return json(users);
};
