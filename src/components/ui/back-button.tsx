import React from 'react';
import { motion } from 'motion/react';
import { Button } from './button';
import { ArrowLeft } from 'lucide-react';

interface BackButtonProps {
  onBack: () => void;
  label?: string;
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function BackButton({ 
  onBack, 
  label = 'Back', 
  variant = 'ghost', 
  size = 'sm',
  className = '' 
}: BackButtonProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, x: -2 }}
      whileTap={{ scale: 0.95 }}
      className={className}
    >
      <Button 
        variant={variant} 
        size={size}
        onClick={onBack}
        className="text-gray-600 hover:text-gray-900 transition-colors duration-200"
      >
        <motion.div
          animate={{ x: [0, -2, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
        </motion.div>
        {label}
      </Button>
    </motion.div>
  );
}