import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Navigation } from './Navigation';
import { AppView, User } from '../App';

interface ReportsProps {
  user: User;
  onNavigate: (view: AppView) => void;
  onLogout: () => void;
}

export function Reports({ user, onNavigate, onLogout }: ReportsProps) {
  const reports = [
    { title: 'Monthly Auction Performance', description: 'View your bidding and winning statistics', type: 'performance' },
    { title: 'Financial Summary', description: 'Track your spending and payments', type: 'financial' },
    { title: 'Asset Recovery Analysis', description: 'Analyze your asset recovery success rate', type: 'analysis' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation user={user} currentView="reports" onNavigate={onNavigate} onLogout={onLogout} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Reports & Analytics</h1>
          <p className="text-gray-600">Access detailed reports about your auction activity and performance.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reports.map((report, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">{report.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">{report.description}</p>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  Generate Report
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Quick Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-blue-600 mb-2">12</div>
                <div className="text-sm text-gray-600">Total Bids</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-green-600 mb-2">3</div>
                <div className="text-sm text-gray-600">Won Auctions</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-orange-600 mb-2">25%</div>
                <div className="text-sm text-gray-600">Success Rate</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-2xl font-bold text-purple-600 mb-2">EGP 450K</div>
                <div className="text-sm text-gray-600">Total Spent</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}