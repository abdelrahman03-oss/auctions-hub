import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Textarea } from './ui/textarea';
import { BackButton } from './ui/back-button';
import { Navigation } from './Navigation';
import { AppView, User } from '../App';
import { 
  Settings, 
  Shield, 
  DollarSign, 
  Bell, 
  Globe, 
  Database,
  Mail,
  Smartphone,
  Save,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  Users,
  Gavel,
  FileText
} from 'lucide-react';

interface AdminSystemSettingsProps {
  user: User;
  onNavigate: (view: AppView) => void;
  onLogout: () => void;
}

export function AdminSystemSettings({ user, onNavigate, onLogout }: AdminSystemSettingsProps) {
  const [settings, setSettings] = useState({
    // Platform Settings
    requireApprovalBeforePublishing: true,
    autoApproveVerifiedSellers: false,
    enableAnonymousBidding: true,
    allowSellerToBuyOwnItems: false,
    maxRejectionCount: 2,
    bidIncrement: 50,
    
    // Payment Settings
    paymentGateway: 'fawry',
    processingFee: 2.5,
    subscriptionPriceBuyer: 1200,
    subscriptionPriceSeller: 2400,
    downPaymentPercentage: 10,
    
    // Notification Settings
    emailNotifications: true,
    smsNotifications: true,
    pushNotifications: true,
    notifyOnNewRegistration: true,
    notifyOnAuctionEnding: true,
    notifyOnPaymentReceived: true,
    
    // Localization
    defaultLanguage: 'en',
    defaultCurrency: 'EGP',
    timezone: 'Africa/Cairo',
    dateFormat: 'DD/MM/YYYY',
    
    // Security
    sessionTimeout: 30,
    maxLoginAttempts: 5,
    requireTwoFactor: false,
    passwordMinLength: 8,
    
    // Email Settings
    smtpServer: 'smtp.gmail.com',
    smtpPort: 587,
    smtpUsername: 'noreply@auctionshub.com',
    smtpPassword: '••••••••',
    
    // SMS Settings
    smsProvider: 'vodafone',
    smsApiKey: '••••••••••••••••',
    smsFromNumber: '+201234567890'
  });

  const [unsavedChanges, setUnsavedChanges] = useState(false);

  const handleSettingChange = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    setUnsavedChanges(true);
  };

  const handleSaveSettings = () => {
    alert('Settings saved successfully!');
    setUnsavedChanges(false);
  };

  const handleResetSettings = () => {
    if (confirm('Are you sure you want to reset all settings to default values?')) {
      alert('Settings reset to defaults');
      setUnsavedChanges(false);
    }
  };

  const testEmailSettings = () => {
    alert('Test email sent successfully!');
  };

  const testSMSSettings = () => {
    alert('Test SMS sent successfully!');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation user={user} currentView="admin-system-settings" onNavigate={onNavigate} onLogout={onLogout} />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <BackButton onBack={() => onNavigate('admin-dashboard')} label="Back to Dashboard" />
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center space-x-3">
              <Settings className="w-8 h-8 text-gray-600" />
              <div>
                <h1 className="text-3xl font-bold">System Settings</h1>
                <p className="text-gray-600">Configure platform settings and preferences</p>
              </div>
            </div>
            <div className="flex space-x-2">
              {unsavedChanges && (
                <Badge className="bg-yellow-100 text-yellow-800">
                  <AlertTriangle className="w-3 h-3 mr-1" />
                  Unsaved Changes
                </Badge>
              )}
              <Button variant="outline" onClick={handleResetSettings}>
                <RefreshCw className="w-4 h-4 mr-2" />
                Reset to Defaults
              </Button>
              <Button onClick={handleSaveSettings} className="bg-green-600 hover:bg-green-700">
                <Save className="w-4 h-4 mr-2" />
                Save Settings
              </Button>
            </div>
          </div>
        </div>

        <Tabs defaultValue="platform" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="platform">Platform</TabsTrigger>
            <TabsTrigger value="payment">Payment</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="localization">Localization</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="integrations">Integrations</TabsTrigger>
          </TabsList>

          {/* Platform Settings */}
          <TabsContent value="platform">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Gavel className="w-5 h-5" />
                    <span>Auction Settings</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">Require Admin Approval Before Publishing</Label>
                      <p className="text-xs text-gray-500">All auctions must be approved before going live</p>
                    </div>
                    <Switch
                      checked={settings.requireApprovalBeforePublishing}
                      onCheckedChange={(checked) => handleSettingChange('requireApprovalBeforePublishing', checked)}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">Auto-approve Verified Sellers</Label>
                      <p className="text-xs text-gray-500">Skip approval for verified sellers with good rating</p>
                    </div>
                    <Switch
                      checked={settings.autoApproveVerifiedSellers}
                      onCheckedChange={(checked) => handleSettingChange('autoApproveVerifiedSellers', checked)}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">Enable Anonymous Bidding</Label>
                      <p className="text-xs text-gray-500">Show bidders as anonymous avatars</p>
                    </div>
                    <Switch
                      checked={settings.enableAnonymousBidding}
                      onCheckedChange={(checked) => handleSettingChange('enableAnonymousBidding', checked)}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="bidIncrement">Minimum Bid Increment (EGP)</Label>
                    <Input
                      id="bidIncrement"
                      type="number"
                      value={settings.bidIncrement}
                      onChange={(e) => handleSettingChange('bidIncrement', parseInt(e.target.value))}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="maxRejection">Max Winner Rejections</Label>
                    <Input
                      id="maxRejection"
                      type="number"
                      value={settings.maxRejectionCount}
                      onChange={(e) => handleSettingChange('maxRejectionCount', parseInt(e.target.value))}
                    />
                    <p className="text-xs text-gray-500">Maximum rejections before moving to next bidder</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Users className="w-5 h-5" />
                    <span>User Management</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">Allow Sellers to Buy Own Items</Label>
                      <p className="text-xs text-gray-500">Prevent sellers from bidding on their own auctions</p>
                    </div>
                    <Switch
                      checked={settings.allowSellerToBuyOwnItems}
                      onCheckedChange={(checked) => handleSettingChange('allowSellerToBuyOwnItems', checked)}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Role-based Permissions</Label>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-3 border rounded">
                        <span className="text-sm">Super Admin</span>
                        <Badge className="bg-red-100 text-red-800">Full Access</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 border rounded">
                        <span className="text-sm">Financial Reviewer</span>
                        <Badge className="bg-yellow-100 text-yellow-800">Payment Only</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 border rounded">
                        <span className="text-sm">Technical Support</span>
                        <Badge className="bg-blue-100 text-blue-800">Support Only</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Payment Settings */}
          <TabsContent value="payment">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <DollarSign className="w-5 h-5" />
                    <span>Payment Gateway</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label>Primary Payment Gateway</Label>
                    <Select value={settings.paymentGateway} onValueChange={(value) => handleSettingChange('paymentGateway', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="fawry">Fawry</SelectItem>
                        <SelectItem value="paymob">Paymob</SelectItem>
                        <SelectItem value="mashreq">Mashreq Bank</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="processingFee">Processing Fee (%)</Label>
                    <Input
                      id="processingFee"
                      type="number"
                      step="0.1"
                      value={settings.processingFee}
                      onChange={(e) => handleSettingChange('processingFee', parseFloat(e.target.value))}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="downPayment">Down Payment Percentage (%)</Label>
                    <Input
                      id="downPayment"
                      type="number"
                      value={settings.downPaymentPercentage}
                      onChange={(e) => handleSettingChange('downPaymentPercentage', parseInt(e.target.value))}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Subscription Pricing</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="buyerPrice">Buyer Annual Subscription (EGP)</Label>
                    <Input
                      id="buyerPrice"
                      type="number"
                      value={settings.subscriptionPriceBuyer}
                      onChange={(e) => handleSettingChange('subscriptionPriceBuyer', parseInt(e.target.value))}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="sellerPrice">Seller Annual Subscription (EGP)</Label>
                    <Input
                      id="sellerPrice"
                      type="number"
                      value={settings.subscriptionPriceSeller}
                      onChange={(e) => handleSettingChange('subscriptionPriceSeller', parseInt(e.target.value))}
                    />
                  </div>
                  
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="font-medium text-blue-800 mb-2">Payment Gateway Status</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Fawry Connection</span>
                        <Badge className="bg-green-100 text-green-800">Connected</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Last Transaction</span>
                        <span className="text-sm text-gray-600">2 minutes ago</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Notification Settings */}
          <TabsContent value="notifications">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Bell className="w-5 h-5" />
                    <span>Notification Types</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">Email Notifications</Label>
                      <p className="text-xs text-gray-500">Send notifications via email</p>
                    </div>
                    <Switch
                      checked={settings.emailNotifications}
                      onCheckedChange={(checked) => handleSettingChange('emailNotifications', checked)}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">SMS Notifications</Label>
                      <p className="text-xs text-gray-500">Send notifications via SMS</p>
                    </div>
                    <Switch
                      checked={settings.smsNotifications}
                      onCheckedChange={(checked) => handleSettingChange('smsNotifications', checked)}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">Push Notifications</Label>
                      <p className="text-xs text-gray-500">Send browser push notifications</p>
                    </div>
                    <Switch
                      checked={settings.pushNotifications}
                      onCheckedChange={(checked) => handleSettingChange('pushNotifications', checked)}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Admin Notifications</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">New User Registration</Label>
                      <p className="text-xs text-gray-500">Notify when users register</p>
                    </div>
                    <Switch
                      checked={settings.notifyOnNewRegistration}
                      onCheckedChange={(checked) => handleSettingChange('notifyOnNewRegistration', checked)}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">Auction Ending Soon</Label>
                      <p className="text-xs text-gray-500">Notify when auctions are ending</p>
                    </div>
                    <Switch
                      checked={settings.notifyOnAuctionEnding}
                      onCheckedChange={(checked) => handleSettingChange('notifyOnAuctionEnding', checked)}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">Payment Received</Label>
                      <p className="text-xs text-gray-500">Notify when payments are received</p>
                    </div>
                    <Switch
                      checked={settings.notifyOnPaymentReceived}
                      onCheckedChange={(checked) => handleSettingChange('notifyOnPaymentReceived', checked)}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Localization Settings */}
          <TabsContent value="localization">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Globe className="w-5 h-5" />
                  <span>Localization Settings</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Default Language</Label>
                  <Select value={settings.defaultLanguage} onValueChange={(value) => handleSettingChange('defaultLanguage', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="ar">العربية</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label>Default Currency</Label>
                  <Select value={settings.defaultCurrency} onValueChange={(value) => handleSettingChange('defaultCurrency', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="EGP">Egyptian Pound (EGP)</SelectItem>
                      <SelectItem value="USD">US Dollar (USD)</SelectItem>
                      <SelectItem value="EUR">Euro (EUR)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label>Timezone</Label>
                  <Select value={settings.timezone} onValueChange={(value) => handleSettingChange('timezone', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Africa/Cairo">Cairo (UTC+2)</SelectItem>
                      <SelectItem value="Asia/Dubai">Dubai (UTC+4)</SelectItem>
                      <SelectItem value="Europe/London">London (UTC+0)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label>Date Format</Label>
                  <Select value={settings.dateFormat} onValueChange={(value) => handleSettingChange('dateFormat', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                      <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                      <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Security Settings */}
          <TabsContent value="security">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="w-5 h-5" />
                  <span>Security Settings</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
                  <Input
                    id="sessionTimeout"
                    type="number"
                    value={settings.sessionTimeout}
                    onChange={(e) => handleSettingChange('sessionTimeout', parseInt(e.target.value))}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="maxLoginAttempts">Max Login Attempts</Label>
                  <Input
                    id="maxLoginAttempts"
                    type="number"
                    value={settings.maxLoginAttempts}
                    onChange={(e) => handleSettingChange('maxLoginAttempts', parseInt(e.target.value))}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="passwordMinLength">Minimum Password Length</Label>
                  <Input
                    id="passwordMinLength"
                    type="number"
                    value={settings.passwordMinLength}
                    onChange={(e) => handleSettingChange('passwordMinLength', parseInt(e.target.value))}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">Require Two-Factor Authentication</Label>
                    <p className="text-xs text-gray-500">Enforce 2FA for all admin accounts</p>
                  </div>
                  <Switch
                    checked={settings.requireTwoFactor}
                    onCheckedChange={(checked) => handleSettingChange('requireTwoFactor', checked)}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Integration Settings */}
          <TabsContent value="integrations">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Mail className="w-5 h-5" />
                    <span>Email Integration</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="smtpServer">SMTP Server</Label>
                    <Input
                      id="smtpServer"
                      value={settings.smtpServer}
                      onChange={(e) => handleSettingChange('smtpServer', e.target.value)}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="smtpPort">SMTP Port</Label>
                    <Input
                      id="smtpPort"
                      type="number"
                      value={settings.smtpPort}
                      onChange={(e) => handleSettingChange('smtpPort', parseInt(e.target.value))}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="smtpUsername">Username</Label>
                    <Input
                      id="smtpUsername"
                      value={settings.smtpUsername}
                      onChange={(e) => handleSettingChange('smtpUsername', e.target.value)}
                    />
                  </div>
                  
                  <Button variant="outline" onClick={testEmailSettings} className="w-full">
                    <Mail className="w-4 h-4 mr-2" />
                    Test Email Connection
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Smartphone className="w-5 h-5" />
                    <span>SMS Integration</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>SMS Provider</Label>
                    <Select value={settings.smsProvider} onValueChange={(value) => handleSettingChange('smsProvider', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="vodafone">Vodafone</SelectItem>
                        <SelectItem value="orange">Orange</SelectItem>
                        <SelectItem value="etisalat">Etisalat</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="smsApiKey">API Key</Label>
                    <Input
                      id="smsApiKey"
                      type="password"
                      value={settings.smsApiKey}
                      onChange={(e) => handleSettingChange('smsApiKey', e.target.value)}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="smsFromNumber">From Number</Label>
                    <Input
                      id="smsFromNumber"
                      value={settings.smsFromNumber}
                      onChange={(e) => handleSettingChange('smsFromNumber', e.target.value)}
                    />
                  </div>
                  
                  <Button variant="outline" onClick={testSMSSettings} className="w-full">
                    <Smartphone className="w-4 h-4 mr-2" />
                    Test SMS Connection
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}