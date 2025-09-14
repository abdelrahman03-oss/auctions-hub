import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { BackButton } from './ui/back-button';
import { UserRole } from '../App';
import logo from 'figma:asset/1568dd697a9521570023d53f73a92a8115dcc71b.png';

interface RoleSelectionProps {
  onRoleSelect: (role: UserRole) => void;
  onBack?: () => void;
  onLogoClick?: () => void;
}

export function RoleSelection({ onRoleSelect, onBack, onLogoClick }: RoleSelectionProps) {
  const roles = [
    {
      role: 'buyer' as UserRole,
      title: 'Register as Buyer',
      description: 'Join auctions, place bids, and purchase unique items from verified sellers.',
      features: [
        'Access to all live auctions',
        'Real-time bidding interface',
        'Secure payment processing',
        'Purchase protection',
        'Anonymous avatar system'
      ],
      subscription: 'Annual Subscription Required',
      color: 'bg-orange-50 border-orange-200'
    },
    {
      role: 'seller' as UserRole,
      title: 'Register as Seller',
      description: 'List your items for auction, reach thousands of potential buyers.',
      features: [
        'Product listing management',
        'Auction configuration tools',
        'Performance analytics',
        'Preferred buyer list access',
        'Commercial seller support'
      ],
      subscription: 'Annual Subscription Required',
      color: 'bg-blue-50 border-blue-200'
    },
    {
      role: 'admin' as UserRole,
      title: 'Admin Access',
      description: 'Administrative access for platform management and oversight.',
      features: [
        'User management',
        'Auction oversight',
        'Payment monitoring',
        'Dispute resolution',
        'Platform analytics'
      ],
      subscription: 'Administrative Access',
      color: 'bg-purple-50 border-purple-200'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              {onBack && (
                <div className="mr-4">
                  <BackButton onBack={onBack} />
                </div>
              )}
              <div 
                className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition-opacity"
                onClick={onLogoClick}
              >
                <img src={logo} alt="AuctionsHub" className="h-8 w-auto" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Choose Your Role</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Select the role that best describes how you plan to use the Zayed auction platform. 
            Each role has specific features and requirements.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {roles.map((roleInfo) => (
            <Card key={roleInfo.role} className={`${roleInfo.color} hover:shadow-lg transition-shadow`}>
              <CardHeader>
                <CardTitle className="text-xl mb-2">{roleInfo.title}</CardTitle>
                <p className="text-gray-600">{roleInfo.description}</p>
              </CardHeader>
              
              <CardContent>
                <div className="mb-6">
                  <h4 className="font-medium mb-3">Key Features:</h4>
                  <ul className="space-y-2 text-sm">
                    {roleInfo.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <svg className="w-4 h-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="mb-6">
                  <div className="text-sm font-medium text-gray-700 mb-2">
                    {roleInfo.subscription}
                  </div>
                  {roleInfo.role !== 'admin' && (
                    <div className="text-xs text-gray-500">
                      Payment required after registration approval
                    </div>
                  )}
                </div>
                
                <Button 
                  className="w-full" 
                  onClick={() => onRoleSelect(roleInfo.role)}
                  variant={roleInfo.role === 'admin' ? 'secondary' : 'default'}
                >
                  {roleInfo.role === 'admin' ? 'Admin Login' : `Register as ${roleInfo.role === 'buyer' ? 'Buyer' : 'Seller'}`}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="bg-blue-50 rounded-lg p-6 max-w-3xl mx-auto">
            <h3 className="font-bold mb-2">Registration Process</h3>
            <p className="text-gray-600 text-sm mb-4">
              All new registrations require verification and approval. You'll receive email notifications 
              about your application status and next steps.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-xs">
              <span className="bg-white px-3 py-1 rounded-full">📝 Registration</span>
              <span className="text-gray-400">→</span>
              <span className="bg-white px-3 py-1 rounded-full">📧 OTP Verification</span>
              <span className="text-gray-400">→</span>
              <span className="bg-white px-3 py-1 rounded-full">⏳ Admin Review</span>
              <span className="text-gray-400">→</span>
              <span className="bg-white px-3 py-1 rounded-full">💳 Subscription Payment</span>
              <span className="text-gray-400">→</span>
              <span className="bg-white px-3 py-1 rounded-full">✅ Account Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}