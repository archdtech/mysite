import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Toggle } from '@/components/ui/toggle';
import { Badge } from '@/components/ui/badge';
import { Zap, Target } from 'lucide-react';
import OutcomeAccelerator from './OutcomeAccelerator';
import CorePlusCalculator from './CorePlusCalculator';
import { cn } from '@/lib/utils';

const CombinedCalculator = () => {
  const [activeCalculator, setActiveCalculator] = useState<'outcome-accelerator' | 'core-plus'>('outcome-accelerator');

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="flex flex-col items-center mb-8">
        <h2 className="text-xl md:text-2xl font-bold text-purple-200 mb-3">Choose Your Business Outcome Model</h2>

        <div className="bg-purple-900/30 p-1.5 rounded-full flex mb-4">
          <Toggle
            pressed={activeCalculator === 'outcome-accelerator'}
            onPressedChange={() => setActiveCalculator('outcome-accelerator')}
            className={cn(
              "px-4 py-2 rounded-full text-sm md:text-base transition-all duration-200 flex items-center gap-2",
              activeCalculator === 'outcome-accelerator'
                ? "bg-purple-600 text-white"
                : "text-purple-200/70 hover:text-purple-200"
            )}
          >
            <Target className="w-4 h-4" />
            <span>Outcome Accelerator</span>
          </Toggle>
          <Toggle
            pressed={activeCalculator === 'core-plus'}
            onPressedChange={() => setActiveCalculator('core-plus')}
            className={cn(
              "px-4 py-2 rounded-full text-sm md:text-base transition-all duration-200 flex items-center gap-2",
              activeCalculator === 'core-plus'
                ? "bg-purple-600 text-white"
                : "text-purple-200/70 hover:text-purple-200"
            )}
          >
            <Zap className="w-4 h-4" />
            <span>CORE+ Studio</span>
          </Toggle>
        </div>

        <div className="flex gap-2 justify-center">
          <Badge
            className={cn(
              "bg-purple-900/40 hover:bg-purple-900/50 transition-all",
              activeCalculator === 'outcome-accelerator' ? "border-purple-400" : "border-transparent"
            )}
            onClick={() => setActiveCalculator('outcome-accelerator')}
          >
            Acceleration-based
          </Badge>
          <Badge
            className={cn(
              "bg-purple-900/40 hover:bg-purple-900/50 transition-all",
              activeCalculator === 'core-plus' ? "border-purple-400" : "border-transparent"
            )}
            onClick={() => setActiveCalculator('core-plus')}
          >
            Value Stream-based
          </Badge>
          <Badge
            className={cn(
              "bg-purple-900/40 hover:bg-purple-900/50 transition-all",
              activeCalculator === 'outcome-accelerator' ? "border-purple-400" : "border-transparent"
            )}
            onClick={() => setActiveCalculator('outcome-accelerator')}
          >
            Project-focused
          </Badge>
          <Badge
            className={cn(
              "bg-purple-900/40 hover:bg-purple-900/50 transition-all",
              activeCalculator === 'core-plus' ? "border-purple-400" : "border-transparent"
            )}
            onClick={() => setActiveCalculator('core-plus')}
          >
            Ongoing partnership
          </Badge>
        </div>
      </div>

      <motion.div
        key={activeCalculator}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
      >
        {activeCalculator === 'outcome-accelerator' ? (
          <OutcomeAccelerator />
        ) : (
          <CorePlusCalculator />
        )}
      </motion.div>
    </div>
  );
};

export default CombinedCalculator;
