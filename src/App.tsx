import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Homepage } from './components/Homepage';
import { RoleSelection } from './components/RoleSelection';
import { BuyerRegistration } from './components/BuyerRegistration';
import { SellerRegistration } from './components/SellerRegistration';
import { BuyerDashboard } from './components/BuyerDashboard';
import { SellerDashboard } from './components/SellerDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { AdminUserManagement } from './components/AdminUserManagement';
import { AdminAuctionManagement } from './components/AdminAuctionManagement';
import { AdminWinnerConfirmation } from './components/AdminWinnerConfirmation';
import { AdminSupportTickets } from './components/AdminSupportTickets';
import { AdminSystemSettings } from './components/AdminSystemSettings';
import { AuctionListing } from './components/AuctionListing';
import { AuctionDetail } from './components/AuctionDetail';
import { JoinAuction } from './components/JoinAuction';
import { TenderListing } from './components/TenderListing';
import { TenderDetail } from './components/TenderDetail';
import { SubmitProposal } from './components/SubmitProposal';
import { Profile } from './components/Profile';
import { ChangePassword } from './components/ChangePassword';
import { DocumentUpload } from './components/DocumentUpload';
import { HelpCenter } from './components/HelpCenter';
import { FAQs } from './components/FAQs';
import { SubmitTicket } from './components/SubmitTicket';
import { TrackTicket } from './components/TrackTicket';
import { MyDeals } from './components/MyDeals';
import { MyProducts } from './components/MyProducts';
import { MyBids } from './components/MyBids';
import { PreferredBuyers } from './components/PreferredBuyers';
import { Notifications } from './components/Notifications';
import { Reports } from './components/Reports';
import { SellerSubscription } from './components/SellerSubscription';
import { AddProduct } from './components/AddProduct';
import { DownPayment } from './components/DownPayment';
import { PurchaseBooklet } from './components/PurchaseBooklet';
import { QRInspection } from './components/QRInspection';
import { AnnualSubscriptionPayment } from './components/AnnualSubscriptionPayment';
import { Login } from './components/Login';

export type UserRole = 'buyer' | 'seller' | 'admin' | null;
export type AppView = 'homepage' | 'role-selection' | 'buyer-registration' | 'seller-registration' | 
  'buyer-dashboard' | 'seller-dashboard' | 'admin-dashboard' | 'auction-listing' | 'auction-detail' | 
  'join-auction' | 'tender-listing' | 'tender-detail' | 'submit-proposal' | 'profile' | 
  'change-password' | 'document-upload' | 'help-center' | 'faqs' | 'submit-ticket' | 'track-ticket' |
  'my-deals' | 'my-products' | 'my-bids' | 'preferred-buyers' | 'notifications' | 'reports' | 'login' |
  'seller-subscription' | 'add-product' | 'purchase-booklet' | 'down-payment' | 'qr-inspection' |
  'annual-subscription-payment' |
  'admin-users' | 'admin-auctions' | 'admin-tenders' | 'admin-reports' | 'admin-settings' |
  'admin-user-management' | 'admin-auction-management' | 'admin-tender-management' | 
  'admin-winner-confirmation' | 'admin-payment-management' | 'admin-document-upload' |
  'admin-preferred-buyers' | 'admin-notifications' | 'admin-support-tickets' | 
  'admin-qr-management' | 'admin-system-settings';

export interface User {
  id: string;
  role: UserRole;
  name: string;
  email: string;
  isApproved: boolean;
  subscriptionActive: boolean;
}

export interface AuctionItem {
  id: string;
  title: string;
  description: string;
  image: string;
  currentBid: number;
  startingPrice: number;
  reservePrice: number;
  endTime: Date;
  isLive: boolean;
  sellerId: string;
  condition: string;
  specifications: Record<string, string>;
  bidHistory: Array<{
    bidder: string;
    amount: number;
    timestamp: Date;
  }>;
}

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('homepage');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [selectedAuction, setSelectedAuction] = useState<AuctionItem | null>(null);

  const mockUser: User = {
    id: '1',
    role: 'buyer',
    name: 'John Doe',
    email: 'john@example.com',
    isApproved: true,
    subscriptionActive: true
  };

  const handleRoleSelect = (role: UserRole) => {
    if (role === 'buyer') {
      setCurrentView('buyer-registration');
    } else if (role === 'seller') {
      setCurrentView('seller-registration');
    } else if (role === 'admin') {
      setCurrentView('admin-dashboard');
      setCurrentUser({ ...mockUser, role: 'admin' });
    }
  };

  const handleRegistrationComplete = (role: UserRole) => {
    const user: User = {
      ...mockUser,
      role,
    };
    setCurrentUser(user);
    
    if (role === 'buyer') {
      setCurrentView('buyer-dashboard');
    } else if (role === 'seller') {
      setCurrentView('seller-dashboard');
    }
  };

  const handleLogin = (role?: UserRole) => {
    const user: User = {
      ...mockUser,
      role: role || 'buyer',
    };
    setCurrentUser(user);
    
    if (role === 'admin') {
      setCurrentView('admin-dashboard');
    } else if (role === 'seller') {
      setCurrentView('seller-dashboard');
    } else {
      setCurrentView('buyer-dashboard');
    }
  };

  const handleNavigation = (view: AppView, auction?: AuctionItem) => {
    setCurrentView(view);
    if (auction) {
      setSelectedAuction(auction);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('homepage');
  };

  const handleLogoClick = () => {
    if (currentUser) {
      // Navigate to appropriate dashboard based on user role
      if (currentUser.role === 'admin') {
        setCurrentView('admin-dashboard');
      } else if (currentUser.role === 'seller') {
        setCurrentView('seller-dashboard');
      } else {
        setCurrentView('buyer-dashboard');
      }
    } else {
      // Navigate to homepage if not logged in
      setCurrentView('homepage');
    }
  };

  const handleBackNavigation = () => {
    // Smart back navigation based on current view
    if (currentUser) {
      // If logged in, go back to appropriate dashboard
      if (currentUser.role === 'admin') {
        setCurrentView('admin-dashboard');
      } else if (currentUser.role === 'seller') {
        setCurrentView('seller-dashboard');
      } else {
        setCurrentView('buyer-dashboard');
      }
    } else {
      // If not logged in, go to homepage
      setCurrentView('homepage');
    }
  };

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    in: { opacity: 1, y: 0 },
    out: { opacity: 0, y: -20 }
  };

  const pageTransition = {
    type: 'tween',
    ease: 'anticipate',
    duration: 0.4
  };

  return (
    <div className="min-h-screen bg-background">
      <AnimatePresence mode="wait">
        {currentView === 'homepage' && (
          <motion.div
            key="homepage"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <Homepage 
              onGetStarted={() => setCurrentView('role-selection')}
              onLogin={() => setCurrentView('login')}
            />
          </motion.div>
        )}
        
        {currentView === 'role-selection' && (
          <motion.div
            key="role-selection"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <RoleSelection 
              onRoleSelect={handleRoleSelect} 
              onBack={() => setCurrentView('homepage')}
              onLogoClick={handleLogoClick}
            />
          </motion.div>
        )}
        
        {currentView === 'login' && (
          <motion.div
            key="login"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <Login 
              onLogin={handleLogin}
              onRegister={() => setCurrentView('role-selection')}
              onBack={() => setCurrentView('homepage')}
            />
          </motion.div>
        )}
        
        {currentView === 'buyer-registration' && (
          <motion.div
            key="buyer-registration"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <BuyerRegistration 
              onComplete={() => handleRegistrationComplete('buyer')}
              onBack={() => setCurrentView('role-selection')}
              onLogoClick={handleLogoClick}
            />
          </motion.div>
        )}
        
        {currentView === 'seller-registration' && (
          <motion.div
            key="seller-registration"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <SellerRegistration 
              onComplete={() => handleRegistrationComplete('seller')}
              onBack={() => setCurrentView('role-selection')}
              onLogoClick={handleLogoClick}
            />
          </motion.div>
        )}
        
        {currentView === 'buyer-dashboard' && currentUser && (
          <motion.div
            key="buyer-dashboard"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <BuyerDashboard 
              user={currentUser}
              onNavigate={handleNavigation}
              onLogout={handleLogout}
            />
          </motion.div>
        )}
        
        {currentView === 'seller-dashboard' && currentUser && (
          <motion.div
            key="seller-dashboard"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <SellerDashboard 
              user={currentUser}
              onNavigate={handleNavigation}
              onLogout={handleLogout}
            />
          </motion.div>
        )}
        
        {currentView === 'admin-dashboard' && currentUser && (
          <motion.div
            key="admin-dashboard"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <AdminDashboard 
              user={currentUser}
              onNavigate={handleNavigation}
              onLogout={handleLogout}
            />
          </motion.div>
        )}
        
        {currentView === 'auction-listing' && currentUser && (
          <motion.div
            key="auction-listing"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <AuctionListing 
              user={currentUser}
              onNavigate={handleNavigation}
              onLogout={handleLogout}
            />
          </motion.div>
        )}
        
        {currentView === 'auction-detail' && currentUser && selectedAuction && (
          <motion.div
            key={`auction-detail-${selectedAuction.id}`}
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <AuctionDetail 
              user={currentUser}
              auction={selectedAuction}
              onNavigate={handleNavigation}
              onLogout={handleLogout}
            />
          </motion.div>
        )}
        
        {currentView === 'join-auction' && currentUser && selectedAuction && (
          <motion.div
            key={`join-auction-${selectedAuction.id}`}
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <JoinAuction 
              user={currentUser}
              auction={selectedAuction}
              onNavigate={handleNavigation}
              onLogout={handleLogout}
            />
          </motion.div>
        )}
        
        {currentView === 'tender-listing' && currentUser && (
          <motion.div
            key="tender-listing"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <TenderListing 
              user={currentUser}
              onNavigate={handleNavigation}
              onLogout={handleLogout}
            />
          </motion.div>
        )}
        
        {currentView === 'tender-detail' && currentUser && (
          <motion.div
            key="tender-detail"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <TenderDetail 
              user={currentUser}
              onNavigate={handleNavigation}
              onLogout={handleLogout}
            />
          </motion.div>
        )}
        
        {currentView === 'submit-proposal' && currentUser && (
          <motion.div
            key="submit-proposal"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <SubmitProposal 
              user={currentUser}
              onNavigate={handleNavigation}
              onLogout={handleLogout}
            />
          </motion.div>
        )}
        
        {currentView === 'profile' && currentUser && (
          <motion.div
            key="profile"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <Profile 
              user={currentUser}
              onNavigate={handleNavigation}
              onLogout={handleLogout}
            />
          </motion.div>
        )}
        
        {currentView === 'change-password' && currentUser && (
          <motion.div
            key="change-password"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <ChangePassword 
              user={currentUser}
              onNavigate={handleNavigation}
              onLogout={handleLogout}
            />
          </motion.div>
        )}
        
        {currentView === 'document-upload' && currentUser && (
          <motion.div
            key="document-upload"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <DocumentUpload 
              user={currentUser}
              onNavigate={handleNavigation}
              onLogout={handleLogout}
            />
          </motion.div>
        )}
        
        {currentView === 'help-center' && currentUser && (
          <motion.div
            key="help-center"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <HelpCenter 
              user={currentUser}
              onNavigate={handleNavigation}
              onLogout={handleLogout}
            />
          </motion.div>
        )}
        
        {currentView === 'faqs' && currentUser && (
          <motion.div
            key="faqs"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <FAQs 
              user={currentUser}
              onNavigate={handleNavigation}
              onLogout={handleLogout}
            />
          </motion.div>
        )}
        
        {currentView === 'submit-ticket' && currentUser && (
          <motion.div
            key="submit-ticket"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <SubmitTicket 
              user={currentUser}
              onNavigate={handleNavigation}
              onLogout={handleLogout}
            />
          </motion.div>
        )}
        
        {currentView === 'track-ticket' && currentUser && (
          <motion.div
            key="track-ticket"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <TrackTicket 
              user={currentUser}
              onNavigate={handleNavigation}
              onLogout={handleLogout}
            />
          </motion.div>
        )}
        
        {currentView === 'my-deals' && currentUser && (
          <motion.div
            key="my-deals"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <MyDeals 
              user={currentUser}
              onNavigate={handleNavigation}
              onLogout={handleLogout}
            />
          </motion.div>
        )}
        
        {currentView === 'my-products' && currentUser && (
          <motion.div
            key="my-products"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <MyProducts 
              user={currentUser}
              onNavigate={handleNavigation}
              onLogout={handleLogout}
            />
          </motion.div>
        )}
        
        {currentView === 'my-bids' && currentUser && (
          <motion.div
            key="my-bids"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <MyBids 
              user={currentUser}
              onNavigate={handleNavigation}
              onLogout={handleLogout}
            />
          </motion.div>
        )}
        
        {currentView === 'preferred-buyers' && currentUser && (
          <motion.div
            key="preferred-buyers"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <PreferredBuyers 
              user={currentUser}
              onNavigate={handleNavigation}
              onLogout={handleLogout}
            />
          </motion.div>
        )}
        
        {currentView === 'notifications' && currentUser && (
          <motion.div
            key="notifications"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <Notifications 
              user={currentUser}
              onNavigate={handleNavigation}
              onLogout={handleLogout}
            />
          </motion.div>
        )}
        
        {currentView === 'reports' && currentUser && (
          <motion.div
            key="reports"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <Reports 
              user={currentUser}
              onNavigate={handleNavigation}
              onLogout={handleLogout}
            />
          </motion.div>
        )}

        {currentView === 'seller-subscription' && currentUser && (
          <motion.div
            key="seller-subscription"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <SellerSubscription 
              user={currentUser}
              onNavigate={handleNavigation}
              onLogout={handleLogout}
            />
          </motion.div>
        )}

        {currentView === 'add-product' && currentUser && (
          <motion.div
            key="add-product"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <AddProduct 
              user={currentUser}
              onNavigate={handleNavigation}
              onLogout={handleLogout}
            />
          </motion.div>
        )}

        {currentView === 'admin-user-management' && currentUser && (
          <motion.div
            key="admin-user-management"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <AdminUserManagement 
              user={currentUser}
              onNavigate={handleNavigation}
              onLogout={handleLogout}
            />
          </motion.div>
        )}

        {currentView === 'admin-auction-management' && currentUser && (
          <motion.div
            key="admin-auction-management"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <AdminAuctionManagement 
              user={currentUser}
              onNavigate={handleNavigation}
              onLogout={handleLogout}
            />
          </motion.div>
        )}

        {currentView === 'admin-winner-confirmation' && currentUser && (
          <motion.div
            key="admin-winner-confirmation"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <AdminWinnerConfirmation 
              user={currentUser}
              onNavigate={handleNavigation}
              onLogout={handleLogout}
            />
          </motion.div>
        )}

        {currentView === 'admin-support-tickets' && currentUser && (
          <motion.div
            key="admin-support-tickets"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <AdminSupportTickets 
              user={currentUser}
              onNavigate={handleNavigation}
              onLogout={handleLogout}
            />
          </motion.div>
        )}

        {currentView === 'admin-system-settings' && currentUser && (
          <motion.div
            key="admin-system-settings"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <AdminSystemSettings 
              user={currentUser}
              onNavigate={handleNavigation}
              onLogout={handleLogout}
            />
          </motion.div>
        )}

        {currentView === 'down-payment' && currentUser && selectedAuction && (
          <motion.div
            key="down-payment"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <DownPayment 
              user={currentUser}
              auction={selectedAuction}
              onNavigate={handleNavigation}
              onLogout={handleLogout}
            />
          </motion.div>
        )}

        {currentView === 'purchase-booklet' && currentUser && (
          <motion.div
            key="purchase-booklet"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <PurchaseBooklet 
              user={currentUser}
              onNavigate={handleNavigation}
              onLogout={handleLogout}
            />
          </motion.div>
        )}

        {currentView === 'qr-inspection' && currentUser && selectedAuction && (
          <motion.div
            key="qr-inspection"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <QRInspection 
              user={currentUser}
              auction={selectedAuction}
              onNavigate={handleNavigation}
              onLogout={handleLogout}
            />
          </motion.div>
        )}

        {currentView === 'annual-subscription-payment' && currentUser && (
          <motion.div
            key="annual-subscription-payment"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            <AnnualSubscriptionPayment 
              user={currentUser}
              onNavigate={handleNavigation}
              onLogout={handleLogout}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}