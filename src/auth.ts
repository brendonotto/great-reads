import { SvelteKitAuth } from '@auth/sveltekit';
import Google from '@auth/sveltekit/providers/google';
import { PrismaAdapter } from '@auth/prisma-adapter';
import { prisma } from '$lib/server/db';

export const { handle, signIn, signOut } = SvelteKitAuth({
	adapter: PrismaAdapter(prisma),
	providers: [Google],
	trustHost: true,

	callbacks: {
		session: ({ session, user }) => ({
			...session,
			user: {
				...session.user,
				id: user.id
			}
		})
	},
	events: {
		createUser: async ({ user }) => {
			if (!user.id) {
				return;
			}

			await prisma.list.create({
				data: {
					name: 'To Read',
					isDefault: true,
					userId: user.id
				}
			});
		}
	}
});
