"use client"

import { useState, useEffect } from 'react'
import { useUserStore } from '@/stores/user-store'

declare global {
  interface Window {
    ethereum?: any
  }
}

export function useWallet() {
  const { user, isConnected, connectWallet, disconnectWallet } = useUserStore()
  const [connecting, setConnecting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const connect = async () => {
    if (!window.ethereum) {
      setError('Please install a Web3 wallet like MetaMask or Coinbase Wallet')
      return
    }

    try {
      setConnecting(true)
      setError(null)

      // Request account access
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts'
      })

      if (accounts && accounts[0]) {
        connectWallet(accounts[0])
      }
    } catch (err: any) {
      setError(err.message || 'Failed to connect wallet')
    } finally {
      setConnecting(false)
    }
  }

  const disconnect = () => {
    disconnectWallet()
  }

  // Listen for account changes
  useEffect(() => {
    if (window.ethereum) {
      const handleAccountsChanged = (accounts: string[]) => {
        if (accounts.length === 0) {
          disconnect()
        } else if (accounts[0] !== user?.walletAddress) {
          connectWallet(accounts[0])
        }
      }

      window.ethereum.on('accountsChanged', handleAccountsChanged)

      return () => {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged)
      }
    }
  }, [user?.walletAddress])

  return {
    address: user?.walletAddress,
    isConnected,
    connecting,
    error,
    connect,
    disconnect
  }
}

