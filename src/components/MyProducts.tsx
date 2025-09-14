import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Navigation } from './Navigation';
import { AppView, User } from '../App';

interface MyProductsProps {
  user: User;
  onNavigate: (view: AppView) => void;
  onLogout: () => void;
}

export function MyProducts({ user, onNavigate, onLogout }: MyProductsProps) {
  const products = [
    { id: '1', name: '2019 Mercedes C300 - Total Loss', status: 'Live Auction', currentBid: 154200, bids: 23 },
    { id: '2', name: 'Seized Electronics Package', status: 'Scheduled', startDate: '15 Jan 2025', bids: 0 },
    { id: '3', name: 'Commercial Equipment Lot', status: 'Draft', bids: 0 }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation user={user} currentView="my-products" onNavigate={onNavigate} onLogout={onLogout} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">My Products</h1>
          <p className="text-gray-600">Manage your asset listings and auction products.</p>
        </div>

        <div className="mb-6">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">
            Add New Product
          </Button>
        </div>

        <div className="space-y-4">
          {products.map((product) => (
            <Card key={product.id}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-lg">{product.name}</h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge variant={
                        product.status === 'Live Auction' ? 'default' :
                        product.status === 'Scheduled' ? 'secondary' : 'outline'
                      } className={product.status === 'Live Auction' ? 'bg-green-600' : ''}>
                        {product.status}
                      </Badge>
                      {product.status === 'Live Auction' && (
                        <span className="text-sm text-gray-600">
                          Current: EGP {product.currentBid.toLocaleString()} • {product.bids} bids
                        </span>
                      )}
                      {product.status === 'Scheduled' && (
                        <span className="text-sm text-gray-600">
                          Starts: {product.startDate}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" className="border-gray-300 text-gray-700 hover:bg-gray-50">
                      {product.status === 'Draft' ? 'Edit' : 'View'}
                    </Button>
                    {product.status === 'Live Auction' && (
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                        Monitor
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}