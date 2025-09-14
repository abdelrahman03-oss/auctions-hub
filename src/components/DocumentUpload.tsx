import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Navigation } from './Navigation';
import { AppView, User } from '../App';

interface DocumentUploadProps {
  user: User;
  onNavigate: (view: AppView) => void;
  onLogout: () => void;
}

export function DocumentUpload({ user, onNavigate, onLogout }: DocumentUploadProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation user={user} currentView="document-upload" onNavigate={onNavigate} onLogout={onLogout} />
      
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Document Upload</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <p className="mb-4">Upload your documents here</p>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                Choose Files
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}