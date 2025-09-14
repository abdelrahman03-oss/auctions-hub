import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { AppView, User } from '../App';

interface TenderListingProps {
  user: User;
  onNavigate: (view: AppView) => void;
  onLogout: () => void;
}

export function TenderListing({ user, onNavigate, onLogout }: TenderListingProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  const tenders = [
    {
      id: '1',
      title: 'Government Office Supplies 2025',
      description: 'Supply of office equipment and stationery for government departments.',
      organization: 'Ministry of Administrative Development',
      deadline: '2025-01-15',
      budget: '500,000 - 1,000,000',
      category: 'Government',
      status: 'Open',
      submissionType: 'Technical & Financial'
    },
    {
      id: '2',
      title: 'Public Transport Bus Fleet Maintenance',
      description: 'Maintenance services for Cairo public transport bus fleet.',
      organization: 'Cairo Transport Authority',
      deadline: '2025-01-20',
      budget: '2,000,000 - 5,000,000',
      category: 'Transportation',
      status: 'Open',
      submissionType: 'Technical & Financial'
    },
    {
      id: '3',
      title: 'Hospital Medical Equipment Supply',
      description: 'Supply of medical equipment for regional hospitals.',
      organization: 'Ministry of Health',
      deadline: '2025-01-25',
      budget: '1,500,000 - 3,000,000',
      category: 'Healthcare',
      status: 'Open',
      submissionType: 'Technical & Financial'
    },
    {
      id: '4',
      title: 'Smart City Infrastructure Development',
      description: 'Implementation of smart city solutions in New Administrative Capital.',
      organization: 'New Administrative Capital Authority',
      deadline: '2025-02-01',
      budget: '10,000,000 - 25,000,000',
      category: 'Technology',
      status: 'Open',
      submissionType: 'Technical & Financial'
    },
    {
      id: '5',
      title: 'School Furniture and Equipment',
      description: 'Supply of furniture and educational equipment for new schools.',
      organization: 'Ministry of Education',
      deadline: '2025-01-30',
      budget: '800,000 - 1,500,000',
      category: 'Education',
      status: 'Open',
      submissionType: 'Technical & Financial'
    },
    {
      id: '6',
      title: 'Renewable Energy Project Development',
      description: 'Solar energy installation project for government buildings.',
      organization: 'Ministry of Energy',
      deadline: '2025-02-10',
      budget: '5,000,000 - 15,000,000',
      category: 'Energy',
      status: 'Open',
      submissionType: 'Technical & Financial'
    }
  ];

  const getDeadlineStatus = (deadline: string) => {
    const deadlineDate = new Date(deadline);
    const now = new Date();
    const daysLeft = Math.ceil((deadlineDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysLeft < 0) return { text: 'Closed', variant: 'destructive' as const };
    if (daysLeft <= 3) return { text: `${daysLeft} days left`, variant: 'destructive' as const };
    if (daysLeft <= 7) return { text: `${daysLeft} days left`, variant: 'secondary' as const };
    return { text: `${daysLeft} days left`, variant: 'default' as const };
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">Z</span>
              </div>
              <span className="text-xl font-bold">Zayed</span>
            </div>
            
            <nav className="hidden md:flex items-center space-x-8">
              <Button variant="ghost" onClick={() => onNavigate('buyer-dashboard')}>Dashboard</Button>
              <Button variant="ghost" onClick={() => onNavigate('auction-listing')}>Auctions</Button>
              <Button variant="default">Tenders</Button>
              <Button variant="ghost">Support</Button>
            </nav>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                  <span className="text-sm">👤</span>
                </div>
                <span className="text-sm">{user.name}</span>
              </div>
              <Button variant="ghost" onClick={onLogout}>Logout</Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Government Tenders</h1>
          <p className="text-gray-600">Browse and submit proposals for government and public sector tenders.</p>
        </div>

        {/* Active Tenders Status */}
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg p-4 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-white rounded-full"></div>
              <span className="font-medium">{tenders.length} active tenders available</span>
            </div>
            <div className="text-sm">
              Updated daily from official sources
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg p-6 mb-8 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <Input
                placeholder="Search tenders by title, organization, or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
            </div>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="government">Government</SelectItem>
                <SelectItem value="transportation">Transportation</SelectItem>
                <SelectItem value="healthcare">Healthcare</SelectItem>
                <SelectItem value="technology">Technology</SelectItem>
                <SelectItem value="education">Education</SelectItem>
                <SelectItem value="energy">Energy</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Tender Grid */}
        <div className="grid gap-6">
          {tenders.map((tender) => {
            const deadlineStatus = getDeadlineStatus(tender.deadline);
            
            return (
              <Card key={tender.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">{tender.title}</CardTitle>
                      <p className="text-gray-600 mb-4">{tender.description}</p>
                    </div>
                    <Badge variant={deadlineStatus.variant}>
                      {deadlineStatus.text}
                    </Badge>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">{tender.category}</Badge>
                    <Badge variant="outline">{tender.submissionType}</Badge>
                    <Badge variant="secondary">{tender.status}</Badge>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div>
                        <h4 className="font-medium text-sm text-gray-600">Organization</h4>
                        <p className="font-medium">{tender.organization}</p>
                      </div>
                      
                      <div>
                        <h4 className="font-medium text-sm text-gray-600">Submission Deadline</h4>
                        <p className="font-medium">{formatDate(tender.deadline)}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div>
                        <h4 className="font-medium text-sm text-gray-600">Estimated Budget</h4>
                        <p className="font-medium">EGP {tender.budget}</p>
                      </div>
                      
                      <div>
                        <h4 className="font-medium text-sm text-gray-600">Submission Requirements</h4>
                        <p className="text-sm text-gray-600">
                          Technical proposal, Financial proposal, Company documents
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center mt-6 pt-4 border-t">
                    <div className="flex space-x-3">
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="border-gray-300 text-gray-700 hover:bg-gray-50"
                        onClick={() => onNavigate('purchase-booklet')}
                      >
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        Purchase Booklet
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="border-gray-300 text-gray-700 hover:bg-gray-50"
                        onClick={() => alert('Added to watchlist!')}
                      >
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        Watch
                      </Button>
                    </div>
                    <Button 
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                      onClick={() => onNavigate('submit-proposal')}
                    >
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
                      </svg>
                      Submit Proposal
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* My Submissions */}
        <Card className="mt-12">
          <CardHeader>
            <CardTitle>My Tender Submissions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h3 className="font-medium">Government Office Supplies 2025</h3>
                  <p className="text-sm text-gray-600">Submitted 2 days ago • Technical & Financial proposals</p>
                </div>
                <Badge variant="secondary">Under Review</Badge>
              </div>
              
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h3 className="font-medium">Hospital Medical Equipment Supply</h3>
                  <p className="text-sm text-gray-600">Draft saved • Missing financial proposal</p>
                </div>
                <div className="flex space-x-2">
                  <Badge variant="outline">Draft</Badge>
                  <Button size="sm" variant="outline">Complete</Button>
                </div>
              </div>
            </div>
            
            <div className="text-center mt-6">
              <Button 
                variant="outline" 
                className="border-gray-300 text-gray-700 hover:bg-gray-50"
                onClick={() => onNavigate('my-deals')}
              >
                View All My Submissions
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}