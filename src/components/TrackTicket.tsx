import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Navigation } from './Navigation';
import { AppView, User } from '../App';

interface TrackTicketProps {
  user: User;
  onNavigate: (view: AppView) => void;
  onLogout: () => void;
}

export function TrackTicket({ user, onNavigate, onLogout }: TrackTicketProps) {
  const tickets = [
    { id: 'TK-001', subject: 'Payment Processing Issue', status: 'Open', created: '2 hours ago', lastUpdate: '1 hour ago' },
    { id: 'TK-002', subject: 'Auction Verification Question', status: 'Resolved', created: '1 day ago', lastUpdate: '5 hours ago' },
    { id: 'TK-003', subject: 'Document Upload Problem', status: 'In Progress', created: '3 days ago', lastUpdate: '1 day ago' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation user={user} currentView="track-ticket" onNavigate={onNavigate} onLogout={onLogout} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Track Support Tickets</h1>
          <p className="text-gray-600">Monitor the status of your support requests.</p>
        </div>

        <div className="space-y-4">
          {tickets.map((ticket) => (
            <Card key={ticket.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{ticket.id}: {ticket.subject}</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">Created: {ticket.created}</p>
                  </div>
                  <Badge 
                    variant={
                      ticket.status === 'Open' ? 'destructive' :
                      ticket.status === 'In Progress' ? 'default' : 'secondary'
                    }
                    className={
                      ticket.status === 'In Progress' ? 'bg-blue-600' :
                      ticket.status === 'Resolved' ? 'bg-green-600' : ''
                    }
                  >
                    {ticket.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">Last updated: {ticket.lastUpdate}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}