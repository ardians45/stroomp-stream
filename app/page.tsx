"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Video,
  MessageCircle,
  Coins,
  Users,
  Zap,
  Package,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { AuthButtons, HeroAuthButtons } from "@/components/auth-buttons";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <div className="text-center py-12 sm:py-16 relative px-4">
        <div className="absolute top-4 right-4 sm:top-6 sm:right-6">
          <div className="flex items-center gap-2 sm:gap-3">
            <AuthButtons />
            <ThemeToggle />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-4">
          <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16" />
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-purple-600 via-purple-500 to-blue-400 bg-clip-text text-transparent font-parkinsans">
            Stroomp - Livestreaming Platform
          </h1>
        </div>
        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto px-4 mb-8">
          A modern livestreaming platform with real-time chat, crypto donations, and streamer dashboards
        </p>
        
        <HeroAuthButtons />
        
        <div className="mt-8">
          <Link href="/streams">
            <Button size="lg" className="text-lg px-8 py-6 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
              <Video className="w-5 h-5 mr-2" />
              Watch Live Streams
            </Button>
          </Link>
        </div>
      </div>

      <main className="container mx-auto px-4 sm:px-6 pb-12 sm:pb-8 max-w-5xl">
        {/* Project Overview */}
        <div className="text-center mb-8">
          <div className="text-4xl sm:text-5xl mb-2">🔴</div>
          <div className="font-bold text-lg sm:text-xl mb-2">Modern Livestreaming Platform</div>
          <div className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
            This platform includes everything you need for live streaming, real-time chat, 
            crypto donations, and streamer analytics.
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {/* Livestreaming */}
          <Card className="p-4 sm:p-6 bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-900/10 dark:to-indigo-900/10 border-purple-200/50 dark:border-purple-700/30">
            <div className="flex items-center gap-3 mb-3">
              <Video className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              <h3 className="font-semibold text-lg">Livestreaming</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• <strong>High-quality streaming</strong> with low latency</li>
              <li>• <strong>Stream management</strong> - Start/stop broadcasts</li>
              <li>• <strong>Viewer count</strong> - Real-time analytics</li>
              <li>• <strong>Thumbnail support</strong> - Custom stream previews</li>
            </ul>
          </Card>

          {/* Real-time Chat */}
          <Card className="p-4 sm:p-6 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/10 dark:to-cyan-900/10 border-blue-200/50 dark:border-blue-700/30">
            <div className="flex items-center gap-3 mb-3">
              <MessageCircle className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              <h3 className="font-semibold text-lg">Real-time Chat</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• <strong>Instant messaging</strong> between viewers and streamers</li>
              <li>• <strong>Chat moderation</strong> - Ban/kick users</li>
              <li>• <strong>Emojis and reactions</strong> - Enhanced engagement</li>
              <li>• <strong>Chat history</strong> - Persistent messages</li>
            </ul>
          </Card>

          {/* Crypto Donations */}
          <Card className="p-4 sm:p-6 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/10 dark:to-emerald-900/10 border-green-200/50 dark:border-green-700/30">
            <div className="flex items-center gap-3 mb-3">
              <Coins className="w-6 h-6 text-green-600 dark:text-green-400" />
              <h3 className="font-semibold text-lg">Crypto Donations</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• <strong>Multi-currency support</strong> - ETH, BTC, and more</li>
              <li>• <strong>Donation messages</strong> - Personalize your gifts</li>
              <li>• <strong>Transaction history</strong> - Track all donations</li>
              <li>• <strong>Wallet integration</strong> - MetaMask, WalletConnect</li>
            </ul>
          </Card>

          {/* User Profiles */}
          <Card className="p-4 sm:p-6 bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-900/10 dark:to-blue-900/10 border-cyan-200/50 dark:border-cyan-700/30">
            <div className="flex items-center gap-3 mb-3">
              <Users className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
              <h3 className="font-semibold text-lg">User Profiles</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• <strong>Customizable profiles</strong> - Bios, avatars, social links</li>
              <li>• <strong>Streamer verification</strong> - Verified badges</li>
              <li>• <strong>Follow system</strong> - Follow your favorite streamers</li>
              <li>• <strong>Activity feed</strong> - Recent streams and donations</li>
            </ul>
          </Card>

          {/* Streamer Dashboard */}
          <Card className="p-4 sm:p-6 bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/10 dark:to-red-900/10 border-orange-200/50 dark:border-orange-700/30">
            <div className="flex items-center gap-3 mb-3">
              <Zap className="w-6 h-6 text-orange-600 dark:text-orange-400" />
              <h3 className="font-semibold text-lg">Streamer Dashboard</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• <strong>Analytics</strong> - Viewer count, donations, stream stats</li>
              <li>• <strong>Stream history</strong> - Past broadcasts</li>
              <li>• <strong>Donation tracking</strong> - Total earnings</li>
              <li>• <strong>Chat moderation</strong> - Manage your community</li>
            </ul>
          </Card>

          {/* Technology Stack */}
          <Card className="p-4 sm:p-6 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/10 dark:to-purple-900/10 border-indigo-200/50 dark:border-indigo-700/30">
            <div className="flex items-center gap-3 mb-3">
              <Package className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              <h3 className="font-semibold text-lg">Technology Stack</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• <strong>Next.js 15</strong> - React framework with App Router</li>
              <li>• <strong>PostgreSQL</strong> - Robust relational database</li>
              <li>• <strong>Drizzle ORM</strong> - Type-safe database toolkit</li>
              <li>• <strong>Better Auth</strong> - Modern authentication</li>
            </ul>
          </Card>
        </div>

        {/* Getting Started */}
        <Card className="p-6 bg-gradient-to-r from-slate-50 to-gray-50 dark:from-slate-900/50 dark:to-gray-900/50">
          <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-yellow-500" />
            Quick Start
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-2">For Viewers</h4>
              <div className="bg-black/5 dark:bg-white/5 rounded-lg p-3 font-mono text-sm">
                <div>1. Sign up for an account</div>
                <div>2. Browse live streams</div>
                <div>3. Join chat and donate</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-2">For Streamers</h4>
              <div className="bg-black/5 dark:bg-white/5 rounded-lg p-3 font-mono text-sm">
                <div>1. Create your profile</div>
                <div>2. Set up your streaming software</div>
                <div>3. Start broadcasting</div>
              </div>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}