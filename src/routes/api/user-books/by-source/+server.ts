import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { prisma } from '$lib/server/db';
import { ReadingStatus } from '$lib/server/prisma';
import { BOOK_SOURCES, type BookSource } from '$lib/types/books';

function normalizeSourceId(source: BookSource, sourceId: string): string {
	if (source === 'OPEN_LIBRARY') {
		return `/${sourceId.replace(/^\/+/, '')}`;
	}

	return sourceId;
}

export const POST: RequestHandler = async (event) => {
	const session = await event.locals.auth();
	if (!session?.user?.id) {
		return json({ error: 'Unauthorized' }, { status: 401 });
	}

	const body = await event.request.json();
	const { source, sourceId, status, title, authorName, coverUrl, firstPublishYear, pageCount, description } = body;

	if (typeof source !== 'string' || !BOOK_SOURCES.includes(source as BookSource)) {
		return json({ error: 'Valid source is required' }, { status: 400 });
	}

	if (!sourceId || typeof sourceId !== 'string') {
		return json({ error: 'sourceId is required' }, { status: 400 });
	}

	if (!status || !Object.values(ReadingStatus).includes(status)) {
		return json({ error: 'Valid status is required' }, { status: 400 });
	}

	if (!title || typeof title !== 'string') {
		return json({ error: 'title is required' }, { status: 400 });
	}

	const normalizedSource = source as BookSource;
	const normalizedSourceId = normalizeSourceId(normalizedSource, sourceId);

	const book = await prisma.book.upsert({
		where: {
			source_sourceId: {
				source: normalizedSource,
				sourceId: normalizedSourceId
			}
		},
		create: {
			source: normalizedSource,
			sourceId: normalizedSourceId,
			title,
			authorName: authorName ?? null,
			coverUrl: coverUrl ?? null,
			firstPublishYear: firstPublishYear ?? null,
			pageCount: pageCount ?? null,
			description: description ?? null
		},
		update: {
			title,
			authorName: authorName ?? null,
			coverUrl: coverUrl ?? null,
			firstPublishYear: firstPublishYear ?? null,
			pageCount: pageCount ?? null,
			description: description ?? null
		}
	});

	const existing = await prisma.userBook.findUnique({
		where: { userId_bookId: { userId: session.user.id, bookId: book.id } }
	});

	const now = new Date();
	let startedAt = existing?.startedAt ?? null;
	let completedAt = existing?.completedAt ?? null;

	if (status === ReadingStatus.READING && !startedAt) {
		startedAt = now;
	}
	if (status === ReadingStatus.COMPLETED) {
		completedAt = now;
		if (!startedAt) {
			startedAt = now;
		}
	}

	const userBook = await prisma.userBook.upsert({
		where: { userId_bookId: { userId: session.user.id, bookId: book.id } },
		create: {
			userId: session.user.id,
			bookId: book.id,
			status,
			startedAt,
			completedAt
		},
		update: {
			status,
			startedAt,
			completedAt
		},
		include: { book: true }
	});

	return json(userBook, { status: existing ? 200 : 201 });
};
