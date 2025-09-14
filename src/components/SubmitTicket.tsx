import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Navigation } from './Navigation';
import { AppView, User } from '../App';

interface SubmitTicketProps {
  user: User;
  onNavigate: (view: AppView) => void;
  onLogout: () => void;
}

export function SubmitTicket({ user, onNavigate, onLogout }: SubmitTicketProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation user={user} currentView="submit-ticket" onNavigate={onNavigate} onLogout={onLogout} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Submit Support Ticket</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Subject</Label>
                <Input placeholder="Brief description of your issue..." />
              </div>
              <div>
                <Label>Category</Label>
                <select className="w-full p-2 border rounded">
                  <option>Bidding Issue</option>
                  <option>Payment Problem</option>
                  <option>Technical Support</option>
                  <option>Account Question</option>
                </select>
              </div>
              <div>
                <Label>Description</Label>
                <Textarea placeholder="Please provide detailed information about your issue..." rows={5} />
              </div>
              <Button 
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                onClick={() => {
                  alert('Support ticket submitted successfully!');
                  onNavigate('track-ticket');
                }}
              >
                Submit Ticket
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}