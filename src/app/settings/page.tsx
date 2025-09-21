"use client"

import { AppShell } from '@/components/app-shell'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { useWallet } from '@/hooks/use-wallet'
import { useUserStore } from '@/stores/user-store'
import { ArrowLeft, Bell, CreditCard, User, Crown } from 'lucide-react'
import Link from 'next/link'

export default function SettingsPage() {
  const { isConnected, disconnect } = useWallet()
  const { user, updateNotificationPreferences, updateSubscriptionStatus } = useUserStore()

  if (!isConnected || !user) {
    return (
      <AppShell>
        <div className="text-center py-8">
          <p>Please connect your wallet to access settings.</p>
          <Link href="/" className="text-primary hover:underline">
            Go back home
          </Link>
        </div>
      </AppShell>
    )
  }

  const handleNotificationChange = (key: keyof typeof user.notificationPreferences, value: boolean) => {
    updateNotificationPreferences({ [key]: value })
  }

  const handleUpgrade = () => {
    updateSubscriptionStatus('pro')
    // In production, this would integrate with payment processor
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
          <h1 className="text-2xl font-bold">Settings</h1>
        </div>

        {/* Profile */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Profile
            </CardTitle>
            <CardDescription>
              Your account information
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium">Wallet Address</label>
              <p className="text-sm text-muted-foreground font-mono">
                {user.walletAddress}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium">Subscription Status</label>
              <div className="flex items-center gap-2 mt-1">
                <span className={`text-sm px-2 py-1 rounded ${
                  user.subscriptionStatus === 'pro'
                    ? 'bg-accent text-accent-foreground'
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {user.subscriptionStatus === 'pro' ? 'Pro' : 'Free'}
                </span>
                {user.subscriptionStatus === 'pro' && (
                  <Crown className="h-4 w-4 text-yellow-500" />
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Notifications
            </CardTitle>
            <CardDescription>
              Manage your notification preferences
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {Object.entries(user.notificationPreferences).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium capitalize">
                    {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                  </label>
                  <p className="text-xs text-muted-foreground">
                    {key === 'email' && 'Receive email notifications'}
                    {key === 'push' && 'Receive push notifications in wallet'}
                    {key === 'airdropSignals' && 'Get notified about new airdrop signals'}
                    {key === 'taskReminders' && 'Reminders for incomplete tasks'}
                  </p>
                </div>
                <Button
                  variant={value ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleNotificationChange(key as keyof typeof user.notificationPreferences, !value)}
                >
                  {value ? 'On' : 'Off'}
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Subscription */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Subscription
            </CardTitle>
            <CardDescription>
              Manage your subscription plan
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {user.subscriptionStatus === 'free' ? (
              <div className="space-y-4">
                <div className="p-4 border rounded-lg">
                  <h3 className="font-medium mb-2">Free Plan</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Basic airdrop signals</li>
                    <li>• Eligibility tracking</li>
                    <li>• Limited dashboard features</li>
                  </ul>
                </div>

                <div className="p-4 border rounded-lg bg-accent/50">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium">Pro Plan - $5/month</h3>
                    <Crown className="h-4 w-4 text-yellow-500" />
                  </div>
                  <ul className="text-sm text-muted-foreground space-y-1 mb-4">
                    <li>• Real-time airdrop alerts</li>
                    <li>• Advanced signals & analytics</li>
                    <li>• Gas fee optimization</li>
                    <li>• Priority support</li>
                    <li>• Unlimited dashboard features</li>
                  </ul>
                  <Button onClick={handleUpgrade} className="w-full">
                    Upgrade to Pro
                  </Button>
                </div>
              </div>
            ) : (
              <div className="p-4 border rounded-lg bg-accent/50">
                <div className="flex items-center gap-2 mb-2">
                  <Crown className="h-5 w-5 text-yellow-500" />
                  <h3 className="font-medium">Pro Plan Active</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  You have access to all premium features. Thank you for your support!
                </p>
                <Button variant="outline" className="w-full">
                  Manage Subscription
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className="border-destructive/50">
          <CardHeader>
            <CardTitle className="text-destructive">Danger Zone</CardTitle>
            <CardDescription>
              Irreversible actions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              variant="destructive"
              onClick={disconnect}
              className="w-full"
            >
              Disconnect Wallet
            </Button>
          </CardContent>
        </Card>

        {/* Pro Features Alert */}
        {user.subscriptionStatus === 'free' && (
          <Alert>
            <Crown className="h-4 w-4" />
            <AlertDescription>
              Upgrade to Pro to unlock advanced features like real-time alerts,
              gas optimization, and priority support.
            </AlertDescription>
          </Alert>
        )}
      </div>
    </AppShell>
  )
}

