import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { prisma } from '$lib/server/db';
import { requireAuth } from '$lib/server/auth';

export const GET: RequestHandler = async (event) => {
	const session = await requireAuth(event);
	const userId = session.user!.id!;

	const url = new URL(event.request.url);
	const limitParam = url.searchParams.get('limit');
	const limit = Math.min(Math.max(parseInt(limitParam || '50', 10) || 50, 1), 100);

	const following = await prisma.friendship.findMany({
		where: { followerId: userId },
		select: { followingId: true }
	});

	const followingIds = following.map((f) => f.followingId);

	if (followingIds.length === 0) {
		return json([]);
	}

	const feedItems = await prisma.userBook.findMany({
		where: {
			userId: { in: followingIds }
		},
		orderBy: { updatedAt: 'desc' },
		take: limit,
		include: {
			user: {
				select: {
					id: true,
					name: true,
					image: true
				}
			},
			book: {
				select: {
					id: true,
					title: true,
					coverUrl: true,
					source: true,
					sourceId: true
				}
			}
		}
	});

	const items = feedItems.map((item) => ({
		id: item.id,
		user: item.user,
		book: item.book,
		status: item.status,
		rating: item.rating,
		updatedAt: item.updatedAt.toISOString()
	}));

	return json(items);
};
