'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { LivestreamPlayer } from '@/components/livestream-player';

export default function StreamPage() {
    const params = useParams();
    const streamId = params.id as string;
    const [stream, setStream] = useState<null | { id: string; title: string; description: string }>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (streamId) {
            fetch(`/api/stream?streamId=${streamId}`)
                .then(res => res.json())
                .then(data => {
                    setStream(data[0] || null);
                    setLoading(false);
                })
                .catch(error => {
                    console.error('Error fetching stream:', error);
                    setLoading(false);
                });
        }
    }, [streamId]);

    if (loading) {
        return <div className="container mx-auto py-8">Loading...</div>;
    }

    if (!stream) {
        return <div className="container mx-auto py-8">Stream not found</div>;
    }

    return (
        <div>
            <LivestreamPlayer streamId={streamId} />
        </div>
    );
}