import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from './ui/dialog';
import { Separator } from './ui/separator';
import { Navigation } from './Navigation';
import { AppView, User } from '../App';
import { 
  FileText, 
  CreditCard, 
  CheckCircle, 
  AlertTriangle, 
  Calendar,
  MapPin,
  Building,
  DollarSign,
  Clock
} from 'lucide-react';

interface TenderDetailProps {
  user: User;
  onNavigate: (view: AppView) => void;
  onLogout: () => void;
}

export function TenderDetail({ user, onNavigate, onLogout }: TenderDetailProps) {
  const [bookletPurchased, setBookletPurchased] = useState(false);

  const handlePurchaseBooklet = () => {
    setTimeout(() => {
      setBookletPurchased(true);
    }, 1000);
  };

  const tender = {
    title: "Government Office Supplies 2025",
    reference: "GOV-2025-OS-001",
    department: "Ministry of Administrative Development",
    deadline: "March 15, 2025",
    estimatedValue: "EGP 2,500,000",
    location: "Cairo, Egypt",
    category: "Office Equipment & Supplies"
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation user={user} currentView="tender-detail" onNavigate={onNavigate} onLogout={onLogout} />
      
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
          <Button variant="ghost" size="sm" onClick={() => onNavigate('tender-listing')}>
            ← Tenders
          </Button>
          <span>/</span>
          <span>Tender Details</span>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tender Header */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl mb-2">{tender.title}</CardTitle>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Building className="w-4 h-4 mr-1" />
                        {tender.department}
                      </div>
                      <div className="flex items-center">
                        <FileText className="w-4 h-4 mr-1" />
                        {tender.reference}
                      </div>
                    </div>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Active</Badge>
                </div>
              </CardHeader>
            </Card>

            {/* Tender Information */}
            <Card>
              <CardHeader>
                <CardTitle>Tender Information</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="overview" className="w-full">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="requirements">Requirements</TabsTrigger>
                    <TabsTrigger value="documents">Documents</TabsTrigger>
                    <TabsTrigger value="timeline">Timeline</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="overview" className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center mb-2">
                          <DollarSign className="w-4 h-4 text-green-600 mr-2" />
                          <span className="font-medium">Estimated Value</span>
                        </div>
                        <p className="text-lg font-bold text-green-600">{tender.estimatedValue}</p>
                      </div>
                      
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center mb-2">
                          <Calendar className="w-4 h-4 text-blue-600 mr-2" />
                          <span className="font-medium">Submission Deadline</span>
                        </div>
                        <p className="text-lg font-bold text-blue-600">{tender.deadline}</p>
                      </div>
                      
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center mb-2">
                          <MapPin className="w-4 h-4 text-purple-600 mr-2" />
                          <span className="font-medium">Location</span>
                        </div>
                        <p className="text-lg font-bold text-purple-600">{tender.location}</p>
                      </div>
                      
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center mb-2">
                          <Building className="w-4 h-4 text-orange-600 mr-2" />
                          <span className="font-medium">Category</span>
                        </div>
                        <p className="text-lg font-bold text-orange-600">{tender.category}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <h4 className="font-medium">Description</h4>
                      <p className="text-gray-600 leading-relaxed">
                        The Ministry of Administrative Development invites qualified suppliers to submit proposals 
                        for the procurement of comprehensive office supplies and equipment for government facilities 
                        across Cairo. This tender includes furniture, technology equipment, stationery, and other 
                        essential office materials required for daily operations.
                      </p>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="requirements" className="space-y-4">
                    <div className="space-y-3">
                      <h4 className="font-medium text-blue-600">Eligibility Requirements</h4>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li>• Valid commercial registration in Egypt</li>
                        <li>• Tax registration certificate</li>
                        <li>• Minimum 3 years experience in office supplies</li>
                        <li>• Financial capacity of minimum EGP 1,000,000</li>
                        <li>• Previous government contract experience preferred</li>
                      </ul>
                    </div>
                    
                    <div className="space-y-3">
                      <h4 className="font-medium text-blue-600">Technical Requirements</h4>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li>• ISO 9001 quality management certification</li>
                        <li>• Ability to deliver within specified timeframes</li>
                        <li>• After-sales service and warranty coverage</li>
                        <li>• Compliance with Egyptian standards</li>
                      </ul>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="documents" className="space-y-4">
                    {!bookletPurchased ? (
                      <motion.div 
                        className="bg-yellow-50 border border-yellow-200 rounded-lg p-6"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <div className="flex items-center mb-3">
                          <FileText className="w-5 h-5 text-yellow-600 mr-2" />
                          <span className="font-medium">Tender Documents & Specifications</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">
                          Purchase the complete tender documentation package to access detailed specifications, 
                          terms of reference, and proposal submission guidelines.
                        </p>
                        <Button 
                          size="sm" 
                          className="bg-gradient-to-r from-blue-600 to-purple-600"
                          onClick={() => onNavigate('purchase-booklet')}
                        >
                          <CreditCard className="w-4 h-4 mr-2" />
                          Purchase Documents (EGP 500)
                        </Button>
                      </motion.div>
                    ) : (
                      <motion.div 
                        className="space-y-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                      >
                        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                          <div className="flex items-center mb-2">
                            <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                            <span className="font-medium text-green-800">Documents Purchased Successfully</span>
                          </div>
                        </div>
                        
                        <div className="space-y-3">
                          <h4 className="font-medium">Available Documents:</h4>
                          <div className="space-y-2">
                            {[
                              'Technical Specifications Document',
                              'Terms of Reference',
                              'Proposal Submission Template',
                              'Evaluation Criteria',
                              'Contract Template',
                              'Required Forms Package'
                            ].map((doc, index) => (
                              <div key={index} className="flex items-center justify-between p-3 bg-white border rounded-lg">
                                <div className="flex items-center">
                                  <FileText className="w-4 h-4 text-blue-600 mr-2" />
                                  <span className="text-sm">{doc}</span>
                                </div>
                                <Button size="sm" variant="outline">
                                  Download
                                </Button>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </TabsContent>
                  
                  <TabsContent value="timeline" className="space-y-4">
                    <div className="space-y-4">
                      {[
                        { date: 'January 15, 2025', event: 'Tender Published', status: 'completed' },
                        { date: 'February 1, 2025', event: 'Pre-bid Meeting', status: 'upcoming' },
                        { date: 'February 15, 2025', event: 'Site Visit (Optional)', status: 'upcoming' },
                        { date: 'March 1, 2025', event: 'Clarifications Deadline', status: 'upcoming' },
                        { date: 'March 15, 2025', event: 'Proposal Submission Deadline', status: 'upcoming' },
                        { date: 'March 30, 2025', event: 'Technical Evaluation', status: 'pending' },
                        { date: 'April 15, 2025', event: 'Financial Evaluation', status: 'pending' },
                        { date: 'April 30, 2025', event: 'Award Announcement', status: 'pending' }
                      ].map((item, index) => (
                        <div key={index} className="flex items-center space-x-4 p-3 border rounded-lg">
                          <div className={`w-3 h-3 rounded-full ${
                            item.status === 'completed' ? 'bg-green-500' : 
                            item.status === 'upcoming' ? 'bg-blue-500' : 'bg-gray-300'
                          }`} />
                          <div className="flex-1">
                            <div className="font-medium">{item.event}</div>
                            <div className="text-sm text-gray-600">{item.date}</div>
                          </div>
                          <Badge variant={
                            item.status === 'completed' ? 'default' : 
                            item.status === 'upcoming' ? 'secondary' : 'outline'
                          }>
                            {item.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Submission Panel */}
          <div className="space-y-6">
            {/* Quick Info */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="w-5 h-5 mr-2 text-red-500" />
                  Time Remaining
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-600 mb-1">45 Days</div>
                  <div className="text-sm text-gray-600">Until submission deadline</div>
                </div>
              </CardContent>
            </Card>

            {/* Requirements */}
            <Card>
              <CardHeader>
                <CardTitle>Submission Requirements</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2 text-sm">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center ${
                    bookletPurchased ? 'bg-green-500' : 'bg-yellow-500'
                  }`}>
                    {bookletPurchased ? (
                      <CheckCircle className="w-3 h-3 text-white" />
                    ) : (
                      <AlertTriangle className="w-3 h-3 text-white" />
                    )}
                  </div>
                  <span className={bookletPurchased ? 'line-through text-gray-500' : ''}>
                    Purchase Tender Documents {bookletPurchased ? '(Completed)' : '(Required)'}
                  </span>
                </div>
                
                <div className="flex items-center space-x-2 text-sm">
                  <div className="w-4 h-4 bg-gray-300 rounded-full flex items-center justify-center">
                    <FileText className="w-3 h-3 text-white" />
                  </div>
                  <span>Company Registration Documents</span>
                </div>
                
                <div className="flex items-center space-x-2 text-sm">
                  <div className="w-4 h-4 bg-gray-300 rounded-full flex items-center justify-center">
                    <Building className="w-3 h-3 text-white" />
                  </div>
                  <span>Technical & Financial Proposal</span>
                </div>

                {bookletPurchased && (
                  <motion.div 
                    className="bg-green-50 border border-green-200 rounded-lg p-3 mt-3"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <div className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                      <span className="text-sm font-medium text-green-800">
                        Documents purchased - You can now submit your proposal!
                      </span>
                    </div>
                  </motion.div>
                )}
              </CardContent>
            </Card>

            {/* Submit Proposal */}
            <Card>
              <CardContent className="p-6">
                <Button 
                  className="w-full mb-3" 
                  size="lg"
                  onClick={() => onNavigate('submit-proposal')}
                  disabled={!bookletPurchased}
                >
                  <FileText className="w-5 h-5 mr-2" />
                  {bookletPurchased ? 'Submit Proposal' : 'Purchase Documents First'}
                </Button>
                <p className="text-xs text-gray-500 text-center">
                  Ensure all requirements are met before submission
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}