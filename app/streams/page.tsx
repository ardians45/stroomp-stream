'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function StreamsPage() {
    const [streams, setStreams] = useState<{ id: string; title: string; description: string }[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetch('/api/stream?activeOnly=true')
            .then(res => {
                if (!res.ok) {
                    throw new Error(`HTTP error! status: ${res.status}`);
                }
                return res.json();
            })
            .then(data => {
                // Check if data is an array
                if (Array.isArray(data)) {
                    setStreams(data);
                } else if (data.error) {
                    setError(data.error);
                } else {
                    setStreams([]);
                }
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching streams:', error);
                setError('Failed to load streams. Please try again later.');
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div className="container mx-auto py-8">Loading...</div>;
    }

    if (error) {
        return (
            <div className="container mx-auto py-8">
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                    <strong className="font-bold">Error: </strong>
                    <span className="block sm:inline">{error}</span>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto py-8">
            <h1 className="text-3xl font-bold mb-6">Live Streams</h1>
            {streams.length === 0 ? (
                <div className="text-center py-12">
                    <p className="text-xl text-muted-foreground">No live streams right now.</p>
                    <p className="mt-2">Check back later or start your own stream!</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {streams.map((stream) => (
                        <Link key={stream.id} href={`/stream/${stream.id}`} className="block">
                            <div className="bg-card rounded-lg shadow overflow-hidden hover:shadow-lg transition-shadow">
                                <div className="relative">
                                    <div className="bg-gray-300 h-48 w-full"></div>
                                    <div className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                                        LIVE
                                    </div>
                                    <div className="absolute bottom-2 left-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
                                        0 viewers
                                    </div>
                                </div>
                                <div className="p-4">
                                    <h3 className="text-lg font-semibold">{stream.title}</h3>
                                    <p className="text-muted-foreground text-sm mt-1">{stream.description}</p>
                                    <div className="flex items-center mt-3">
                                        <div className="w-8 h-8 rounded-full bg-gray-300 mr-2"></div>
                                        <span className="text-sm">Streamer Name</span>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}