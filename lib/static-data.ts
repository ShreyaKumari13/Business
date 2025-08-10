// Static data for testing purposes - simulates database data

export interface User {
  id: string
  name: string
  email: string
  type: 'buyer' | 'seller'
  avatar?: string
  company?: string
  location?: string
  verified: boolean
  createdAt: Date
}

export interface Deal {
  id: string
  sellerId: string
  businessName: string
  industry: string
  location: string
  askingPrice: number
  revenue: number
  employees: number
  description: string
  stage: 'initial' | 'nda' | 'financials' | 'loi' | 'due-diligence' | 'closing' | 'completed'
  progress: number
  matchScore?: number
  createdAt: Date
  lastActivity: Date
  images?: string[]
  highlights: string[]
}

export interface Match {
  id: string
  dealId: string
  buyerId: string
  sellerId: string
  status: 'pending' | 'accepted' | 'rejected' | 'expired'
  matchScore: number
  createdAt: Date
  expiresAt: Date
  message?: string
}

export interface Message {
  id: string
  dealId: string
  senderId: string
  receiverId: string
  content: string
  type: 'text' | 'document' | 'system'
  createdAt: Date
  read: boolean
}

export interface Document {
  id: string
  dealId: string
  name: string
  type: string
  size: string
  uploadedAt: Date
  uploadedBy: string
}

// Static Users Data
export const STATIC_USERS: User[] = [
  {
    id: 'user-1',
    name: 'John Smith',
    email: 'john@example.com',
    type: 'buyer',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    company: 'Growth Capital Partners',
    location: 'New York, NY',
    verified: true,
    createdAt: new Date('2024-01-15')
  },
  {
    id: 'user-2',
    name: 'Sarah Chen',
    email: 'sarah@example.com',
    type: 'buyer',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    company: 'Tech Ventures LLC',
    location: 'San Francisco, CA',
    verified: true,
    createdAt: new Date('2024-01-20')
  },
  {
    id: 'user-3',
    name: 'Michael Rodriguez',
    email: 'michael@example.com',
    type: 'seller',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    company: 'TechFlow Solutions',
    location: 'Austin, TX',
    verified: true,
    createdAt: new Date('2024-01-10')
  },
  {
    id: 'user-4',
    name: 'Emily Johnson',
    email: 'emily@example.com',
    type: 'buyer',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    company: 'Strategic Acquisitions Inc',
    location: 'Chicago, IL',
    verified: true,
    createdAt: new Date('2024-02-01')
  }
]

// Static Deals Data
export const STATIC_DEALS: Deal[] = [
  {
    id: '1',
    sellerId: 'user-3',
    businessName: 'TechFlow Solutions',
    industry: 'Technology',
    location: 'San Francisco, CA',
    askingPrice: 4000000,
    revenue: 2500000,
    employees: 18,
    description: 'A leading SaaS platform for workflow automation with 500+ enterprise clients and recurring revenue of $2.5M annually.',
    stage: 'financials',
    progress: 35,
    matchScore: 92,
    createdAt: new Date('2024-02-01'),
    lastActivity: new Date('2024-02-05'),
    highlights: [
      'Recurring revenue model',
      'Enterprise client base',
      'Scalable technology platform',
      'Strong market position'
    ]
  },
  {
    id: '2',
    sellerId: 'user-3',
    businessName: 'Digital Marketing Pro',
    industry: 'Marketing',
    location: 'New York, NY',
    askingPrice: 1500000,
    revenue: 800000,
    employees: 12,
    description: 'Full-service digital marketing agency specializing in e-commerce brands with proven track record of 300% ROI.',
    stage: 'nda',
    progress: 20,
    matchScore: 88,
    createdAt: new Date('2024-01-28'),
    lastActivity: new Date('2024-02-04'),
    highlights: [
      'High ROI for clients',
      'Specialized in e-commerce',
      'Experienced team',
      'Growing market'
    ]
  },
  {
    id: '3',
    sellerId: 'user-3',
    businessName: 'Green Energy Consulting',
    industry: 'Energy',
    location: 'Denver, CO',
    askingPrice: 2200000,
    revenue: 1200000,
    employees: 8,
    description: 'Renewable energy consulting firm with government contracts and Fortune 500 clients.',
    stage: 'loi',
    progress: 60,
    matchScore: 85,
    createdAt: new Date('2024-01-25'),
    lastActivity: new Date('2024-02-03'),
    highlights: [
      'Government contracts',
      'Fortune 500 clients',
      'Growing renewable sector',
      'Expert team'
    ]
  }
]

// Static Matches Data
export const STATIC_MATCHES: Match[] = [
  {
    id: 'match-1',
    dealId: '1',
    buyerId: 'user-1',
    sellerId: 'user-3',
    status: 'accepted',
    matchScore: 92,
    createdAt: new Date('2024-02-02'),
    expiresAt: new Date('2024-02-16'),
    message: 'Very interested in this SaaS opportunity. Would like to schedule a call.'
  },
  {
    id: 'match-2',
    dealId: '1',
    buyerId: 'user-2',
    sellerId: 'user-3',
    status: 'pending',
    matchScore: 89,
    createdAt: new Date('2024-02-03'),
    expiresAt: new Date('2024-02-17'),
    message: 'This aligns perfectly with our portfolio. Looking forward to learning more.'
  },
  {
    id: 'match-3',
    dealId: '2',
    buyerId: 'user-4',
    sellerId: 'user-3',
    status: 'accepted',
    matchScore: 88,
    createdAt: new Date('2024-02-01'),
    expiresAt: new Date('2024-02-15'),
    message: 'Great marketing agency opportunity. Ready to move forward.'
  }
]

// Static Messages Data
export const STATIC_MESSAGES: Message[] = [
  {
    id: 'msg-1',
    dealId: '1',
    senderId: 'user-1',
    receiverId: 'user-3',
    content: 'Hi Michael, I\'m very interested in TechFlow Solutions. Could we schedule a call to discuss the opportunity?',
    type: 'text',
    createdAt: new Date('2024-02-05T10:30:00'),
    read: true
  },
  {
    id: 'msg-2',
    dealId: '1',
    senderId: 'user-3',
    receiverId: 'user-1',
    content: 'Hi John, absolutely! I\'d be happy to discuss the details. How about tomorrow at 2 PM EST?',
    type: 'text',
    createdAt: new Date('2024-02-05T11:15:00'),
    read: true
  },
  {
    id: 'msg-3',
    dealId: '1',
    senderId: 'user-1',
    receiverId: 'user-3',
    content: 'Perfect! I\'ll send you a calendar invite. Looking forward to learning more about the revenue model.',
    type: 'text',
    createdAt: new Date('2024-02-05T11:30:00'),
    read: false
  }
]

// Static Documents Data
export const STATIC_DOCUMENTS: Document[] = [
  {
    id: 'doc-1',
    dealId: '1',
    name: 'Financial Statements Q4 2023',
    type: 'PDF',
    size: '2.4 MB',
    uploadedAt: new Date('2024-02-05T08:00:00'),
    uploadedBy: 'user-3'
  },
  {
    id: 'doc-2',
    dealId: '1',
    name: 'Tax Returns 2023',
    type: 'PDF',
    size: '1.8 MB',
    uploadedAt: new Date('2024-02-04T14:30:00'),
    uploadedBy: 'user-3'
  },
  {
    id: 'doc-3',
    dealId: '1',
    name: 'Customer List',
    type: 'Excel',
    size: '456 KB',
    uploadedAt: new Date('2024-02-02T09:15:00'),
    uploadedBy: 'user-3'
  }
]

// Helper functions to get data
export const getCurrentUser = (): User => STATIC_USERS[0] // Default to first user for testing

export const getUserById = (id: string): User | undefined => 
  STATIC_USERS.find(user => user.id === id)

export const getDealById = (id: string): Deal | undefined => 
  STATIC_DEALS.find(deal => deal.id === id)

export const getMatchesForDeal = (dealId: string): Match[] => 
  STATIC_MATCHES.filter(match => match.dealId === dealId)

export const getMessagesForDeal = (dealId: string): Message[] => 
  STATIC_MESSAGES.filter(message => message.dealId === dealId)

export const getDocumentsForDeal = (dealId: string): Document[] => 
  STATIC_DOCUMENTS.filter(document => document.dealId === dealId)

export const getAllDeals = (): Deal[] => STATIC_DEALS

export const getAllMatches = (): Match[] => STATIC_MATCHES

export const getAllMessages = (): Message[] => STATIC_MESSAGES
