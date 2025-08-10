import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { STATIC_DOCUMENTS, getDocumentsForDeal } from '@/lib/static-data'

interface Document {
  id: string
  name: string
  type: string
  size: number
  uploadedAt: Date
  uploadedBy: string
  dealId: string
  category: 'financial' | 'legal' | 'operational' | 'technical' | 'other'
  status: 'processing' | 'analyzed' | 'error'
  aiAnalysis?: {
    summary: string
    keyFindings: string[]
    riskFactors: string[]
    recommendations: string[]
    confidence: number
  }
  tags: string[]
  url: string
}

interface DocumentsState {
  documents: Document[]
  isLoading: boolean
  uploadProgress: Record<string, number>
  
  // Actions
  uploadDocument: (file: File, dealId: string, category: Document['category']) => Promise<void>
  deleteDocument: (documentId: string) => Promise<void>
  analyzeDocument: (documentId: string) => Promise<void>
  loadDocuments: (dealId?: string) => Promise<void>
  updateDocumentTags: (documentId: string, tags: string[]) => void
}

// Mock documents
const mockDocuments: Document[] = [
  {
    id: 'doc-1',
    name: 'Financial Statements Q4 2023.pdf',
    type: 'application/pdf',
    size: 2457600, // 2.4 MB
    uploadedAt: new Date('2024-02-05T10:30:00'),
    uploadedBy: 'seller-1',
    dealId: 'deal-1',
    category: 'financial',
    status: 'analyzed',
    aiAnalysis: {
      summary: 'Strong financial performance with consistent revenue growth and healthy profit margins. EBITDA shows positive trend over the past 3 years.',
      keyFindings: [
        'Revenue growth of 25% YoY',
        'EBITDA margin of 26%',
        'Strong cash flow generation',
        'Low debt-to-equity ratio of 0.3'
      ],
      riskFactors: [
        'Customer concentration risk (top 3 customers = 45% of revenue)',
        'Seasonal revenue fluctuations in Q1',
        'Dependency on key suppliers'
      ],
      recommendations: [
        'Diversify customer base to reduce concentration risk',
        'Consider forward contracts to hedge seasonal variations',
        'Develop backup supplier relationships'
      ],
      confidence: 0.92
    },
    tags: ['Q4-2023', 'audited', 'revenue-growth'],
    url: '/documents/financial-statements-q4-2023.pdf'
  },
  {
    id: 'doc-2',
    name: 'Tax Returns 2023.pdf',
    type: 'application/pdf',
    size: 1843200, // 1.8 MB
    uploadedAt: new Date('2024-02-04T14:20:00'),
    uploadedBy: 'seller-1',
    dealId: 'deal-1',
    category: 'financial',
    status: 'analyzed',
    aiAnalysis: {
      summary: 'Tax filings are consistent with reported financial statements. No significant discrepancies identified.',
      keyFindings: [
        'Effective tax rate of 21%',
        'No outstanding tax liabilities',
        'Proper depreciation schedules',
        'R&D tax credits utilized'
      ],
      riskFactors: [
        'Potential audit risk due to R&D credit claims',
        'State tax nexus considerations for expansion'
      ],
      recommendations: [
        'Maintain detailed R&D documentation',
        'Review state tax obligations for new markets'
      ],
      confidence: 0.88
    },
    tags: ['2023', 'tax-returns', 'compliance'],
    url: '/documents/tax-returns-2023.pdf'
  },
  {
    id: 'doc-3',
    name: 'Customer Contracts Analysis.xlsx',
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    size: 456789,
    uploadedAt: new Date('2024-02-03T16:45:00'),
    uploadedBy: 'seller-1',
    dealId: 'deal-1',
    category: 'legal',
    status: 'analyzed',
    aiAnalysis: {
      summary: 'Customer contracts show strong recurring revenue model with favorable terms. Most contracts have auto-renewal clauses.',
      keyFindings: [
        'Average contract length: 24 months',
        '85% of contracts have auto-renewal',
        'Churn rate below 5% annually',
        'Price escalation clauses in 70% of contracts'
      ],
      riskFactors: [
        'Key customer contracts expire within 12 months',
        'Limited termination protection',
        'Some contracts lack IP protection clauses'
      ],
      recommendations: [
        'Negotiate longer-term contracts with key customers',
        'Add stronger termination protection',
        'Include comprehensive IP protection clauses'
      ],
      confidence: 0.85
    },
    tags: ['contracts', 'recurring-revenue', 'customer-analysis'],
    url: '/documents/customer-contracts-analysis.xlsx'
  },
  {
    id: 'doc-4',
    name: 'IP Portfolio Summary.pdf',
    type: 'application/pdf',
    size: 1234567,
    uploadedAt: new Date('2024-02-02T11:15:00'),
    uploadedBy: 'seller-1',
    dealId: 'deal-1',
    category: 'legal',
    status: 'processing',
    tags: ['intellectual-property', 'patents', 'trademarks'],
    url: '/documents/ip-portfolio-summary.pdf'
  }
]

export const useDocumentsStore = create<DocumentsState>()(
  persist(
    (set, get) => ({
      documents: [],
      isLoading: false,
      uploadProgress: {},

      uploadDocument: async (file, dealId, category) => {
        const documentId = `doc-${Date.now()}`
        
        // Create document entry
        const newDocument: Document = {
          id: documentId,
          name: file.name,
          type: file.type,
          size: file.size,
          uploadedAt: new Date(),
          uploadedBy: 'seller-1', // Current user
          dealId,
          category,
          status: 'processing',
          tags: [],
          url: `/documents/${file.name}`
        }

        set(state => ({
          documents: [...state.documents, newDocument],
          uploadProgress: { ...state.uploadProgress, [documentId]: 0 }
        }))

        // Simulate upload progress
        for (let progress = 0; progress <= 100; progress += 10) {
          await new Promise(resolve => setTimeout(resolve, 100))
          set(state => ({
            uploadProgress: { ...state.uploadProgress, [documentId]: progress }
          }))
        }

        // Simulate AI analysis
        setTimeout(() => {
          get().analyzeDocument(documentId)
        }, 2000)

        // Clean up progress
        set(state => {
          const { [documentId]: _, ...rest } = state.uploadProgress
          return { uploadProgress: rest }
        })
      },

      deleteDocument: async (documentId) => {
        set(state => ({
          documents: state.documents.filter(doc => doc.id !== documentId)
        }))
      },

      analyzeDocument: async (documentId) => {
        // Simulate AI analysis
        await new Promise(resolve => setTimeout(resolve, 3000))
        
        // Mock AI analysis results
        const mockAnalysis = {
          summary: 'Document analysis completed. Key insights and recommendations have been generated.',
          keyFindings: [
            'Document appears to be well-structured',
            'Contains relevant business information',
            'No obvious red flags identified'
          ],
          riskFactors: [
            'Some sections may require additional clarification',
            'Consider updating certain clauses'
          ],
          recommendations: [
            'Review with legal counsel',
            'Consider additional documentation'
          ],
          confidence: 0.78
        }

        set(state => ({
          documents: state.documents.map(doc =>
            doc.id === documentId
              ? { ...doc, status: 'analyzed' as const, aiAnalysis: mockAnalysis }
              : doc
          )
        }))
      },

      loadDocuments: async (dealId) => {
        set({ isLoading: true })

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500))

        const filteredDocs = dealId
          ? getDocumentsForDeal(dealId).map(doc => ({
              ...doc,
              size: parseInt(doc.size.replace(/[^\d]/g, '')) || 1000000, // Convert size string to number
              category: 'financial' as const,
              status: 'analyzed' as const,
              tags: [],
              url: `/documents/${doc.name.toLowerCase().replace(/\s+/g, '-')}`
            }))
          : STATIC_DOCUMENTS.map(doc => ({
              ...doc,
              size: parseInt(doc.size.replace(/[^\d]/g, '')) || 1000000,
              category: 'financial' as const,
              status: 'analyzed' as const,
              tags: [],
              url: `/documents/${doc.name.toLowerCase().replace(/\s+/g, '-')}`
            }))

        set({
          documents: filteredDocs,
          isLoading: false
        })
      },

      updateDocumentTags: (documentId, tags) => {
        set(state => ({
          documents: state.documents.map(doc =>
            doc.id === documentId ? { ...doc, tags } : doc
          )
        }))
      },
    }),
    {
      name: 'caprae-documents',
      partialize: (state) => ({ 
        documents: state.documents 
      }),
    }
  )
)
