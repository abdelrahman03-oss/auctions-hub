import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, CreditCard, Shield, Check, AlertTriangle, Clock, Star } from 'lucide-react';
import { User as UserType, AppView } from '../App';
import { Navigation } from './Navigation';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { LoadingSpinner } from './ui/loading-spinner';

interface AnnualSubscriptionPaymentProps {
  user: UserType;
  onNavigate: (view: AppView) => void;
  onLogout: () => void;
}

export function AnnualSubscriptionPayment({ user, onNavigate, onLogout }: AnnualSubscriptionPaymentProps) {
  const [selectedPlan, setSelectedPlan] = useState<'basic' | 'premium' | 'enterprise'>('premium');
  const [paymentMethod, setPaymentMethod] = useState<'bank-card' | 'fawry'>('bank-card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentComplete, setPaymentComplete] = useState(false);
  const [formData, setFormData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
    phoneNumber: '',
  });

  const subscriptionPlans = {
    basic: {
      name: 'Basic Plan',
      price: 2999,
      originalPrice: 3999,
      features: [
        'Up to 10 auction listings per month',
        'Basic analytics dashboard',
        'Email support',
        'Standard commission rates',
        'Basic seller profile'
      ],
      badge: null,
      popular: false
    },
    premium: {
      name: 'Premium Plan',
      price: 4999,
      originalPrice: 6999,
      features: [
        'Up to 50 auction listings per month',
        'Advanced analytics & insights',
        'Priority email & phone support',
        'Reduced commission rates (15% vs 20%)',
        'Enhanced seller profile with verification badge',
        'Featured listing promotions (2 per month)',
        'Preferred buyer access'
      ],
      badge: 'Most Popular',
      popular: true
    },
    enterprise: {
      name: 'Enterprise Plan',
      price: 9999,
      originalPrice: 12999,
      features: [
        'Unlimited auction listings',
        'Comprehensive analytics & reporting',
        '24/7 dedicated account manager',
        'Lowest commission rates (10%)',
        'Premium seller profile with priority placement',
        'Unlimited featured promotions',
        'Exclusive enterprise buyer network',
        'Custom branding options',
        'API access for bulk operations'
      ],
      badge: 'Best Value',
      popular: false
    }
  };

  const currentPlan = subscriptionPlans[selectedPlan];
  const savings = currentPlan.originalPrice - currentPlan.price;
  const monthlyEquivalent = Math.round(currentPlan.price / 12);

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

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\D/g, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  const handleInputChange = (field: string, value: string) => {
    let formattedValue = value;
    
    if (field === 'cardNumber') {
      formattedValue = formatCardNumber(value);
    } else if (field === 'expiryDate') {
      formattedValue = formatExpiryDate(value);
    } else if (field === 'cvv') {
      formattedValue = value.replace(/\D/g, '').substring(0, 4);
    }
    
    setFormData(prev => ({
      ...prev,
      [field]: formattedValue
    }));
  };

  const generateFawryCode = () => {
    return Math.floor(100000000 + Math.random() * 900000000).toString();
  };

  const handleSubmit = async () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setIsProcessing(false);
    setPaymentComplete(true);
  };

  const isFormValid = () => {
    if (paymentMethod === 'bank-card') {
      return formData.cardNumber.replace(/\s/g, '').length >= 16 &&
             formData.expiryDate.length === 5 &&
             formData.cvv.length >= 3 &&
             formData.cardholderName.trim().length > 0;
    } else {
      return formData.phoneNumber.length >= 11;
    }
  };

  if (paymentComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
        <Navigation 
          user={user} 
          onNavigate={onNavigate} 
          onLogout={onLogout}
          currentPage="Subscription Payment"
        />
        
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6"
            >
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <Check className="w-10 h-10 text-green-600" />
              </div>
              
              <div>
                <h1 className="text-3xl font-medium mb-2">Subscription Activated!</h1>
                <p className="text-gray-600">
                  Your {currentPlan.name} subscription has been successfully activated.
                </p>
              </div>

              <Card className="p-6 text-left">
                <h3 className="font-medium mb-4">Subscription Details</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Plan:</span>
                    <span className="font-medium">{currentPlan.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Amount Paid:</span>
                    <span className="font-medium">EGP {currentPlan.price.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Valid Until:</span>
                    <span className="font-medium">
                      {new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Payment Method:</span>
                    <span className="font-medium">
                      {paymentMethod === 'bank-card' ? 'Bank Card' : 'Fawry'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Transaction ID:</span>
                    <span className="font-mono text-sm">TXN-{Date.now()}</span>
                  </div>
                </div>
              </Card>

              <Alert>
                <Shield className="w-4 h-4" />
                <AlertDescription>
                  A confirmation email has been sent to your registered email address with your subscription details and receipt.
                </AlertDescription>
              </Alert>

              <div className="flex gap-4 justify-center">
                <Button 
                  onClick={() => onNavigate('seller-dashboard')}
                  variant="outline"
                >
                  Go to Dashboard
                </Button>
                <Button onClick={() => onNavigate('add-product')}>
                  Start Listing Products
                </Button>
              </div>
            </motion.div>
          </div>
        </main>
      </div>
    );
  }

  if (isProcessing) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
        <Navigation 
          user={user} 
          onNavigate={onNavigate} 
          onLogout={onLogout}
          currentPage="Subscription Payment"
        />
        
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <LoadingSpinner size="lg" />
            <div>
              <h2 className="text-2xl font-medium mb-2">Processing Your Payment</h2>
              <p className="text-gray-600">
                Please wait while we process your subscription payment. This may take a few moments.
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="flex items-center justify-between text-sm">
                <span>Processing payment...</span>
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            </div>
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
        currentPage="Subscription Payment"
      />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <Button
            variant="ghost"
            onClick={() => onNavigate('seller-subscription')}
            className="mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Subscription Plans
          </Button>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Plan Selection */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-medium mb-2">Choose Your Plan</h1>
                <p className="text-gray-600">
                  Select the subscription plan that best fits your selling needs
                </p>
              </div>

              <div className="space-y-4">
                {Object.entries(subscriptionPlans).map(([key, plan]) => (
                  <motion.div
                    key={key}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Card 
                      className={`cursor-pointer transition-all duration-200 ${
                        selectedPlan === key 
                          ? 'ring-2 ring-blue-500 bg-blue-50' 
                          : 'hover:shadow-md'
                      } ${plan.popular ? 'border-blue-500' : ''}`}
                      onClick={() => setSelectedPlan(key as any)}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`w-4 h-4 rounded-full border-2 ${
                              selectedPlan === key 
                                ? 'bg-blue-500 border-blue-500' 
                                : 'border-gray-300'
                            }`}>
                              {selectedPlan === key && (
                                <div className="w-2 h-2 bg-white rounded-full m-0.5" />
                              )}
                            </div>
                            <CardTitle className="text-lg">{plan.name}</CardTitle>
                          </div>
                          {plan.badge && (
                            <Badge 
                              variant={plan.popular ? "default" : "secondary"}
                              className={plan.popular ? "bg-blue-500" : ""}
                            >
                              {plan.badge}
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-bold">EGP {plan.price.toLocaleString()}</span>
                          <span className="text-lg text-gray-500 line-through">
                            {plan.originalPrice.toLocaleString()}
                          </span>
                          <span className="text-sm text-green-600 font-medium">
                            Save EGP {savings.toLocaleString()}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">
                          EGP {monthlyEquivalent}/month • Billed annually
                        </p>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {plan.features.map((feature, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm">
                              <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Payment Form */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Payment Method</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <RadioGroup 
                    value={paymentMethod} 
                    onValueChange={(value) => setPaymentMethod(value as any)}
                    className="space-y-4"
                  >
                    <div className="flex items-center space-x-3 p-4 border rounded-lg">
                      <RadioGroupItem value="bank-card" id="bank-card" />
                      <Label htmlFor="bank-card" className="flex items-center gap-2 cursor-pointer">
                        <CreditCard className="w-5 h-5" />
                        Bank Card
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3 p-4 border rounded-lg">
                      <RadioGroupItem value="fawry" id="fawry" />
                      <Label htmlFor="fawry" className="flex items-center gap-2 cursor-pointer">
                        <div className="w-5 h-5 bg-orange-500 rounded text-white flex items-center justify-center text-xs font-bold">
                          F
                        </div>
                        Fawry
                      </Label>
                    </div>
                  </RadioGroup>

                  {paymentMethod === 'bank-card' && (
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="cardNumber">Card Number</Label>
                        <Input
                          id="cardNumber"
                          placeholder="1234 5678 9012 3456"
                          value={formData.cardNumber}
                          onChange={(e) => handleInputChange('cardNumber', e.target.value)}
                          maxLength={19}
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="expiryDate">Expiry Date</Label>
                          <Input
                            id="expiryDate"
                            placeholder="MM/YY"
                            value={formData.expiryDate}
                            onChange={(e) => handleInputChange('expiryDate', e.target.value)}
                            maxLength={5}
                          />
                        </div>
                        <div>
                          <Label htmlFor="cvv">CVV</Label>
                          <Input
                            id="cvv"
                            placeholder="123"
                            value={formData.cvv}
                            onChange={(e) => handleInputChange('cvv', e.target.value)}
                            maxLength={4}
                            type="password"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <Label htmlFor="cardholderName">Cardholder Name</Label>
                        <Input
                          id="cardholderName"
                          placeholder="John Doe"
                          value={formData.cardholderName}
                          onChange={(e) => handleInputChange('cardholderName', e.target.value)}
                        />
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'fawry' && (
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="phoneNumber">Phone Number</Label>
                        <Input
                          id="phoneNumber"
                          placeholder="01XXXXXXXXX"
                          value={formData.phoneNumber}
                          onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                          maxLength={11}
                        />
                      </div>
                      
                      <Alert>
                        <Clock className="w-4 h-4" />
                        <AlertDescription>
                          After clicking "Complete Payment", you'll receive a Fawry payment code. 
                          Visit any Fawry location to complete your payment within 48 hours.
                        </AlertDescription>
                      </Alert>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Order Summary */}
              <Card>
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span>{currentPlan.name} (Annual)</span>
                    <span>EGP {currentPlan.originalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-green-600">
                    <span>Annual Discount</span>
                    <span>-EGP {savings.toLocaleString()}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-medium text-lg">
                    <span>Total</span>
                    <span>EGP {currentPlan.price.toLocaleString()}</span>
                  </div>
                  <div className="text-sm text-gray-600">
                    You save EGP {savings.toLocaleString()} compared to monthly billing
                  </div>

                  <Button 
                    onClick={handleSubmit}
                    disabled={!isFormValid()}
                    size="lg"
                    className="w-full"
                    variant="gradient"
                  >
                    <Shield className="w-4 h-4 mr-2" />
                    Complete Payment
                  </Button>

                  <div className="text-xs text-gray-500 text-center">
                    Your payment is secured with 256-bit SSL encryption. 
                    By completing this purchase, you agree to our Terms of Service.
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}