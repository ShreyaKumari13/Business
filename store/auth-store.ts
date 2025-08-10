import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, UserType } from '@/types'
import { getCurrentUser, STATIC_USERS } from '@/lib/static-data'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  selectedUserType: UserType | null
  
  // Actions
  setUser: (user: User) => void
  setUserType: (userType: UserType) => void
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  register: (userData: RegisterData) => Promise<void>
}

interface RegisterData {
  email: string
  password: string
  firstName: string
  lastName: string
  userType: UserType
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      selectedUserType: null,

      setUser: (user) => set({ user, isAuthenticated: true }),
      
      setUserType: (userType) => set({ selectedUserType: userType }),

      login: async (email, password) => {
        set({ isLoading: true })
        try {
          // Simulate API call
          await new Promise(resolve => setTimeout(resolve, 1000))

          // Find user from static data or use default
          const staticUser = STATIC_USERS.find(user => user.email === email) || getCurrentUser()

          // Convert static user to app user format
          const mockUser: User = {
            id: staticUser.id,
            email: staticUser.email,
            firstName: staticUser.name.split(' ')[0],
            lastName: staticUser.name.split(' ')[1] || '',
            userType: staticUser.type as UserType,
            createdAt: staticUser.createdAt,
            updatedAt: new Date(),
          }

          set({ user: mockUser, isAuthenticated: true, isLoading: false })
        } catch (error) {
          set({ isLoading: false })
          throw error
        }
      },

      register: async (userData) => {
        set({ isLoading: true })
        try {
          // Simulate API call
          await new Promise(resolve => setTimeout(resolve, 1500))
          
          const newUser: User = {
            id: Math.random().toString(36).substr(2, 9),
            email: userData.email,
            firstName: userData.firstName,
            lastName: userData.lastName,
            userType: userData.userType,
            createdAt: new Date(),
            updatedAt: new Date(),
          }
          
          set({ user: newUser, isAuthenticated: true, isLoading: false })
        } catch (error) {
          set({ isLoading: false })
          throw error
        }
      },

      logout: () => {
        set({ 
          user: null, 
          isAuthenticated: false, 
          selectedUserType: null 
        })
      },
    }),
    {
      name: 'caprae-auth',
      partialize: (state) => ({ 
        user: state.user, 
        isAuthenticated: state.isAuthenticated,
        selectedUserType: state.selectedUserType 
      }),
    }
  )
)
