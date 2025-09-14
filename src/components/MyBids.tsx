import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Navigation } from './Navigation';
import { AppView, User } from '../App';

interface MyBidsProps {
  user: User;
  onNavigate: (view: AppView) => void;
  onLogout: () => void;
}

export function MyBids({ user, onNavigate, onLogout }: MyBidsProps) {
  const bids = [
    { id: '1', item: '2020 BMW X6 M50i - Accident Damage', amount: 185000, status: 'Winning', timeLeft: '2d 15h' },
    { id: '2', item: 'Seized Luxury Watch Collection', amount: 128000, status: 'Outbid', timeLeft: '5h 30m' },
    { id: '3', item: '2019 Mercedes C300 - Total Loss', amount: 145000, status: 'Lost', timeLeft: 'Ended' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation user={user} currentView="my-bids" onNavigate={onNavigate} onLogout={onLogout} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">My Bids</h1>
          <p className="text-gray-600">Track all your auction bids and their current status.</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Bid History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {bids.map((bid) => (
                <div key={bid.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h3 className="font-medium">{bid.item}</h3>
                    <p className="text-sm text-gray-600">Bid: EGP {bid.amount.toLocaleString()}</p>
                  </div>
                  <div className="text-right">
                    <Badge 
                      variant={bid.status === 'Winning' ? 'default' : bid.status === 'Outbid' ? 'destructive' : 'secondary'}
                      className={bid.status === 'Winning' ? 'bg-green-600' : ''}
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
      </div>
    </div>
  );
}