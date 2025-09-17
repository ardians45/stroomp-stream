import { db } from '@/lib/db';
import { stream } from '@/db/schema';
import { eq, and } from 'drizzle-orm';
import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';

export async function POST(request: Request) {
    try {
        const { title, description } = await request.json();
        const session = await auth.api.getSession({
            headers: request.headers,
        });

        if (!session) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        // Generate a unique stream key
        const streamKey = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);

        const [newStream] = await db.insert(stream).values({
            title,
            description,
            streamKey,
            userId: session.user.id,
        }).returning();

        return NextResponse.json(newStream);
    } catch (error) {
        console.error('Error creating stream:', error);
        return NextResponse.json({ error: 'Failed to create stream' }, { status: 500 });
    }
}

export async function PUT(request: Request) {
    try {
        const { streamId, isActive } = await request.json();
        const session = await auth.api.getSession({
            headers: request.headers,
        });

        if (!session) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const [updatedStream] = await db.update(stream).set({
            isActive,
            ...(isActive && { startedAt: new Date() }),
            ...(!isActive && { endedAt: new Date() }),
            updatedAt: new Date(),
        }).where(and(
            eq(stream.id, streamId),
            eq(stream.userId, session.user.id)
        )).returning();

        if (!updatedStream) {
            return NextResponse.json({ error: 'Stream not found or unauthorized' }, { status: 404 });
        }

        return NextResponse.json(updatedStream);
    } catch (error) {
        console.error('Error updating stream:', error);
        return NextResponse.json({ error: 'Failed to update stream' }, { status: 500 });
    }
}

export async function GET(request: Request) {
    try {
        // Check if database is connected
        if (!db) {
            return NextResponse.json({ error: 'Database connection error' }, { status: 500 });
        }

        const { searchParams } = new URL(request.url);
        const userId = searchParams.get('userId');
        const activeOnly = searchParams.get('activeOnly') === 'true';

        // Build query with proper conditions
        let query = db.select().from(stream);

        if (userId) {
            query = query.where(eq(stream.userId, userId));
        }

        if (activeOnly) {
            query = query.where(eq(stream.isActive, true));
        }

        const streams = await query.orderBy(stream.createdAt);

        return NextResponse.json(streams);
    } catch (error: any) {
        console.error('Error fetching streams:', error);
        
        // Provide more specific error messages
        if (error.message && error.message.includes('connection')) {
            return NextResponse.json({ error: 'Database connection error' }, { status: 500 });
        }
        
        return NextResponse.json({ error: 'Failed to fetch streams' }, { status: 500 });
    }
}