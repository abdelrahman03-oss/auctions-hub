import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from './ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Textarea } from './ui/textarea';
import { BackButton } from './ui/back-button';
import { Navigation } from './Navigation';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { AppView, User } from '../App';
import { 
  Crown, 
  CheckCircle, 
  XCircle, 
  Clock, 
  AlertTriangle,
  Eye,
  Award,
  DollarSign,
  User as UserIcon
} from 'lucide-react';

interface AdminWinnerConfirmationProps {
  user: User;
  onNavigate: (view: AppView) => void;
  onLogout: () => void;
}

export function AdminWinnerConfirmation({ user, onNavigate, onLogout }: AdminWinnerConfirmationProps) {
  const [selectedDeal, setSelectedDeal] = useState<any>(null);
  const [rejectionReason, setRejectionReason] = useState('');

  const pendingConfirmations = [
    {
      id: '1',
      auctionTitle: '2020 BMW X6 M50i - Accident Damage',
      auctionImage: 'https://images.unsplash.com/photo-1756363938027-29f1dbe99e51?w=300&h=200&fit=crop',
      winner: {
        id: 'buyer1',
        name: 'Ahmed Hassan',
        email: 'ahmed.hassan@email.com',
        phone: '+20 1234567890',
        verified: true,
        rating: 4.8,
        totalPurchases: 5
      },
      winningBid: 195000,
      reservePrice: 220000,
      seller: 'AutoTrade Cairo',
      auctionEndTime: '2024-01-25T18:00:00',
      submittedAt: '2024-01-25T18:05:00',
      category: 'Accident Vehicles',
      status: 'pending_confirmation',
      rejectionCount: 0
    },
    {
      id: '2',
      auctionTitle: 'iPhone 15 Pro Max 256GB - Sealed',
      auctionImage: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300&h=200&fit=crop',
      winner: {
        id: 'buyer2',
        name: 'Sara Mohamed',
        email: 'sara.mohamed@email.com',
        phone: '+20 1567890123',
        verified: true,
        rating: 4.9,
        totalPurchases: 12
      },
      winningBid: 48500,
      reservePrice: 52000,
      seller: 'TechStore Egypt',
      auctionEndTime: '2024-01-27T20:00:00',
      submittedAt: '2024-01-27T20:03:00',
      category: 'Electronics',
      status: 'pending_confirmation',
      rejectionCount: 0
    },
    {
      id: '3',
      auctionTitle: 'Luxury Watch Collection',
      auctionImage: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=300&h=200&fit=crop',
      winner: {
        id: 'buyer3',
        name: 'Mohamed Ali',
        email: 'mohamed.ali@email.com',
        phone: '+20 1987654321',
        verified: false,
        rating: 3.2,
        totalPurchases: 1
      },
      winningBid: 142000,
      reservePrice: 150000,
      seller: 'Premium Collectibles',
      auctionEndTime: '2024-01-26T18:00:00',
      submittedAt: '2024-01-26T18:02:00',
      category: 'Luxury Items',
      status: 'pending_confirmation',
      rejectionCount: 1,
      previousRejection: 'Unverified buyer with low rating'
    }
  ];

  const confirmedDeals = [
    {
      id: '4',
      auctionTitle: 'Seized Villa - New Cairo',
      winner: {
        name: 'Real Estate Investor Co.',
        email: 'info@rei-cairo.com'
      },
      winningBid: 3450000,
      seller: 'Bank Asset Management',
      confirmedAt: '2024-01-24T17:05:00',
      status: 'confirmed',
      paymentStatus: 'completed'
    },
    {
      id: '5',
      auctionTitle: 'Gaming PC Setup - RTX 4090',
      winner: {
        name: 'Tech Enthusiast',
        email: 'gamer@email.com'
      },
      winningBid: 45000,
      seller: 'PC Builder Egypt',
      confirmedAt: '2024-01-23T14:30:00',
      status: 'confirmed',
      paymentStatus: 'pending'
    }
  ];

  const handleApproveWinner = (dealId: string) => {
    alert(`Winner approved for deal ${dealId}. Payment notification sent to buyer.`);
  };

  const handleRejectWinner = (dealId: string, reason: string) => {
    alert(`Winner rejected for deal ${dealId}. Next highest bidder will be contacted.`);
    setRejectionReason('');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'pending_confirmation': return 'bg-yellow-100 text-yellow-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'failed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation user={user} currentView="admin-winner-confirmation" onNavigate={onNavigate} onLogout={onLogout} />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <BackButton onBack={() => onNavigate('admin-dashboard')} label="Back to Dashboard" />
          <div className="flex items-center space-x-3 mb-2 mt-4">
            <Crown className="w-8 h-8 text-purple-600" />
            <h1 className="text-3xl font-bold">Winner Confirmation</h1>
          </div>
          <p className="text-gray-600">Review and approve auction winners and deal completions</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-yellow-600 mb-2">{pendingConfirmations.length}</div>
              <div className="text-sm text-gray-600">Pending Confirmations</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-green-600 mb-2">{confirmedDeals.length}</div>
              <div className="text-sm text-gray-600">Confirmed Today</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-purple-600 mb-2">94.2%</div>
              <div className="text-sm text-gray-600">Success Rate</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-blue-600 mb-2">EGP 2.4M</div>
              <div className="text-sm text-gray-600">Total Value</div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
          {/* Pending Confirmations */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-yellow-600" />
                <span>Pending Winner Confirmations</span>
                <Badge className="bg-yellow-100 text-yellow-800">{pendingConfirmations.length}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingConfirmations.map((deal) => (
                  <motion.div
                    key={deal.id}
                    className="border rounded-lg p-6 hover:shadow-md transition-shadow"
                    whileHover={{ scale: 1.01 }}
                  >
                    <div className="flex items-start space-x-4">
                      <div className="w-24 h-16 relative">
                        <ImageWithFallback 
                          src={deal.auctionImage}
                          alt={deal.auctionTitle}
                          className="w-full h-full object-cover rounded"
                        />
                      </div>
                      
                      <div className="flex-1 space-y-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-medium">{deal.auctionTitle}</h3>
                            <p className="text-sm text-gray-600">{deal.seller} • {deal.category}</p>
                          </div>
                          <Badge className={getStatusColor(deal.status)}>
                            {deal.status.replace('_', ' ')}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="space-y-2">
                            <div className="flex items-center space-x-2">
                              <Award className="w-4 h-4 text-purple-600" />
                              <span className="text-sm font-medium">Winner</span>
                            </div>
                            <div className="text-sm">
                              <div className="flex items-center space-x-2">
                                <div className="w-6 h-6 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-xs">
                                  {deal.winner.name.charAt(0)}
                                </div>
                                <span>{deal.winner.name}</span>
                                {deal.winner.verified && (
                                  <CheckCircle className="w-4 h-4 text-green-600" />
                                )}
                              </div>
                              <div className="text-xs text-gray-500 mt-1">
                                Rating: {deal.winner.rating}/5 • {deal.winner.totalPurchases} purchases
                              </div>
                            </div>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex items-center space-x-2">
                              <DollarSign className="w-4 h-4 text-green-600" />
                              <span className="text-sm font-medium">Winning Bid</span>
                            </div>
                            <div className="text-sm">
                              <div className="font-medium">EGP {deal.winningBid.toLocaleString()}</div>
                              <div className="text-xs text-gray-500">
                                Reserve: EGP {deal.reservePrice.toLocaleString()}
                              </div>
                            </div>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex items-center space-x-2">
                              <Clock className="w-4 h-4 text-blue-600" />
                              <span className="text-sm font-medium">Submitted</span>
                            </div>
                            <div className="text-sm">
                              {new Date(deal.submittedAt).toLocaleString()}
                            </div>
                          </div>
                        </div>
                        
                        {deal.rejectionCount > 0 && (
                          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                            <div className="flex items-center space-x-2 mb-2">
                              <AlertTriangle className="w-4 h-4 text-red-600" />
                              <span className="text-sm font-medium text-red-800">Previous Rejection</span>
                            </div>
                            <p className="text-sm text-red-600">{deal.previousRejection}</p>
                          </div>
                        )}
                        
                        <div className="flex space-x-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setSelectedDeal(deal)}
                              >
                                <Eye className="w-4 h-4 mr-2" />
                                View Details
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl">
                              <DialogHeader>
                                <DialogTitle>Deal Review - {selectedDeal?.auctionTitle}</DialogTitle>
                                <DialogDescription>
                                  Review winner details and make approval decision
                                </DialogDescription>
                              </DialogHeader>
                              {selectedDeal && (
                                <div className="space-y-6">
                                  <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-3">
                                      <h4 className="font-medium">Auction Details</h4>
                                      <div className="space-y-2 text-sm">
                                        <div><span className="font-medium">Title:</span> {selectedDeal.auctionTitle}</div>
                                        <div><span className="font-medium">Seller:</span> {selectedDeal.seller}</div>
                                        <div><span className="font-medium">Category:</span> {selectedDeal.category}</div>
                                        <div><span className="font-medium">Ended:</span> {new Date(selectedDeal.auctionEndTime).toLocaleString()}</div>
                                      </div>
                                    </div>
                                    <div className="space-y-3">
                                      <h4 className="font-medium">Winner Information</h4>
                                      <div className="space-y-2 text-sm">
                                        <div><span className="font-medium">Name:</span> {selectedDeal.winner.name}</div>
                                        <div><span className="font-medium">Email:</span> {selectedDeal.winner.email}</div>
                                        <div><span className="font-medium">Phone:</span> {selectedDeal.winner.phone}</div>
                                        <div><span className="font-medium">Verified:</span> {selectedDeal.winner.verified ? 'Yes' : 'No'}</div>
                                        <div><span className="font-medium">Rating:</span> {selectedDeal.winner.rating}/5</div>
                                      </div>
                                    </div>
                                  </div>
                                  
                                  <div className="border rounded-lg p-4 bg-gray-50">
                                    <h4 className="font-medium mb-2">Bid Information</h4>
                                    <div className="grid grid-cols-3 gap-4 text-sm">
                                      <div>
                                        <span className="font-medium">Winning Bid:</span>
                                        <div className="text-lg font-bold text-green-600">
                                          EGP {selectedDeal.winningBid.toLocaleString()}
                                        </div>
                                      </div>
                                      <div>
                                        <span className="font-medium">Reserve Price:</span>
                                        <div>EGP {selectedDeal.reservePrice.toLocaleString()}</div>
                                      </div>
                                      <div>
                                        <span className="font-medium">Met Reserve:</span>
                                        <div className={selectedDeal.winningBid >= selectedDeal.reservePrice ? 'text-green-600' : 'text-red-600'}>
                                          {selectedDeal.winningBid >= selectedDeal.reservePrice ? 'Yes' : 'No'}
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  
                                  <div className="flex space-x-3">
                                    <Button 
                                      className="flex-1 bg-green-600 hover:bg-green-700"
                                      onClick={() => handleApproveWinner(selectedDeal.id)}
                                    >
                                      <CheckCircle className="w-4 h-4 mr-2" />
                                      Approve Winner
                                    </Button>
                                    <Dialog>
                                      <DialogTrigger asChild>
                                        <Button variant="destructive" className="flex-1">
                                          <XCircle className="w-4 h-4 mr-2" />
                                          Reject Winner
                                        </Button>
                                      </DialogTrigger>
                                      <DialogContent>
                                        <DialogHeader>
                                          <DialogTitle>Reject Winner</DialogTitle>
                                          <DialogDescription>
                                            Please provide a reason for rejecting this winner. The next highest bidder will be contacted.
                                          </DialogDescription>
                                        </DialogHeader>
                                        <div className="space-y-4">
                                          <Textarea
                                            placeholder="Enter rejection reason..."
                                            value={rejectionReason}
                                            onChange={(e) => setRejectionReason(e.target.value)}
                                          />
                                          <Button 
                                            variant="destructive" 
                                            className="w-full"
                                            onClick={() => handleRejectWinner(selectedDeal.id, rejectionReason)}
                                            disabled={!rejectionReason.trim()}
                                          >
                                            Confirm Rejection
                                          </Button>
                                        </div>
                                      </DialogContent>
                                    </Dialog>
                                  </div>
                                </div>
                              )}
                            </DialogContent>
                          </Dialog>
                          
                          <Button
                            size="sm"
                            className="bg-green-600 hover:bg-green-700"
                            onClick={() => handleApproveWinner(deal.id)}
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Approve
                          </Button>
                          
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => {
                              const reason = prompt('Enter rejection reason:');
                              if (reason) handleRejectWinner(deal.id, reason);
                            }}
                          >
                            <XCircle className="w-4 h-4 mr-2" />
                            Reject
                          </Button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Confirmed Deals */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span>Recently Confirmed Deals</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Auction</TableHead>
                      <TableHead>Winner</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Confirmed</TableHead>
                      <TableHead>Payment Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {confirmedDeals.map((deal) => (
                      <TableRow key={deal.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium text-sm">{deal.auctionTitle}</div>
                            <div className="text-xs text-gray-500">{deal.seller}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="text-sm">{deal.winner.name}</div>
                            <div className="text-xs text-gray-500">{deal.winner.email}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="font-medium">EGP {deal.winningBid.toLocaleString()}</div>
                        </TableCell>
                        <TableCell className="text-sm text-gray-600">
                          {new Date(deal.confirmedAt).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <Badge className={getPaymentStatusColor(deal.paymentStatus)}>
                            {deal.paymentStatus}
                          </Badge>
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
    </div>
  );
}