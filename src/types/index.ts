export interface User {
  userId: string
  walletAddress: string
  notificationPreferences: NotificationPreferences
  subscriptionStatus: 'free' | 'pro'
}

export interface NotificationPreferences {
  email: boolean
  push: boolean
  airdropSignals: boolean
  taskReminders: boolean
}

export interface AirdropProject {
  projectId: string
  projectName: string
  description: string
  startDate: Date
  endDate: Date
  eligibilityCriteria: string[]
  status: 'upcoming' | 'active' | 'ended'
  estimatedValue?: string
  probability?: number
}

export interface AirdropTask {
  taskId: string
  projectId: string
  taskDescription: string
  taskType: 'transaction' | 'social' | 'nft' | 'other'
  status: 'pending' | 'completed' | 'failed'
  requiredAction?: string
  verificationMethod?: string
}

export interface UserAirdropProgress {
  userId: string
  projectId: string
  completedTasks: string[]
  lastUpdated: Date
  progressPercentage: number
}

export interface GasOptimization {
  currentGasPrice: number
  recommendedTime: Date
  savingsPercentage: number
  estimatedCost: number
}

export interface AirdropSignal {
  signalId: string
  projectId: string
  signalType: 'high_probability' | 'trending' | 'early_access'
  confidence: number
  description: string
  createdAt: Date
}

