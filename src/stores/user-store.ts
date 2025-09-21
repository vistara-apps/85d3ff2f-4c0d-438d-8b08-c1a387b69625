import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { User, NotificationPreferences } from '@/types'

interface UserStore {
  user: User | null
  isConnected: boolean
  setUser: (user: User) => void
  updateNotificationPreferences: (preferences: Partial<NotificationPreferences>) => void
  updateSubscriptionStatus: (status: 'free' | 'pro') => void
  connectWallet: (address: string) => void
  disconnectWallet: () => void
}

export const useUserStore = create<UserStore>()(
  persist(
    (set, get) => ({
      user: null,
      isConnected: false,

      setUser: (user) => set({ user, isConnected: true }),

      updateNotificationPreferences: (preferences) => {
        const currentUser = get().user
        if (currentUser) {
          set({
            user: {
              ...currentUser,
              notificationPreferences: {
                ...currentUser.notificationPreferences,
                ...preferences
              }
            }
          })
        }
      },

      updateSubscriptionStatus: (status) => {
        const currentUser = get().user
        if (currentUser) {
          set({
            user: {
              ...currentUser,
              subscriptionStatus: status
            }
          })
        }
      },

      connectWallet: (address) => {
        const existingUser = get().user
        if (existingUser) {
          set({
            user: { ...existingUser, walletAddress: address },
            isConnected: true
          })
        } else {
          // Create new user
          const newUser: User = {
            userId: `user_${Date.now()}`,
            walletAddress: address,
            notificationPreferences: {
              email: true,
              push: true,
              airdropSignals: true,
              taskReminders: true
            },
            subscriptionStatus: 'free'
          }
          set({ user: newUser, isConnected: true })
        }
      },

      disconnectWallet: () => set({ user: null, isConnected: false })
    }),
    {
      name: 'airdrop-hunter-user'
    }
  )
)

