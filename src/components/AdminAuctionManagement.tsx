import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from './ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Textarea } from './ui/textarea';
import { BackButton } from './ui/back-button';
import { Navigation } from './Navigation';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { AppView, User } from '../App';
import { 
  Gavel, 
  Search, 
  Plus, 
  Eye, 
  Edit, 
  Trash2, 
  Play, 
  Pause, 
  AlertTriangle,
  CheckCircle,
  Clock,
  DollarSign
} from 'lucide-react';

interface AdminAuctionManagementProps {
  user: User;
  onNavigate: (view: AppView) => void;
  onLogout: () => void;
}

export function AdminAuctionManagement({ user, onNavigate, onLogout }: AdminAuctionManagementProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedAuction, setSelectedAuction] = useState<any>(null);
  const [cancelReason, setCancelReason] = useState('');

  const auctions = [
    {
      id: '1',
      title: '2020 BMW X6 M50i - Accident Damage',
      description: 'BMW X6 with front-end damage, engine intact',
      category: 'Accident Vehicles',
      seller: 'AutoTrade Cairo',
      currentBid: 185000,
      startingPrice: 160000,
      reservePrice: 220000,
      startTime: '2024-01-20T10:00:00',
      endTime: '2024-01-25T18:00:00',
      status: 'live',
      bidsCount: 23,
      viewsCount: 347,
      image: 'https://images.unsplash.com/photo-1756363938027-29f1dbe99e51?w=300&h=200&fit=crop',
      approvalStatus: 'approved',
      createdDate: '2024-01-18'
    },
    {
      id: '2',
      title: 'iPhone 15 Pro Max 256GB - Sealed',
      description: 'Brand new iPhone 15 Pro Max, factory sealed',
      category: 'Electronics',
      seller: 'TechStore Egypt',
      currentBid: 0,
      startingPrice: 45000,
      reservePrice: 52000,
      startTime: '2024-01-22T14:00:00',
      endTime: '2024-01-27T20:00:00',
      status: 'pending',
      bidsCount: 0,
      viewsCount: 156,
      image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300&h=200&fit=crop',
      approvalStatus: 'pending',
      createdDate: '2024-01-19'
    },
    {
      id: '3',
      title: 'Seized Villa - New Cairo',
      description: '4-bedroom villa with pool, bank seized asset',
      category: 'Real Estate',
      seller: 'Bank Asset Management',
      currentBid: 3450000,
      startingPrice: 3200000,
      reservePrice: 3800000,
      startTime: '2024-01-19T09:00:00',
      endTime: '2024-01-24T17:00:00',
      status: 'live',
      bidsCount: 15,
      viewsCount: 892,
      image: 'https://images.unsplash.com/photo-1756342613984-75154edc49b4?w=300&h=200&fit=crop',
      approvalStatus: 'approved',
      createdDate: '2024-01-17'
    },
    {
      id: '4',
      title: 'Luxury Watch Collection',
      description: 'Rolex and Omega watches, authenticated',
      category: 'Luxury Items',
      seller: 'Premium Collectibles',
      currentBid: 128000,
      startingPrice: 95000,
      reservePrice: 150000,
      startTime: '2024-01-21T12:00:00',
      endTime: '2024-01-26T18:00:00',
      status: 'ended',
      bidsCount: 34,
      viewsCount: 567,
      image: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=300&h=200&fit=crop',
      approvalStatus: 'approved',
      createdDate: '2024-01-16',
      winner: 'Ahmed Hassan'
    }
  ];

  const filteredAuctions = auctions.filter(auction => {
    const matchesSearch = auction.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         auction.seller.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || auction.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || auction.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'live': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'ended': return 'bg-blue-100 text-blue-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getApprovalColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleApproveAuction = (auctionId: string) => {
    alert(`Auction ${auctionId} approved and published!`);
  };

  const handleRejectAuction = (auctionId: string) => {
    alert(`Auction ${auctionId} rejected!`);
  };

  const handleCancelAuction = (auctionId: string, reason: string) => {
    alert(`Auction ${auctionId} cancelled. Reason: ${reason}`);
    setCancelReason('');
  };

  const handleCreateAuction = () => {
    alert('Create auction functionality will be implemented');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation user={user} currentView="admin-auction-management" onNavigate={onNavigate} onLogout={onLogout} />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <BackButton onBack={() => onNavigate('admin-dashboard')} label="Back to Dashboard" />
          <div className="flex items-center space-x-3 mb-2 mt-4">
            <Gavel className="w-8 h-8 text-green-600" />
            <h1 className="text-3xl font-bold">Auction Management</h1>
          </div>
          <p className="text-gray-600">Create, review, and manage auction listings</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-blue-600 mb-2">1,247</div>
              <div className="text-sm text-gray-600">Total Auctions</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-green-600 mb-2">156</div>
              <div className="text-sm text-gray-600">Live Auctions</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-yellow-600 mb-2">23</div>
              <div className="text-sm text-gray-600">Pending Review</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-purple-600 mb-2">892</div>
              <div className="text-sm text-gray-600">Completed</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-red-600 mb-2">15</div>
              <div className="text-sm text-gray-600">Cancelled</div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
              <CardTitle className="flex items-center space-x-2">
                <Gavel className="w-5 h-5" />
                <span>All Auctions</span>
              </CardTitle>
              <Button onClick={handleCreateAuction} className="bg-green-600 hover:bg-green-700">
                <Plus className="w-4 h-4 mr-2" />
                Create Auction
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {/* Filters */}
            <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4 mb-6">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search auctions by title or seller..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="live">Live</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="ended">Ended</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Accident Vehicles">Accident Vehicles</SelectItem>
                  <SelectItem value="Electronics">Electronics</SelectItem>
                  <SelectItem value="Real Estate">Real Estate</SelectItem>
                  <SelectItem value="Luxury Items">Luxury Items</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Auctions Table */}
            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Auction</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Current Bid</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Approval</TableHead>
                    <TableHead>End Time</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAuctions.map((auction) => (
                    <TableRow key={auction.id}>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <div className="w-16 h-12 relative">
                            <ImageWithFallback 
                              src={auction.image}
                              alt={auction.title}
                              className="w-full h-full object-cover rounded"
                            />
                          </div>
                          <div>
                            <div className="font-medium text-sm">{auction.title}</div>
                            <div className="text-xs text-gray-500">{auction.seller}</div>
                            <div className="text-xs text-gray-500">{auction.bidsCount} bids • {auction.viewsCount} views</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm">{auction.category}</span>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div className="font-medium">EGP {auction.currentBid.toLocaleString()}</div>
                          <div className="text-xs text-gray-500">
                            Reserve: EGP {auction.reservePrice.toLocaleString()}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(auction.status)}>
                          {auction.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={getApprovalColor(auction.approvalStatus)}>
                          {auction.approvalStatus}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-gray-600">
                        {new Date(auction.endTime).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setSelectedAuction(auction)}
                              >
                                <Eye className="w-4 h-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-4xl">
                              <DialogHeader>
                                <DialogTitle>Auction Details - {selectedAuction?.title}</DialogTitle>
                                <DialogDescription>
                                  View and manage auction information
                                </DialogDescription>
                              </DialogHeader>
                              {selectedAuction && (
                                <div className="space-y-6">
                                  <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-4">
                                      <div>
                                        <label className="text-sm font-medium">Title</label>
                                        <p className="text-sm text-gray-600">{selectedAuction.title}</p>
                                      </div>
                                      <div>
                                        <label className="text-sm font-medium">Description</label>
                                        <p className="text-sm text-gray-600">{selectedAuction.description}</p>
                                      </div>
                                      <div>
                                        <label className="text-sm font-medium">Category</label>
                                        <p className="text-sm text-gray-600">{selectedAuction.category}</p>
                                      </div>
                                      <div>
                                        <label className="text-sm font-medium">Seller</label>
                                        <p className="text-sm text-gray-600">{selectedAuction.seller}</p>
                                      </div>
                                    </div>
                                    <div className="space-y-4">
                                      <div>
                                        <label className="text-sm font-medium">Starting Price</label>
                                        <p className="text-sm text-gray-600">EGP {selectedAuction.startingPrice.toLocaleString()}</p>
                                      </div>
                                      <div>
                                        <label className="text-sm font-medium">Reserve Price</label>
                                        <p className="text-sm text-gray-600">EGP {selectedAuction.reservePrice.toLocaleString()}</p>
                                      </div>
                                      <div>
                                        <label className="text-sm font-medium">Current Bid</label>
                                        <p className="text-sm text-gray-600">EGP {selectedAuction.currentBid.toLocaleString()}</p>
                                      </div>
                                      <div>
                                        <label className="text-sm font-medium">Status</label>
                                        <Badge className={getStatusColor(selectedAuction.status)}>
                                          {selectedAuction.status}
                                        </Badge>
                                      </div>
                                    </div>
                                  </div>
                                  
                                  <div className="flex flex-wrap gap-2">
                                    {selectedAuction.approvalStatus === 'pending' && (
                                      <>
                                        <Button 
                                          className="bg-green-600 hover:bg-green-700"
                                          onClick={() => handleApproveAuction(selectedAuction.id)}
                                        >
                                          <CheckCircle className="w-4 h-4 mr-2" />
                                          Approve & Publish
                                        </Button>
                                        <Button 
                                          variant="destructive"
                                          onClick={() => handleRejectAuction(selectedAuction.id)}
                                        >
                                          <AlertTriangle className="w-4 h-4 mr-2" />
                                          Reject
                                        </Button>
                                      </>
                                    )}
                                    {selectedAuction.status === 'live' && (
                                      <Dialog>
                                        <DialogTrigger asChild>
                                          <Button variant="destructive">
                                            <Pause className="w-4 h-4 mr-2" />
                                            Cancel Auction
                                          </Button>
                                        </DialogTrigger>
                                        <DialogContent>
                                          <DialogHeader>
                                            <DialogTitle>Cancel Auction</DialogTitle>
                                            <DialogDescription>
                                              Please provide a reason for cancelling this auction. All bidders will be notified.
                                            </DialogDescription>
                                          </DialogHeader>
                                          <div className="space-y-4">
                                            <Textarea
                                              placeholder="Enter cancellation reason..."
                                              value={cancelReason}
                                              onChange={(e) => setCancelReason(e.target.value)}
                                            />
                                            <Button 
                                              variant="destructive" 
                                              className="w-full"
                                              onClick={() => handleCancelAuction(selectedAuction.id, cancelReason)}
                                              disabled={!cancelReason.trim()}
                                            >
                                              Confirm Cancellation
                                            </Button>
                                          </div>
                                        </DialogContent>
                                      </Dialog>
                                    )}
                                    <Button variant="outline">
                                      <Edit className="w-4 h-4 mr-2" />
                                      Edit Details
                                    </Button>
                                  </div>
                                </div>
                              )}
                            </DialogContent>
                          </Dialog>
                          
                          {auction.approvalStatus === 'pending' && (
                            <Button
                              size="sm"
                              className="bg-green-600 hover:bg-green-700"
                              onClick={() => handleApproveAuction(auction.id)}
                            >
                              <CheckCircle className="w-4 h-4" />
                            </Button>
                          )}
                          
                          {auction.status === 'live' && (
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => {
                                const reason = prompt('Enter cancellation reason:');
                                if (reason) handleCancelAuction(auction.id, reason);
                              }}
                            >
                              <Pause className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}