import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Alert, AlertDescription } from './ui/alert';
import { Progress } from './ui/progress';
import { Navigation } from './Navigation';
import { AppView, User } from '../App';
import { 
  Eye, 
  EyeOff, 
  CheckCircle, 
  AlertTriangle, 
  Lock, 
  Shield,
  Key
} from 'lucide-react';

interface ChangePasswordProps {
  user: User;
  onNavigate: (view: AppView) => void;
  onLogout: () => void;
}

export function ChangePassword({ user, onNavigate, onLogout }: ChangePasswordProps) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState(1); // 1: form, 2: confirmation, 3: success
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Password strength calculation
  const calculatePasswordStrength = (password: string) => {
    let strength = 0;
    const checks = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      numbers: /\d/.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(password)
    };
    
    strength = Object.values(checks).filter(Boolean).length;
    return { strength: (strength / 5) * 100, checks };
  };

  const passwordStrength = calculatePasswordStrength(newPassword);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!currentPassword) {
      newErrors.currentPassword = 'Current password is required';
    }

    if (!newPassword) {
      newErrors.newPassword = 'New password is required';
    } else if (newPassword.length < 8) {
      newErrors.newPassword = 'Password must be at least 8 characters long';
    } else if (passwordStrength.strength < 60) {
      newErrors.newPassword = 'Password is too weak. Please include uppercase, lowercase, numbers, and special characters';
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your new password';
    } else if (newPassword !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (currentPassword === newPassword) {
      newErrors.newPassword = 'New password must be different from current password';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setStep(2);
    }, 2000);
  };

  const handleConfirm = () => {
    setIsLoading(true);
    
    // Simulate final password change
    setTimeout(() => {
      setIsLoading(false);
      setStep(3);
    }, 1500);
  };

  const getPasswordStrengthColor = () => {
    if (passwordStrength.strength < 40) return 'bg-red-500';
    if (passwordStrength.strength < 80) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getPasswordStrengthText = () => {
    if (passwordStrength.strength < 40) return 'Weak';
    if (passwordStrength.strength < 80) return 'Medium';
    return 'Strong';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation user={user} currentView="change-password" onNavigate={onNavigate} onLogout={onLogout} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="form"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <Card>
                  <CardHeader>
                    <div className="flex items-center space-x-2">
                      <Lock className="w-5 h-5 text-blue-600" />
                      <CardTitle>Change Password</CardTitle>
                    </div>
                    <p className="text-sm text-gray-600">
                      Ensure your account security by updating your password regularly.
                    </p>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      {/* Current Password */}
                      <div>
                        <Label htmlFor="currentPassword">Current Password</Label>
                        <div className="relative">
                          <Input
                            id="currentPassword"
                            type={showCurrentPassword ? 'text' : 'password'}
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            className={errors.currentPassword ? 'border-red-500' : ''}
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="absolute right-2 top-1/2 transform -translate-y-1/2"
                            onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                          >
                            {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </Button>
                        </div>
                        {errors.currentPassword && (
                          <p className="text-sm text-red-600 mt-1">{errors.currentPassword}</p>
                        )}
                      </div>

                      {/* New Password */}
                      <div>
                        <Label htmlFor="newPassword">New Password</Label>
                        <div className="relative">
                          <Input
                            id="newPassword"
                            type={showNewPassword ? 'text' : 'password'}
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            className={errors.newPassword ? 'border-red-500' : ''}
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="absolute right-2 top-1/2 transform -translate-y-1/2"
                            onClick={() => setShowNewPassword(!showNewPassword)}
                          >
                            {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </Button>
                        </div>
                        
                        {/* Password Strength Indicator */}
                        {newPassword && (
                          <div className="mt-2 space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span>Password Strength:</span>
                              <span className={`font-medium ${
                                passwordStrength.strength < 40 ? 'text-red-600' : 
                                passwordStrength.strength < 80 ? 'text-yellow-600' : 'text-green-600'
                              }`}>
                                {getPasswordStrengthText()}
                              </span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <motion.div
                                className={`h-2 rounded-full ${getPasswordStrengthColor()}`}
                                initial={{ width: 0 }}
                                animate={{ width: `${passwordStrength.strength}%` }}
                                transition={{ duration: 0.3 }}
                              />
                            </div>
                            
                            {/* Password Requirements */}
                            <div className="grid grid-cols-2 gap-1 text-xs">
                              {Object.entries(passwordStrength.checks).map(([key, passed]) => (
                                <div key={key} className={`flex items-center space-x-1 ${passed ? 'text-green-600' : 'text-gray-400'}`}>
                                  {passed ? <CheckCircle className="w-3 h-3" /> : <div className="w-3 h-3 rounded-full border border-gray-300" />}
                                  <span>
                                    {key === 'length' ? '8+ chars' :
                                     key === 'uppercase' ? 'Uppercase' :
                                     key === 'lowercase' ? 'Lowercase' :
                                     key === 'numbers' ? 'Numbers' : 'Special chars'}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                        
                        {errors.newPassword && (
                          <p className="text-sm text-red-600 mt-1">{errors.newPassword}</p>
                        )}
                      </div>

                      {/* Confirm Password */}
                      <div>
                        <Label htmlFor="confirmPassword">Confirm New Password</Label>
                        <div className="relative">
                          <Input
                            id="confirmPassword"
                            type={showConfirmPassword ? 'text' : 'password'}
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className={errors.confirmPassword ? 'border-red-500' : ''}
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="absolute right-2 top-1/2 transform -translate-y-1/2"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          >
                            {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </Button>
                        </div>
                        {confirmPassword && newPassword !== confirmPassword && (
                          <div className="flex items-center space-x-1 text-red-600 text-sm mt-1">
                            <AlertTriangle className="w-3 h-3" />
                            <span>Passwords do not match</span>
                          </div>
                        )}
                        {confirmPassword && newPassword === confirmPassword && (
                          <div className="flex items-center space-x-1 text-green-600 text-sm mt-1">
                            <CheckCircle className="w-3 h-3" />
                            <span>Passwords match</span>
                          </div>
                        )}
                        {errors.confirmPassword && (
                          <p className="text-sm text-red-600 mt-1">{errors.confirmPassword}</p>
                        )}
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full bg-gradient-to-r from-blue-600 to-purple-600"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                            Processing...
                          </>
                        ) : (
                          <>
                            <Key className="w-4 h-4 mr-2" />
                            Update Password
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="confirmation"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <Card>
                  <CardHeader>
                    <div className="flex items-center space-x-2">
                      <Shield className="w-5 h-5 text-yellow-600" />
                      <CardTitle>Confirm Password Change</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Alert>
                      <AlertTriangle className="w-4 h-4" />
                      <AlertDescription>
                        You are about to change your password. This action will log you out of all devices and require you to log in again.
                      </AlertDescription>
                    </Alert>

                    <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                      <h4 className="font-medium">Security Reminder:</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>• Your new password meets all security requirements</li>
                        <li>• You will be logged out of all devices</li>
                        <li>• A confirmation email will be sent to {user.email}</li>
                        <li>• This change will take effect immediately</li>
                      </ul>
                    </div>

                    <div className="flex space-x-3">
                      <Button 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => setStep(1)}
                      >
                        Go Back
                      </Button>
                      <Button 
                        className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600"
                        onClick={handleConfirm}
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                            Updating...
                          </>
                        ) : (
                          'Confirm Change'
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <Card>
                  <CardContent className="p-8 text-center space-y-4">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                    >
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                        <CheckCircle className="w-8 h-8 text-green-600" />
                      </div>
                    </motion.div>

                    <div>
                      <h3 className="text-xl font-bold text-green-800 mb-2">
                        Password Changed Successfully!
                      </h3>
                      <p className="text-gray-600">
                        Your password has been updated. You will be logged out shortly for security purposes.
                      </p>
                    </div>

                    <Alert className="border-green-200 bg-green-50">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <AlertDescription className="text-green-800">
                        A confirmation email has been sent to {user.email}
                      </AlertDescription>
                    </Alert>

                    <div className="space-y-2">
                      <Button 
                        className="w-full bg-gradient-to-r from-blue-600 to-purple-600"
                        onClick={() => onNavigate('profile')}
                      >
                        Return to Profile
                      </Button>
                      <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={onLogout}
                      >
                        Logout Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}