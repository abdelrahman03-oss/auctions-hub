import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from './ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Textarea } from './ui/textarea';
import { BackButton } from './ui/back-button';
import { Navigation } from './Navigation';
import { AppView, User } from '../App';
import { 
  HeadphonesIcon, 
  Search, 
  Clock, 
  CheckCircle, 
  AlertTriangle,
  MessageSquare,
  User as UserIcon,
  Mail,
  Phone,
  Calendar,
  Filter
} from 'lucide-react';

interface AdminSupportTicketsProps {
  user: User;
  onNavigate: (view: AppView) => void;
  onLogout: () => void;
}

export function AdminSupportTickets({ user, onNavigate, onLogout }: AdminSupportTicketsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [selectedTicket, setSelectedTicket] = useState<any>(null);
  const [response, setResponse] = useState('');

  const tickets = [
    {
      id: 'T001',
      subject: 'Unable to place bid on BMW auction',
      description: 'I keep getting an error when trying to place a bid. The page refreshes but my bid is not registered.',
      user: {
        name: 'Ahmed Hassan',
        email: 'ahmed.hassan@email.com',
        phone: '+20 1234567890',
        role: 'buyer'
      },
      category: 'Bidding Issue',
      priority: 'high',
      status: 'open',
      createdAt: '2024-01-20T10:30:00',
      lastUpdated: '2024-01-20T14:45:00',
      assignedTo: null,
      messages: [
        {
          id: '1',
          sender: 'Ahmed Hassan',
          message: 'I keep getting an error when trying to place a bid. The page refreshes but my bid is not registered.',
          timestamp: '2024-01-20T10:30:00',
          isAdmin: false
        }
      ]
    },
    {
      id: 'T002',
      subject: 'Document verification taking too long',
      description: 'I uploaded my commercial registration 5 days ago and it is still pending verification.',
      user: {
        name: 'TechTrade Solutions',
        email: 'info@techtrade.com',
        phone: '+20 1098765432',
        role: 'seller'
      },
      category: 'Document Verification',
      priority: 'medium',
      status: 'in_progress',
      createdAt: '2024-01-18T09:15:00',
      lastUpdated: '2024-01-19T16:20:00',
      assignedTo: 'Sarah Admin',
      messages: [
        {
          id: '1',
          sender: 'TechTrade Solutions',
          message: 'I uploaded my commercial registration 5 days ago and it is still pending verification.',
          timestamp: '2024-01-18T09:15:00',
          isAdmin: false
        },
        {
          id: '2',
          sender: 'Sarah Admin',
          message: 'Thank you for contacting us. We are currently reviewing your documents. We will update you within 24 hours.',
          timestamp: '2024-01-19T16:20:00',
          isAdmin: true
        }
      ]
    },
    {
      id: 'T003',
      subject: 'Payment not processed for subscription',
      description: 'I made the payment for my annual subscription but my account is still showing as inactive.',
      user: {
        name: 'Sara Mohamed',
        email: 'sara.mohamed@email.com',
        phone: '+20 1567890123',
        role: 'buyer'
      },
      category: 'Payment Issue',
      priority: 'high',
      status: 'resolved',
      createdAt: '2024-01-17T14:30:00',
      lastUpdated: '2024-01-18T11:45:00',
      assignedTo: 'Ahmed Admin',
      resolvedAt: '2024-01-18T11:45:00',
      messages: [
        {
          id: '1',
          sender: 'Sara Mohamed',
          message: 'I made the payment for my annual subscription but my account is still showing as inactive.',
          timestamp: '2024-01-17T14:30:00',
          isAdmin: false
        },
        {
          id: '2',
          sender: 'Ahmed Admin',
          message: 'We found the issue with your payment processing. Your account has been activated and you should receive a confirmation email shortly.',
          timestamp: '2024-01-18T11:45:00',
          isAdmin: true
        }
      ]
    },
    {
      id: 'T004',
      subject: 'Account suspended without reason',
      description: 'My seller account was suspended and I have not received any explanation. I need urgent assistance.',
      user: {
        name: 'AutoParts Cairo',
        email: 'sales@autoparts-cairo.com',
        phone: '+20 1234509876',
        role: 'seller'
      },
      category: 'Account Issue',
      priority: 'urgent',
      status: 'open',
      createdAt: '2024-01-19T16:45:00',
      lastUpdated: '2024-01-19T16:45:00',
      assignedTo: null,
      messages: [
        {
          id: '1',
          sender: 'AutoParts Cairo',
          message: 'My seller account was suspended and I have not received any explanation. I need urgent assistance.',
          timestamp: '2024-01-19T16:45:00',
          isAdmin: false
        }
      ]
    },
    {
      id: 'T005',
      subject: 'How to upload product images?',
      description: 'I am new to the platform and need help understanding how to upload multiple images for my products.',
      user: {
        name: 'New Seller',
        email: 'newseller@email.com',
        phone: '+20 1876543210',
        role: 'seller'
      },
      category: 'General Support',
      priority: 'low',
      status: 'open',
      createdAt: '2024-01-20T08:20:00',
      lastUpdated: '2024-01-20T08:20:00',
      assignedTo: null,
      messages: [
        {
          id: '1',
          sender: 'New Seller',
          message: 'I am new to the platform and need help understanding how to upload multiple images for my products.',
          timestamp: '2024-01-20T08:20:00',
          isAdmin: false
        }
      ]
    }
  ];

  const filteredTickets = tickets.filter(ticket => {
    const matchesSearch = ticket.subject.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         ticket.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ticket.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || ticket.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || ticket.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-red-100 text-red-800';
      case 'in_progress': return 'bg-yellow-100 text-yellow-800';
      case 'resolved': return 'bg-green-100 text-green-800';
      case 'closed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAssignTicket = (ticketId: string, assignTo: string) => {
    alert(`Ticket ${ticketId} assigned to ${assignTo}`);
  };

  const handleUpdateStatus = (ticketId: string, newStatus: string) => {
    alert(`Ticket ${ticketId} status updated to ${newStatus}`);
  };

  const handleSendResponse = (ticketId: string, message: string) => {
    alert(`Response sent to ticket ${ticketId}`);
    setResponse('');
  };

  const stats = {
    total: tickets.length,
    open: tickets.filter(t => t.status === 'open').length,
    inProgress: tickets.filter(t => t.status === 'in_progress').length,
    resolved: tickets.filter(t => t.status === 'resolved').length
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation user={user} currentView="admin-support-tickets" onNavigate={onNavigate} onLogout={onLogout} />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <BackButton onBack={() => onNavigate('admin-dashboard')} label="Back to Dashboard" />
          <div className="flex items-center space-x-3 mb-2 mt-4">
            <HeadphonesIcon className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold">Support Tickets</h1>
          </div>
          <p className="text-gray-600">Manage and respond to user support requests</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-blue-600 mb-2">{stats.total}</div>
              <div className="text-sm text-gray-600">Total Tickets</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-red-600 mb-2">{stats.open}</div>
              <div className="text-sm text-gray-600">Open Tickets</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-yellow-600 mb-2">{stats.inProgress}</div>
              <div className="text-sm text-gray-600">In Progress</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-green-600 mb-2">{stats.resolved}</div>
              <div className="text-sm text-gray-600">Resolved Today</div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <HeadphonesIcon className="w-5 h-5" />
              <span>All Support Tickets</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* Filters */}
            <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4 mb-6">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search tickets by ID, subject, or user..."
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
                  <SelectItem value="open">Open</SelectItem>
                  <SelectItem value="in_progress">In Progress</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                  <SelectItem value="closed">Closed</SelectItem>
                </SelectContent>
              </Select>
              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priority</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Tickets Table */}
            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Ticket</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTickets.map((ticket) => (
                    <TableRow key={ticket.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium text-sm">{ticket.id}</div>
                          <div className="text-sm text-gray-600 max-w-xs truncate">{ticket.subject}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="text-sm">{ticket.user.name}</div>
                          <div className="text-xs text-gray-500">{ticket.user.role}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm">{ticket.category}</span>
                      </TableCell>
                      <TableCell>
                        <Badge className={getPriorityColor(ticket.priority)}>
                          {ticket.priority}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(ticket.status)}>
                          {ticket.status.replace('_', ' ')}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-gray-600">
                        {new Date(ticket.createdAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setSelectedTicket(ticket)}
                            >
                              <MessageSquare className="w-4 h-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle>Ticket {selectedTicket?.id} - {selectedTicket?.subject}</DialogTitle>
                              <DialogDescription>
                                Manage and respond to this support ticket
                              </DialogDescription>
                            </DialogHeader>
                            {selectedTicket && (
                              <div className="space-y-6">
                                {/* Ticket Info */}
                                <div className="grid grid-cols-2 gap-6">
                                  <div className="space-y-3">
                                    <h4 className="font-medium">User Information</h4>
                                    <div className="space-y-2 text-sm">
                                      <div><span className="font-medium">Name:</span> {selectedTicket.user.name}</div>
                                      <div><span className="font-medium">Email:</span> {selectedTicket.user.email}</div>
                                      <div><span className="font-medium">Phone:</span> {selectedTicket.user.phone}</div>
                                      <div><span className="font-medium">Role:</span> {selectedTicket.user.role}</div>
                                    </div>
                                  </div>
                                  <div className="space-y-3">
                                    <h4 className="font-medium">Ticket Details</h4>
                                    <div className="space-y-2 text-sm">
                                      <div><span className="font-medium">Category:</span> {selectedTicket.category}</div>
                                      <div><span className="font-medium">Priority:</span> 
                                        <Badge className={`ml-2 ${getPriorityColor(selectedTicket.priority)}`}>
                                          {selectedTicket.priority}
                                        </Badge>
                                      </div>
                                      <div><span className="font-medium">Status:</span> 
                                        <Badge className={`ml-2 ${getStatusColor(selectedTicket.status)}`}>
                                          {selectedTicket.status.replace('_', ' ')}
                                        </Badge>
                                      </div>
                                      <div><span className="font-medium">Created:</span> {new Date(selectedTicket.createdAt).toLocaleString()}</div>
                                      <div><span className="font-medium">Assigned to:</span> {selectedTicket.assignedTo || 'Unassigned'}</div>
                                    </div>
                                  </div>
                                </div>

                                {/* Conversation */}
                                <div className="space-y-3">
                                  <h4 className="font-medium">Conversation</h4>
                                  <div className="border rounded-lg p-4 bg-gray-50 max-h-64 overflow-y-auto space-y-3">
                                    {selectedTicket.messages.map((message) => (
                                      <div
                                        key={message.id}
                                        className={`p-3 rounded-lg ${message.isAdmin ? 'bg-blue-100 ml-8' : 'bg-white mr-8'}`}
                                      >
                                        <div className="flex justify-between items-start mb-2">
                                          <span className="font-medium text-sm">{message.sender}</span>
                                          <span className="text-xs text-gray-500">
                                            {new Date(message.timestamp).toLocaleString()}
                                          </span>
                                        </div>
                                        <p className="text-sm">{message.message}</p>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                {/* Response */}
                                <div className="space-y-3">
                                  <h4 className="font-medium">Send Response</h4>
                                  <Textarea
                                    placeholder="Type your response here..."
                                    value={response}
                                    onChange={(e) => setResponse(e.target.value)}
                                    rows={4}
                                  />
                                </div>

                                {/* Actions */}
                                <div className="flex flex-wrap gap-2">
                                  <Button 
                                    onClick={() => handleSendResponse(selectedTicket.id, response)}
                                    disabled={!response.trim()}
                                    className="bg-blue-600 hover:bg-blue-700"
                                  >
                                    <MessageSquare className="w-4 h-4 mr-2" />
                                    Send Response
                                  </Button>
                                  
                                  {selectedTicket.status === 'open' && (
                                    <Button 
                                      variant="outline"
                                      onClick={() => handleUpdateStatus(selectedTicket.id, 'in_progress')}
                                    >
                                      <Clock className="w-4 h-4 mr-2" />
                                      Mark In Progress
                                    </Button>
                                  )}
                                  
                                  {(selectedTicket.status === 'open' || selectedTicket.status === 'in_progress') && (
                                    <Button 
                                      variant="outline"
                                      onClick={() => handleUpdateStatus(selectedTicket.id, 'resolved')}
                                      className="border-green-600 text-green-600 hover:bg-green-50"
                                    >
                                      <CheckCircle className="w-4 h-4 mr-2" />
                                      Mark Resolved
                                    </Button>
                                  )}
                                  
                                  {!selectedTicket.assignedTo && (
                                    <Button 
                                      variant="outline"
                                      onClick={() => handleAssignTicket(selectedTicket.id, user.name)}
                                    >
                                      <UserIcon className="w-4 h-4 mr-2" />
                                      Assign to Me
                                    </Button>
                                  )}
                                  
                                  <Button variant="outline">
                                    <Mail className="w-4 h-4 mr-2" />
                                    Email User
                                  </Button>
                                </div>
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>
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