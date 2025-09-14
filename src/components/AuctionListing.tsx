import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Navigation } from './Navigation';
import { AppView, User, AuctionItem } from '../App';

interface AuctionListingProps {
  user: User;
  onNavigate: (view: AppView, auction?: AuctionItem) => void;
  onLogout: () => void;
}

export function AuctionListing({ user, onNavigate, onLogout }: AuctionListingProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('ending-soon');
  const [filterCategory, setFilterCategory] = useState('all');

  const auctions: AuctionItem[] = [
    {
      id: '1',
      title: '2020 BMW X6 M50i - Accident Damage (Front End)',
      description: 'BMW X6 with front-end damage, engine intact, salvage title available.',
      image: 'https://images.unsplash.com/photo-1756363938027-29f1dbe99e51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYW1hZ2VkJTIwY2FyJTIwYWNjaWRlbnQlMjB2ZWhpY2xlfGVufDF8fHx8MTc1NzI0MjU1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      currentBid: 185000,
      startingPrice: 160000,
      reservePrice: 220000,
      endTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      isLive: true,
      sellerId: '123',
      condition: 'Accident Damage',
      specifications: { 'Year': '2020', 'Mileage': '45,000 km', 'Damage': 'Front End' },
      bidHistory: []
    },
    {
      id: '2',
      title: 'Seized Villa - New Cairo (Bank Asset)',
      description: '4-bedroom villa with pool, seized by bank for loan default.',
      image: 'https://images.unsplash.com/photo-1756342613984-75154edc49b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZWFsJTIwZXN0YXRlJTIwaG91c2UlMjBhdWN0aW9ufGVufDF8fHx8MTc1NzI0MjU1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      currentBid: 3450000,
      startingPrice: 3200000,
      reservePrice: 3800000,
      endTime: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
      isLive: true,
      sellerId: '124',
      condition: 'Excellent',
      specifications: { 'Area': '400 sqm', 'Bedrooms': '4', 'Pool': 'Yes' },
      bidHistory: []
    },
    {
      id: '3',
      title: '2019 Mercedes C300 - Insurance Total Loss',
      description: 'Mercedes C300 declared total loss by insurance, repairable.',
      image: 'https://images.unsplash.com/photo-1756363938027-29f1dbe99e51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYW1hZ2VkJTIwY2FyJTIwYWNjaWRlbnQlMjB2ZWhpY2xlfGVufDF8fHx8MTc1NzI0MjU1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      currentBid: 154200,
      startingPrice: 140000,
      reservePrice: 180000,
      endTime: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
      isLive: true,
      sellerId: '125',
      condition: 'Total Loss',
      specifications: { 'Year': '2019', 'Mileage': '65,000 km', 'Insurance': 'Total Loss' },
      bidHistory: []
    },
    {
      id: '4',
      title: 'Seized Luxury Watch Collection - Government Asset',
      description: 'Collection of luxury watches seized in criminal case.',
      image: 'https://images.unsplash.com/photo-1667013829921-b1c1719a0cfa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWl6ZWQlMjBsdXh1cnklMjBnb29kcyUyMGpld2VscnklMjBhc3NldHN8ZW58MXx8fHwxNzU3MjQyNTc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      currentBid: 128000,
      startingPrice: 120000,
      reservePrice: 150000,
      endTime: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      isLive: true,
      sellerId: '126',
      condition: 'Excellent',
      specifications: { 'Brands': 'Rolex, Omega', 'Count': '12 pieces', 'Authentication': 'Verified' },
      bidHistory: []
    },
    {
      id: '5',
      title: 'Commercial Building - Bank Foreclosure',
      description: '3-story commercial building foreclosed by bank.',
      image: 'https://images.unsplash.com/photo-1756342613984-75154edc49b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZWFsJTIwZXN0YXRlJTIwaG91c2UlMjBhdWN0aW9ufGVufDF8fHx8MTc1NzI0MjU1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      currentBid: 2180000,
      startingPrice: 2000000,
      reservePrice: 2500000,
      endTime: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
      isLive: true,
      sellerId: '127',
      condition: 'Good',
      specifications: { 'Floors': '3', 'Area': '600 sqm', 'Location': 'Downtown Cairo' },
      bidHistory: []
    },
    {
      id: '6',
      title: '2021 Audi A6 - Flood Damage',
      description: 'Audi A6 with flood damage, needs restoration.',
      image: 'https://images.unsplash.com/photo-1756363938027-29f1dbe99e51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhkYW1hZ2VkJTIwY2FyJTIwYWNjaWRlbnQlMjB2ZWhpY2xlfGVufDF8fHx8MTc1NzI0MjU1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      currentBid: 98000,
      startingPrice: 85000,
      reservePrice: 120000,
      endTime: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000),
      isLive: true,
      sellerId: '128',
      condition: 'Flood Damage',
      specifications: { 'Year': '2021', 'Mileage': '32,000 km', 'Damage': 'Water/Flood' },
      bidHistory: []
    },
    {
      id: '7',
      title: 'Seized Jewelry Collection - Court Order',
      description: 'Gold and diamond jewelry collection from court seizure.',
      image: 'https://images.unsplash.com/photo-1667013829921-b1c1719a0cfa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhzZWl6ZWQlMjBsdXh1cnklMjBnb29kcyUyMGpld2VscnklMjBhc3NldHN8ZW58MXx8fHwxNzU3MjQyNTc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      currentBid: 76000,
      startingPrice: 65000,
      reservePrice: 90000,
      endTime: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      isLive: true,
      sellerId: '129',
      condition: 'Excellent',
      specifications: { 'Gold': '24K', 'Diamonds': 'Certified', 'Pieces': '25 items' },
      bidHistory: []
    },
    {
      id: '8',
      title: 'Penthouse Apartment - Seized Asset',
      description: 'Luxury penthouse seized from criminal proceedings.',
      image: 'https://images.unsplash.com/photo-1756342613984-75154edc49b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZWFsJTIwZXN0YXRlJTIwaG91c2UlMjBhdWN0aW9ufGVufDF8fHx8MTc1NzI0MjU1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      currentBid: 4215000,
      startingPrice: 4000000,
      reservePrice: 4800000,
      endTime: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
      isLive: true,
      sellerId: '130',
      condition: 'Luxury',
      specifications: { 'Bedrooms': '3', 'Area': '350 sqm', 'View': 'Nile View' },
      bidHistory: []
    }
  ];

  const getTimeLeft = (endTime: Date) => {
    const now = new Date();
    const diff = endTime.getTime() - now.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    return `${days}d ${hours}h`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation user={user} currentView="auction-listing" onNavigate={onNavigate} onLogout={onLogout} />

      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h1 
            className="text-3xl font-bold mb-2"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Asset Recovery Auctions
          </motion.h1>
          <motion.p 
            className="text-gray-600"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Discover accident vehicles, seized assets, and foreclosed real estate in our verified asset recovery auctions.
          </motion.p>
        </motion.div>

        {/* Live Auction Status */}
        <motion.div 
          className="bg-gradient-to-r from-red-500 via-red-600 to-pink-600 text-white rounded-lg p-4 mb-8 shadow-lg"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <motion.div 
                className="w-3 h-3 bg-white rounded-full"
                animate={{ 
                  scale: [1, 1.3, 1],
                  opacity: [1, 0.7, 1]
                }}
                transition={{ 
                  duration: 1.5, 
                  repeat: Infinity 
                }}
              />
              <motion.span 
                className="font-medium"
                animate={{ x: [0, 2, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                32 active auctions found
              </motion.span>
            </div>
            <motion.div 
              className="text-sm"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Last updated every 15 seconds
            </motion.div>
          </div>
        </motion.div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg p-6 mb-8 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <Input
                placeholder="Search auctions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
            </div>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="accident-vehicles">Accident Vehicles</SelectItem>
                <SelectItem value="real-estate">Real Estate</SelectItem>
                <SelectItem value="seized-assets">Seized Assets</SelectItem>
                <SelectItem value="bank-foreclosure">Bank Foreclosure</SelectItem>
                <SelectItem value="insurance-total-loss">Insurance Total Loss</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger>
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ending-soon">Ending Soon</SelectItem>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="most-bids">Most Bids</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Auction Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {auctions.map((auction, index) => (
            <motion.div
              key={auction.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -8, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer bg-white/80 backdrop-blur-sm border-0 shadow-lg"
                    onClick={() => onNavigate('auction-detail', auction)}>
                <div className="relative overflow-hidden group">
                  <motion.div 
                    className="aspect-square"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ImageWithFallback 
                      src={auction.image}
                      alt={auction.title}
                      className="w-full h-full object-cover transition-transform duration-300"
                    />
                  </motion.div>
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                  <motion.div
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <Badge className="absolute top-3 left-3 bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg">
                      <div className="flex items-center space-x-1">
                        <motion.div 
                          className="w-2 h-2 bg-white rounded-full"
                          animate={{ 
                            scale: [1, 1.3, 1],
                            opacity: [1, 0.7, 1]
                          }}
                          transition={{ 
                            duration: 1.5, 
                            repeat: Infinity 
                          }}
                        />
                        <span>Live</span>
                      </div>
                    </Badge>
                  </motion.div>
                  <motion.div 
                    className="absolute top-3 right-3 bg-black/70 text-white px-2 py-1 rounded text-xs"
                    animate={{ opacity: [0.8, 1, 0.8] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {getTimeLeft(auction.endTime)}
                  </motion.div>
                </div>
                
                <CardContent className="p-4">
                  <motion.h3 
                    className="font-bold mb-2 line-clamp-2"
                    whileHover={{ color: '#2563eb' }}
                    transition={{ duration: 0.2 }}
                  >
                    {auction.title}
                  </motion.h3>
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Current Bid</span>
                      <motion.span 
                        className="font-bold text-blue-600"
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        EGP {auction.currentBid.toLocaleString()}
                      </motion.span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Starting Price</span>
                      <span className="text-sm">EGP {auction.startingPrice.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Reserve Price</span>
                      <span className="text-sm">EGP {auction.reservePrice.toLocaleString()}</span>
                    </div>
                  </div>
                
                  <div className="mb-4">
                    <div className="flex justify-between items-center text-sm mb-1">
                      <span>Condition</span>
                      <motion.span 
                        className="font-medium"
                        whileHover={{ scale: 1.05 }}
                      >
                        {auction.condition}
                      </motion.span>
                    </div>
                  </div>
                  
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button 
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg" 
                      size="sm"
                      onClick={() => onNavigate('join-auction', auction)}
                    >
                      <motion.svg 
                        className="w-4 h-4 mr-2" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                        animate={{ x: [0, 2, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </motion.svg>
                      Place Bid
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="border-gray-300 text-gray-700 hover:bg-gray-50">
            Load More Auctions
          </Button>
        </div>
      </div>
    </div>
  );
}