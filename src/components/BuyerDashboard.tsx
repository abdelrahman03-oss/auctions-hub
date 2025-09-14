import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Navigation } from './Navigation';
import { AppView, User, AuctionItem } from '../App';

interface BuyerDashboardProps {
  user: User;
  onNavigate: (view: AppView, auction?: AuctionItem) => void;
  onLogout: () => void;
}

export function BuyerDashboard({ user, onNavigate, onLogout }: BuyerDashboardProps) {
  const [showNotifications, setShowNotifications] = useState(false);

  const activeAuctions = [
    {
      id: '1',
      title: '2020 BMW X6 M50i - Accident Damage (Front End)',
      description: 'BMW X6 with front-end damage, engine intact, salvage title available. Insurance verified.',
      image: 'https://images.unsplash.com/photo-1756363938027-29f1dbe99e51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhkYW1hZ2VkJTIwY2FyJTIwYWNjaWRlbnQlMjB2ZWhpY2xlfGVufDF8fHx8MTc1NzI0MjU1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      currentBid: 185000,
      startingPrice: 160000,
      reservePrice: 220000,
      endTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      isLive: true,
      sellerId: '123',
      condition: 'Accident Damage',
      specifications: {
        'Year': '2020',
        'Mileage': '45,000 km',
        'Damage': 'Front End',
        'Title': 'Salvage Available'
      },
      bidHistory: [
        { bidder: 'You', amount: 185000, timestamp: new Date() },
        { bidder: 'Bidder 2', amount: 175000, timestamp: new Date() }
      ]
    },
    {
      id: '2',
      title: 'Seized Villa - New Cairo (Bank Asset)',
      description: '4-bedroom villa with pool, seized by bank for loan default. Clear title transfer available.',
      image: 'https://images.unsplash.com/photo-1756342613984-75154edc49b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZWFsJTIwZXN0YXRlJTIwaG91c2UlMjBhdWN0aW9ufGVufDF8fHx8MTc1NzI0MjU1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      currentBid: 3450000,
      startingPrice: 3200000,
      reservePrice: 3800000,
      endTime: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
      isLive: true,
      sellerId: '124',
      condition: 'Excellent',
      specifications: {
        'Area': '400 sqm',
        'Bedrooms': '4',
        'Pool': 'Yes',
        'Location': 'New Cairo'
      },
      bidHistory: []
    }
  ];

  const myBids = [
    { id: '1', item: '2020 BMW X6 M50i - Accident Damage', amount: 185000, status: 'Winning', timeLeft: '2d 15h' },
    { id: '2', item: 'Seized Luxury Watch Collection', amount: 128000, status: 'Outbid', timeLeft: '5h 30m' },
    { id: '3', item: '2019 Mercedes C300 - Total Loss', amount: 145000, status: 'Lost', timeLeft: 'Ended' }
  ];

  const notifications = [
    { id: '1', type: 'bid', message: 'You are currently winning the iPhone 15 Pro Max auction!', time: '5 minutes ago', isRead: false },
    { id: '2', type: 'outbid', message: 'You have been outbid on Gaming PC RTX 4090', time: '1 hour ago', isRead: false },
    { id: '3', type: 'auction_end', message: 'Auction for Luxury Watch ended. You did not win.', time: '2 hours ago', isRead: true }
  ];

  const activeTenders = [
    { id: '1', title: 'Government Office Supplies 2025', deadline: '15 Jan 2025', status: 'Submitted' },
    { id: '2', title: 'Public Transport Equipment', deadline: '20 Jan 2025', status: 'Draft' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation user={user} currentView="buyer-dashboard" onNavigate={onNavigate} onLogout={onLogout} />

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user.name}!</h1>
          <p className="text-gray-600">Here's what's happening with your auctions and bids.</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-blue-600 mb-2">3</div>
              <div className="text-sm text-gray-600">Active Bids</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-green-600 mb-2">1</div>
              <div className="text-sm text-gray-600">Winning</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-orange-600 mb-2">12</div>
              <div className="text-sm text-gray-600">Watching</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-purple-600 mb-2">EGP 5,250</div>
              <div className="text-sm text-gray-600">Total Bids</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Active Auctions */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Active Auctions</CardTitle>
                <Button variant="outline" onClick={() => onNavigate('auction-listing')}>
                  View All
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {activeAuctions.map((auction) => (
                    <div key={auction.id} className="flex items-center space-x-4 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                         onClick={() => onNavigate('auction-detail', auction)}>
                      <div className="w-16 h-16 relative">
                        <ImageWithFallback 
                          src={auction.image}
                          alt={auction.title}
                          className="w-full h-full object-cover rounded"
                        />
                        <Badge className="absolute -top-2 -right-2 bg-red-500 text-xs">Live</Badge>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium">{auction.title}</h3>
                        <p className="text-sm text-gray-600">Current Bid: EGP {auction.currentBid.toLocaleString()}</p>
                        <p className="text-xs text-gray-500">Ends in 2d 15h</p>
                      </div>
                      <Button size="sm" onClick={() => onNavigate('auction-detail', auction)}>Bid Now</Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* My Bids */}
            <Card>
              <CardHeader>
                <CardTitle>My Bids</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {myBids.map((bid) => (
                    <div key={bid.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <h4 className="font-medium">{bid.item}</h4>
                        <p className="text-sm text-gray-600">Bid: EGP {bid.amount.toLocaleString()}</p>
                      </div>
                      <div className="text-right">
                        <Badge 
                          variant={bid.status === 'Winning' ? 'default' : bid.status === 'Outbid' ? 'destructive' : 'secondary'}
                        >
                          {bid.status}
                        </Badge>
                        <p className="text-xs text-gray-500 mt-1">{bid.timeLeft}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Active Tenders */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Active Tenders</CardTitle>
                <Button variant="outline" onClick={() => onNavigate('tender-listing')}>
                  View All
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {activeTenders.map((tender) => (
                    <div key={tender.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <h4 className="font-medium">{tender.title}</h4>
                        <p className="text-sm text-gray-600">Deadline: {tender.deadline}</p>
                      </div>
                      <Badge variant={tender.status === 'Submitted' ? 'default' : 'secondary'}>
                        {tender.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Notifications */}
            <Card>
              <CardHeader>
                <CardTitle>Notifications</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {notifications.map((notification) => (
                    <div key={notification.id} className={`p-3 rounded-lg ${notification.isRead ? 'bg-gray-50' : 'bg-blue-50'}`}>
                      <p className="text-sm">{notification.message}</p>
                      <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                    </div>
                  ))}
                </div>
                <Button variant="ghost" size="sm" className="w-full mt-4" onClick={() => setShowNotifications(!showNotifications)}>
                  {showNotifications ? 'Hide Notifications' : 'View All Notifications'}
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white" onClick={() => onNavigate('auction-listing')}>
                  Browse Auctions
                </Button>
                <Button variant="outline" className="w-full border-gray-300 text-gray-700 hover:bg-gray-50" onClick={() => onNavigate('tender-listing')}>
                  Browse Tenders
                </Button>
                <Button variant="outline" className="w-full border-gray-300 text-gray-700 hover:bg-gray-50" onClick={() => onNavigate('my-bids')}>
                  My Bids
                </Button>
                <Button variant="outline" className="w-full border-gray-300 text-gray-700 hover:bg-gray-50" onClick={() => onNavigate('my-deals')}>
                  My Deals
                </Button>
              </CardContent>
            </Card>

            {/* Account Status */}
            <Card>
              <CardHeader>
                <CardTitle>Account Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Subscription</span>
                    <Badge variant="default">Active</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Verification</span>
                    <Badge variant="default">Verified</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Member Since</span>
                    <span className="text-sm text-gray-600">Jan 2025</span>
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