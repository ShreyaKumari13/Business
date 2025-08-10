import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { STATIC_MESSAGES, STATIC_USERS, getMessagesForDeal, getUserById } from '@/lib/static-data'
import type { Message } from '@/types'

interface Conversation {
  id: string
  dealId: string
  participants: {
    id: string
    name: string
    avatar?: string
    role: 'buyer' | 'seller'
  }[]
  lastMessage?: Message
  unreadCount: number
  updatedAt: Date
}

interface MessagesState {
  conversations: Conversation[]
  activeConversation: string | null
  messages: Record<string, Message[]>
  isLoading: boolean
  
  // Actions
  setActiveConversation: (conversationId: string | null) => void
  sendMessage: (conversationId: string, content: string, type?: 'text' | 'file') => Promise<void>
  markAsRead: (conversationId: string) => void
  loadMessages: (conversationId: string) => Promise<void>
  loadConversations: () => Promise<void>
}

// Mock data
const mockConversations: Conversation[] = [
  {
    id: 'conv-1',
    dealId: 'deal-1',
    participants: [
      {
        id: 'buyer-1',
        name: 'Sarah Chen',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face&auto=format',
        role: 'buyer'
      },
      {
        id: 'seller-1',
        name: 'You',
        role: 'seller'
      }
    ],
    lastMessage: {
      id: 'msg-3',
      dealId: 'deal-1',
      senderId: 'buyer-1',
      content: 'Thanks for the financial documents. I have a few questions about the revenue recognition model.',
      type: 'text',
      createdAt: new Date('2024-02-05T14:30:00'),
    },
    unreadCount: 2,
    updatedAt: new Date('2024-02-05T14:30:00')
  },
  {
    id: 'conv-2',
    dealId: 'deal-2',
    participants: [
      {
        id: 'buyer-2',
        name: 'Jennifer Walsh',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
        role: 'buyer'
      },
      {
        id: 'seller-1',
        name: 'You',
        role: 'seller'
      }
    ],
    lastMessage: {
      id: 'msg-6',
      dealId: 'deal-2',
      senderId: 'seller-1',
      content: 'I\'ve scheduled our call for tomorrow at 2 PM PST. Looking forward to discussing the LOI terms.',
      type: 'text',
      createdAt: new Date('2024-02-04T16:45:00'),
    },
    unreadCount: 0,
    updatedAt: new Date('2024-02-04T16:45:00')
  }
]

const mockMessages: Record<string, Message[]> = {
  'conv-1': [
    {
      id: 'msg-1',
      dealId: 'deal-1',
      senderId: 'buyer-1',
      content: 'Hi! I\'m very interested in TechFlow Solutions. The business model looks compelling.',
      type: 'text',
      createdAt: new Date('2024-02-05T10:00:00'),
    },
    {
      id: 'msg-2',
      dealId: 'deal-1',
      senderId: 'seller-1',
      content: 'Thank you for your interest! I\'m excited to discuss the opportunity with you. I\'ve uploaded our latest financial statements to the deal room.',
      type: 'text',
      createdAt: new Date('2024-02-05T10:15:00'),
    },
    {
      id: 'msg-3',
      dealId: 'deal-1',
      senderId: 'buyer-1',
      content: 'Thanks for the financial documents. I have a few questions about the revenue recognition model.',
      type: 'text',
      createdAt: new Date('2024-02-05T14:30:00'),
    }
  ],
  'conv-2': [
    {
      id: 'msg-4',
      dealId: 'deal-2',
      senderId: 'buyer-2',
      content: 'Hello! I\'d like to move forward with the LOI. When would be a good time to discuss terms?',
      type: 'text',
      createdAt: new Date('2024-02-04T14:00:00'),
    },
    {
      id: 'msg-5',
      dealId: 'deal-2',
      senderId: 'seller-1',
      content: 'Great to hear! I\'m available tomorrow afternoon. Would 2 PM PST work for you?',
      type: 'text',
      createdAt: new Date('2024-02-04T15:30:00'),
    },
    {
      id: 'msg-6',
      dealId: 'deal-2',
      senderId: 'seller-1',
      content: 'I\'ve scheduled our call for tomorrow at 2 PM PST. Looking forward to discussing the LOI terms.',
      type: 'text',
      createdAt: new Date('2024-02-04T16:45:00'),
    }
  ]
}

export const useMessagesStore = create<MessagesState>()(
  persist(
    (set, get) => ({
      conversations: [],
      activeConversation: null,
      messages: {},
      isLoading: false,

      setActiveConversation: (conversationId) => {
        set({ activeConversation: conversationId })
        if (conversationId) {
          get().markAsRead(conversationId)
        }
      },

      sendMessage: async (conversationId, content, type = 'text') => {
        const newMessage: Message = {
          id: `msg-${Date.now()}`,
          dealId: conversationId,
          senderId: 'seller-1', // Current user
          content,
          type,
          createdAt: new Date(),
        }

        set(state => ({
          messages: {
            ...state.messages,
            [conversationId]: [...(state.messages[conversationId] || []), newMessage]
          },
          conversations: state.conversations.map(conv => 
            conv.id === conversationId 
              ? { ...conv, lastMessage: newMessage, updatedAt: new Date() }
              : conv
          )
        }))

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500))
      },

      markAsRead: (conversationId) => {
        set(state => ({
          conversations: state.conversations.map(conv =>
            conv.id === conversationId
              ? { ...conv, unreadCount: 0 }
              : conv
          )
        }))
      },

      loadMessages: async (conversationId) => {
        set({ isLoading: true })
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500))
        
        set(state => ({
          messages: {
            ...state.messages,
            [conversationId]: mockMessages[conversationId] || []
          },
          isLoading: false
        }))
      },

      loadConversations: async () => {
        set({ isLoading: true })

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500))

        // Ensure all dates are proper Date objects
        const conversationsWithDates = mockConversations.map(conv => ({
          ...conv,
          updatedAt: new Date(conv.updatedAt),
          lastMessage: conv.lastMessage ? {
            ...conv.lastMessage,
            createdAt: new Date(conv.lastMessage.createdAt)
          } : undefined
        }))

        const messagesWithDates: Record<string, Message[]> = {}
        Object.keys(mockMessages).forEach(key => {
          messagesWithDates[key] = mockMessages[key].map(msg => ({
            ...msg,
            createdAt: new Date(msg.createdAt)
          }))
        })

        set({
          conversations: conversationsWithDates,
          messages: messagesWithDates,
          isLoading: false
        })
      },
    }),
    {
      name: 'caprae-messages',
      partialize: (state) => ({ 
        conversations: state.conversations,
        messages: state.messages 
      }),
    }
  )
)
