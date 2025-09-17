'use client';

import { useEffect, useState, useRef } from 'react';

// Definisikan tipe untuk socket
interface Socket {
  disconnect: () => void;
  emit: (event: string, data: unknown) => void;
  on: (event: string, callback: (data: unknown) => void) => void;
}

// Definisikan tipe untuk pesan chat
interface ChatMessage {
  id: string;
  content: string;
  userId: string;
  userName: string;
  createdAt: string;
}

export function LivestreamPlayer({ streamId }: { streamId: string }) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [viewerCount, setViewerCount] = useState(0);
    const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
    const [newMessage, setNewMessage] = useState('');

    useEffect(() => {
        // In a real application, you would connect to your streaming server here
        // For now, we'll simulate a video player
        if (videoRef.current) {
            // Simulate loading a stream
            videoRef.current.src = `https://example.com/streams/${streamId}.m3u8`;
        }

        // Simulate viewer count updates
        const interval = setInterval(() => {
            setViewerCount(prev => prev + Math.floor(Math.random() * 3));
        }, 5000);

        return () => {
            clearInterval(interval);
        };
    }, [streamId]);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (newMessage.trim() === '') return;

        // For now, we'll just add it to the local state
        setChatMessages(prev => [...prev, {
            id: Date.now().toString(),
            content: newMessage,
            userId: 'current-user',
            userName: 'You',
            createdAt: new Date().toISOString()
        }]);

        setNewMessage('');
    };

    return (
        <div className="container mx-auto py-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Video Player */}
                <div className="lg:col-span-2">
                    <div className="bg-black rounded-lg overflow-hidden relative">
                        <video
                            ref={videoRef}
                            className="w-full h-auto"
                            controls
                            playsInline
                        />
                        <div className="absolute top-4 right-4 bg-black bg-opacity-70 text-white px-3 py-1 rounded-full text-sm">
                            {viewerCount} viewers
                        </div>
                    </div>
                    
                    {/* Stream Info */}
                    <div className="mt-4">
                        <h1 className="text-2xl font-bold">Stream Title</h1>
                        <p className="text-muted-foreground">Stream Description</p>
                        <div className="flex items-center mt-2">
                            <div className="w-10 h-10 rounded-full bg-gray-300 mr-3"></div>
                            <div>
                                <p className="font-semibold">Streamer Name</p>
                                <p className="text-sm text-muted-foreground">Streamer Info</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Chat */}
                <div className="bg-card rounded-lg shadow p-4">
                    <h2 className="text-xl font-bold mb-4">Chat</h2>
                    <div className="h-96 overflow-y-auto mb-4">
                        {chatMessages.map((message) => (
                            <div key={message.id} className="mb-3">
                                <div className="flex">
                                    <div className="font-semibold mr-2">{message.userName}:</div>
                                    <div>{message.content}</div>
                                </div>
                                <div className="text-xs text-muted-foreground">
                                    {new Date(message.createdAt).toLocaleTimeString()}
                                </div>
                            </div>
                        ))}
                    </div>
                    <form onSubmit={handleSendMessage} className="flex">
                        <input
                            type="text"
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            placeholder="Type a message..."
                            className="flex-1 px-3 py-2 border rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <button
                            type="submit"
                            className="bg-blue-500 text-white px-4 py-2 rounded-r-lg hover:bg-blue-600 transition-colors"
                        >
                            Send
                        </button>
                    </form>
                </div>
            </div>

            {/* Donation Section */}
            <div className="mt-8 bg-card rounded-lg shadow p-6">
                <h2 className="text-2xl font-bold mb-4">Support the Streamer</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <button className="bg-purple-500 text-white px-4 py-3 rounded-lg hover:bg-purple-600 transition-colors">
                        Donate 0.01 ETH
                    </button>
                    <button className="bg-purple-500 text-white px-4 py-3 rounded-lg hover:bg-purple-600 transition-colors">
                        Donate 0.05 ETH
                    </button>
                    <button className="bg-purple-500 text-white px-4 py-3 rounded-lg hover:bg-purple-600 transition-colors">
                        Donate 0.1 ETH
                    </button>
                </div>
                <div className="mt-4">
                    <input
                        type="text"
                        placeholder="Leave a message (optional)"
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <button className="mt-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-lg hover:opacity-90 transition-opacity">
                    Donate with Crypto
                </button>
            </div>
        </div>
    );
}