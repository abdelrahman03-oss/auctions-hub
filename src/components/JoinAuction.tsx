import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Navigation } from './Navigation';
import { AppView, User, AuctionItem } from '../App';

interface JoinAuctionProps {
  user: User;
  auction: AuctionItem;
  onNavigate: (view: AppView) => void;
  onLogout: () => void;
}

export function JoinAuction({ user, auction, onNavigate, onLogout }: JoinAuctionProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation user={user} currentView="join-auction" onNavigate={onNavigate} onLogout={onLogout} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Join Auction - {auction.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <h2 className="text-2xl font-bold mb-4">Ready to Join This Auction?</h2>
                <p className="text-gray-600 mb-6">
                  Complete the requirements below to start bidding on this asset.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                  <span>✅ Account Verified</span>
                  <span className="text-green-600 font-medium">Complete</span>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">
                  <span>📄 Terms & Conditions Payment</span>
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                    Pay EGP 20
                  </Button>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">
                  <span>💰 Down Payment</span>
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                    Pay EGP {(auction.currentBid * 0.1).toLocaleString()}
                  </Button>
                </div>
              </div>
              
              <div className="text-center pt-6">
                <Button 
                  size="lg" 
                  className="bg-green-600 hover:bg-green-700 text-white"
                  onClick={() => onNavigate('auction-detail', auction)}
                >
                  Join Auction & Start Bidding
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}