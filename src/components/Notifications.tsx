import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Navigation } from './Navigation';
import { AppView, User } from '../App';

interface NotificationsProps {
  user: User;
  onNavigate: (view: AppView) => void;
  onLogout: () => void;
}

export function Notifications({ user, onNavigate, onLogout }: NotificationsProps) {
  const notifications = [
    { id: '1', type: 'bid', message: 'You are currently winning the BMW X6 auction!', time: '5 minutes ago', isRead: false },
    { id: '2', type: 'outbid', message: 'You have been outbid on Luxury Watch Collection', time: '1 hour ago', isRead: false },
    { id: '3', type: 'auction_end', message: 'Mercedes C300 auction ended. You did not win.', time: '2 hours ago', isRead: true },
    { id: '4', type: 'payment', message: 'Payment confirmation for auction deposit', time: '1 day ago', isRead: true }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation user={user} currentView="notifications" onNavigate={onNavigate} onLogout={onLogout} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Notifications</h1>
          <p className="text-gray-600">Stay updated with your auction and bidding activity.</p>
        </div>

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Recent Notifications</h2>
          <Button variant="outline" size="sm" className="border-gray-300 text-gray-700 hover:bg-gray-50">
            Mark All as Read
          </Button>
        </div>

        <div className="space-y-3">
          {notifications.map((notification) => (
            <Card key={notification.id} className={`${notification.isRead ? 'bg-gray-50' : 'bg-blue-50 border-blue-200'}`}>
              <CardContent className="p-4">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <p className="font-medium">{notification.message}</p>
                    <p className="text-sm text-gray-600 mt-1">{notification.time}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    {!notification.isRead && (
                      <Badge variant="default" className="bg-blue-600">New</Badge>
                    )}
                    <Button variant="ghost" size="sm">
                      ×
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