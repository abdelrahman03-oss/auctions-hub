import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, CreditCard, Shield, Clock, CheckCircle, AlertCircle, QrCode, Copy } from 'lucide-react';
import { User, AppView, AuctionItem } from '../App';
import { Navigation } from './Navigation';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';

interface DownPaymentProps {
  user: User;
  auction: AuctionItem;
  onNavigate: (view: AppView, auction?: AuctionItem) => void;
  onLogout: () => void;
}

export function DownPayment({ user, auction, onNavigate, onLogout }: DownPaymentProps) {
  const [paymentMethod, setPaymentMethod] = useState('bank-card');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardName, setCardName] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentComplete, setPaymentComplete] = useState(false);
  const [fawryCode, setFawryCode] = useState('');
  const [fawryCodeGenerated, setFawryCodeGenerated] = useState(false);

  // Calculate down payment (20% of current bid)
  const downPaymentAmount = Math.round(auction.currentBid * 0.2);
  const platformFee = Math.round(downPaymentAmount * 0.025); // 2.5% platform fee
  const totalAmount = downPaymentAmount + platformFee;

  const handlePayment = async () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setIsProcessing(false);
    setPaymentComplete(true);
  };

  const generateFawryCode = () => {
    // Generate a random 12-digit Fawry code
    const code = Math.floor(Math.random() * 900000000000) + 100000000000;
    setFawryCode(code.toString());
    setFawryCodeGenerated(true);
  };

  const copyFawryCode = () => {
    navigator.clipboard.writeText(fawryCode);
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCardNumber(formatCardNumber(e.target.value));
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
      value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    setExpiryDate(value);
  };

  if (paymentComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
        <Navigation 
          user={user} 
          onNavigate={onNavigate} 
          onLogout={onLogout}
          currentPage="Down Payment"
        />
        
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-6"
            >
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              
              <div>
                <h1 className="text-3xl mb-2">Payment Successful!</h1>
                <p className="text-gray-600">
                  Your down payment of ${downPaymentAmount.toLocaleString()} has been processed successfully.
                </p>
              </div>

              <Card className="p-6 text-left">
                <h3 className="mb-4">Payment Details</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Auction Item:</span>
                    <span>{auction.title}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Down Payment:</span>
                    <span>${downPaymentAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Platform Fee:</span>
                    <span>${platformFee.toLocaleString()}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-medium">
                    <span>Total Paid:</span>
                    <span>${totalAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Payment Method:</span>
                    <span>
                      {paymentMethod === 'bank-card' 
                        ? `•••• •••• •••• ${cardNumber.slice(-4) || '****'}`
                        : 'Fawry Payment Code'
                      }
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Transaction ID:</span>
                    <span className="font-mono text-sm">TXN-{Date.now()}</span>
                  </div>
                </div>
              </Card>

              <Alert>
                <AlertCircle className="w-4 h-4" />
                <AlertDescription>
                  You now have 7 days to complete the full payment. Failure to pay within this period will result in forfeiture of your down payment.
                </AlertDescription>
              </Alert>

              <div className="flex gap-4 justify-center">
                <Button 
                  onClick={() => onNavigate('auction-detail', auction)}
                  variant="outline"
                >
                  Back to Auction
                </Button>
                <Button onClick={() => onNavigate('my-bids')}>
                  View My Bids
                </Button>
              </div>
            </motion.div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <Navigation 
        user={user} 
        onNavigate={onNavigate} 
        onLogout={onLogout}
        currentPage="Down Payment"
      />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <Button
            variant="ghost"
            onClick={() => onNavigate('auction-detail', auction)}
            className="mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Auction
          </Button>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Payment Form */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl mb-2">Down Payment</h1>
                <p className="text-gray-600">
                  Secure your winning bid with a down payment
                </p>
              </div>

              <Card className="p-6">
                <h3 className="mb-4">Payment Method</h3>
                
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="mb-6">
                  <div className="flex items-center space-x-2 p-4 border rounded-lg">
                    <RadioGroupItem value="bank-card" id="bank-card" />
                    <CreditCard className="w-5 h-5" />
                    <Label htmlFor="bank-card">Bank Card (Credit/Debit)</Label>
                  </div>
                  <div className="flex items-center space-x-2 p-4 border rounded-lg">
                    <RadioGroupItem value="fawry" id="fawry" />
                    <QrCode className="w-5 h-5" />
                    <Label htmlFor="fawry">Fawry Payment Code</Label>
                  </div>
                </RadioGroup>

                {paymentMethod === 'bank-card' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                  >
                    <div>
                      <Label htmlFor="cardName">Cardholder Name</Label>
                      <Input
                        id="cardName"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        placeholder="John Doe"
                      />
                    </div>

                    <div>
                      <Label htmlFor="cardNumber">Card Number</Label>
                      <Input
                        id="cardNumber"
                        value={cardNumber}
                        onChange={handleCardNumberChange}
                        placeholder="1234 5678 9012 3456"
                        maxLength={19}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="expiryDate">Expiry Date</Label>
                        <Input
                          id="expiryDate"
                          value={expiryDate}
                          onChange={handleExpiryChange}
                          placeholder="MM/YY"
                          maxLength={5}
                        />
                      </div>
                      <div>
                        <Label htmlFor="cvv">CVV</Label>
                        <Input
                          id="cvv"
                          value={cvv}
                          onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                          placeholder="123"
                          maxLength={4}
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {paymentMethod === 'fawry' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                  >
                    <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <QrCode className="w-5 h-5 text-orange-600" />
                        <span className="font-medium text-orange-900">Fawry Payment Instructions</span>
                      </div>
                      <div className="text-sm text-orange-800 space-y-1">
                        <p>1. Generate your payment code below</p>
                        <p>2. Visit any Fawry outlet (Post offices, pharmacies, supermarkets)</p>
                        <p>3. Provide the payment code to the cashier</p>
                        <p>4. Pay the exact amount in cash</p>
                        <p>5. Keep your receipt as proof of payment</p>
                      </div>
                    </div>

                    {!fawryCodeGenerated ? (
                      <Button 
                        type="button"
                        onClick={generateFawryCode}
                        className="w-full bg-orange-600 hover:bg-orange-700"
                      >
                        <QrCode className="w-4 h-4 mr-2" />
                        Generate Fawry Payment Code
                      </Button>
                    ) : (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="text-center space-y-3">
                          <div className="flex items-center justify-center gap-2">
                            <CheckCircle className="w-5 h-5 text-green-600" />
                            <span className="font-medium text-green-900">Payment Code Generated</span>
                          </div>
                          <div className="bg-white border-2 border-green-300 rounded-lg p-4">
                            <div className="text-sm text-gray-600 mb-1">Your Fawry Payment Code:</div>
                            <div className="text-2xl font-mono font-bold text-center tracking-widest">
                              {fawryCode}
                            </div>
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={copyFawryCode}
                              className="mt-2 w-full"
                            >
                              <Copy className="w-4 h-4 mr-2" />
                              Copy Code
                            </Button>
                          </div>
                          <div className="text-xs text-green-700">
                            Code expires in 24 hours. Complete payment within this time.
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}

                <Button
                  onClick={handlePayment}
                  disabled={
                    (paymentMethod === 'bank-card' && (!cardName || !cardNumber || !expiryDate || !cvv)) ||
                    (paymentMethod === 'fawry' && !fawryCodeGenerated) ||
                    isProcessing
                  }
                  className="w-full mt-6"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      {paymentMethod === 'fawry' ? 'Confirming Payment...' : 'Processing Payment...'}
                    </>
                  ) : (
                    paymentMethod === 'fawry' 
                      ? `Confirm Fawry Payment - ${totalAmount.toLocaleString()}`
                      : `Pay ${totalAmount.toLocaleString()}`
                  )}
                </Button>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="space-y-6">
              <Card className="p-6">
                <h3 className="mb-4">Auction Details</h3>
                <div className="space-y-4">
                  <img
                    src={auction.image}
                    alt={auction.title}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <div>
                    <h4>{auction.title}</h4>
                    <p className="text-gray-600 text-sm mt-1">{auction.description}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">Current Bid</Badge>
                    <span className="text-2xl">${auction.currentBid.toLocaleString()}</span>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="mb-4">Payment Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Down Payment (20%)</span>
                    <span>${downPaymentAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Platform Fee (2.5%)</span>
                    <span>${platformFee.toLocaleString()}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg">
                    <span>Total Due Now</span>
                    <span>${totalAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Remaining Balance</span>
                    <span>${(auction.currentBid - downPaymentAmount).toLocaleString()}</span>
                  </div>
                </div>
              </Card>

              <Alert>
                <Clock className="w-4 h-4" />
                <AlertDescription>
                  After payment, you'll have 7 days to complete the full payment. Late payments may result in forfeiture of your down payment.
                </AlertDescription>
              </Alert>

              <div className="text-sm text-gray-600 space-y-2">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  <span>Secure payment processing with 256-bit SSL encryption</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>100% money-back guarantee if item is misrepresented</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}