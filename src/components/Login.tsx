import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Eye, EyeOff } from 'lucide-react';
import { UserRole } from '../App';
import logo from 'figma:asset/1568dd697a9521570023d53f73a92a8115dcc71b.png';

interface LoginProps {
  onLogin: (role: UserRole) => void;
  onRegister: () => void;
  onBack: () => void;
}

export function Login({ onLogin, onRegister, onBack }: LoginProps) {
  const [selectedRole, setSelectedRole] = useState<UserRole>('buyer');
  const [email, setEmail] = useState('you@example.com');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) return;
    
    setIsLoading(true);
    // Simulate login delay
    setTimeout(() => {
      setIsLoading(false);
      onLogin(selectedRole);
    }, 1000);
  };

  const handleForgotPassword = () => {
    // TODO: Implement forgot password functionality
    alert('Forgot password functionality will be implemented with backend integration');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <motion.div 
        className="w-full max-w-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Card className="bg-white shadow-lg border-0 rounded-2xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div 
              className="flex justify-center mb-6 cursor-pointer"
              whileHover={{ scale: 1.05 }}
              onClick={onBack}
            >
              <img src={logo} alt="AuctionsHub" className="h-12 w-auto" />
            </motion.div>
            <h1 className="text-2xl text-gray-900 mb-2">Welcome Back</h1>
            <p className="text-gray-600">Login to your AuctionsHub account</p>
          </div>

          <CardContent className="p-0">
            {/* Role Selection Tabs */}
            <Tabs 
              value={selectedRole || 'buyer'} 
              onValueChange={(value) => setSelectedRole(value as UserRole)}
              className="mb-6"
            >
              <TabsList className="grid w-full grid-cols-3 bg-gray-100 rounded-lg p-1">
                <TabsTrigger 
                  value="buyer" 
                  className="rounded-md data-[state=active]:bg-white data-[state=active]:shadow-sm"
                >
                  Buyer
                </TabsTrigger>
                <TabsTrigger 
                  value="seller"
                  className="rounded-md data-[state=active]:bg-white data-[state=active]:shadow-sm"
                >
                  Seller
                </TabsTrigger>
                <TabsTrigger 
                  value="admin"
                  className="rounded-md data-[state=active]:bg-white data-[state=active]:shadow-sm"
                >
                  Admin
                </TabsTrigger>
              </TabsList>
            </Tabs>

            {/* Login Form */}
            <div className="space-y-4">
              {/* Email Field */}
              <div className="space-y-2">
                <label className="text-sm text-gray-700">Email Address</label>
                <Input 
                  type="email" 
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 bg-gray-50 border-gray-200 rounded-lg focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>
              
              {/* Password Field */}
              <div className="space-y-2">
                <label className="text-sm text-gray-700">Password</label>
                <div className="relative">
                  <Input 
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-12 bg-gray-50 border-gray-200 rounded-lg focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 pr-12"
                  />
                  <motion.button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </motion.button>
                </div>
              </div>

              {/* Forgot Password */}
              <div className="text-right">
                <button 
                  onClick={handleForgotPassword}
                  className="text-sm text-blue-600 hover:text-blue-800 hover:underline"
                >
                  Forgot Password?
                </button>
              </div>

              {/* Login Button */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="pt-2"
              >
                <Button 
                  onClick={handleLogin}
                  disabled={!email || !password || isLoading}
                  className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <motion.div
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                  ) : (
                    'Login'
                  )}
                </Button>
              </motion.div>

              {/* Register Link */}
              <div className="text-center pt-4">
                <span className="text-sm text-gray-600">
                  Don't have an account?{' '}
                  <button 
                    onClick={onRegister}
                    className="text-blue-600 hover:text-blue-800 hover:underline font-medium"
                  >
                    Register Now
                  </button>
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}