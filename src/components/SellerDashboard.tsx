import React from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { AppView, User } from '../App';
import { 
  Plus, 
  Package, 
  TrendingUp, 
  Users, 
  Eye, 
  Edit,
  BarChart3,
  Calendar,
  DollarSign,
  ShoppingCart,
  Star
} from 'lucide-react';

interface SellerDashboardProps {
  user: User;
  onNavigate: (view: AppView) => void;
  onLogout: () => void;
}

export function SellerDashboard({ user, onNavigate, onLogout }: SellerDashboardProps) {
  const myProducts = [
    { id: '1', name: 'iPhone 15 Pro Max', status: 'Live Auction', currentBid: 1350, bids: 32 },
    { id: '2', name: 'MacBook Pro M4', status: 'Scheduled', startDate: '15 Jan 2025', bids: 0 },
    { id: '3', name: 'Gaming PC Setup', status: 'Draft', bids: 0 }
  ];

  const performanceStats = [
    { label: 'Total Sales', value: 'EGP 125,000' },
    { label: 'Active Auctions', value: '5' },
    { label: 'Success Rate', value: '95%' },
    { label: 'Avg. Sale Price', value: 'EGP 8,500' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">Z</span>
              </div>
              <span className="text-xl font-bold">Zayed</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                  <span className="text-sm">👤</span>
                </div>
                <span className="text-sm">{user.name}</span>
              </div>
              <Button variant="ghost" onClick={onLogout}>Logout</Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Seller Dashboard</h1>
          <p className="text-gray-600">Manage your products and track auction performance.</p>
        </div>

        {/* Performance Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {performanceStats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-blue-600 mb-2">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* My Products */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>My Products</CardTitle>
                <Button onClick={() => onNavigate('add-product')}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Product
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {myProducts.map((product) => (
                    <div key={product.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h3 className="font-medium">{product.name}</h3>
                        <div className="flex items-center space-x-2 mt-1">
                          <Badge variant={
                            product.status === 'Live Auction' ? 'default' :
                            product.status === 'Scheduled' ? 'secondary' : 'outline'
                          }>
                            {product.status}
                          </Badge>
                          {product.status === 'Live Auction' && (
                            <span className="text-sm text-gray-600">
                              Current: EGP {product.currentBid} • {product.bids} bids
                            </span>
                          )}
                          {product.status === 'Scheduled' && (
                            <span className="text-sm text-gray-600">
                              Starts: {product.startDate}
                            </span>
                          )}
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        {product.status === 'Draft' ? (
                          <>
                            <Edit className="w-4 h-4 mr-1" />
                            Edit
                          </>
                        ) : (
                          <>
                            <Eye className="w-4 h-4 mr-1" />
                            View
                          </>
                        )}
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600">
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Create New Auction
                  </Button>
                </motion.div>
                
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => onNavigate('tender-listing')}
                  >
                    <Calendar className="w-4 h-4 mr-2" />
                    Create New Tender
                  </Button>
                </motion.div>
                
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => onNavigate('add-product')}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Product
                  </Button>
                </motion.div>
                
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button 
                    variant="ghost" 
                    className="w-full"
                    onClick={() => onNavigate('preferred-buyers')}
                  >
                    <Users className="w-4 h-4 mr-2" />
                    Preferred Buyers
                  </Button>
                </motion.div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="p-2 bg-green-50 rounded">
                    iPhone 15 Pro Max received a new bid of EGP 1,350
                  </div>
                  <div className="p-2 bg-blue-50 rounded">
                    MacBook Pro M4 auction scheduled for Jan 15
                  </div>
                  <div className="p-2 bg-gray-50 rounded">
                    Gaming PC Setup saved as draft
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}