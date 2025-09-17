'use client';

import { useEffect, useState } from 'react';
import { useSession } from '@/lib/auth-client';

export function UserProfile({ userId }: { userId: string }) {
    const { data: session } = useSession();
    const [profile, setProfile] = useState<null | { 
        id: string; 
        displayName: string; 
        bio: string; 
        avatarUrl: string; 
        isStreamer: boolean; 
        socialLinks: string[] 
    }>(null);
    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState({
        displayName: '',
        bio: '',
        avatarUrl: '',
        isStreamer: false,
        socialLinks: [] as string[]
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`/api/profile?userId=${userId}`)
            .then(res => res.json())
            .then(data => {
                setProfile(data);
                setEditData({
                    displayName: data.displayName || '',
                    bio: data.bio || '',
                    avatarUrl: data.avatarUrl || '',
                    isStreamer: data.isStreamer || false,
                    socialLinks: data.socialLinks || []
                });
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching profile:', error);
                setLoading(false);
            });
    }, [userId]);

    const handleSave = () => {
        fetch('/api/profile', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(editData),
        })
            .then(res => res.json())
            .then(data => {
                setProfile(data);
                setIsEditing(false);
            })
            .catch(error => {
                console.error('Error updating profile:', error);
            });
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!profile) {
        return <div>Profile not found</div>;
    }

    return (
        <div className="container mx-auto py-8">
            <div className="bg-card rounded-lg shadow p-6">
                <div className="flex flex-col md:flex-row items-start md:items-center">
                    <div className="w-24 h-24 rounded-full bg-gray-300 mr-6 mb-4 md:mb-0"></div>
                    <div className="flex-1">
                        <h1 className="text-3xl font-bold">{profile.displayName}</h1>
                        <p className="text-muted-foreground mt-2">{profile.bio}</p>
                        {profile.isStreamer && (
                            <span className="inline-block bg-purple-500 text-white text-xs px-2 py-1 rounded-full mt-2">
                                Streamer
                            </span>
                        )}
                    </div>
                    {session && session.user.id === userId && (
                        <button
                            onClick={() => setIsEditing(!isEditing)}
                            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
                        >
                            {isEditing ? 'Cancel' : 'Edit Profile'}
                        </button>
                    )}
                </div>

                {isEditing && (
                    <div className="mt-6">
                        <h2 className="text-xl font-bold mb-4">Edit Profile</h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Display Name</label>
                                <input
                                    type="text"
                                    value={editData.displayName}
                                    onChange={(e) => setEditData({...editData, displayName: e.target.value})}
                                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Bio</label>
                                <textarea
                                    value={editData.bio}
                                    onChange={(e) => setEditData({...editData, bio: e.target.value})}
                                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    rows={3}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Avatar URL</label>
                                <input
                                    type="text"
                                    value={editData.avatarUrl}
                                    onChange={(e) => setEditData({...editData, avatarUrl: e.target.value})}
                                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div className="flex items-center">
                                <input
                                    type="checkbox"
                                    checked={editData.isStreamer}
                                    onChange={(e) => setEditData({...editData, isStreamer: e.target.checked})}
                                    className="mr-2"
                                />
                                <label className="text-sm font-medium">I am a streamer</label>
                            </div>
                            <button
                                onClick={handleSave}
                                className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
                            >
                                Save Changes
                            </button>
                        </div>
                    </div>
                )}

                <div className="mt-8">
                    <h2 className="text-2xl font-bold mb-4">Social Links</h2>
                    <div className="flex space-x-4">
                        {profile.socialLinks && profile.socialLinks.map((link: string, index: number) => (
                            <a
                                key={index}
                                href={link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-500 hover:underline"
                            >
                                {link}
                            </a>
                        ))}
                        {(!profile.socialLinks || profile.socialLinks.length === 0) && (
                            <p className="text-muted-foreground">No social links added yet.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}