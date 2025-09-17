import { db } from '@/lib/db';
import { donation } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';

export async function POST(request: Request) {
    try {
        const { amount, currency, message, streamId } = await request.json();
        const session = await auth.api.getSession({
            headers: request.headers,
        });

        if (!session) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const [newDonation] = await db.insert(donation).values({
            amount,
            currency,
            message,
            donorId: session.user.id,
            streamId,
        }).returning();

        // Here you would typically integrate with a crypto payment processor
        // For now, we'll just mark it as completed
        const [updatedDonation] = await db.update(donation).set({
            status: 'completed',
            transactionHash: 'txn_' + Math.random().toString(36).substring(2, 15),
            updatedAt: new Date(),
        }).where(eq(donation.id, newDonation.id)).returning();

        return NextResponse.json(updatedDonation);
    } catch (error) {
        console.error('Error processing donation:', error);
        return NextResponse.json({ error: 'Failed to process donation' }, { status: 500 });
    }
}

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const streamId = searchParams.get('streamId');
        const userId = searchParams.get('userId');

        // Buat query dasar
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        let query: any = db.select().from(donation);

        if (streamId) {
            query = query.where(eq(donation.streamId, streamId));
        }

        if (userId) {
            query = query.where(eq(donation.donorId, userId));
        }

        const donations = await query.orderBy(donation.createdAt);

        return NextResponse.json(donations);
    } catch (error) {
        console.error('Error fetching donations:', error);
        return NextResponse.json({ error: 'Failed to fetch donations' }, { status: 500 });
    }
}