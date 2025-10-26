import React, { useState, useEffect } from 'react';
import { Sparkles, Code, LineChart } from 'lucide-react';
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

export const RotatingValueProposition = () => {
  const items = [
    { text: 'Design', icon: <Sparkles className="w-12 h-12 text-purple-400" /> },
    { text: 'Development', icon: <Code className="w-12 h-12 text-purple-400" /> },
    { text: 'Strategy', icon: <LineChart className="w-12 h-12 text-purple-400" /> }
  ];
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % items.length);
        setIsAnimating(false);
      }, 500);
    }, 3000);
    
    return () => clearInterval(timer);
  }, []);
  
  return (
    <section className="py-20 bg-[#1a0033]/60">
      <div className="container max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <Badge className="mb-4 bg-purple-600 text-white">Services</Badge>
          <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent">
            Building Your Digital Products
          </h2>
          <p className="text-lg text-purple-200/80 max-w-2xl mx-auto font-body mb-12">
            From ideation to launch, we bring your vision to life
          </p>
          
          <div className={`flex items-center justify-center gap-6 transition-all duration-500 ${
            isAnimating ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'
          }`}>
            <span className="flex items-center">
              {items[currentIndex].icon}
            </span>
            <span className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              {items[currentIndex].text}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
