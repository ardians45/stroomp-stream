import { useEffect, useState } from 'react';
import { useSession } from '@/lib/auth-client';

// Definisikan tipe untuk data stream
interface Stream {
  id: string;
  title: string;
  description: string;
  streamKey: string;
  isActive: boolean;
  viewerCount: number;
  thumbnailUrl: string | null;
  startedAt: Date | null;
  endedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
}

// Definisikan tipe untuk data donation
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

export function StreamerDashboard() {
    const { data: session } = useSession();
    const [streams, setStreams] = useState<Stream[]>([]);
    const [recentDonations, setRecentDonations] = useState<Donation[]>([]);
    const [stats, setStats] = useState({
        totalStreams: 0,
        totalViewers: 0,
        totalDonations: 0,
        totalDonationAmount: '0'
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (session) {
            fetch('/api/dashboard')
                .then(res => res.json())
                .then(data => {
                    setStreams(data.streams || []);
                    setRecentDonations(data.recentDonations || []);
                    setStats(data.stats || {
                        totalStreams: 0,
                        totalViewers: 0,
                        totalDonations: 0,
                        totalDonationAmount: '0'
                    });
                    setLoading(false);
                })
                .catch(error => {
                    console.error('Error fetching dashboard data:', error);
                    setLoading(false);
                });
        }
    }, [session]);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!session) {
        return <div>Please sign in to view the dashboard</div>;
    }

    return (
        <div className="container mx-auto py-8">
            <h1 className="text-3xl font-bold mb-6">Streamer Dashboard</h1>
            
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-card p-6 rounded-lg shadow">
                    <h3 className="text-lg font-semibold mb-2">Total Streams</h3>
                    <p className="text-3xl font-bold">{stats.totalStreams}</p>
                </div>
                <div className="bg-card p-6 rounded-lg shadow">
                    <h3 className="text-lg font-semibold mb-2">Total Viewers</h3>
                    <p className="text-3xl font-bold">{stats.totalViewers}</p>
                </div>
                <div className="bg-card p-6 rounded-lg shadow">
                    <h3 className="text-lg font-semibold mb-2">Total Donations</h3>
                    <p className="text-3xl font-bold">{stats.totalDonations}</p>
                </div>
                <div className="bg-card p-6 rounded-lg shadow">
                    <h3 className="text-lg font-semibold mb-2">Total Donation Amount</h3>
                    <p className="text-3xl font-bold">{stats.totalDonationAmount} ETH</p>
                </div>
            </div>

            {/* Recent Streams */}
            <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4">Your Streams</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {streams.map((stream) => (
                        <div key={stream.id} className="bg-card p-6 rounded-lg shadow">
                            <h3 className="text-xl font-semibold mb-2">{stream.title}</h3>
                            <p className="text-muted-foreground mb-4">{stream.description}</p>
                            <div className="flex justify-between items-center">
                                <span className={`px-2 py-1 rounded text-sm ${stream.isActive ? 'bg-green-500 text-white' : 'bg-gray-200'}`}>
                                    {stream.isActive ? 'Live' : 'Offline'}
                                </span>
                                <span>{stream.viewerCount || 0} viewers</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Recent Donations */}
            <div>
                <h2 className="text-2xl font-bold mb-4">Recent Donations</h2>
                <div className="bg-card rounded-lg shadow overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">From</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Message</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {recentDonations.map((donation) => (
                                <tr key={donation.id}>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm text-gray-900">Anonymous</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm text-gray-900">{donation.amount} {donation.currency}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm text-gray-900">{donation.message || 'No message'}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {new Date(donation.createdAt).toLocaleDateString()}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}