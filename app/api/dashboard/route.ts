import { db } from '@/lib/db';
import { stream, donation, userStats } from '@/db/schema';
import { eq, desc } from 'drizzle-orm';
import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';

// Definisikan tipe untuk donation
interface Donation {
  id: string;
  amount: string;
  currency: string;
  message: string | null;
  transactionHash: string | null;
  status: string;
  createdAt: Date;
  updatedAt: Date;
  donorId: string;
  streamId: string | null;
}

export async function GET(request: Request) {
    try {
        const session = await auth.api.getSession({
            headers: request.headers,
        });

        if (!session) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        // Get user's streams
        const userStreams = await db.select().from(stream)
            .where(eq(stream.userId, session.user.id))
            .orderBy(desc(stream.createdAt))
            .limit(10);

        // Get recent donations to user's streams
        const streamIds = userStreams.map(s => s.id);
        let recentDonations: Donation[] = [];
        if (streamIds.length > 0) {
            recentDonations = await db.select().from(donation)
                .where(eq(donation.streamId, streamIds[0])) // Simplified for now
                .orderBy(desc(donation.createdAt))
                .limit(10) as Donation[];
        }

        // Get user stats
        const userStatsData = await db.select().from(userStats)
            .where(eq(userStats.userId, session.user.id));

        // For simplicity, we'll create some mock data for stats
        // In a real application, you would calculate these values
        const dashboardData = {
            streams: userStreams,
            recentDonations,
            stats: userStatsData.length > 0 ? userStatsData[0] : {
                totalStreams: userStreams.length,
                totalViewers: userStreams.reduce((sum, s) => sum + (s.viewerCount || 0), 0),
                totalDonations: recentDonations.length,
                totalDonationAmount: recentDonations.reduce((sum, d) => sum + parseFloat(d.amount || '0'), 0).toString(),
            }
        };

        return NextResponse.json(dashboardData);
    } catch (error) {
        console.error('Error fetching dashboard data:', error);
        return NextResponse.json({ error: 'Failed to fetch dashboard data' }, { status: 500 });
    }
}