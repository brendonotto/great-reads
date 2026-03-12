import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { prisma } from '$lib/server/db';

export const POST: RequestHandler = async (event) => {
	const session = await event.locals.auth();
	if (!session?.user?.id) {
		return json({ error: 'Unauthorized' }, { status: 401 });
	}

	const targetUserId = event.params.id;

	if (session.user.id === targetUserId) {
		return json({ error: 'Cannot follow yourself' }, { status: 400 });
	}

	const targetUser = await prisma.user.findUnique({
		where: { id: targetUserId }
	});

	if (!targetUser) {
		return json({ error: 'User not found' }, { status: 404 });
	}

	const existingFriendship = await prisma.friendship.findUnique({
		where: {
			followerId_followingId: {
				followerId: session.user.id,
				followingId: targetUserId
			}
		}
	});

	if (existingFriendship) {
		return json({ error: 'Already following this user' }, { status: 400 });
	}

	const friendship = await prisma.friendship.create({
		data: {
			followerId: session.user.id,
			followingId: targetUserId
		}
	});

	return json(friendship, { status: 201 });
};

export const DELETE: RequestHandler = async (event) => {
	const session = await event.locals.auth();
	if (!session?.user?.id) {
		return json({ error: 'Unauthorized' }, { status: 401 });
	}

	const targetUserId = event.params.id;

	await prisma.friendship.deleteMany({
		where: {
			followerId: session.user.id,
			followingId: targetUserId
		}
	});

	return json({ success: true }, { status: 200 });
};
