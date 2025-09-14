import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Navigation } from './Navigation';
import { AppView, User } from '../App';

interface MyDealsProps {
  user: User;
  onNavigate: (view: AppView) => void;
  onLogout: () => void;
}

export function MyDeals({ user, onNavigate, onLogout }: MyDealsProps) {
  const [selectedFilter, setSelectedFilter] = useState('all');

  // Mock data for different user roles
  const buyerDeals = [
    {
      id: '1',
      title: '2020 BMW X6 M50i - Accident Damage',
      type: 'auction',
      status: 'winning',
      currentBid: 185000,
      myBid: 185000,
      endTime: '2d 15h',
      image: 'https://images.unsplash.com/photo-1756363938027-29f1dbe99e51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhkYW1hZ2VkJTIwY2FyJTIwYWNjaWRlbnQlMjB2ZWhpY2xlfGVufDF8fHx8MTc1NzI0MjU1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: '2',
      title: 'Seized Luxury Watch Collection',
      type: 'auction',
      status: 'outbid',
      currentBid: 135000,
      myBid: 128000,
      endTime: '5h 30m',
      image: 'https://images.unsplash.com/photo-1667013829921-b1c1719a0cfa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhzZWl6ZWQlMjBsdXh1cnklMjBnb29kcyUyMGpld2VscnklMjBhc3NldHN8ZW58MXx8fHwxNzU3MjQyNTc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: '3',
      title: 'Government Office Equipment Tender',
      type: 'tender',
      status: 'submitted',
      submissionDate: '5 days ago',
      deadline: '10 days',
      image: 'https://images.unsplash.com/photo-1682024768938-4834077b3829?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhidXNpbmVzcyUyMHByb2Zlc3Npb25hbCUyMGF1Y3Rpb258ZW58MXx8fHwxNzU3MjQwODU0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
  ];

  const sellerDeals = [
    {
      id: '1',
      title: '2019 Mercedes C300 - Total Loss',
      type: 'auction',
      status: 'live',
      currentBid: 154200,
      startingPrice: 140000,
      endTime: '1d 8h',
      bids: 23,
      watchers: 45,
      image: 'https://images.unsplash.com/photo-1756363938027-29f1dbe99e51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhkYW1hZ2VkJTIwY2FyJTIwYWNjaWRlbnQlMjB2ZWhpY2xlfGVufDF8fHx8MTc1NzI0MjU1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: '2',
      title: 'Seized Electronics Package',
      type: 'auction',
      status: 'scheduled',
      startDate: '15 Jan 2025',
      startingPrice: 85000,
      image: 'https://images.unsplash.com/photo-1667013829921-b1c1719a0cfa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhzZWl6ZWQlMjBsdXh1cnklMjBnb29kcyUyMGpld2VscnklMjBhc3NldHN8ZW58MXx8fHwxNzU3MjQyNTc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
  ];

  const getDealsData = () => {
    return user.role === 'seller' ? sellerDeals : buyerDeals;
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      'winning': { variant: 'default' as const, text: 'Winning', color: 'bg-green-600' },
      'outbid': { variant: 'destructive' as const, text: 'Outbid', color: 'bg-red-600' },
      'submitted': { variant: 'secondary' as const, text: 'Submitted', color: 'bg-blue-600' },
      'live': { variant: 'default' as const, text: 'Live Auction', color: 'bg-green-600' },
      'scheduled': { variant: 'secondary' as const, text: 'Scheduled', color: 'bg-orange-600' },
      'completed': { variant: 'outline' as const, text: 'Completed', color: 'bg-gray-600' }
    };
    return variants[status as keyof typeof variants] || variants.completed;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation user={user} currentView="my-deals" onNavigate={onNavigate} onLogout={onLogout} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            {user.role === 'seller' ? 'My Listed Assets' : 'My Active Deals'}
          </h1>
          <p className="text-gray-600">
            {user.role === 'seller' 
              ? 'Track your asset listings and auction performance'
              : 'Monitor your bids, auctions, and tender submissions'
            }
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-blue-600 mb-2">
                {user.role === 'seller' ? '2' : '3'}
              </div>
              <div className="text-sm text-gray-600">Active Deals</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-green-600 mb-2">
                {user.role === 'seller' ? 'EGP 154K' : '1'}
              </div>
              <div className="text-sm text-gray-600">
                {user.role === 'seller' ? 'Highest Bid' : 'Winning'}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-orange-600 mb-2">
                {user.role === 'seller' ? '45' : '12'}
              </div>
              <div className="text-sm text-gray-600">
                {user.role === 'seller' ? 'Watchers' : 'Watching'}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-purple-600 mb-2">
                {user.role === 'seller' ? '95%' : 'EGP 313K'}
              </div>
              <div className="text-sm text-gray-600">
                {user.role === 'seller' ? 'Success Rate' : 'Total Bids'}
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="active" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
            <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
            <TabsTrigger value="drafts">Drafts</TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">Active Deals</h2>
              <div className="flex space-x-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  className="border-gray-300 text-gray-700 hover:bg-gray-50"
                >
                  Filter
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="border-gray-300 text-gray-700 hover:bg-gray-50"
                >
                  Sort
                </Button>
              </div>
            </div>

            <div className="grid gap-6">
              {getDealsData().map((deal) => {
                const statusInfo = getStatusBadge(deal.status);
                
                return (
                  <Card key={deal.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-24 h-24 relative flex-shrink-0">
                          <ImageWithFallback 
                            src={deal.image}
                            alt={deal.title}
                            className="w-full h-full object-cover rounded-lg"
                          />
                          <Badge className={`absolute -top-2 -right-2 text-xs ${statusInfo.color} text-white`}>
                            {deal.type === 'auction' ? '🔨' : '📋'}
                          </Badge>
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h3 className="font-bold text-lg">{deal.title}</h3>
                              <Badge variant={statusInfo.variant} className="mt-1">
                                {statusInfo.text}
                              </Badge>
                            </div>
                            <div className="text-right">
                              {deal.type === 'auction' && 'currentBid' in deal && (
                                <>
                                  <div className="text-lg font-bold text-blue-600">
                                    EGP {deal.currentBid.toLocaleString()}
                                  </div>
                                  {user.role === 'buyer' && 'myBid' in deal && (
                                    <div className="text-sm text-gray-600">
                                      My bid: EGP {deal.myBid.toLocaleString()}
                                    </div>
                                  )}
                                </>
                              )}
                              {deal.type === 'tender' && 'submissionDate' in deal && (
                                <div className="text-sm text-gray-600">
                                  Submitted: {deal.submissionDate}
                                </div>
                              )}
                            </div>
                          </div>
                          
                          <div className="flex justify-between items-center">
                            <div className="space-y-1">
                              {deal.type === 'auction' && 'endTime' in deal && (
                                <div className="text-sm text-gray-600">
                                  {deal.status === 'scheduled' ? 'Starts in' : 'Ends in'}: {deal.endTime}
                                </div>
                              )}
                              {user.role === 'seller' && 'bids' in deal && (
                                <div className="text-sm text-gray-600">
                                  {deal.bids} bids • {deal.watchers} watching
                                </div>
                              )}
                            </div>
                            
                            <div className="flex space-x-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                className="border-gray-300 text-gray-700 hover:bg-gray-50"
                              >
                                View Details
                              </Button>
                              {user.role === 'buyer' && deal.status === 'winning' && (
                                <Button 
                                  size="sm"
                                  className="bg-green-600 hover:bg-green-700 text-white"
                                >
                                  Increase Bid
                                </Button>
                              )}
                              {user.role === 'seller' && deal.status === 'live' && (
                                <Button 
                                  size="sm"
                                  className="bg-blue-600 hover:bg-blue-700 text-white"
                                >
                                  Monitor
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="completed">
            <div className="text-center py-12">
              <p className="text-gray-500">No completed deals yet.</p>
              <Button 
                className="mt-4 bg-blue-600 hover:bg-blue-700 text-white"
                onClick={() => onNavigate('auction-listing')}
              >
                Browse Auctions
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="scheduled">
            <div className="text-center py-12">
              <p className="text-gray-500">No scheduled deals.</p>
            </div>
          </TabsContent>

          <TabsContent value="drafts">
            <div className="text-center py-12">
              <p className="text-gray-500">No draft listings.</p>
              {user.role === 'seller' && (
                <Button 
                  className="mt-4 bg-blue-600 hover:bg-blue-700 text-white"
                  onClick={() => onNavigate('my-products')}
                >
                  Create New Listing
                </Button>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}