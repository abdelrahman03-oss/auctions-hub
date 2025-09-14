import React from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Navigation } from './Navigation';
import { AppView, User } from '../App';

interface HelpCenterProps {
  user: User;
  onNavigate: (view: AppView) => void;
  onLogout: () => void;
}

export function HelpCenter({ user, onNavigate, onLogout }: HelpCenterProps) {
  const helpCategories = [
    {
      title: 'Getting Started',
      description: 'Learn the basics of using AuctionsHub',
      icon: '🚀',
      articles: 8,
      action: () => onNavigate('faqs')
    },
    {
      title: 'Bidding & Auctions',
      description: 'How to participate in asset recovery auctions',
      icon: '🔨',
      articles: 12,
      action: () => onNavigate('faqs')
    },
    {
      title: 'Payment & Billing',
      description: 'Understanding payments and subscription billing',
      icon: '💳',
      articles: 6,
      action: () => onNavigate('faqs')
    },
    {
      title: 'Seller Guidelines',
      description: 'Guidelines for listing and selling assets',
      icon: '📋',
      articles: 10,
      action: () => onNavigate('faqs')
    },
    {
      title: 'Technical Support',
      description: 'Technical issues and troubleshooting',
      icon: '🔧',
      articles: 15,
      action: () => onNavigate('submit-ticket')
    },
    {
      title: 'Legal & Compliance',
      description: 'Legal requirements and compliance guidelines',
      icon: '⚖️',
      articles: 7,
      action: () => onNavigate('faqs')
    }
  ];

  const quickLinks = [
    { title: 'Submit a Support Ticket', action: () => onNavigate('submit-ticket') },
    { title: 'Track Your Tickets', action: () => onNavigate('track-ticket') },
    { title: 'Browse All FAQs', action: () => onNavigate('faqs') },
    { title: 'Contact Support', action: () => alert('Phone: +20 2 1234 5678\nEmail: support@auctionshub.com') }
  ];

  const recentTickets = [
    { id: 'TK-001', subject: 'Payment Processing Issue', status: 'Open', lastUpdate: '2 hours ago' },
    { id: 'TK-002', subject: 'Auction Verification Question', status: 'Resolved', lastUpdate: '1 day ago' },
    { id: 'TK-003', subject: 'Document Upload Problem', status: 'In Progress', lastUpdate: '3 days ago' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation user={user} currentView="help-center" onNavigate={onNavigate} onLogout={onLogout} />
      
      <div className="container mx-auto px-4 py-8">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h1 
            className="text-4xl font-bold mb-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Help Center
          </motion.h1>
          <motion.p 
            className="text-xl text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Find answers to your questions and get support for using AuctionsHub
          </motion.p>
        </motion.div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <input
              type="text"
              placeholder="Search for help articles, guides, or topics..."
              className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Button 
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white"
              size="sm"
            >
              🔍
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Help Categories */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-6">Browse by Category</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {helpCategories.map((category, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Card className="hover:shadow-xl transition-all duration-300 cursor-pointer bg-white/80 backdrop-blur-sm border-0 shadow-lg" onClick={category.action}>
                    <CardHeader>
                      <div className="flex items-center space-x-3">
                        <motion.span 
                          className="text-2xl"
                          whileHover={{ scale: 1.2, rotate: 10 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          {category.icon}
                        </motion.span>
                        <div>
                          <CardTitle className="text-lg">{category.title}</CardTitle>
                          <motion.div
                            whileHover={{ scale: 1.05 }}
                          >
                            <Badge variant="secondary" className="text-xs bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                              {category.articles} articles
                            </Badge>
                          </motion.div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <motion.p 
                        className="text-gray-600"
                        whileHover={{ color: '#374151' }}
                        transition={{ duration: 0.2 }}
                      >
                        {category.description}
                      </motion.p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Links */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Links</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {quickLinks.map((link, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="w-full justify-start border-gray-300 text-gray-700 hover:bg-gray-50"
                    onClick={link.action}
                  >
                    {link.title}
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* Recent Tickets */}
            <Card>
              <CardHeader>
                <CardTitle>Your Recent Tickets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentTickets.map((ticket) => (
                    <div key={ticket.id} className="p-3 border rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-medium text-sm">{ticket.id}</span>
                        <Badge 
                          variant={
                            ticket.status === 'Open' ? 'destructive' :
                            ticket.status === 'In Progress' ? 'default' : 'secondary'
                          }
                          className="text-xs"
                        >
                          {ticket.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-1">{ticket.subject}</p>
                      <p className="text-xs text-gray-500">{ticket.lastUpdate}</p>
                    </div>
                  ))}
                </div>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="w-full mt-4"
                  onClick={() => onNavigate('track-ticket')}
                >
                  View All Tickets
                </Button>
              </CardContent>
            </Card>

            {/* Contact Support */}
            <Card>
              <CardHeader>
                <CardTitle>Need More Help?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Can't find what you're looking for? Our support team is here to help.
                </p>
                <div className="space-y-2">
                  <Button 
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    onClick={() => onNavigate('submit-ticket')}
                  >
                    Submit New Ticket
                  </Button>
                  <div className="text-center text-sm text-gray-500">
                    <p>📞 +20 2 1234 5678</p>
                    <p>📧 support@auctionshub.com</p>
                    <p>🕒 Sun-Thu: 9AM-6PM EET</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Popular Articles */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Popular Articles</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => onNavigate('faqs')}>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">How to verify accident vehicle condition?</h3>
                <p className="text-sm text-gray-600 mb-3">Learn about our vehicle inspection process and what to look for.</p>
                <Badge variant="secondary" className="text-xs">Most viewed</Badge>
              </CardContent>
            </Card>
            
            <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => onNavigate('faqs')}>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Understanding seized asset auctions</h3>
                <p className="text-sm text-gray-600 mb-3">Complete guide to bidding on government seized assets.</p>
                <Badge variant="secondary" className="text-xs">Recently updated</Badge>
              </CardContent>
            </Card>
            
            <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => onNavigate('faqs')}>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Real estate auction process</h3>
                <p className="text-sm text-gray-600 mb-3">Step-by-step guide to participating in property auctions.</p>
                <Badge variant="secondary" className="text-xs">Popular</Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}