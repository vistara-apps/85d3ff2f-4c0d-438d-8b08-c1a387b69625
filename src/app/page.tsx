"use client"

import { useEffect } from 'react'
import { AppShell } from '@/components/app-shell'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Progress } from '@/components/ui/progress'
import { LinkButton } from '@/components/ui/link-button'
import { useWallet } from '@/hooks/use-wallet'
import { useUserStore } from '@/stores/user-store'
import { useAirdropStore } from '@/stores/airdrop-store'
import { initializeMockData } from '@/utils/mock-data'
import { TrendingUp, Zap, CheckCircle, AlertTriangle, Wallet, Bell } from 'lucide-react'

export default function HomePage() {
  const { isConnected, connect, connecting, error } = useWallet()
  const { user } = useUserStore()
  const { projects, signals, getActiveSignals } = useAirdropStore()

  const activeSignals = getActiveSignals()

  useEffect(() => {
    // Initialize mock data
    initializeMockData()
  }, [])

  useEffect(() => {
    // Load user-specific data when connected
    if (isConnected) {
      // In production, fetch real data based on user
      console.log('Loading user airdrop data...')
    }
  }, [isConnected])

  if (!isConnected) {
    return (
      <AppShell>
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-4">Welcome to Airdrop Hunter</h1>
            <p className="text-muted-foreground mb-6">
              Uncover and conquer the next crypto airdrop. Connect your wallet to get started.
            </p>
          </div>

          {error && (
            <Alert variant="destructive" className="mb-6">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <Button
            onClick={connect}
            disabled={connecting}
            size="lg"
            className="w-full max-w-xs"
          >
            <Wallet className="mr-2 h-4 w-4" />
            {connecting ? 'Connecting...' : 'Connect Wallet'}
          </Button>

          <div className="mt-8 text-sm text-muted-foreground">
            <p>Free tier includes basic signals and tracking</p>
            <p>Pro tier: $5/month for advanced features</p>
          </div>
        </div>
      </AppShell>
    )
  }

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Airdrop Hunter</h1>
            <p className="text-muted-foreground">
              Welcome back, {user?.walletAddress?.slice(0, 6)}...{user?.walletAddress?.slice(-4)}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/settings">
              <Button variant="outline" size="sm">
                <Bell className="h-4 w-4" />
              </Button>
            </Link>
            <div className="text-xs bg-accent px-2 py-1 rounded">
              {user?.subscriptionStatus === 'pro' ? 'PRO' : 'FREE'}
            </div>
          </div>
        </div>

        {/* Active Signals */}
        {activeSignals.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Active Signals
              </CardTitle>
              <CardDescription>
                High-probability airdrop opportunities
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {activeSignals.slice(0, 3).map((signal) => (
                <div key={signal.signalId} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{signal.description}</p>
                    <p className="text-sm text-muted-foreground">
                      Confidence: {signal.confidence}%
                    </p>
                  </div>
                  <LinkButton href={`/airdrops/${signal.projectId}`} size="sm">
                    View
                  </LinkButton>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <div>
                  <p className="text-2xl font-bold">3</p>
                  <p className="text-sm text-muted-foreground">Active Airdrops</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-yellow-500" />
                <div>
                  <p className="text-2xl font-bold">$127</p>
                  <p className="text-sm text-muted-foreground">Potential Value</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Trending Airdrops */}
        <Card>
          <CardHeader>
            <CardTitle>Trending Airdrops</CardTitle>
            <CardDescription>
              Popular campaigns you might be eligible for
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {projects.slice(0, 3).map((project) => (
              <div key={project.projectId} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium">{project.projectName}</h3>
                  <span className="text-xs bg-accent px-2 py-1 rounded">
                    {project.status}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  {project.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex-1 mr-4">
                    <Progress value={65} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-1">
                      65% complete
                    </p>
                  </div>
                  <LinkButton href={`/airdrops/${project.projectId}`} size="sm">
                    Track
                  </LinkButton>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Gas Optimizer */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5" />
              Gas Fee Optimizer
            </CardTitle>
            <CardDescription>
              Save on transaction costs with smart timing
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center p-4">
              <p className="text-2xl font-bold text-green-500 mb-2">23% Savings</p>
              <p className="text-sm text-muted-foreground mb-4">
                Optimal time: Next 2 hours
              </p>
              <Link href="/gas-optimizer">
                <Button className="w-full">
                  Optimize Gas Fees
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Upgrade Prompt */}
        {user?.subscriptionStatus === 'free' && (
          <Alert>
            <TrendingUp className="h-4 w-4" />
            <AlertDescription>
              Upgrade to Pro for real-time alerts, advanced signals, and priority support.
              <Button variant="link" className="p-0 ml-2 h-auto">
                Upgrade Now
              </Button>
            </AlertDescription>
          </Alert>
        )}
      </div>
    </AppShell>
  )
}
