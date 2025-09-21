// Mock API utilities for Base Network and other integrations
// In production, these would connect to real APIs

export async function getBaseTransactionHistory(address: string) {
  // Mock Base network transaction history
  // In production: Use Base RPC or indexer
  return [
    {
      hash: '0x123...',
      from: address,
      to: '0x456...',
      value: '0.1',
      timestamp: Date.now() - 86400000,
      contractAddress: '0x789...'
    }
  ]
}

export async function getGasPrice() {
  // Mock gas price data
  // In production: Use Base network gas estimation
  return {
    fast: 20,
    standard: 15,
    slow: 10
  }
}

export async function checkNFTOwnership(address: string, contractAddress: string) {
  // Mock NFT ownership check
  // In production: Use OpenSea API or direct contract calls
  return Math.random() > 0.5 // Random for demo
}

export async function getFarcasterActivity(fid: number) {
  // Mock Farcaster activity
  // In production: Use Farcaster Hub API
  return {
    casts: 42,
    likes: 156,
    follows: 89
  }
}

export async function getAirdropSignals() {
  // Mock airdrop signals
  return [
    {
      projectId: 'project1',
      projectName: 'DeFi Protocol',
      probability: 85,
      description: 'High probability airdrop based on TVL growth and community engagement',
      estimatedValue: '$50-100'
    },
    {
      projectId: 'project2',
      projectName: 'NFT Marketplace',
      probability: 72,
      description: 'Early stage project with strong social metrics',
      estimatedValue: '$25-75'
    }
  ]
}

export async function getTrendingAirdrops() {
  // Mock trending airdrops
  return [
    {
      projectId: 'trending1',
      projectName: 'Layer 2 DEX',
      status: 'active',
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      eligibilityCriteria: [
        'Hold minimum 100 tokens',
        'Complete 3 transactions',
        'Follow on social media'
      ]
    }
  ]
}

