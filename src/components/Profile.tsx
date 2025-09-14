import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { BackButton } from './ui/back-button';
import { Navigation } from './Navigation';
import { AppView, User } from '../App';

interface ProfileProps {
  user: User;
  onNavigate: (view: AppView) => void;
  onLogout: () => void;
}

export function Profile({ user, onNavigate, onLogout }: ProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: user.email,
    phone: '+20 1234567890',
    company: user.role === 'seller' ? 'TechTrade Egypt' : '',
    businessType: user.role === 'seller' ? 'Electronics Dealer' : ''
  });

  const handleSave = () => {
    // Save profile changes
    setIsEditing(false);
    alert('Profile updated successfully!');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation user={user} currentView="profile" onNavigate={onNavigate} onLogout={onLogout} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="mb-4">
            <BackButton 
              onBack={() => {
                if (user.role === 'admin') {
                  onNavigate('admin-dashboard');
                } else if (user.role === 'seller') {
                  onNavigate('seller-dashboard');
                } else {
                  onNavigate('buyer-dashboard');
                }
              }} 
              label="Back to Dashboard" 
            />
          </div>
          <h1 className="text-3xl font-bold mb-2">Profile Settings</h1>
          <p className="text-gray-600">Manage your account information and preferences.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Actions */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white" 
                  onClick={() => setIsEditing(!isEditing)}
                >
                  {isEditing ? 'Cancel Edit' : 'Edit Profile'}
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full border-gray-300 text-gray-700 hover:bg-gray-50" 
                  onClick={() => onNavigate('change-password')}
                >
                  Change Password
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full border-gray-300 text-gray-700 hover:bg-gray-50" 
                  onClick={() => onNavigate('document-upload')}
                >
                  Upload Documents
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full border-gray-300 text-gray-700 hover:bg-gray-50" 
                  onClick={() => onNavigate('notifications')}
                >
                  Notification Settings
                </Button>
              </CardContent>
            </Card>

            {/* Account Status */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Account Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Account Type</span>
                    <Badge variant="default" className="capitalize">{user.role}</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Subscription</span>
                    <Badge variant="default" className="bg-green-600">Active</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Verification</span>
                    <Badge variant="default" className="bg-green-600">Verified</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Member Since</span>
                    <span className="text-sm text-gray-600">Jan 2025</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Profile Information */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="personal" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="personal">Personal Info</TabsTrigger>
                <TabsTrigger value="business">Business Info</TabsTrigger>
                <TabsTrigger value="preferences">Preferences</TabsTrigger>
              </TabsList>

              <TabsContent value="personal">
                <Card>
                  <CardHeader>
                    <CardTitle>Personal Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">First Name</Label>
                        <Input
                          id="firstName"
                          value={formData.firstName}
                          onChange={(e) => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
                          disabled={!isEditing}
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input
                          id="lastName"
                          value={formData.lastName}
                          onChange={(e) => setFormData(prev => ({ ...prev, lastName: e.target.value }))}
                          disabled={!isEditing}
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                        disabled={!isEditing}
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                        disabled={!isEditing}
                      />
                    </div>

                    {isEditing && (
                      <div className="flex space-x-4 pt-4">
                        <Button 
                          onClick={handleSave}
                          className="bg-green-600 hover:bg-green-700 text-white"
                        >
                          Save Changes
                        </Button>
                        <Button 
                          variant="outline" 
                          onClick={() => setIsEditing(false)}
                          className="border-gray-300 text-gray-700 hover:bg-gray-50"
                        >
                          Cancel
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="business">
                <Card>
                  <CardHeader>
                    <CardTitle>Business Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {user.role === 'seller' ? (
                      <>
                        <div>
                          <Label htmlFor="company">Company Name</Label>
                          <Input
                            id="company"
                            value={formData.company}
                            onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
                            disabled={!isEditing}
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="businessType">Business Type</Label>
                          <Input
                            id="businessType"
                            value={formData.businessType}
                            onChange={(e) => setFormData(prev => ({ ...prev, businessType: e.target.value }))}
                            disabled={!isEditing}
                          />
                        </div>
                        
                        <div>
                          <Label>Commercial Registration</Label>
                          <div className="flex items-center space-x-2">
                            <Input value="CR-123456789" disabled />
                            <Badge variant="default" className="bg-green-600">Verified</Badge>
                          </div>
                        </div>
                        
                        <div>
                          <Label>Tax Number</Label>
                          <div className="flex items-center space-x-2">
                            <Input value="TX-987654321" disabled />
                            <Badge variant="default" className="bg-green-600">Verified</Badge>
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="text-center py-8">
                        <p className="text-gray-500">Business information is only available for seller accounts.</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="preferences">
                <Card>
                  <CardHeader>
                    <CardTitle>Account Preferences</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label>Email Notifications</Label>
                      <div className="space-y-2 mt-2">
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" defaultChecked />
                          <span>Auction updates</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" defaultChecked />
                          <span>Bid notifications</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="checkbox" />
                          <span>Marketing emails</span>
                        </label>
                      </div>
                    </div>
                    
                    <div>
                      <Label>Language</Label>
                      <select className="w-full mt-1 p-2 border rounded">
                        <option value="en">English</option>
                        <option value="ar">العربية</option>
                      </select>
                    </div>
                    
                    <div>
                      <Label>Currency</Label>
                      <select className="w-full mt-1 p-2 border rounded">
                        <option value="EGP">Egyptian Pound (EGP)</option>
                        <option value="USD">US Dollar (USD)</option>
                      </select>
                    </div>

                    <Button 
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                      onClick={() => alert('Preferences saved!')}
                    >
                      Save Preferences
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}