import { db } from '@/lib/db';
import { profile } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';

export async function POST(request: Request) {
    try {
        const { displayName, bio, avatarUrl, isStreamer, socialLinks } = await request.json();
        const session = await auth.api.getSession({
            headers: request.headers,
        });

        if (!session) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        // Check if profile already exists
        const existingProfile = await db.select().from(profile).where(eq(profile.userId, session.user.id));

        if (existingProfile.length > 0) {
            // Update existing profile
            const [updatedProfile] = await db.update(profile).set({
                displayName,
                bio,
                avatarUrl,
                isStreamer,
                socialLinks,
                updatedAt: new Date(),
            }).where(eq(profile.userId, session.user.id)).returning();

            return NextResponse.json(updatedProfile);
        } else {
            // Create new profile
            const [newProfile] = await db.insert(profile).values({
                displayName,
                bio,
                avatarUrl,
                isStreamer,
                socialLinks,
                userId: session.user.id,
            }).returning();

            return NextResponse.json(newProfile);
        }
    } catch (error) {
        console.error('Error updating profile:', error);
        return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 });
    }
}

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const userId = searchParams.get('userId');

        if (!userId) {
            return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
        }

        const profiles = await db.select().from(profile).where(eq(profile.userId, userId));

        if (profiles.length === 0) {
            return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
        }

        return NextResponse.json(profiles[0]);
    } catch (error) {
        console.error('Error fetching profile:', error);
        return NextResponse.json({ error: 'Failed to fetch profile' }, { status: 500 });
    }
}