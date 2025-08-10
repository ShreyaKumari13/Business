'use client'

import { motion } from "framer-motion"
import { MessageSquare, Clock } from "lucide-react"
import Image from "next/image"
import { cn } from "@/lib/utils"

interface Conversation {
  id: string
  dealId: string
  participants: {
    id: string
    name: string
    avatar?: string
    role: 'buyer' | 'seller'
  }[]
  lastMessage?: {
    content: string
    createdAt: Date
    senderId: string
  }
  unreadCount: number
  updatedAt: Date
}

interface ConversationListProps {
  conversations: Conversation[]
  activeConversation: string | null
  onSelectConversation: (conversationId: string) => void
  className?: string
}

export function ConversationList({ 
  conversations, 
  activeConversation, 
  onSelectConversation,
  className 
}: ConversationListProps) {
  const formatTime = (date: Date | string) => {
    // Ensure we have a proper Date object
    const dateObj = date instanceof Date ? date : new Date(date)

    // Check if the date is valid
    if (isNaN(dateObj.getTime())) {
      return 'Unknown'
    }

    const now = new Date()
    const diff = now.getTime() - dateObj.getTime()
    const minutes = Math.floor(diff / (1000 * 60))
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))

    if (minutes < 1) return 'Just now'
    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    if (days < 7) return `${days}d ago`
    return dateObj.toLocaleDateString()
  }

  const getOtherParticipant = (conversation: Conversation) => {
    return conversation.participants.find(p => p.role !== 'seller')
  }

  if (conversations.length === 0) {
    return (
      <div className={cn("flex flex-col items-center justify-center h-64 text-center", className)}>
        <MessageSquare className="w-12 h-12 text-gray-400 mb-4" />
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
          No Conversations Yet
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          Start connecting with buyers to begin conversations
        </p>
      </div>
    )
  }

  return (
    <div className={cn("space-y-2", className)}>
      {conversations.map((conversation, index) => {
        const otherParticipant = getOtherParticipant(conversation)
        const isActive = activeConversation === conversation.id
        
        return (
          <motion.div
            key={conversation.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div
              onClick={() => onSelectConversation(conversation.id)}
              className={cn(
                "flex items-center space-x-3 p-4 rounded-lg cursor-pointer transition-all duration-200",
                isActive
                  ? "bg-primary-100 border-primary-200 dark:bg-primary-900/30 dark:border-primary-800"
                  : "hover:bg-gray-50 dark:hover:bg-gray-800 border border-transparent"
              )}
            >
              {/* Avatar */}
              <div className="relative flex-shrink-0">
                <Image
                  src={otherParticipant?.avatar || '/placeholder-avatar.jpg'}
                  alt={otherParticipant?.name || 'User'}
                  width={48}
                  height={48}
                  className="rounded-full object-cover"
                />
                {conversation.unreadCount > 0 && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold text-white">
                      {conversation.unreadCount > 9 ? '9+' : conversation.unreadCount}
                    </span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className={cn(
                    "font-medium truncate",
                    isActive 
                      ? "text-primary-900 dark:text-primary-100" 
                      : "text-gray-900 dark:text-white"
                  )}>
                    {otherParticipant?.name || 'Unknown User'}
                  </h3>
                  <div className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400">
                    <Clock className="w-3 h-3" />
                    <span>{formatTime(conversation.updatedAt)}</span>
                  </div>
                </div>
                
                <p className={cn(
                  "text-sm truncate",
                  conversation.unreadCount > 0
                    ? "text-gray-900 dark:text-white font-medium"
                    : "text-gray-600 dark:text-gray-400"
                )}>
                  {conversation.lastMessage?.content || 'No messages yet'}
                </p>
                
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                    Deal: {conversation.dealId}
                  </span>
                  {conversation.unreadCount > 0 && (
                    <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}
