import type { PageServerLoad } from './$types';
import { requireAuth } from '$lib/server/auth';
import { prisma } from '$lib/server/db';

export const load: PageServerLoad = async (event) => {
	const session = await requireAuth(event);
	const userId = session.user!.id!;

	const following = await prisma.friendship.findMany({
		where: { followerId: userId },
		select: { followingId: true }
	});

	const followingIds = following.map((f) => f.followingId);

	if (followingIds.length === 0) {
		return { feedItems: [], hasFollowing: false };
	}

	const feedItems = await prisma.userBook.findMany({
		where: {
			userId: { in: followingIds }
		},
		orderBy: { updatedAt: 'desc' },
		take: 50,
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

	return { feedItems: items, hasFollowing: true };
};
