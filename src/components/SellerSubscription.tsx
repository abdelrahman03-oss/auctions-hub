import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Navigation } from './Navigation';
import { AppView, User } from '../App';
import { 
  Crown, 
  Check, 
  CreditCard, 
  Shield, 
  Star,
  Zap,
  Users,
  TrendingUp,
  Gift,
  Clock
} from 'lucide-react';

interface SellerSubscriptionProps {
  user: User;
  onNavigate: (view: AppView) => void;
  onLogout: () => void;
}

export function SellerSubscription({ user, onNavigate, onLogout }: SellerSubscriptionProps) {
  const [selectedPlan, setSelectedPlan] = useState<'basic' | 'premium' | 'enterprise'>('premium');

  const subscriptionPlans = {
    basic: {
      name: 'Basic Seller',
      price: 'EGP 2,500',
      period: '/year',
      description: 'Perfect for new sellers starting their auction journey',
      features: [
        'Up to 20 auction listings per month',
        'Basic seller profile',
        'Standard customer support',
        'Basic analytics dashboard',
        'Email notifications',
        'Mobile app access'
      ],
      limitations: [
        'Limited to accident car lots category',
        'No featured listings',
        'No priority support'
      ],
      popular: false,
      color: 'from-blue-500 to-blue-600'
    },
    premium: {
      name: 'Premium Seller',
      price: 'EGP 5,000',
      period: '/year',
      description: 'Most popular choice for established sellers',
      features: [
        'Unlimited auction listings',
        'All asset categories (cars, real estate, seized assets)',
        'Featured listing privileges (5 per month)',
        'Advanced analytics and reporting',
        'Priority customer support',
        'Seller verification badge',
        'Custom seller storefront',
        'Bulk upload tools',
        'Advanced bidder insights',
        'SMS & email notifications'
      ],
      limitations: [],
      popular: true,
      color: 'from-purple-500 to-purple-600'
    },
    enterprise: {
      name: 'Enterprise Seller',
      price: 'EGP 12,000',
      period: '/year',
      description: 'For large-scale sellers and institutions',
      features: [
        'Everything in Premium',
        'Unlimited featured listings',
        'Dedicated account manager',
        'White-label auction platform',
        'Custom integration support',
        'Advanced fraud protection',
        'Multi-user account management',
        'Custom reporting and analytics',
        'Priority auction scheduling',
        'Exclusive seller events access',
        'Custom commission rates negotiation'
      ],
      limitations: [],
      popular: false,
      color: 'from-emerald-500 to-emerald-600'
    }
  };

  const handleSubscribe = () => {
    // Navigate to the dedicated payment page
    onNavigate('annual-subscription-payment');
  };

  const getPlanIcon = (planType: string) => {
    switch (planType) {
      case 'basic': return <Shield className="w-6 h-6" />;
      case 'premium': return <Crown className="w-6 h-6" />;
      case 'enterprise': return <Star className="w-6 h-6" />;
      default: return <Shield className="w-6 h-6" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation user={user} currentView="seller-subscription" onNavigate={onNavigate} onLogout={onLogout} />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold mb-4">
            Choose Your <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Seller Plan
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Unlock the full potential of AuctionsHub with our comprehensive seller subscription plans
          </p>
        </motion.div>

        {/* Benefits Overview */}
        <motion.div 
          className="grid md:grid-cols-4 gap-6 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {[
            { icon: <TrendingUp className="w-8 h-8" />, title: 'Increased Visibility', desc: 'Reach more buyers with featured listings' },
            { icon: <Users className="w-8 h-8" />, title: 'Verified Seller Badge', desc: 'Build trust with verified status' },
            { icon: <Zap className="w-8 h-8" />, title: 'Advanced Tools', desc: 'Access powerful seller tools and analytics' },
            { icon: <Shield className="w-8 h-8" />, title: 'Priority Support', desc: '24/7 dedicated customer support' }
          ].map((benefit, index) => (
            <motion.div
              key={index}
              className="text-center p-6 bg-white rounded-lg shadow-sm"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="text-blue-600 mb-3 flex justify-center">{benefit.icon}</div>
              <h3 className="font-semibold mb-2">{benefit.title}</h3>
              <p className="text-sm text-gray-600">{benefit.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Subscription Plans */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {Object.entries(subscriptionPlans).map(([key, plan], index) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              whileHover={{ scale: 1.02 }}
              className="relative"
            >
              <Card className={`h-full ${
                selectedPlan === key ? 'ring-2 ring-blue-500 shadow-lg' : ''
              } ${plan.popular ? 'border-purple-200' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1">
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${plan.color} flex items-center justify-center text-white`}>
                    {getPlanIcon(key)}
                  </div>
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <p className="text-gray-600 text-sm">{plan.description}</p>
                  <div className="flex items-baseline justify-center mt-4">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-gray-500 ml-1">{plan.period}</span>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  {/* Features */}
                  <div>
                    <h4 className="font-medium text-green-700 mb-3 flex items-center">
                      <Check className="w-4 h-4 mr-2" />
                      Included Features
                    </h4>
                    <ul className="space-y-2">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start text-sm">
                          <Check className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {plan.limitations.length > 0 && (
                    <div>
                      <h4 className="font-medium text-gray-600 mb-3">Limitations</h4>
                      <ul className="space-y-2">
                        {plan.limitations.map((limitation, idx) => (
                          <li key={idx} className="flex items-start text-sm text-gray-600">
                            <span className="w-4 h-4 mr-2 mt-0.5 text-gray-400">•</span>
                            <span>{limitation}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <Separator />

                  <Button
                    className={`w-full ${
                      selectedPlan === key 
                        ? `bg-gradient-to-r ${plan.color} text-white` 
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                    onClick={() => setSelectedPlan(key as any)}
                  >
                    {selectedPlan === key ? 'Selected Plan' : 'Select Plan'}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Payment Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="flex items-center">
                <CreditCard className="w-5 h-5 mr-2" />
                Complete Your Subscription
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Selected Plan Summary */}
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center">
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-r ${subscriptionPlans[selectedPlan].color} flex items-center justify-center text-white mr-3`}>
                      {getPlanIcon(selectedPlan)}
                    </div>
                    <div>
                      <h3 className="font-semibold">{subscriptionPlans[selectedPlan].name}</h3>
                      <p className="text-sm text-gray-600">Annual Subscription</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold">{subscriptionPlans[selectedPlan].price}</div>
                    <div className="text-sm text-gray-500">per year</div>
                  </div>
                </div>
                
                <Separator className="my-3" />
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Subscription Fee:</span>
                    <span>{subscriptionPlans[selectedPlan].price}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Processing Fee:</span>
                    <span>EGP 100</span>
                  </div>
                  <div className="flex justify-between">
                    <span>VAT (14%):</span>
                    <span>EGP {Math.round((parseInt(subscriptionPlans[selectedPlan].price.replace(/[^\d]/g, '')) + 100) * 0.14)}</span>
                  </div>
                  <Separator className="my-2" />
                  <div className="flex justify-between font-bold">
                    <span>Total Amount:</span>
                    <span>EGP {Math.round((parseInt(subscriptionPlans[selectedPlan].price.replace(/[^\d]/g, '')) + 100) * 1.14)}</span>
                  </div>
                </div>
              </div>

              {/* Special Offers */}
              <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <Gift className="w-5 h-5 text-green-600 mr-2" />
                  <span className="font-medium text-green-800">Limited Time Offer</span>
                </div>
                <ul className="text-sm text-green-700 space-y-1">
                  <li>• Free setup and onboarding consultation</li>
                  <li>• 30-day money-back guarantee</li>
                  <li>• First month premium support included</li>
                </ul>
              </div>

              {/* Payment Method */}
              <div className="space-y-3">
                <h4 className="font-medium">Payment Method</h4>
                <div className="grid grid-cols-3 gap-3">
                  {['Credit Card', 'Bank Transfer', 'Mobile Wallet'].map((method) => (
                    <motion.div
                      key={method}
                      className="border rounded-lg p-3 text-center cursor-pointer hover:border-blue-500"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <CreditCard className="w-6 h-6 mx-auto mb-1 text-gray-600" />
                      <div className="text-xs">{method}</div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Terms Agreement */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-start">
                  <Clock className="w-5 h-5 text-yellow-600 mr-2 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-medium text-yellow-800 mb-1">Important Notes:</p>
                    <ul className="text-yellow-700 space-y-1">
                      <li>• Subscription activates immediately upon payment</li>
                      <li>• Auto-renewal can be disabled in account settings</li>
                      <li>• Refunds available within 30 days of purchase</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Payment Button */}
              <Button
                className="w-full"
                variant="gradient"
                size="lg"
                onClick={handleSubscribe}
              >
                <CreditCard className="w-5 h-5 mr-2" />
                Proceed to Payment
              </Button>

              <p className="text-xs text-gray-500 text-center">
                By subscribing, you agree to our Terms of Service and Privacy Policy
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}