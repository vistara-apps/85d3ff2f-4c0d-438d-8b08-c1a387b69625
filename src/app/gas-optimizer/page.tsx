"use client"

import { useEffect, useState } from 'react'
import { AppShell } from '@/components/app-shell'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Progress } from '@/components/ui/progress'
import { useWallet } from '@/hooks/use-wallet'
import { useUserStore } from '@/stores/user-store'
import { getGasPrice } from '@/utils/api'
import { ArrowLeft, Zap, TrendingDown, Clock, DollarSign, Crown } from 'lucide-react'
import Link from 'next/link'

interface GasData {
  fast: number
  standard: number
  slow: number
}

export default function GasOptimizerPage() {
  const { isConnected } = useWallet()
  const { user } = useUserStore()
  const [gasData, setGasData] = useState<GasData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchGasData = async () => {
      try {
        const data = await getGasPrice()
        setGasData(data)
      } catch (error) {
        console.error('Failed to fetch gas data:', error)
      } finally {
        setLoading(false)
      }
    }

    if (isConnected) {
      fetchGasData()
      // Refresh gas data every 30 seconds
      const interval = setInterval(fetchGasData, 30000)
      return () => clearInterval(interval)
    }
  }, [isConnected])

  if (!isConnected) {
    return (
      <AppShell>
        <div className="text-center py-8">
          <p>Please connect your wallet to access gas optimization.</p>
          <Link href="/" className="text-primary hover:underline">
            Go back home
          </Link>
        </div>
      </AppShell>
    )
  }

  if (user?.subscriptionStatus !== 'pro') {
    return (
      <AppShell>
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
            </Link>
            <h1 className="text-2xl font-bold">Gas Fee Optimizer</h1>
          </div>

          <Card>
            <CardContent className="text-center py-12">
              <Crown className="h-12 w-12 mx-auto mb-4 text-yellow-500" />
              <h2 className="text-xl font-semibold mb-2">Pro Feature</h2>
              <p className="text-muted-foreground mb-6">
                Gas fee optimization is available with a Pro subscription.
              </p>
              <Link href="/settings">
                <Button>Upgrade to Pro</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </AppShell>
    )
  }

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </Link>
          <div className="flex-1">
            <h1 className="text-2xl font-bold">Gas Fee Optimizer</h1>
            <p className="text-muted-foreground">
              Save on transaction costs with smart timing
            </p>
          </div>
        </div>

        {/* Current Gas Prices */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5" />
              Current Gas Prices
            </CardTitle>
            <CardDescription>
              Live gas prices on Base network (Gwei)
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-4">
                <p>Loading gas data...</p>
              </div>
            ) : gasData ? (
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-red-500 mb-1">
                    {gasData.fast}
                  </div>
                  <div className="text-sm text-muted-foreground">Fast</div>
                  <div className="text-xs text-muted-foreground">&lt; 30s</div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-yellow-500 mb-1">
                    {gasData.standard}
                  </div>
                  <div className="text-sm text-muted-foreground">Standard</div>
                  <div className="text-xs text-muted-foreground">~ 3min</div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-green-500 mb-1">
                    {gasData.slow}
                  </div>
                  <div className="text-sm text-muted-foreground">Slow</div>
                  <div className="text-xs text-muted-foreground">&gt; 10min</div>
                </div>
              </div>
            ) : (
              <div className="text-center py-4">
                <p>Failed to load gas data</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Optimization Recommendations */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingDown className="h-5 w-5" />
              Optimization Recommendations
            </CardTitle>
            <CardDescription>
              Best times to execute transactions for maximum savings
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert>
              <Clock className="h-4 w-4" />
              <AlertDescription>
                <strong>Optimal Time:</strong> Next 2 hours - Save up to 35% on gas fees
              </AlertDescription>
            </Alert>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <div>
                    <p className="font-medium">Low Activity Period</p>
                    <p className="text-sm text-muted-foreground">2:00 AM - 6:00 AM UTC</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-green-500">35% savings</p>
                  <p className="text-xs text-muted-foreground">vs peak hours</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div>
                    <p className="font-medium">Moderate Activity</p>
                    <p className="text-sm text-muted-foreground">Current time</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-yellow-500">15% savings</p>
                  <p className="text-xs text-muted-foreground">vs peak hours</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div>
                    <p className="font-medium">Peak Hours</p>
                    <p className="text-sm text-muted-foreground">Avoid 12:00 PM - 8:00 PM UTC</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-red-500">0% savings</p>
                  <p className="text-xs text-muted-foreground">highest fees</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Cost Calculator */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Cost Calculator
            </CardTitle>
            <CardDescription>
              Estimate savings for your transactions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 border rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">Current Cost</p>
                  <p className="text-xl font-bold">$12.50</p>
                </div>
                <div className="p-4 border rounded-lg bg-green-50">
                  <p className="text-sm text-muted-foreground mb-1">Optimized Cost</p>
                  <p className="text-xl font-bold text-green-600">$8.13</p>
                </div>
              </div>

              <div className="p-4 bg-accent/50 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Total Savings</span>
                  <span className="text-lg font-bold text-green-600">$4.37 (35%)</span>
                </div>
              </div>

              <Button className="w-full">
                Schedule Optimized Transaction
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Weekly Gas Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Gas Trends</CardTitle>
            <CardDescription>
              Historical gas price patterns to plan your transactions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Monday</span>
                <Progress value={65} className="w-32 h-2" />
                <span className="text-sm font-medium">65 Gwei</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Tuesday</span>
                <Progress value={45} className="w-32 h-2" />
                <span className="text-sm font-medium">45 Gwei</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Wednesday</span>
                <Progress value={80} className="w-32 h-2" />
                <span className="text-sm font-medium">80 Gwei</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Thursday</span>
                <Progress value={55} className="w-32 h-2" />
                <span className="text-sm font-medium">55 Gwei</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Friday</span>
                <Progress value={90} className="w-32 h-2" />
                <span className="text-sm font-medium">90 Gwei</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  )
}

