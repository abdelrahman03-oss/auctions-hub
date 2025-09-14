import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from './ui/dialog';
import { BackButton } from './ui/back-button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Navigation } from './Navigation';
import { AppView, User, AuctionItem } from '../App';
import { 
  FileText, 
  CreditCard, 
  QrCode, 
  Eye, 
  Share2, 
  TrendingUp, 
  Clock, 
  Users, 
  CheckCircle,
  AlertTriangle,
  DollarSign
} from 'lucide-react';

interface AuctionDetailProps {
  user: User;
  auction: AuctionItem;
  onNavigate: (view: AppView, auction?: AuctionItem) => void;
  onLogout: () => void;
}

export function AuctionDetail({ user, auction, onNavigate, onLogout }: AuctionDetailProps) {
  const [bidAmount, setBidAmount] = useState('');
  const [timeLeft, setTimeLeft] = useState('');
  const [bookletPurchased, setBookletPurchased] = useState(false);
  const [downPaymentMade, setDownPaymentMade] = useState(false);
  const [crInspectionRequested, setCrInspectionRequested] = useState(false);
  const [bidHistory, setBidHistory] = useState([
    { bidder: 'You', amount: 1350, timestamp: new Date(Date.now() - 5 * 60 * 1000), isCurrentUser: true },
    { bidder: 'Bidder 2', amount: 1300, timestamp: new Date(Date.now() - 15 * 60 * 1000), isCurrentUser: false },
    { bidder: 'Bidder 3', amount: 1250, timestamp: new Date(Date.now() - 30 * 60 * 1000), isCurrentUser: false },
    { bidder: 'Bidder 4', amount: 1200, timestamp: new Date(Date.now() - 45 * 60 * 1000), isCurrentUser: false }
  ]);

  // Purchase booklet functionality
  const handlePurchaseBooklet = () => {
    // Simulate payment process
    setTimeout(() => {
      setBookletPurchased(true);
    }, 1000);
  };

  // Down payment functionality
  const handleDownPayment = () => {
    // Simulate payment process
    setTimeout(() => {
      setDownPaymentMade(true);
    }, 1000);
  };

  // CR Inspection functionality
  const handleCRInspection = () => {
    setCrInspectionRequested(true);
  };

  // Update time left every second
  useEffect(() => {
    const updateTimeLeft = () => {
      const now = new Date();
      const diff = auction.endTime.getTime() - now.getTime();
      
      if (diff <= 0) {
        setTimeLeft('Auction Ended');
        return;
      }
      
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      
      setTimeLeft(`${days}d ${hours}h ${minutes}m ${seconds}s`);
    };

    updateTimeLeft();
    const interval = setInterval(updateTimeLeft, 1000);
    return () => clearInterval(interval);
  }, [auction.endTime]);

  const minBidIncrement = 50;
  const nextMinBid = auction.currentBid + minBidIncrement;

  const handlePlaceBid = () => {
    const amount = parseFloat(bidAmount);
    if (amount >= nextMinBid) {
      // Add new bid to history
      const newBid = {
        bidder: 'You',
        amount: amount,
        timestamp: new Date(),
        isCurrentUser: true
      };
      
      setBidHistory(prev => [newBid, ...prev]);
      auction.currentBid = amount;
      setBidAmount('');
    } else {
      alert(`Minimum bid is EGP ${nextMinBid.toLocaleString()}`);
    }
  };

  const formatTime = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation user={user} currentView="auction-detail" onNavigate={onNavigate} onLogout={onLogout} />

      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
          <BackButton onBack={() => onNavigate('auction-listing')} label="Back to Auctions" />
          <span>/</span>
          <span>Auction Details</span>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Image and Details */}
          <div className="lg:col-span-2">
            {/* Main Image */}
            <Card className="mb-6">
              <div className="relative">
                <div className="aspect-video">
                  <ImageWithFallback 
                    src={auction.image}
                    alt={auction.title}
                    className="w-full h-full object-cover rounded-t-lg"
                  />
                </div>
                <Badge className="absolute top-4 left-4 bg-red-500">
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                    <span>Live Bidding</span>
                  </div>
                </Badge>
              </div>
            </Card>

            {/* Product Information */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="text-2xl">{auction.title}</CardTitle>
                <p className="text-gray-600">{auction.description}</p>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="specifications" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="specifications">Specifications</TabsTrigger>
                    <TabsTrigger value="terms">Terms & Conditions</TabsTrigger>
                    <TabsTrigger value="inspection">Physical Inspection</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="specifications" className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      {Object.entries(auction.specifications).map(([key, value]) => (
                        <div key={key} className="flex justify-between p-3 bg-gray-50 rounded">
                          <span className="font-medium">{key}:</span>
                          <span>{value}</span>
                        </div>
                      ))}
                      <div className="flex justify-between p-3 bg-gray-50 rounded">
                        <span className="font-medium">Condition:</span>
                        <span>{auction.condition}</span>
                      </div>
                      <div className="flex justify-between p-3 bg-gray-50 rounded">
                        <span className="font-medium">Network:</span>
                        <span>Unlocked</span>
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="terms" className="space-y-4">
                    {!bookletPurchased ? (
                      <motion.div 
                        className="bg-yellow-50 border border-yellow-200 rounded-lg p-6"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <div className="flex items-center mb-3">
                          <FileText className="w-5 h-5 text-yellow-600 mr-2" />
                          <span className="font-medium">Terms & Conditions Booklet</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">
                          Purchase the comprehensive terms and conditions booklet to access detailed auction rules, 
                          payment terms, and legal information required for bidding.
                        </p>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button size="sm" className="bg-gradient-to-r from-blue-600 to-purple-600">
                              <CreditCard className="w-4 h-4 mr-2" />
                              Purchase Booklet (EGP 20)
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Purchase Terms & Conditions Booklet</DialogTitle>
                              <DialogDescription>
                                Purchase the comprehensive terms and conditions booklet to access detailed auction rules and requirements.
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="bg-blue-50 p-4 rounded-lg">
                                <h4 className="font-medium mb-2">Booklet Contents:</h4>
                                <ul className="text-sm space-y-1 text-gray-600">
                                  <li>• Detailed auction rules and procedures</li>
                                  <li>• Payment terms and conditions</li>
                                  <li>• Bidding guidelines and restrictions</li>
                                  <li>• Legal terms and dispute resolution</li>
                                  <li>• Delivery and inspection procedures</li>
                                </ul>
                              </div>
                              <div className="border rounded-lg p-4">
                                <div className="flex justify-between items-center mb-2">
                                  <span>Booklet Fee:</span>
                                  <span className="font-bold">EGP 20.00</span>
                                </div>
                                <div className="flex justify-between items-center mb-2">
                                  <span>Processing Fee:</span>
                                  <span>EGP 2.00</span>
                                </div>
                                <Separator className="my-2" />
                                <div className="flex justify-between items-center font-bold">
                                  <span>Total:</span>
                                  <span>EGP 22.00</span>
                                </div>
                              </div>
                              <Button className="w-full" onClick={handlePurchaseBooklet}>
                                Complete Purchase
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </motion.div>
                    ) : (
                      <motion.div 
                        className="space-y-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                      >
                        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                          <div className="flex items-center mb-2">
                            <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                            <span className="font-medium text-green-800">Booklet Purchased Successfully</span>
                          </div>
                        </div>
                        
                        <div className="bg-white border rounded-lg p-6 space-y-4">
                          <h4 className="font-bold text-lg">Terms & Conditions</h4>
                          
                          <div className="space-y-3 text-sm">
                            <div>
                              <h5 className="font-medium text-blue-600">1. Bidding Rules</h5>
                              <p className="text-gray-600 mt-1">All bids are binding. Minimum bid increment is EGP 50. Bidders must be registered and verified.</p>
                            </div>
                            
                            <div>
                              <h5 className="font-medium text-blue-600">2. Payment Terms</h5>
                              <p className="text-gray-600 mt-1">Full payment required within 48 hours of auction end. Down payment of EGP 135 required before bidding.</p>
                            </div>
                            
                            <div>
                              <h5 className="font-medium text-blue-600">3. Inspection Policy</h5>
                              <p className="text-gray-600 mt-1">Items sold "as-is". Physical inspection available by appointment. QR code inspection available for registered bidders.</p>
                            </div>
                            
                            <div>
                              <h5 className="font-medium text-blue-600">4. Delivery & Pickup</h5>
                              <p className="text-gray-600 mt-1">Items must be collected within 7 days. Delivery available for additional fee. Storage fees apply after grace period.</p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </TabsContent>
                  
                  <TabsContent value="inspection" className="space-y-4">
                    <div className="grid gap-4">
                      {/* Physical Inspection */}
                      <motion.div 
                        className="bg-green-50 border border-green-200 rounded-lg p-4"
                        whileHover={{ scale: 1.02 }}
                      >
                        <div className="flex items-center mb-2">
                          <Eye className="w-5 h-5 text-green-600 mr-2" />
                          <span className="font-medium">Physical Inspection</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">
                          Schedule an appointment to physically inspect the item before bidding.
                        </p>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <QrCode className="w-4 h-4 mr-2" />
                            Generate Inspection QR
                          </Button>
                          <Button size="sm" variant="outline">
                            Schedule Appointment
                          </Button>
                        </div>
                      </motion.div>

                      {/* CR Inspection */}
                      <motion.div 
                        className="bg-blue-50 border border-blue-200 rounded-lg p-4"
                        whileHover={{ scale: 1.02 }}
                      >
                        <div className="flex items-center mb-2">
                          <FileText className="w-5 h-5 text-blue-600 mr-2" />
                          <span className="font-medium">Commercial Registration (CR) Inspection</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">
                          For business purchases, verify seller's commercial registration status.
                        </p>
                        
                        {!crInspectionRequested ? (
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                                Request CR Inspection
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Commercial Registration Inspection</DialogTitle>
                                <DialogDescription>
                                  Request a commercial registration inspection to verify seller credentials for business transactions.
                                </DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div className="bg-yellow-50 p-4 rounded-lg">
                                  <div className="flex items-center mb-2">
                                    <AlertTriangle className="w-5 h-5 text-yellow-600 mr-2" />
                                    <span className="font-medium">Required for Business Purchases</span>
                                  </div>
                                  <p className="text-sm text-gray-600">
                                    This inspection verifies the seller's commercial registration status and ensures 
                                    legal compliance for business-to-business transactions.
                                  </p>
                                </div>
                                
                                <div className="space-y-2">
                                  <h4 className="font-medium">Inspection Process:</h4>
                                  <ul className="text-sm space-y-1 text-gray-600">
                                    <li>• Verification of seller's commercial registration</li>
                                    <li>• Tax registration status check</li>
                                    <li>• Business license validation</li>
                                    <li>• Legal compliance verification</li>
                                  </ul>
                                </div>
                                
                                <div className="border rounded-lg p-4">
                                  <div className="flex justify-between items-center">
                                    <span>CR Inspection Fee:</span>
                                    <span className="font-bold">EGP 50.00</span>
                                  </div>
                                </div>
                                
                                <Button className="w-full" onClick={handleCRInspection}>
                                  Submit CR Inspection Request
                                </Button>
                              </div>
                            </DialogContent>
                          </Dialog>
                        ) : (
                          <motion.div 
                            className="bg-green-100 border border-green-300 rounded-lg p-3"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                          >
                            <div className="flex items-center">
                              <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                              <span className="text-sm font-medium text-green-800">
                                CR Inspection Requested - Processing within 24 hours
                              </span>
                            </div>
                          </motion.div>
                        )}
                      </motion.div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* Seller Information */}
            <Card>
              <CardHeader>
                <CardTitle>Seller Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <span>TC</span>
                  </div>
                  <div>
                    <h4 className="font-medium">TechTrade Cairo</h4>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <span>⭐ 4.9 (234 reviews)</span>
                      <span>•</span>
                      <span>98% positive feedback</span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="ml-auto">
                    View Profile
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Bidding */}
          <div className="space-y-6">
            {/* Current Bid Card */}
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Current Bid</CardTitle>
                  <Badge variant="destructive">Ends in {timeLeft}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-1">
                    EGP {auction.currentBid.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-600">
                    32 bids • 4 bidders over 15 seconds
                  </div>
                </div>
                
                <Separator />
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Starting Price:</span>
                    <span>EGP {auction.startingPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Down Payment:</span>
                    <span>EGP 135.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Reserve Price:</span>
                    <span>EGP {auction.reservePrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Condition:</span>
                    <span>New</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Bidding Requirements */}
            <Card>
              <CardHeader>
                <CardTitle>Bidding Requirements</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2 text-sm">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                    bookletPurchased ? 'bg-green-500' : 'bg-yellow-500'
                  }`}>
                    {bookletPurchased ? (
                      <CheckCircle className="w-3 h-3 text-white" />
                    ) : (
                      <AlertTriangle className="w-3 h-3 text-white" />
                    )}
                  </div>
                  <span className={bookletPurchased ? 'line-through text-gray-500' : ''}>
                    Terms & Conditions Booklet {bookletPurchased ? '(Completed)' : '(Required)'}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-sm">
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                      downPaymentMade ? 'bg-green-500' : 'bg-orange-500'
                    }`}>
                      {downPaymentMade ? (
                        <CheckCircle className="w-3 h-3 text-white" />
                      ) : (
                        <DollarSign className="w-3 h-3 text-white" />
                      )}
                    </div>
                    <span className={downPaymentMade ? 'line-through text-gray-500' : ''}>
                      Down Payment (EGP 135.00) {downPaymentMade ? '(Paid)' : ''}
                    </span>
                  </div>
                  
                  {!downPaymentMade && (
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => onNavigate('down-payment', auction)}
                    >
                      <CreditCard className="w-4 h-4 mr-1" />
                      Pay Now
                    </Button>
                  )}
                </div>

                {(bookletPurchased && downPaymentMade) && (
                  <motion.div 
                    className="bg-green-50 border border-green-200 rounded-lg p-3 mt-3"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <div className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                      <span className="text-sm font-medium text-green-800">
                        All requirements met - You can now place bids!
                      </span>
                    </div>
                  </motion.div>
                )}
              </CardContent>
            </Card>

            {/* Place Bid */}
            <Card>
              <CardHeader>
                <CardTitle>Place Your Bid</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Your Bid (Minimum: EGP {nextMinBid.toLocaleString()})
                  </label>
                  <Input
                    type="number"
                    placeholder={`${nextMinBid}`}
                    value={bidAmount}
                    onChange={(e) => setBidAmount(e.target.value)}
                    className="text-lg"
                  />
                </div>
                <Button 
                  className="w-full" 
                  size="lg" 
                  onClick={handlePlaceBid}
                  disabled={!bookletPurchased || !downPaymentMade}
                >
                  <TrendingUp className="w-5 h-5 mr-2" />
                  {(!bookletPurchased || !downPaymentMade) ? 'Complete Requirements First' : 'Place Bid'}
                </Button>
                <div className="text-xs text-gray-500 text-center">
                  By bidding, you agree to our terms and conditions
                </div>
              </CardContent>
            </Card>

            {/* Bid History */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Bid History</CardTitle>
                <Badge variant="secondary">Anonymous Bidding</Badge>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {bidHistory.map((bid, index) => (
                    <div key={index} className={`flex justify-between items-center p-2 rounded ${bid.isCurrentUser ? 'bg-blue-50' : 'bg-gray-50'}`}>
                      <div className="flex items-center space-x-2">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${bid.isCurrentUser ? 'bg-blue-600 text-white' : 'bg-gray-400 text-white'}`}>
                          {bid.isCurrentUser ? 'Y' : index + 1}
                        </div>
                        <span className="text-sm font-medium">
                          {bid.isCurrentUser ? 'You' : bid.bidder}
                        </span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold">EGP {bid.amount.toLocaleString()}</div>
                        <div className="text-xs text-gray-500">{formatTime(bid.timestamp)}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="ghost" size="sm" className="w-full mt-3">
                  View All Bids
                </Button>
              </CardContent>
            </Card>

            {/* Actions */}
            <Card>
              <CardContent className="p-4 space-y-3">
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button variant="outline" className="w-full">
                    <Eye className="w-4 h-4 mr-2" />
                    Watch Auction
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button variant="outline" className="w-full">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share Auction
                  </Button>
                </motion.div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}