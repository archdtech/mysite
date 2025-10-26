import React, { useState } from 'react';
import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.5
    }
  }
};

const PortfolioIntro = () => {
  const [activeTab, setActiveTab] = useState('anyone');
  
  const content = {
    anyone: "Hello there, I'm a designer who cares about making beautiful things that help people.",
    recruiters: "I'm a product designer with 15 years of experience across brand and product, at companies large and small. I'm not actively looking for a new role.",
    designers: "I'm a systems thinker with a high bar for quality. From process to pixels, I'll collaborate with you, learn from you, and help make something we're proud of.",
    managers: "I bring end-to-end product experience, from vision and strategy to discovery and delivery. I'll partner closely with you to generate the highest impact possible.",
    engineers: "I'm {highly_technical} and while (I'm ≠ engineer) I know my way /around & can speak \"fluently\" with you; I built (this.site) from scratch + (this.one) && (this.too)."
  };

  const tabs = [
    { id: 'anyone', label: 'For anyone' },
    { id: 'recruiters', label: 'Recruiters' },
    { id: 'designers', label: 'Design Directors' },
    { id: 'managers', label: 'Product Managers' },
    { id: 'engineers', label: 'Engineers' }
  ];

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="w-full"
    >
      <motion.nav 
        variants={item}
        className="flex flex-wrap gap-4 mb-8"
      >
        {tabs.map(tab => (
          <motion.button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-4 py-2 rounded-full transition-all duration-200 ${
              activeTab === tab.id 
                ? 'bg-purple-500 text-white font-medium shadow-lg shadow-purple-500/30' 
                : 'text-purple-200/80 hover:text-purple-100 hover:bg-purple-500/10'
            }`}
          >
            {tab.label}
          </motion.button>
        ))}
      </motion.nav>
      
      <motion.div
        variants={item}
        className="relative"
      >
        <motion.p 
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="text-4xl font-light leading-tight text-purple-50"
        >
          {content[activeTab]}
        </motion.p>
      </motion.div>
    </motion.div>
  );
};

export default PortfolioIntro;
