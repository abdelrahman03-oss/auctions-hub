import React from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { AppView, User } from '../App';
import logo from 'figma:asset/1568dd697a9521570023d53f73a92a8115dcc71b.png';

interface NavigationProps {
  user: User;
  currentPage?: string;
  onNavigate: (view: AppView) => void;
  onLogout: () => void;
}

export function Navigation({ user, currentPage, onNavigate, onLogout }: NavigationProps) {
  const getDashboardView = () => {
    switch (user.role) {
      case 'buyer': return 'buyer-dashboard';
      case 'seller': return 'seller-dashboard'; 
      case 'admin': return 'admin-dashboard';
      default: return 'buyer-dashboard';
    }
  };

  const isActive = (view: AppView) => {
    const dashboard = getDashboardView();
    return view === dashboard && (currentPage === 'Dashboard' || !currentPage);
  };
  


  return (
    <motion.header 
      className="border-b bg-white/90 backdrop-blur-md shadow-sm sticky top-0 z-50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <motion.div 
            className="flex items-center space-x-3 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            onClick={() => onNavigate(getDashboardView() as AppView)}
          >
            <motion.img 
              src={logo} 
              alt="AuctionsHub" 
              className="h-10 w-auto" 
              whileHover={{ rotate: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
            />
          </motion.div>
          
          <nav className="hidden md:flex items-center space-x-2" role="navigation" aria-label="Main navigation">
            <Button 
              variant={isActive(getDashboardView() as AppView) ? "gradient" : "ghost"} 
              onClick={() => onNavigate(getDashboardView() as AppView)}
              size="sm"
            >
              Dashboard
            </Button>
            <Button 
              variant={(currentPage === 'Auctions' || currentPage === 'Auction Listing') ? "gradient" : "ghost"} 
              onClick={() => onNavigate('auction-listing')}
              size="sm"
            >
              Auctions
            </Button>
            <Button 
              variant={(currentPage === 'Tenders' || currentPage === 'Tender Listing') ? "gradient" : "ghost"} 
              onClick={() => onNavigate('tender-listing')}
              size="sm"
            >
              Tenders
            </Button>
            <Button 
              variant={currentPage === 'Help Center' ? "gradient" : "ghost"} 
              onClick={() => onNavigate('help-center')}
              size="sm"
            >
              Help
            </Button>
          </nav>
          
          <div className="flex items-center space-x-4">
            <motion.div 
              whileHover={{ scale: 1.1 }} 
              whileTap={{ scale: 0.9 }}
              animate={{ rotate: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            >
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => onNavigate('notifications')}
                className="relative"
              >
                🔔
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  <Badge className="absolute -top-1 -right-1 h-4 w-4 text-xs bg-red-500">3</Badge>
                </motion.div>
              </Button>
            </motion.div>
            
            <motion.div 
              className="flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div 
                className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center shadow-lg"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <span className="text-sm">👤</span>
              </motion.div>
              <div className="flex flex-col">
                <motion.div whileHover={{ color: "#2563eb" }}>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => onNavigate('profile')}
                    className="p-0 h-auto text-sm font-medium"
                  >
                    {user.name}
                  </Button>
                </motion.div>
                {user.role === 'admin' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    <Badge variant="secondary" className="text-xs bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                      Administrator
                    </Badge>
                  </motion.div>
                )}
              </div>
            </motion.div>
            
            <Button 
              variant="destructive" 
              size="sm" 
              onClick={onLogout}
              className="ml-2"
            >
              Logout
            </Button>
          </div>
        </div>
      </div>
    </motion.header>
  );
}