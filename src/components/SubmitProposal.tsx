import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Navigation } from './Navigation';
import { AppView, User } from '../App';

interface SubmitProposalProps {
  user: User;
  onNavigate: (view: AppView) => void;
  onLogout: () => void;
}

export function SubmitProposal({ user, onNavigate, onLogout }: SubmitProposalProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation user={user} currentView="submit-proposal" onNavigate={onNavigate} onLogout={onLogout} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Submit Tender Proposal</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Technical Proposal</Label>
                <Textarea placeholder="Describe your technical approach..." />
              </div>
              <div>
                <Label>Financial Proposal</Label>
                <Input placeholder="Total bid amount..." />
              </div>
              <div>
                <Label>Supporting Documents</Label>
                <Input type="file" multiple />
              </div>
              <Button 
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                onClick={() => alert('Proposal submitted successfully!')}
              >
                Submit Proposal
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}