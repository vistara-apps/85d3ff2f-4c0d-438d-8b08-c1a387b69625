import { AirdropProject, AirdropTask, AirdropSignal } from '@/types'
import { useAirdropStore } from '@/stores/airdrop-store'

export const mockProjects: AirdropProject[] = [
  {
    projectId: 'defi-protocol-1',
    projectName: 'DeFi Yield Protocol',
    description: 'A decentralized yield farming protocol on Base network',
    startDate: new Date('2024-01-01'),
    endDate: new Date('2024-03-31'),
    eligibilityCriteria: [
      'Hold minimum 100 YIELD tokens',
      'Complete 3 yield farming transactions',
      'Follow on Farcaster and like 2 posts'
    ],
    status: 'active',
    estimatedValue: '$50-100',
    probability: 85
  },
  {
    projectId: 'nft-marketplace-1',
    projectName: 'Base NFT Marketplace',
    description: 'The premier NFT marketplace on Base network',
    startDate: new Date('2024-01-15'),
    endDate: new Date('2024-04-15'),
    eligibilityCriteria: [
      'Purchase at least 1 NFT',
      'List an NFT for sale',
      'Follow the project on social media'
    ],
    status: 'active',
    estimatedValue: '$25-75',
    probability: 72
  },
  {
    projectId: 'gaming-protocol-1',
    projectName: 'Base Gaming Hub',
    description: 'Play-to-earn gaming protocol with NFT rewards',
    startDate: new Date('2024-02-01'),
    endDate: new Date('2024-05-01'),
    eligibilityCriteria: [
      'Complete 5 game sessions',
      'Own at least 1 gaming NFT',
      'Share gameplay on social media'
    ],
    status: 'upcoming',
    estimatedValue: '$30-80',
    probability: 68
  }
]

export const mockTasks: AirdropTask[] = [
  // DeFi Protocol tasks
  {
    taskId: 'defi-1',
    projectId: 'defi-protocol-1',
    taskDescription: 'Acquire minimum 100 YIELD tokens',
    taskType: 'transaction',
    status: 'pending',
    requiredAction: 'Purchase or farm YIELD tokens on the platform',
    verificationMethod: 'Smart contract balance check'
  },
  {
    taskId: 'defi-2',
    projectId: 'defi-protocol-1',
    taskDescription: 'Complete 3 yield farming transactions',
    taskType: 'transaction',
    status: 'pending',
    requiredAction: 'Deposit tokens into farming pools 3 times',
    verificationMethod: 'Transaction history analysis'
  },
  {
    taskId: 'defi-3',
    projectId: 'defi-protocol-1',
    taskDescription: 'Follow on Farcaster and engage with content',
    taskType: 'social',
    status: 'pending',
    requiredAction: 'Follow @defiyield and like 2 recent posts',
    verificationMethod: 'Farcaster API check'
  },

  // NFT Marketplace tasks
  {
    taskId: 'nft-1',
    projectId: 'nft-marketplace-1',
    taskDescription: 'Purchase at least 1 NFT from the marketplace',
    taskType: 'transaction',
    status: 'pending',
    requiredAction: 'Buy any NFT listed on the platform',
    verificationMethod: 'NFT ownership verification'
  },
  {
    taskId: 'nft-2',
    projectId: 'nft-marketplace-1',
    taskDescription: 'List an NFT for sale',
    taskType: 'transaction',
    status: 'pending',
    requiredAction: 'List any NFT you own on the marketplace',
    verificationMethod: 'Marketplace contract interaction'
  },
  {
    taskId: 'nft-3',
    projectId: 'nft-marketplace-1',
    taskDescription: 'Follow project social accounts',
    taskType: 'social',
    status: 'pending',
    requiredAction: 'Follow @basenft on Farcaster and Twitter',
    verificationMethod: 'Social media verification'
  },

  // Gaming Protocol tasks
  {
    taskId: 'game-1',
    projectId: 'gaming-protocol-1',
    taskDescription: 'Complete 5 game sessions',
    taskType: 'transaction',
    status: 'pending',
    requiredAction: 'Play the game 5 times and record scores',
    verificationMethod: 'Game contract interactions'
  },
  {
    taskId: 'game-2',
    projectId: 'gaming-protocol-1',
    taskDescription: 'Acquire a gaming NFT',
    taskType: 'nft',
    status: 'pending',
    requiredAction: 'Purchase or mint a gaming NFT',
    verificationMethod: 'NFT ownership check'
  },
  {
    taskId: 'game-3',
    projectId: 'gaming-protocol-1',
    taskDescription: 'Share gameplay on social media',
    taskType: 'social',
    status: 'pending',
    requiredAction: 'Post about your gameplay experience',
    verificationMethod: 'Social media monitoring'
  }
]

export const mockSignals: AirdropSignal[] = [
  {
    signalId: 'signal-1',
    projectId: 'defi-protocol-1',
    signalType: 'high_probability',
    confidence: 85,
    description: 'High TVL growth and active community engagement indicate strong airdrop potential',
    createdAt: new Date()
  },
  {
    signalId: 'signal-2',
    projectId: 'nft-marketplace-1',
    signalType: 'trending',
    confidence: 72,
    description: 'Rapid user adoption and social media buzz suggest upcoming rewards program',
    createdAt: new Date(Date.now() - 86400000) // 1 day ago
  },
  {
    signalId: 'signal-3',
    projectId: 'gaming-protocol-1',
    signalType: 'early_access',
    confidence: 68,
    description: 'Early stage project with promising tokenomics and engaged community',
    createdAt: new Date(Date.now() - 172800000) // 2 days ago
  }
]

export function initializeMockData() {
  const store = useAirdropStore.getState()

  if (store.projects.length === 0) {
    store.setProjects(mockProjects)
  }

  if (store.tasks.length === 0) {
    store.setTasks(mockTasks)
  }

  if (store.signals.length === 0) {
    store.setSignals(mockSignals)
  }
}

