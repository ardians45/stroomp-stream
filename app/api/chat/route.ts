import { db } from '@/lib/db';
import { chatMessage } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';

export async function POST(request: Request) {
    try {
        const { content, streamId } = await request.json();
        const session = await auth.api.getSession({
            headers: request.headers,
        });

        if (!session) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const [newMessage] = await db.insert(chatMessage).values({
            content,
            streamId,
            userId: session.user.id,
        }).returning();

        return NextResponse.json(newMessage);
    } catch (error) {
        console.error('Error sending chat message:', error);
        return NextResponse.json({ error: 'Failed to send chat message' }, { status: 500 });
    }
}

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const streamId = searchParams.get('streamId');

        if (!streamId) {
            return NextResponse.json({ error: 'Stream ID is required' }, { status: 400 });
        }

        const messages = await db.select().from(chatMessage)
            .where(eq(chatMessage.streamId, streamId))
            .orderBy(chatMessage.createdAt);

        return NextResponse.json(messages);
    } catch (error) {
        console.error('Error fetching chat messages:', error);
        return NextResponse.json({ error: 'Failed to fetch chat messages' }, { status: 500 });
    }
}