import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Navigation } from './Navigation';
import { AppView, User } from '../App';

interface PreferredBuyersProps {
  user: User;
  onNavigate: (view: AppView) => void;
  onLogout: () => void;
}

export function PreferredBuyers({ user, onNavigate, onLogout }: PreferredBuyersProps) {
  const buyers = [
    { id: '1', name: 'Ahmed Hassan', company: 'Auto Parts Ltd', rating: 4.8, totalPurchases: 12 },
    { id: '2', name: 'Sara Mohamed', company: 'Real Estate Co', rating: 4.9, totalPurchases: 8 },
    { id: '3', name: 'Mohamed Ali', company: 'Electronics Hub', rating: 4.7, totalPurchases: 15 }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation user={user} currentView="preferred-buyers" onNavigate={onNavigate} onLogout={onLogout} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Preferred Buyer List</h1>
          <p className="text-gray-600">Manage your list of preferred buyers for exclusive access.</p>
        </div>

        <div className="space-y-4">
          {buyers.map((buyer) => (
            <Card key={buyer.id}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-lg">{buyer.name}</h3>
                    <p className="text-gray-600">{buyer.company}</p>
                    <div className="flex items-center space-x-4 mt-2">
                      <span className="text-sm">⭐ {buyer.rating}</span>
                      <span className="text-sm text-gray-600">{buyer.totalPurchases} purchases</span>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" className="border-gray-300 text-gray-700 hover:bg-gray-50">
                      View Profile
                    </Button>
                    <Button variant="destructive" size="sm">
                      Remove
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}