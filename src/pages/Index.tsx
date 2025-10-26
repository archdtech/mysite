'use client'

import { useState } from 'react'
import { HeroSection } from '@/components/HeroSection'
import { AILeverageSection } from '@/components/AILeverageSection'
import { ApproachSection } from '@/components/ApproachSection'
import { CTASection } from '@/components/CTASection'
import { EngagementSection } from '@/components/EngagementSection'
import { TechStackSection } from '@/components/TechStackSection'
import { TestimonialsSection } from '@/components/TestimonialsSection'
import { ToolsSection } from '@/components/ToolsSection'
import { RotatingValueProposition } from '@/components/RotatingValueProposition'
import { AnimatedButton } from '@/components/ui/animated-button'
import { X } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Index() {
  const [isBookingOpen, setIsBookingOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#1a0033]">
      <HeroSection onBookingClick={() => setIsBookingOpen(true)} />
      <AILeverageSection />
      <TechStackSection />
      <ToolsSection />
      <RotatingValueProposition />
      <TestimonialsSection />
      <EngagementSection />
      <CTASection onBookingClick={() => setIsBookingOpen(true)} />

      {/* Booking Modal */}
      {isBookingOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50"
        >
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-[#2a0052] p-8 rounded-2xl max-w-md w-full shadow-2xl border border-purple-700/30"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Book a Strategy Session
              </h2>
              <button
                onClick={() => setIsBookingOpen(false)}
                className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form className="space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5 text-purple-200 font-body">Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2.5 rounded-xl bg-purple-900/50 border border-purple-700/30 text-white placeholder-gray-400 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all font-body"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5 text-purple-200 font-body">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-2.5 rounded-xl bg-purple-900/50 border border-purple-700/30 text-white placeholder-gray-400 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all font-body"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5 text-purple-200 font-body">Project Description</label>
                  <textarea
                    className="w-full px-4 py-2.5 rounded-xl bg-purple-900/50 border border-purple-700/30 h-32 text-white placeholder-gray-400 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all resize-none font-body"
                    placeholder="Tell us about your project..."
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-4 pt-2">
                <AnimatedButton
                  text="Cancel"
                  variant="blue"
                  onClick={() => setIsBookingOpen(false)}
                  className="!w-32 opacity-90 hover:opacity-100"
                />
                <AnimatedButton
                  text="Book Session"
                  variant="purple"
                  className="!w-40"
                />
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}