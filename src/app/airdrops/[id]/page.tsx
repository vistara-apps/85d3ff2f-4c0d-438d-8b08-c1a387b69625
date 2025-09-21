"use client"

import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { AppShell } from '@/components/app-shell'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { useWallet } from '@/hooks/use-wallet'
import { useAirdropStore } from '@/stores/airdrop-store'
import { CheckCircle, Circle, ArrowLeft, Calendar, DollarSign, TrendingUp } from 'lucide-react'
import Link from 'next/link'

export default function AirdropDetailPage() {
  const params = useParams()
  const projectId = params.id as string
  const { isConnected } = useWallet()
  const { projects, tasks, getProjectTasks, getUserProjectProgress, updateUserProgress } = useAirdropStore()
  const [completingTask, setCompletingTask] = useState<string | null>(null)

  const project = projects.find(p => p.projectId === projectId)
  const projectTasks = getProjectTasks(projectId)
  const userProgress = getUserProjectProgress('current_user', projectId)

  const completedTasks = userProgress?.completedTasks || []
  const progressPercentage = projectTasks.length > 0
    ? (completedTasks.length / projectTasks.length) * 100
    : 0

  const handleCompleteTask = async (taskId: string) => {
    if (!userProgress) return

    setCompletingTask(taskId)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    const newCompletedTasks = [...completedTasks, taskId]
    const newProgress = (newCompletedTasks.length / projectTasks.length) * 100

    updateUserProgress('current_user', projectId, {
      completedTasks: newCompletedTasks,
      progressPercentage: newProgress,
      lastUpdated: new Date()
    })

    setCompletingTask(null)
  }

  if (!isConnected) {
    return (
      <AppShell>
        <div className="text-center py-8">
          <p>Please connect your wallet to view airdrop details.</p>
        </div>
      </AppShell>
    )
  }

  if (!project) {
    return (
      <AppShell>
        <div className="text-center py-8">
          <p>Airdrop not found.</p>
          <Link href="/" className="text-primary hover:underline">
            Go back home
          </Link>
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
            <h1 className="text-2xl font-bold">{project.projectName}</h1>
            <p className="text-muted-foreground">{project.description}</p>
          </div>
        </div>

        {/* Project Stats */}
        <div className="grid grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <Calendar className="h-5 w-5 mx-auto mb-2 text-muted-foreground" />
              <p className="text-sm font-medium">Ends</p>
              <p className="text-xs text-muted-foreground">
                {project.endDate.toLocaleDateString()}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <DollarSign className="h-5 w-5 mx-auto mb-2 text-muted-foreground" />
              <p className="text-sm font-medium">Value</p>
              <p className="text-xs text-muted-foreground">
                {project.estimatedValue || 'TBD'}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <TrendingUp className="h-5 w-5 mx-auto mb-2 text-muted-foreground" />
              <p className="text-sm font-medium">Probability</p>
              <p className="text-xs text-muted-foreground">
                {project.probability || 0}%
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Progress */}
        <Card>
          <CardHeader>
            <CardTitle>Your Progress</CardTitle>
            <CardDescription>
              {completedTasks.length} of {projectTasks.length} tasks completed
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Progress value={progressPercentage} className="h-3" />
            <p className="text-sm text-muted-foreground mt-2">
              {Math.round(progressPercentage)}% complete
            </p>
          </CardContent>
        </Card>

        {/* Eligibility Checklist */}
        <Card>
          <CardHeader>
            <CardTitle>Eligibility Checklist</CardTitle>
            <CardDescription>
              Complete these tasks to qualify for the airdrop
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {projectTasks.map((task) => {
              const isCompleted = completedTasks.includes(task.taskId)
              const isCompleting = completingTask === task.taskId

              return (
                <div
                  key={task.taskId}
                  className={`flex items-start gap-3 p-4 border rounded-lg ${
                    isCompleted ? 'bg-green-50 border-green-200' : 'bg-background'
                  }`}
                >
                  <div className="mt-0.5">
                    {isCompleted ? (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    ) : (
                      <Circle className="h-5 w-5 text-muted-foreground" />
                    )}
                  </div>

                  <div className="flex-1">
                    <h3 className="font-medium">{task.taskDescription}</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Type: {task.taskType}
                    </p>
                    {task.requiredAction && (
                      <p className="text-sm text-muted-foreground mt-1">
                        Action: {task.requiredAction}
                      </p>
                    )}
                  </div>

                  {!isCompleted && (
                    <Button
                      size="sm"
                      onClick={() => handleCompleteTask(task.taskId)}
                      disabled={isCompleting}
                    >
                      {isCompleting ? 'Completing...' : 'Complete'}
                    </Button>
                  )}
                </div>
              )
            })}
          </CardContent>
        </Card>

        {/* Completion Alert */}
        {progressPercentage === 100 && (
          <Alert>
            <CheckCircle className="h-4 w-4" />
            <AlertDescription>
              Congratulations! You've completed all eligibility requirements for this airdrop.
              Keep an eye on your wallet for the airdrop distribution.
            </AlertDescription>
          </Alert>
        )}

        {/* Gas Optimization */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Gas Fee Optimization
            </CardTitle>
            <CardDescription>
              Save on transaction costs when completing tasks
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center p-4">
              <p className="text-lg font-semibold text-green-500 mb-2">
                Save up to 35% on gas fees
              </p>
              <p className="text-sm text-muted-foreground mb-4">
                Optimal transaction time: Next 3 hours
              </p>
              <Button className="w-full">
                Get Gas Optimization Tips
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  )
}

