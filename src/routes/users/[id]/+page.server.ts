import type { PageServerLoad } from './$types';
import { prisma } from '$lib/server/db';
import { error } from '@sveltejs/kit';

export const load: PageServerLoad = async (event) => {
	const userId = event.params.id;
	const session = await event.locals.auth();

	const user = await prisma.user.findUnique({
		where: { id: userId },
		select: {
			id: true,
			name: true,
			image: true,
			createdAt: true,
			_count: {
				select: {
					followers: true,
					following: true
				}
			}
		}
	});

	if (!user) {
		error(404, 'User not found');
	}

	let isFollowing = false;
	const isOwnProfile = session?.user?.id === userId;

	if (session?.user?.id && !isOwnProfile) {
		const friendship = await prisma.friendship.findUnique({
			where: {
				followerId_followingId: {
					followerId: session.user.id,
					followingId: userId
				}
			}
		});
		isFollowing = !!friendship;
	}

	const followers = await prisma.friendship.findMany({
		where: { followingId: userId },
		include: {
			follower: {
				select: {
					id: true,
					name: true,
					image: true
				}
			}
		}
	});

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

	return {
		user: {
			...user,
			followerCount: user._count.followers,
			followingCount: user._count.following
		},
		isFollowing,
		isOwnProfile,
		isLoggedIn: !!session?.user,
		followers: followers.map((f) => f.follower),
		following: following.map((f) => f.following)
	};
};
