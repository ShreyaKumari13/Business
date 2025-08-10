'use client'

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { MessageSquare, Search, Filter, Phone, Video, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ConversationList } from "@/components/messaging/conversation-list"
import { MessageThread } from "@/components/messaging/message-thread"
import { useMessagesStore } from "@/store/messages-store"
import Image from "next/image"

export default function MessagesPage() {
  const {
    conversations,
    activeConversation,
    messages,
    isLoading,
    setActiveConversation,
    sendMessage,
    loadMessages,
    loadConversations
  } = useMessagesStore()

  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    loadConversations()
  }, [loadConversations])

  useEffect(() => {
    if (activeConversation) {
      loadMessages(activeConversation)
    }
  }, [activeConversation, loadMessages])

  const filteredConversations = conversations.filter(conv => {
    const otherParticipant = conv.participants.find(p => p.role !== 'seller')
    return otherParticipant?.name.toLowerCase().includes(searchTerm.toLowerCase())
  })

  const currentConversation = conversations.find(conv => conv.id === activeConversation)
  const otherParticipant = currentConversation?.participants.find(p => p.role !== 'seller')
  const conversationMessages = activeConversation ? messages[activeConversation] || [] : []

  const handleSendMessage = async (content: string) => {
    if (activeConversation) {
      await sendMessage(activeConversation, content)
    }
  }

  const totalUnread = conversations.reduce((sum, conv) => sum + conv.unreadCount, 0)

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Messages
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Communicate with potential buyers and manage your deals
          </p>
        </div>
        
        {totalUnread > 0 && (
          <div className="flex items-center space-x-2 bg-primary-100 dark:bg-primary-900/30 px-3 py-2 rounded-lg">
            <MessageSquare className="w-4 h-4 text-primary-600" />
            <span className="text-sm font-medium text-primary-700 dark:text-primary-300">
              {totalUnread} unread message{totalUnread > 1 ? 's' : ''}
            </span>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-0">
        {/* Conversations Sidebar */}
        <Card className="lg:col-span-1">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center space-x-2">
              <MessageSquare className="w-5 h-5" />
              <span>Conversations</span>
              {totalUnread > 0 && (
                <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                  {totalUnread}
                </span>
              )}
            </CardTitle>
            
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search conversations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardHeader>
          
          <CardContent className="p-0">
            {isLoading ? (
              <div className="flex items-center justify-center h-32">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
              </div>
            ) : (
              <ConversationList
                conversations={filteredConversations}
                activeConversation={activeConversation}
                onSelectConversation={setActiveConversation}
                className="max-h-96 overflow-y-auto"
              />
            )}
          </CardContent>
        </Card>

        {/* Message Thread */}
        <Card className="lg:col-span-2 flex flex-col">
          {activeConversation && currentConversation && otherParticipant ? (
            <>
              {/* Chat Header */}
              <CardHeader className="border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Image
                      src={otherParticipant.avatar || '/placeholder-avatar.jpg'}
                      alt={otherParticipant.name}
                      width={40}
                      height={40}
                      className="rounded-full object-cover"
                    />
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        {otherParticipant.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Deal: {currentConversation.dealId}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm">
                      <Phone className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Video className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Info className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>

              {/* Messages */}
              <CardContent className="flex-1 p-0">
                <MessageThread
                  messages={conversationMessages}
                  currentUserId="seller-1"
                  otherParticipant={otherParticipant}
                  onSendMessage={handleSendMessage}
                  isLoading={isLoading}
                  className="h-full"
                />
              </CardContent>
            </>
          ) : (
            <CardContent className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageSquare className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                  Select a conversation
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Choose a conversation from the sidebar to start messaging
                </p>
              </div>
            </CardContent>
          )}
        </Card>
      </div>
    </div>
  )
}
