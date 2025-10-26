  import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const cn = (...classes: (string | boolean | undefined)[]) => {
  return classes.filter(Boolean).join(' ');
};

interface AnimatedButtonProps {
  text: string;
  variant?: 'solid' | 'purple-border' | 'yellow-border';
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
  showArrow?: boolean;
}

const GRADIENT_COLORS = {
  'solid': 'from-[#FF3D00] via-[#FFFF00] via-[#00FF00] via-[#0000FF] to-[#FF3D00]',
  'purple-border': 'from-purple-400 via-purple-600 to-purple-400',
  'yellow-border': 'from-yellow-300 via-amber-400 to-yellow-300'
} as const;

export const AnimatedButton: React.FC<AnimatedButtonProps> = ({
  text,
  variant = 'solid',
  disabled = false,
  className = '',
  onClick,
  showArrow = true
}) => {
  const isBordered = variant.endsWith('-border');

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        'group relative overflow-hidden',
        'h-12 px-8',
        'inline-flex items-center justify-center',
        'min-w-[160px] whitespace-nowrap',
        'rounded-full',
        'font-medium text-base',
        'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      disabled={disabled}
      onClick={onClick}
    >
      {/* Gradient background/border */}
      <div 
        className={cn(
          'absolute inset-0 bg-gradient-to-r bg-[length:200%_auto] animate-gradient rounded-full',
          GRADIENT_COLORS[variant]
        )}
      />

      {/* Inner content background */}
      <div 
        className={cn(
          'absolute rounded-full',
          isBordered ? 'inset-[2px] bg-white' : 'inset-[2px] bg-white'
        )} 
      />

      {/* Content */}
      <span className="relative flex items-center justify-center gap-2 text-gray-900">
        <span className="truncate">{text}</span>
        {showArrow && (
          <ArrowRight 
            className={cn(
              'w-4 h-4 flex-shrink-0 transition-transform duration-300',
              'group-hover:translate-x-1'
            )}
          />
        )}
      </span>

      {/* Shine effect */}
      <div
        className={cn(
          'absolute inset-0',
          'bg-gradient-to-r from-transparent via-white/10 to-transparent',
          'translate-x-[-200%] group-hover:animate-shine'
        )}
      />
    </motion.button>
  );
};
