import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Navigation } from './Navigation';
import { AppView, User } from '../App';
import { 
  Users, 
  Gavel, 
  FileText, 
  DollarSign, 
  Bell, 
  Settings, 
  BarChart3, 
  UserCheck, 
  AlertTriangle, 
  CheckCircle,
  Clock,
  TrendingUp,
  Shield,
  HeadphonesIcon,
  QrCode,
  Upload
} from 'lucide-react';

interface AdminDashboardProps {
  user: User;
  onNavigate: (view: AppView) => void;
  onLogout: () => void;
}

export function AdminDashboard({ user, onNavigate, onLogout }: AdminDashboardProps) {
  const [recentActivity] = useState([
    { id: '1', type: 'user_registration', description: 'New seller registration: TechTrade Solutions', time: '5 minutes ago', status: 'pending' },
    { id: '2', type: 'auction_ending', description: '2020 BMW X6 M50i auction ending in 2 hours', time: '10 minutes ago', status: 'urgent' },
    { id: '3', type: 'payment_received', description: 'Subscription payment received: John Doe (Buyer)', time: '15 minutes ago', status: 'completed' },
    { id: '4', type: 'support_ticket', description: 'New support ticket: Bidding issue reported', time: '30 minutes ago', status: 'open' },
    { id: '5', type: 'document_verification', description: 'Commercial registration uploaded by AutoParts Cairo', time: '1 hour ago', status: 'pending' }
  ]);

  const quickStats = [
    { title: 'Total Users', value: '2,847', change: '+12%', icon: Users, color: 'text-blue-600 bg-blue-100' },
    { title: 'Active Auctions', value: '156', change: '+8%', icon: Gavel, color: 'text-green-600 bg-green-100' },
    { title: 'Pending Approvals', value: '23', change: '-5%', icon: UserCheck, color: 'text-orange-600 bg-orange-100' },
    { title: 'Revenue (This Month)', value: 'EGP 1.2M', change: '+18%', icon: DollarSign, color: 'text-purple-600 bg-purple-100' },
    { title: 'Support Tickets', value: '45', change: '+3%', icon: HeadphonesIcon, color: 'text-red-600 bg-red-100' },
    { title: 'System Alerts', value: '7', change: '-2%', icon: AlertTriangle, color: 'text-yellow-600 bg-yellow-100' }
  ];

  const quickActions = [
    {
      title: 'User Management',
      description: 'Manage users, verify documents, activate accounts',
      icon: Users,
      color: 'from-blue-500 to-blue-600',
      action: () => onNavigate('admin-user-management')
    },
    {
      title: 'Auction Management',
      description: 'Create, review, and manage auction listings',
      icon: Gavel,
      color: 'from-green-500 to-green-600',
      action: () => onNavigate('admin-auction-management')
    },
    {
      title: 'Winner Confirmation',
      description: 'Review and approve auction winners',
      icon: CheckCircle,
      color: 'from-purple-500 to-purple-600',
      action: () => onNavigate('admin-winner-confirmation')
    },
    {
      title: 'Payment Management',
      description: 'Monitor transactions and subscription payments',
      icon: DollarSign,
      color: 'from-orange-500 to-orange-600',
      action: () => onNavigate('admin-payment-management')
    },
    {
      title: 'Support Tickets',
      description: 'View and respond to user support requests',
      icon: HeadphonesIcon,
      color: 'from-red-500 to-red-600',
      action: () => onNavigate('admin-support-tickets')
    },
    {
      title: 'System Settings',
      description: 'Configure platform settings and permissions',
      icon: Settings,
      color: 'from-gray-500 to-gray-600',
      action: () => onNavigate('admin-system-settings')
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'urgent': return 'bg-red-100 text-red-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'open': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'user_registration': return <Users className="w-4 h-4" />;
      case 'auction_ending': return <Clock className="w-4 h-4" />;
      case 'payment_received': return <DollarSign className="w-4 h-4" />;
      case 'support_ticket': return <HeadphonesIcon className="w-4 h-4" />;
      case 'document_verification': return <FileText className="w-4 h-4" />;
      default: return <Bell className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation user={user} currentView="admin-dashboard" onNavigate={onNavigate} onLogout={onLogout} />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-2">
            <motion.div
              animate={{ rotate: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            >
              <Shield className="w-8 h-8 text-purple-600" />
            </motion.div>
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          </div>
          <p className="text-gray-600">Monitor and manage the AuctionsHub platform</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
          {quickStats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className={`p-3 rounded-lg ${stat.color}`}>
                      <stat.icon className="w-6 h-6" />
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <div className={`text-sm ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                        {stat.change}
                      </div>
                    </div>
                  </div>
                  <div className="mt-3">
                    <p className="text-sm text-gray-600">{stat.title}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Quick Actions */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Actions Grid */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5" />
                  <span>Quick Actions</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {quickActions.map((action, index) => (
                    <motion.div
                      key={action.title}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Card 
                        className="cursor-pointer hover:shadow-md transition-all border-2 hover:border-blue-200"
                        onClick={action.action}
                      >
                        <CardContent className="p-6">
                          <div className="flex items-start space-x-4">
                            <div className={`p-3 rounded-lg bg-gradient-to-r ${action.color} text-white`}>
                              <action.icon className="w-6 h-6" />
                            </div>
                            <div className="flex-1">
                              <h3 className="font-medium mb-1">{action.title}</h3>
                              <p className="text-sm text-gray-600">{action.description}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Bell className="w-5 h-5" />
                  <span>Recent Activity</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <motion.div
                      key={activity.id}
                      className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 transition-colors"
                      whileHover={{ x: 2 }}
                    >
                      <div className="flex-shrink-0">
                        {getActivityIcon(activity.type)}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm">{activity.description}</p>
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                      <Badge className={getStatusColor(activity.status)}>
                        {activity.status}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
                <Button variant="ghost" className="w-full mt-4" onClick={() => onNavigate('admin-notifications')}>
                  View All Activity
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - System Status & Tools */}
          <div className="space-y-8">
            {/* System Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="w-5 h-5" />
                  <span>System Status</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Platform Status</span>
                  <Badge className="bg-green-100 text-green-800">Online</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Payment Gateway</span>
                  <Badge className="bg-green-100 text-green-800">Connected</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Email Service</span>
                  <Badge className="bg-green-100 text-green-800">Active</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">SMS Service</span>
                  <Badge className="bg-yellow-100 text-yellow-800">Limited</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Database</span>
                  <Badge className="bg-green-100 text-green-800">Healthy</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Quick Tools */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Tools</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  className="w-full justify-start" 
                  variant="outline"
                  onClick={() => onNavigate('admin-qr-management')}
                >
                  <QrCode className="w-4 h-4 mr-2" />
                  Generate QR Code
                </Button>
                <Button 
                  className="w-full justify-start" 
                  variant="outline"
                  onClick={() => onNavigate('admin-document-upload')}
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Documents
                </Button>
                <Button 
                  className="w-full justify-start" 
                  variant="outline"
                  onClick={() => onNavigate('admin-notifications')}
                >
                  <Bell className="w-4 h-4 mr-2" />
                  Send Notifications
                </Button>
                <Button 
                  className="w-full justify-start" 
                  variant="outline"
                  onClick={() => onNavigate('admin-reports')}
                >
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Generate Reports
                </Button>
              </CardContent>
            </Card>

            {/* Platform Statistics */}
            <Card>
              <CardHeader>
                <CardTitle>Platform Overview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Total Auctions</span>
                  <span className="font-medium">1,247</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Completed Deals</span>
                  <span className="font-medium">892</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Active Tenders</span>
                  <span className="font-medium">34</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Success Rate</span>
                  <span className="font-medium text-green-600">94.2%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Avg. Auction Value</span>
                  <span className="font-medium">EGP 15,420</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}