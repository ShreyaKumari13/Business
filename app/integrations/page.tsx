'use client'

import { useState } from "react"
import { motion } from "framer-motion"
import { 
  Zap, 
  Check, 
  Settings, 
  ExternalLink, 
  Mail, 
  Calendar, 
  FileText,
  DollarSign,
  Users,
  Shield,
  Webhook,
  Database
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Modal } from "@/components/ui/modal"

interface Integration {
  id: string
  name: string
  description: string
  category: 'communication' | 'productivity' | 'finance' | 'crm' | 'legal' | 'analytics'
  icon: React.ComponentType<{ className?: string }>
  isConnected: boolean
  isPremium: boolean
  features: string[]
  setupUrl?: string
}

const integrations: Integration[] = [
  {
    id: 'gmail',
    name: 'Gmail',
    description: 'Sync emails and automatically track communication with buyers',
    category: 'communication',
    icon: Mail,
    isConnected: true,
    isPremium: false,
    features: ['Email sync', 'Auto-categorization', 'Response tracking'],
    setupUrl: 'https://gmail.com'
  },
  {
    id: 'outlook',
    name: 'Microsoft Outlook',
    description: 'Connect your Outlook calendar and email for seamless scheduling',
    category: 'communication',
    icon: Calendar,
    isConnected: false,
    isPremium: false,
    features: ['Calendar sync', 'Email integration', 'Meeting scheduling']
  },
  {
    id: 'docusign',
    name: 'DocuSign',
    description: 'Send and track document signatures directly from deal rooms',
    category: 'legal',
    icon: FileText,
    isConnected: false,
    isPremium: true,
    features: ['E-signature', 'Document tracking', 'Legal compliance']
  },
  {
    id: 'quickbooks',
    name: 'QuickBooks',
    description: 'Import financial data and generate automated reports',
    category: 'finance',
    icon: DollarSign,
    isConnected: true,
    isPremium: true,
    features: ['Financial sync', 'Automated reports', 'Tax integration']
  },
  {
    id: 'salesforce',
    name: 'Salesforce',
    description: 'Sync buyer information and track deal progress in your CRM',
    category: 'crm',
    icon: Users,
    isConnected: false,
    isPremium: true,
    features: ['Contact sync', 'Deal tracking', 'Pipeline management']
  },
  {
    id: 'slack',
    name: 'Slack',
    description: 'Get real-time notifications about deals and matches',
    category: 'communication',
    icon: Zap,
    isConnected: false,
    isPremium: false,
    features: ['Real-time alerts', 'Team notifications', 'Deal updates']
  },
  {
    id: 'zapier',
    name: 'Zapier',
    description: 'Connect Caprae with 5000+ apps using automated workflows',
    category: 'productivity',
    icon: Webhook,
    isConnected: false,
    isPremium: true,
    features: ['Workflow automation', '5000+ app connections', 'Custom triggers']
  },
  {
    id: 'google-analytics',
    name: 'Google Analytics',
    description: 'Track profile views and engagement metrics',
    category: 'analytics',
    icon: Database,
    isConnected: false,
    isPremium: false,
    features: ['Profile analytics', 'Engagement tracking', 'Performance insights']
  }
]

const categories = [
  { id: 'all', label: 'All Integrations', icon: Zap },
  { id: 'communication', label: 'Communication', icon: Mail },
  { id: 'productivity', label: 'Productivity', icon: Settings },
  { id: 'finance', label: 'Finance', icon: DollarSign },
  { id: 'crm', label: 'CRM', icon: Users },
  { id: 'legal', label: 'Legal', icon: Shield },
  { id: 'analytics', label: 'Analytics', icon: Database }
]

export default function IntegrationsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedIntegration, setSelectedIntegration] = useState<Integration | null>(null)
  const [isSetupModalOpen, setIsSetupModalOpen] = useState(false)

  const filteredIntegrations = selectedCategory === 'all' 
    ? integrations 
    : integrations.filter(integration => integration.category === selectedCategory)

  const connectedCount = integrations.filter(i => i.isConnected).length

  const handleToggleIntegration = (integrationId: string) => {
    const integration = integrations.find(i => i.id === integrationId)
    if (integration && !integration.isConnected) {
      setSelectedIntegration(integration)
      setIsSetupModalOpen(true)
    }
    // In a real app, this would toggle the connection
  }

  const handleSetupComplete = () => {
    setIsSetupModalOpen(false)
    setSelectedIntegration(null)
    // In a real app, this would update the integration status
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Integrations
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Connect Caprae with your favorite tools to streamline your workflow
          </p>
        </div>
        
        <div className="text-right">
          <div className="text-2xl font-bold text-primary-600">{connectedCount}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Connected</div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Zap className="w-5 h-5 text-primary-600" />
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{integrations.length}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Available</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Check className="w-5 h-5 text-green-600" />
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{connectedCount}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Connected</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-blue-600" />
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {integrations.filter(i => i.isPremium).length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Premium</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Settings className="w-5 h-5 text-purple-600" />
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {new Set(integrations.map(i => i.category)).size}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Categories</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Button
            key={category.id}
            variant={selectedCategory === category.id ? 'default' : 'outline'}
            onClick={() => setSelectedCategory(category.id)}
            className="flex items-center space-x-2"
          >
            <category.icon className="w-4 h-4" />
            <span>{category.label}</span>
          </Button>
        ))}
      </div>

      {/* Integrations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredIntegrations.map((integration, index) => (
          <motion.div
            key={integration.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="h-full hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                      <integration.icon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    </div>
                    <div>
                      <CardTitle className="text-lg flex items-center space-x-2">
                        <span>{integration.name}</span>
                        {integration.isPremium && (
                          <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs px-2 py-1 rounded-full">
                            PRO
                          </span>
                        )}
                      </CardTitle>
                      <CardDescription className="text-sm">
                        {integration.description}
                      </CardDescription>
                    </div>
                  </div>
                  
                  <Switch
                    checked={integration.isConnected}
                    onCheckedChange={() => handleToggleIntegration(integration.id)}
                  />
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">Features</h4>
                    <ul className="space-y-1">
                      {integration.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                          <Check className="w-3 h-3 text-green-600" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex space-x-2">
                    {integration.isConnected ? (
                      <Button variant="outline" size="sm" className="flex-1">
                        <Settings className="w-4 h-4 mr-2" />
                        Configure
                      </Button>
                    ) : (
                      <Button 
                        size="sm" 
                        className="flex-1"
                        onClick={() => handleToggleIntegration(integration.id)}
                      >
                        Connect
                      </Button>
                    )}
                    
                    {integration.setupUrl && (
                      <Button variant="ghost" size="sm">
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Setup Modal */}
      <Modal
        isOpen={isSetupModalOpen}
        onClose={() => setIsSetupModalOpen(false)}
        title={`Connect ${selectedIntegration?.name}`}
        description="Follow these steps to connect your account"
      >
        {selectedIntegration && (
          <div className="space-y-6">
            <div className="flex items-center space-x-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <selectedIntegration.icon className="w-8 h-8 text-gray-600 dark:text-gray-400" />
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white">
                  {selectedIntegration.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {selectedIntegration.description}
                </p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  API Key or Connection Token
                </label>
                <Input
                  placeholder="Enter your API key or token"
                  type="password"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Account Email (if required)
                </label>
                <Input
                  placeholder="your-email@example.com"
                  type="email"
                />
              </div>
            </div>
            
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
              <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">
                What happens next?
              </h4>
              <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
                {selectedIntegration.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center space-x-2">
                    <Check className="w-3 h-3" />
                    <span>{feature} will be automatically enabled</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="flex space-x-3">
              <Button variant="outline" onClick={() => setIsSetupModalOpen(false)} className="flex-1">
                Cancel
              </Button>
              <Button onClick={handleSetupComplete} className="flex-1">
                Connect Integration
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Custom Integration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Webhook className="w-5 h-5 text-purple-600" />
            <span>Custom Integration</span>
          </CardTitle>
          <CardDescription>
            Need a custom integration? Use our API to build your own connections
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-white mb-1">
                Caprae API
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                RESTful API with webhooks, real-time data sync, and comprehensive documentation
              </p>
            </div>
            <Button variant="outline">
              <ExternalLink className="w-4 h-4 mr-2" />
              View Docs
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
