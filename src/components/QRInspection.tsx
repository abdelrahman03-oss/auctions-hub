import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, QrCode, Camera, CheckCircle, AlertTriangle, MapPin, Clock, User, FileText } from 'lucide-react';
import { User as UserType, AppView, AuctionItem } from '../App';
import { Navigation } from './Navigation';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { Separator } from './ui/separator';

interface QRInspectionProps {
  user: UserType;
  auction: AuctionItem;
  onNavigate: (view: AppView, auction?: AuctionItem) => void;
  onLogout: () => void;
}

export function QRInspection({ user, auction, onNavigate, onLogout }: QRInspectionProps) {
  const [scanned, setScanned] = useState(false);
  const [inspectionComplete, setInspectionComplete] = useState(false);

  // Mock QR code data
  const qrData = {
    inspectionId: 'INS-2024-' + auction.id,
    location: 'Warehouse A, Building 3, Cairo',
    inspectionWindow: '09:00 AM - 05:00 PM',
    inspector: 'Ahmed Hassan',
    validUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  };

  const handleQRScan = () => {
    setScanned(true);
    // Simulate QR scan delay
    setTimeout(() => {
      setInspectionComplete(true);
    }, 2000);
  };

  if (inspectionComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
        <Navigation 
          user={user} 
          onNavigate={onNavigate} 
          onLogout={onLogout}
          currentPage="QR Inspection"
        />
        
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-6"
            >
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              
              <div>
                <h1 className="text-3xl mb-2">Inspection Authorized!</h1>
                <p className="text-gray-600">
                  You can now proceed with the physical inspection of this item.
                </p>
              </div>

              <Card className="p-6 text-left">
                <h3 className="mb-4">Inspection Details</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Inspection ID:</span>
                    <span className="font-mono text-sm">{qrData.inspectionId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Item:</span>
                    <span>{auction.title}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Location:</span>
                    <span>{qrData.location}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Inspector:</span>
                    <span>{qrData.inspector}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Valid Until:</span>
                    <span>{qrData.validUntil.toLocaleDateString()}</span>
                  </div>
                </div>
              </Card>

              <Alert>
                <AlertTriangle className="w-4 h-4" />
                <AlertDescription>
                  Please present this confirmation to the inspector at the location. Take photos of any damages or concerns during your inspection.
                </AlertDescription>
              </Alert>

              <div className="flex gap-4 justify-center">
                <Button 
                  onClick={() => onNavigate('auction-detail', auction)}
                  variant="outline"
                >
                  Back to Auction
                </Button>
                <Button onClick={() => onNavigate('join-auction', auction)}>
                  Join Auction
                </Button>
              </div>
            </motion.div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <Navigation 
        user={user} 
        onNavigate={onNavigate} 
        onLogout={onLogout}
        currentPage="QR Inspection"
      />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <Button
            variant="ghost"
            onClick={() => onNavigate('auction-detail', auction)}
            className="mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Auction
          </Button>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* QR Scanner */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl mb-2">QR Code Inspection</h1>
                <p className="text-gray-600">
                  Scan the QR code at the inspection location to verify your access
                </p>
              </div>

              <Card className="p-8">
                <div className="text-center space-y-6">
                  {!scanned ? (
                    <>
                      <div className="w-48 h-48 border-2 border-dashed border-gray-300 rounded-lg mx-auto flex items-center justify-center bg-gray-50">
                        <div className="text-center space-y-4">
                          <QrCode className="w-16 h-16 text-gray-400 mx-auto" />
                          <p className="text-gray-500 text-sm">Position QR code within frame</p>
                        </div>
                      </div>
                      
                      <Button 
                        onClick={handleQRScan}
                        size="lg"
                        className="w-full"
                        variant="gradient"
                      >
                        <Camera className="w-5 h-5 mr-2" />
                        Scan QR Code
                      </Button>
                    </>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-4"
                    >
                      <div className="w-48 h-48 bg-blue-100 rounded-lg mx-auto flex items-center justify-center">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        >
                          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full" />
                        </motion.div>
                      </div>
                      <p className="text-blue-600 font-medium">Verifying QR Code...</p>
                    </motion.div>
                  )}
                </div>
              </Card>

              <Alert>
                <QrCode className="w-4 h-4" />
                <AlertDescription>
                  Make sure you're at the designated inspection location and the QR code is clearly visible before scanning.
                </AlertDescription>
              </Alert>
            </div>

            {/* Inspection Info */}
            <div className="space-y-6">
              <Card className="p-6">
                <h3 className="mb-4">Item Details</h3>
                <div className="space-y-4">
                  <img
                    src={auction.image}
                    alt={auction.title}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <div>
                    <h4>{auction.title}</h4>
                    <p className="text-gray-600 text-sm mt-1">{auction.description}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">Current Bid</Badge>
                    <span className="text-2xl font-bold">${auction.currentBid.toLocaleString()}</span>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="mb-4">Inspection Information</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-gray-500 mt-0.5" />
                    <div>
                      <div className="font-medium">Location</div>
                      <div className="text-sm text-gray-600">{qrData.location}</div>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-gray-500 mt-0.5" />
                    <div>
                      <div className="font-medium">Inspection Hours</div>
                      <div className="text-sm text-gray-600">{qrData.inspectionWindow}</div>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="flex items-start gap-3">
                    <User className="w-5 h-5 text-gray-500 mt-0.5" />
                    <div>
                      <div className="font-medium">Inspector</div>
                      <div className="text-sm text-gray-600">{qrData.inspector}</div>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-blue-50 border-blue-200">
                <h3 className="mb-3 text-blue-900">Inspection Guidelines</h3>
                <div className="space-y-2 text-sm text-blue-800">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    <span>Bring valid ID for verification</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    <span>Take photos of any damage or wear</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    <span>Ask questions about item history</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    <span>Check all functions and features</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}