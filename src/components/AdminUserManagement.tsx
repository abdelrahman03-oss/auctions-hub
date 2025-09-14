import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from './ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { BackButton } from './ui/back-button';
import { Navigation } from './Navigation';
import { AppView, User } from '../App';
import { 
  Users, 
  Search, 
  Filter, 
  Eye, 
  UserCheck, 
  UserX, 
  Plus, 
  Download,
  FileText,
  Phone,
  Mail,
  Building,
  Shield,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';

interface AdminUserManagementProps {
  user: User;
  onNavigate: (view: AppView) => void;
  onLogout: () => void;
}

export function AdminUserManagement({ user, onNavigate, onLogout }: AdminUserManagementProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [roleFilter, setRoleFilter] = useState('all');
  const [selectedUser, setSelectedUser] = useState<any>(null);

  const users = [
    {
      id: '1',
      name: 'Ahmed Hassan',
      email: 'ahmed.hassan@email.com',
      phone: '+20 1234567890',
      role: 'buyer',
      status: 'active',
      verified: true,
      subscriptionActive: true,
      joinDate: '2024-01-15',
      lastLogin: '2024-01-20',
      totalBids: 23,
      successfulPurchases: 5
    },
    {
      id: '2',
      name: 'TechTrade Solutions',
      email: 'info@techtrade.com',
      phone: '+20 1098765432',
      role: 'seller',
      status: 'pending',
      verified: false,
      subscriptionActive: false,
      joinDate: '2024-01-18',
      lastLogin: '2024-01-19',
      totalListings: 0,
      documentsUploaded: true,
      companyRegNumber: 'CR-123456789'
    },
    {
      id: '3',
      name: 'Sara Mohamed',
      email: 'sara.mohamed@email.com',
      phone: '+20 1567890123',
      role: 'buyer',
      status: 'active',
      verified: true,
      subscriptionActive: true,
      joinDate: '2024-01-10',
      lastLogin: '2024-01-20',
      totalBids: 45,
      successfulPurchases: 12
    },
    {
      id: '4',
      name: 'AutoParts Cairo',
      email: 'sales@autoparts-cairo.com',
      phone: '+20 1234509876',
      role: 'seller',
      status: 'suspended',
      verified: true,
      subscriptionActive: false,
      joinDate: '2024-01-05',
      lastLogin: '2024-01-15',
      totalListings: 28,
      documentsUploaded: true,
      companyRegNumber: 'CR-987654321',
      suspensionReason: 'Multiple user complaints'
    },
    {
      id: '5',
      name: 'Mohamed Ali',
      email: 'mohamed.ali@email.com',
      phone: '+20 1987654321',
      role: 'buyer',
      status: 'pending',
      verified: false,
      subscriptionActive: false,
      joinDate: '2024-01-19',
      lastLogin: '2024-01-19',
      totalBids: 0,
      successfulPurchases: 0
    }
  ];

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    return matchesSearch && matchesStatus && matchesRole;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'suspended': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'buyer': return 'bg-blue-100 text-blue-800';
      case 'seller': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleApproveUser = (userId: string) => {
    alert(`User ${userId} approved successfully!`);
  };

  const handleSuspendUser = (userId: string, reason: string) => {
    alert(`User ${userId} suspended. Reason: ${reason}`);
  };

  const handleCreateUser = () => {
    alert('Create user functionality will be implemented');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation user={user} currentView="admin-user-management" onNavigate={onNavigate} onLogout={onLogout} />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <BackButton onBack={() => onNavigate('admin-dashboard')} label="Back to Dashboard" />
          <div className="flex items-center space-x-3 mb-2 mt-4">
            <Users className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold">User Management</h1>
          </div>
          <p className="text-gray-600">Manage registered users, verify documents, and control account status</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-blue-600 mb-2">2,847</div>
              <div className="text-sm text-gray-600">Total Users</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-green-600 mb-2">2,456</div>
              <div className="text-sm text-gray-600">Active Users</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-yellow-600 mb-2">23</div>
              <div className="text-sm text-gray-600">Pending Approval</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-red-600 mb-2">15</div>
              <div className="text-sm text-gray-600">Suspended</div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
              <CardTitle className="flex items-center space-x-2">
                <Users className="w-5 h-5" />
                <span>All Users</span>
              </CardTitle>
              <div className="flex space-x-2">
                <Button onClick={handleCreateUser} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="w-4 h-4 mr-2" />
                  Create User
                </Button>
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {/* Filters */}
            <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4 mb-6">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search users by name or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="suspended">Suspended</SelectItem>
                </SelectContent>
              </Select>
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  <SelectItem value="buyer">Buyers</SelectItem>
                  <SelectItem value="seller">Sellers</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Users Table */}
            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Verified</TableHead>
                    <TableHead>Join Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.map((userData) => (
                    <TableRow key={userData.id}>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-medium">
                            {userData.name.charAt(0)}
                          </div>
                          <div>
                            <div className="font-medium">{userData.name}</div>
                            <div className="text-sm text-gray-500">{userData.email}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getRoleColor(userData.role)}>
                          {userData.role}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(userData.status)}>
                          {userData.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {userData.verified ? (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        ) : (
                          <AlertTriangle className="w-5 h-5 text-yellow-600" />
                        )}
                      </TableCell>
                      <TableCell className="text-sm text-gray-600">
                        {new Date(userData.joinDate).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setSelectedUser(userData)}
                              >
                                <Eye className="w-4 h-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-4xl">
                              <DialogHeader>
                                <DialogTitle>User Details - {selectedUser?.name}</DialogTitle>
                                <DialogDescription>
                                  View and manage user information and status
                                </DialogDescription>
                              </DialogHeader>
                              {selectedUser && (
                                <Tabs defaultValue="personal" className="w-full">
                                  <TabsList className="grid w-full grid-cols-3">
                                    <TabsTrigger value="personal">Personal Info</TabsTrigger>
                                    <TabsTrigger value="activity">Activity</TabsTrigger>
                                    <TabsTrigger value="actions">Actions</TabsTrigger>
                                  </TabsList>
                                  
                                  <TabsContent value="personal" className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                      <div className="space-y-2">
                                        <label className="text-sm font-medium">Name</label>
                                        <p className="text-sm text-gray-600">{selectedUser.name}</p>
                                      </div>
                                      <div className="space-y-2">
                                        <label className="text-sm font-medium">Email</label>
                                        <p className="text-sm text-gray-600">{selectedUser.email}</p>
                                      </div>
                                      <div className="space-y-2">
                                        <label className="text-sm font-medium">Phone</label>
                                        <p className="text-sm text-gray-600">{selectedUser.phone}</p>
                                      </div>
                                      <div className="space-y-2">
                                        <label className="text-sm font-medium">Role</label>
                                        <Badge className={getRoleColor(selectedUser.role)}>
                                          {selectedUser.role}
                                        </Badge>
                                      </div>
                                      <div className="space-y-2">
                                        <label className="text-sm font-medium">Status</label>
                                        <Badge className={getStatusColor(selectedUser.status)}>
                                          {selectedUser.status}
                                        </Badge>
                                      </div>
                                      <div className="space-y-2">
                                        <label className="text-sm font-medium">Verified</label>
                                        <p className="text-sm text-gray-600">
                                          {selectedUser.verified ? 'Yes' : 'No'}
                                        </p>
                                      </div>
                                      {selectedUser.role === 'seller' && selectedUser.companyRegNumber && (
                                        <div className="space-y-2">
                                          <label className="text-sm font-medium">Company Registration</label>
                                          <p className="text-sm text-gray-600">{selectedUser.companyRegNumber}</p>
                                        </div>
                                      )}
                                    </div>
                                  </TabsContent>
                                  
                                  <TabsContent value="activity" className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                      <div className="space-y-2">
                                        <label className="text-sm font-medium">Join Date</label>
                                        <p className="text-sm text-gray-600">
                                          {new Date(selectedUser.joinDate).toLocaleDateString()}
                                        </p>
                                      </div>
                                      <div className="space-y-2">
                                        <label className="text-sm font-medium">Last Login</label>
                                        <p className="text-sm text-gray-600">
                                          {new Date(selectedUser.lastLogin).toLocaleDateString()}
                                        </p>
                                      </div>
                                      {selectedUser.role === 'buyer' && (
                                        <>
                                          <div className="space-y-2">
                                            <label className="text-sm font-medium">Total Bids</label>
                                            <p className="text-sm text-gray-600">{selectedUser.totalBids}</p>
                                          </div>
                                          <div className="space-y-2">
                                            <label className="text-sm font-medium">Successful Purchases</label>
                                            <p className="text-sm text-gray-600">{selectedUser.successfulPurchases}</p>
                                          </div>
                                        </>
                                      )}
                                      {selectedUser.role === 'seller' && (
                                        <div className="space-y-2">
                                          <label className="text-sm font-medium">Total Listings</label>
                                          <p className="text-sm text-gray-600">{selectedUser.totalListings || 0}</p>
                                        </div>
                                      )}
                                    </div>
                                  </TabsContent>
                                  
                                  <TabsContent value="actions" className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                      {selectedUser.status === 'pending' && (
                                        <Button 
                                          className="bg-green-600 hover:bg-green-700"
                                          onClick={() => handleApproveUser(selectedUser.id)}
                                        >
                                          <UserCheck className="w-4 h-4 mr-2" />
                                          Approve User
                                        </Button>
                                      )}
                                      {selectedUser.status === 'active' && (
                                        <Button 
                                          variant="destructive"
                                          onClick={() => handleSuspendUser(selectedUser.id, 'Admin action')}
                                        >
                                          <UserX className="w-4 h-4 mr-2" />
                                          Suspend User
                                        </Button>
                                      )}
                                      {selectedUser.status === 'suspended' && (
                                        <Button 
                                          className="bg-green-600 hover:bg-green-700"
                                          onClick={() => handleApproveUser(selectedUser.id)}
                                        >
                                          <UserCheck className="w-4 h-4 mr-2" />
                                          Reactivate User
                                        </Button>
                                      )}
                                      <Button variant="outline">
                                        <Mail className="w-4 h-4 mr-2" />
                                        Send Email
                                      </Button>
                                      <Button variant="outline">
                                        <FileText className="w-4 h-4 mr-2" />
                                        View Documents
                                      </Button>
                                      <Button variant="outline">
                                        <Shield className="w-4 h-4 mr-2" />
                                        Reset Password
                                      </Button>
                                    </div>
                                    {selectedUser.suspensionReason && (
                                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                                        <h4 className="font-medium text-red-800 mb-2">Suspension Reason</h4>
                                        <p className="text-sm text-red-600">{selectedUser.suspensionReason}</p>
                                      </div>
                                    )}
                                  </TabsContent>
                                </Tabs>
                              )}
                            </DialogContent>
                          </Dialog>
                          {userData.status === 'pending' && (
                            <Button
                              size="sm"
                              className="bg-green-600 hover:bg-green-700"
                              onClick={() => handleApproveUser(userData.id)}
                            >
                              <UserCheck className="w-4 h-4" />
                            </Button>
                          )}
                          {userData.status === 'active' && (
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => handleSuspendUser(userData.id, 'Admin action')}
                            >
                              <UserX className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}