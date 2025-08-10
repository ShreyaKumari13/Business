import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Notification } from '@/types'

interface NotificationsState {
  notifications: Notification[]
  unreadCount: number
  isLoading: boolean
  
  // Actions
  addNotification: (notification: Omit<Notification, 'id' | 'createdAt'>) => void
  markAsRead: (notificationId: string) => void
  markAllAsRead: () => void
  removeNotification: (notificationId: string) => void
  loadNotifications: () => Promise<void>
}

// Mock notifications
const mockNotifications: Notification[] = [
  {
    id: 'notif-1',
    userId: 'seller-1',
    type: 'match',
    title: 'New Match!',
    message: 'Sarah Chen is interested in your business',
    read: false,
    actionUrl: '/matches',
    createdAt: new Date('2024-02-05T15:30:00')
  },
  {
    id: 'notif-2',
    userId: 'seller-1',
    type: 'message',
    title: 'New Message',
    message: 'Jennifer Walsh sent you a message about the LOI',
    read: false,
    actionUrl: '/messages',
    createdAt: new Date('2024-02-05T14:45:00')
  },
  {
    id: 'notif-3',
    userId: 'seller-1',
    type: 'deal-update',
    title: 'Deal Progress Update',
    message: 'Your deal with Sarah Chen moved to Financial Review stage',
    read: true,
    actionUrl: '/deals/1',
    createdAt: new Date('2024-02-05T10:15:00')
  },
  {
    id: 'notif-4',
    userId: 'seller-1',
    type: 'document',
    title: 'Document Uploaded',
    message: 'New financial documents uploaded to deal room',
    read: true,
    actionUrl: '/deals/1',
    createdAt: new Date('2024-02-04T16:20:00')
  },
  {
    id: 'notif-5',
    userId: 'seller-1',
    type: 'system',
    title: 'Profile Complete',
    message: 'Your seller profile is now live and visible to buyers',
    read: true,
    actionUrl: '/dashboard',
    createdAt: new Date('2024-02-01T09:00:00')
  }
]

export const useNotificationsStore = create<NotificationsState>()(
  persist(
    (set, get) => ({
      notifications: [],
      unreadCount: 0,
      isLoading: false,

      addNotification: (notificationData) => {
        const notification: Notification = {
          ...notificationData,
          id: `notif-${Date.now()}`,
          createdAt: new Date()
        }

        set(state => ({
          notifications: [notification, ...state.notifications],
          unreadCount: state.unreadCount + 1
        }))
      },

      markAsRead: (notificationId) => {
        set(state => ({
          notifications: state.notifications.map(notif =>
            notif.id === notificationId && !notif.read
              ? { ...notif, read: true }
              : notif
          ),
          unreadCount: Math.max(0, state.unreadCount - 1)
        }))
      },

      markAllAsRead: () => {
        set(state => ({
          notifications: state.notifications.map(notif => ({ ...notif, read: true })),
          unreadCount: 0
        }))
      },

      removeNotification: (notificationId) => {
        set(state => {
          const notification = state.notifications.find(n => n.id === notificationId)
          const wasUnread = notification && !notification.read
          
          return {
            notifications: state.notifications.filter(notif => notif.id !== notificationId),
            unreadCount: wasUnread ? Math.max(0, state.unreadCount - 1) : state.unreadCount
          }
        })
      },

      loadNotifications: async () => {
        set({ isLoading: true })
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 800))
        
        const unreadCount = mockNotifications.filter(n => !n.read).length
        
        set({
          notifications: mockNotifications,
          unreadCount,
          isLoading: false
        })
      },
    }),
    {
      name: 'caprae-notifications',
      partialize: (state) => ({ 
        notifications: state.notifications,
        unreadCount: state.unreadCount 
      }),
    }
  )
)
