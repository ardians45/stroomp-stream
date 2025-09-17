'use client';

import { ChartAreaInteractive } from "@/components/chart-area-interactive"
import { SectionCards } from "@/components/section-cards"
import { useSession } from "@/lib/auth-client"
import { useEffect, useState } from "react"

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

// Definisikan tipe untuk data dashboard
interface DashboardData {
  streams: Stream[];
  recentDonations: Donation[];
  stats: {
    totalStreams: number;
    totalViewers: number;
    totalDonations: number;
    totalDonationAmount: string;
  };
}

export default function Page() {
  const { data: session } = useSession();
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (session) {
      fetch('/api/dashboard')
        .then(res => res.json())
        .then(data => {
          setDashboardData(data);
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
    <div className="@container/main flex flex-1 flex-col gap-2">
      <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
        <SectionCards />
        <div className="px-4 lg:px-6">
          <ChartAreaInteractive />
        </div>
        <div className="px-4 lg:px-6">
          <h2 className="text-2xl font-bold mb-4">Your Streams</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dashboardData?.streams.map((stream) => (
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
      </div>
    </div>
  )
}