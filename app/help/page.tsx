'use client'

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Search,
  Book,
  MessageCircle,
  Mail,
  Phone,
  ExternalLink,
  ChevronDown,
  ChevronRight,
  Play,
  FileText,
  Users,
  Briefcase,
  BarChart3,
  Shield,
  CreditCard,
  Zap
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

export default function HelpPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [activeCategory, setActiveCategory] = useState('getting-started')
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null)

  const categories = [
    { id: 'getting-started', label: 'Getting Started', icon: Play },
    { id: 'profile', label: 'Profile & Account', icon: Users },
    { id: 'deals', label: 'Deal Management', icon: Briefcase },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'billing', label: 'Billing & Plans', icon: CreditCard },
    { id: 'security', label: 'Security & Privacy', icon: Shield },
    { id: 'integrations', label: 'Integrations', icon: Zap }
  ]

  const faqs = [
    {
      id: '1',
      category: 'getting-started',
      question: 'How do I create my first deal?',
      answer: 'To create your first deal, navigate to the Deals section and click "New Deal". Fill in your business information, upload relevant documents, and set your asking price. Our AI will then start matching you with potential buyers.'
    },
    {
      id: '2',
      category: 'getting-started',
      question: 'What information should I include in my profile?',
      answer: 'Include your professional background, investment experience, preferred deal sizes, and industries of interest. A complete profile helps our matching algorithm find better opportunities for you.'
    },
    {
      id: '3',
      category: 'profile',
      question: 'How do I update my profile information?',
      answer: 'Go to Settings > Profile to update your personal information, company details, and bio. Changes are saved automatically.'
    },
    {
      id: '4',
      category: 'deals',
      question: 'How does the matching algorithm work?',
      answer: 'Our AI analyzes your profile, deal criteria, and preferences to match you with compatible buyers or sellers. Factors include industry, deal size, location, and investment timeline.'
    },
    {
      id: '5',
      category: 'deals',
      question: 'What documents should I upload for due diligence?',
      answer: 'Essential documents include financial statements, tax returns, legal documents, customer contracts, and operational reports. Our document analysis tool will guide you through the process.'
    },
    {
      id: '6',
      category: 'analytics',
      question: 'How do I interpret my analytics dashboard?',
      answer: 'The analytics dashboard shows key metrics like profile views, match rates, and deal progress. Use the export feature to download detailed reports for further analysis.'
    },
    {
      id: '7',
      category: 'billing',
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, bank transfers, and corporate accounts. Billing is processed securely through our payment partners.'
    },
    {
      id: '8',
      category: 'security',
      question: 'How is my data protected?',
      answer: 'We use enterprise-grade encryption, secure data centers, and strict access controls. All sensitive information is encrypted both in transit and at rest.'
    }
  ]

  const quickLinks = [
    { title: 'Video Tutorials', description: 'Watch step-by-step guides', icon: Play, href: '#' },
    { title: 'API Documentation', description: 'Technical integration guides', icon: FileText, href: '#' },
    { title: 'Community Forum', description: 'Connect with other users', icon: MessageCircle, href: '#' },
    { title: 'Feature Requests', description: 'Suggest new features', icon: ExternalLink, href: '#' }
  ]

  const contactOptions = [
    {
      title: 'Live Chat',
      description: 'Get instant help from our support team',
      icon: MessageCircle,
      action: 'Start Chat',
      available: true
    },
    {
      title: 'Email Support',
      description: 'Send us a detailed message',
      icon: Mail,
      action: 'Send Email',
      available: true
    },
    {
      title: 'Phone Support',
      description: 'Speak directly with our experts',
      icon: Phone,
      action: 'Call Now',
      available: false,
      note: 'Available Mon-Fri 9AM-6PM EST'
    }
  ]

  const filteredFAQs = faqs.filter(faq => 
    faq.category === activeCategory &&
    (faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
     faq.answer.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  const toggleFAQ = (faqId: string) => {
    setExpandedFAQ(expandedFAQ === faqId ? null : faqId)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          How can we help you?
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
          Find answers, get support, and learn how to make the most of Caprae
        </p>
        
        {/* Search */}
        <div className="max-w-2xl mx-auto">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Search for help articles, FAQs, and guides..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 py-4 text-lg"
            />
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickLinks.map((link, index) => (
          <motion.div
            key={link.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="hover:shadow-lg transition-all duration-300 cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <link.icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  {link.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {link.description}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Categories Sidebar */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Book className="w-5 h-5 mr-2" />
                Help Topics
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <nav className="space-y-1">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={cn(
                      "w-full flex items-center px-4 py-3 text-left text-sm font-medium transition-colors",
                      activeCategory === category.id
                        ? "bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-300"
                        : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                    )}
                  >
                    <category.icon className="w-5 h-5 mr-3" />
                    {category.label}
                  </button>
                ))}
              </nav>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Content */}
        <div className="lg:col-span-3 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>
                {categories.find(cat => cat.id === activeCategory)?.label} - Frequently Asked Questions
              </CardTitle>
              <CardDescription>
                Find answers to common questions about this topic
              </CardDescription>
            </CardHeader>
            <CardContent>
              {filteredFAQs.length > 0 ? (
                <div className="space-y-4">
                  {filteredFAQs.map((faq) => (
                    <div
                      key={faq.id}
                      className="border border-gray-200 dark:border-gray-700 rounded-lg"
                    >
                      <button
                        onClick={() => toggleFAQ(faq.id)}
                        className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                      >
                        <span className="font-medium text-gray-900 dark:text-white">
                          {faq.question}
                        </span>
                        {expandedFAQ === faq.id ? (
                          <ChevronDown className="w-5 h-5 text-gray-400" />
                        ) : (
                          <ChevronRight className="w-5 h-5 text-gray-400" />
                        )}
                      </button>
                      {expandedFAQ === faq.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="px-4 pb-4"
                        >
                          <p className="text-gray-600 dark:text-gray-400">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-600 dark:text-gray-400">
                    No FAQs found for your search. Try a different term or browse other categories.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Contact Support */}
          <Card>
            <CardHeader>
              <CardTitle>Still need help?</CardTitle>
              <CardDescription>
                Get in touch with our support team for personalized assistance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {contactOptions.map((option) => (
                  <div
                    key={option.title}
                    className={cn(
                      "p-4 border rounded-lg text-center",
                      option.available
                        ? "border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-700 cursor-pointer"
                        : "border-gray-100 dark:border-gray-800 opacity-60"
                    )}
                  >
                    <option.icon className={cn(
                      "w-8 h-8 mx-auto mb-3",
                      option.available ? "text-primary-600" : "text-gray-400"
                    )} />
                    <h3 className="font-medium text-gray-900 dark:text-white mb-2">
                      {option.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      {option.description}
                    </p>
                    {option.available ? (
                      <Button size="sm" className="w-full">
                        {option.action}
                      </Button>
                    ) : (
                      <div>
                        <Button size="sm" disabled className="w-full mb-2">
                          {option.action}
                        </Button>
                        {option.note && (
                          <p className="text-xs text-gray-500">{option.note}</p>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
