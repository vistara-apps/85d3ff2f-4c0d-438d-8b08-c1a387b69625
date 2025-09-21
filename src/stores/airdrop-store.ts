import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { AirdropProject, AirdropTask, UserAirdropProgress, AirdropSignal } from '@/types'

interface AirdropStore {
  projects: AirdropProject[]
  tasks: AirdropTask[]
  userProgress: UserAirdropProgress[]
  signals: AirdropSignal[]
  loading: boolean

  // Actions
  setProjects: (projects: AirdropProject[]) => void
  addProject: (project: AirdropProject) => void
  updateProject: (projectId: string, updates: Partial<AirdropProject>) => void

  setTasks: (tasks: AirdropTask[]) => void
  addTask: (task: AirdropTask) => void
  updateTask: (taskId: string, updates: Partial<AirdropTask>) => void

  setUserProgress: (progress: UserAirdropProgress[]) => void
  updateUserProgress: (userId: string, projectId: string, updates: Partial<UserAirdropProgress>) => void

  setSignals: (signals: AirdropSignal[]) => void
  addSignal: (signal: AirdropSignal) => void

  setLoading: (loading: boolean) => void

  // Computed
  getProjectTasks: (projectId: string) => AirdropTask[]
  getUserProjectProgress: (userId: string, projectId: string) => UserAirdropProgress | undefined
  getActiveSignals: () => AirdropSignal[]
}

export const useAirdropStore = create<AirdropStore>()(
  persist(
    (set, get) => ({
      projects: [],
      tasks: [],
      userProgress: [],
      signals: [],
      loading: false,

      setProjects: (projects) => set({ projects }),

      addProject: (project) => set((state) => ({
        projects: [...state.projects, project]
      })),

      updateProject: (projectId, updates) => set((state) => ({
        projects: state.projects.map(p =>
          p.projectId === projectId ? { ...p, ...updates } : p
        )
      })),

      setTasks: (tasks) => set({ tasks }),

      addTask: (task) => set((state) => ({
        tasks: [...state.tasks, task]
      })),

      updateTask: (taskId, updates) => set((state) => ({
        tasks: state.tasks.map(t =>
          t.taskId === taskId ? { ...t, ...updates } : t
        )
      })),

      setUserProgress: (userProgress) => set({ userProgress }),

      updateUserProgress: (userId, projectId, updates) => set((state) => {
        const existingIndex = state.userProgress.findIndex(
          p => p.userId === userId && p.projectId === projectId
        )

        if (existingIndex >= 0) {
          const updated = [...state.userProgress]
          updated[existingIndex] = { ...updated[existingIndex], ...updates }
          return { userProgress: updated }
        } else {
          return {
            userProgress: [...state.userProgress, {
              userId,
              projectId,
              completedTasks: [],
              lastUpdated: new Date(),
              progressPercentage: 0,
              ...updates
            }]
          }
        }
      }),

      setSignals: (signals) => set({ signals }),

      addSignal: (signal) => set((state) => ({
        signals: [signal, ...state.signals]
      })),

      setLoading: (loading) => set({ loading }),

      // Computed getters
      getProjectTasks: (projectId) => {
        return get().tasks.filter(task => task.projectId === projectId)
      },

      getUserProjectProgress: (userId, projectId) => {
        return get().userProgress.find(
          p => p.userId === userId && p.projectId === projectId
        )
      },

      getActiveSignals: () => {
        return get().signals.filter(signal => {
          // Consider signals active for 7 days
          const sevenDaysAgo = new Date()
          sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)
          return signal.createdAt >= sevenDaysAgo
        })
      }
    }),
    {
      name: 'airdrop-hunter-data',
      partialize: (state) => ({
        projects: state.projects,
        tasks: state.tasks,
        userProgress: state.userProgress,
        signals: state.signals
      })
    }
  )
)

