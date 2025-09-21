"use client"

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { useWallet } from '@/hooks/use-wallet'
import { useAirdropStore } from '@/stores/airdrop-store'
import { CheckCircle, Circle, Wallet, ExternalLink } from 'lucide-react'

export default function FramePage() {
  const searchParams = useSearchParams()
  const projectId = searchParams.get('project')
  const { isConnected, connect, connecting } = useWallet()
  const { projects, getProjectTasks, getUserProjectProgress, updateUserProgress } = useAirdropStore()
  const [completingTask, setCompletingTask] = useState<string | null>(null)

  const project = projects.find(p => p.projectId === projectId || p.projectId === 'defi-protocol-1') // Default to first project
  const projectTasks = project ? getProjectTasks(project.projectId) : []
  const userProgress = project ? getUserProjectProgress('current_user', project.projectId) : undefined

  const completedTasks = userProgress?.completedTasks || []
  const progressPercentage = projectTasks.length > 0
    ? (completedTasks.length / projectTasks.length) * 100
    : 0

  const handleCompleteTask = async (taskId: string) => {
    if (!userProgress || !project) return

    setCompletingTask(taskId)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    const newCompletedTasks = [...completedTasks, taskId]
    const newProgress = (newCompletedTasks.length / projectTasks.length) * 100

    updateUserProgress('current_user', project.projectId, {
      completedTasks: newCompletedTasks,
      progressPercentage: newProgress,
      lastUpdated: new Date()
    })

    setCompletingTask(null)
  }

  // Farcaster Frame metadata
  useEffect(() => {
    // This would be set in the page metadata for Farcaster frames
    console.log('Farcaster Frame loaded for project:', projectId)
  }, [projectId])

  if (!project) {
    return (
      <div className="min-h-screen bg-background p-4 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="text-center py-8">
            <p className="text-muted-foreground">Airdrop not found</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-md mx-auto space-y-4">
        {/* Header */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">🚀 Airdrop Hunter</CardTitle>
            <CardDescription className="text-sm">
              Check your eligibility for {project.projectName}
            </CardDescription>
          </CardHeader>
        </Card>

        {/* Wallet Connection */}
        {!isConnected && (
          <Card>
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground mb-3">
                Connect your wallet to check eligibility
              </p>
              <Button
                onClick={connect}
                disabled={connecting}
                className="w-full"
                size="sm"
              >
                <Wallet className="mr-2 h-4 w-4" />
                {connecting ? 'Connecting...' : 'Connect Wallet'}
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Progress */}
        {isConnected && (
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Progress</span>
                <span className="text-sm text-muted-foreground">
                  {completedTasks.length}/{projectTasks.length}
                </span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {Math.round(progressPercentage)}% complete
              </p>
            </CardContent>
          </Card>
        )}

        {/* Tasks */}
        {isConnected && (
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Eligibility Tasks</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {projectTasks.slice(0, 3).map((task) => {
                const isCompleted = completedTasks.includes(task.taskId)
                const isCompleting = completingTask === task.taskId

                return (
                  <div
                    key={task.taskId}
                    className={`flex items-start gap-2 p-3 border rounded-lg ${
                      isCompleted ? 'bg-green-50 border-green-200' : 'bg-background'
                    }`}
                  >
                    <div className="mt-0.5">
                      {isCompleted ? (
                        <CheckCircle className="h-4 w-4 text-green-500" />
                      ) : (
                        <Circle className="h-4 w-4 text-muted-foreground" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium leading-tight">
                        {task.taskDescription}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {task.taskType}
                      </p>
                    </div>

                    {!isCompleted && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleCompleteTask(task.taskId)}
                        disabled={isCompleting}
                        className="text-xs px-2 py-1 h-7"
                      >
                        {isCompleting ? '...' : 'Done'}
                      </Button>
                    )}
                  </div>
                )
              })}
            </CardContent>
          </Card>
        )}

        {/* Completion Message */}
        {isConnected && progressPercentage === 100 && (
          <Alert>
            <CheckCircle className="h-4 w-4" />
            <AlertDescription className="text-sm">
              🎉 You're eligible for this airdrop!
            </AlertDescription>
          </Alert>
        )}

        {/* Open Full App */}
        <Card>
          <CardContent className="p-4">
            <Button className="w-full" size="sm">
              <ExternalLink className="mr-2 h-4 w-4" />
              Open Full App
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

