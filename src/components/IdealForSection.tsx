import { useState } from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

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

export function IdealForSection() {
  const [activeCategory, setActiveCategory] = useState('product');

  const categories = {
    product: {
      id: 'product',
      title: "Building a New Product?",
      description: "You've got the vision in your head, and now it's time to make it real. I help product teams like yours:",
      benefits: [
        "Map out exactly what to build first (and what can wait)",
        "Use AI to spot what users actually want",
        "Turn complex features into simple experiences",
        "Get to market faster without cutting corners",
        "Make decisions based on real data, not guesswork"
      ]
    },
    design: {
      id: 'design',
      title: "Leading a Design Team?",
      description: "You create beautiful designs and want them built exactly right. Let's work together to:",
      benefits: [
        "Speed up your design process with smart AI tools",
        "Turn your Figma designs into working code faster",
        "Build design systems that grow with you",
        "Make your designs work for everyone, everywhere",
        "Bridge the gap between design and development"
      ]
    },
    development: {
      id: 'development',
      title: "Running Development?",
      description: "Your team writes solid code, and you're ready to tackle bigger challenges. I'll help you:",
      benefits: [
        "Build apps that can handle serious growth",
        "Add AI features that users love",
        "Make architecture decisions with confidence",
        "Ship faster without sacrificing quality",
        "Keep your codebase clean as you scale"
      ]
    },
    startup: {
      id: 'startup',
      title: "Starting a Company?",
      description: "Got a big idea? Let's turn it into something real. As your technical partner, I'll help:",
      benefits: [
        "Get your first version built the right way",
        "Choose technology that won't hold you back",
        "Build something investors get excited about",
        "Launch fast and learn from real users",
        "Grow without breaking what works"
      ]
    },
    founders: {
      id: 'founders',
      title: "Leading as a Founder?",
      description: "You're building something amazing and need a technical partner who gets it. I'll help you:",
      benefits: [
        "Make smart technical decisions that support your vision",
        "Build a product that investors love and users can't resist",
        "Scale efficiently without technical debt holding you back",
        "Stay ahead with strategic AI integration",
        "Turn your roadmap into reality faster"
      ]
    }
  };

  const tabs = [
    { id: 'product', label: 'Product Teams' },
    { id: 'design', label: 'Design Teams' },
    { id: 'development', label: 'Development' },
    { id: 'startup', label: 'Startups' },
    { id: 'founders', label: 'Founders' }
  ];

  const activeContent = categories[activeCategory as keyof typeof categories];

  return (
    <section className="py-24 bg-purple-900/10">
      <div className="container max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0">
            Find Your Fit
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold font-sans mb-6 bg-gradient-to-r from-purple-400 to-pink-400 text-transparent bg-clip-text">
            Let's Find Where I Can Help You Best
          </h2>
        </motion.div>

        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-4">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-6 py-3 rounded-full text-lg font-semibold transition-all duration-300 ${
                  activeCategory === tab.id
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                    : 'text-purple-200/70 hover:text-purple-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="bg-purple-900/10 border-purple-700/30">
            <div className="p-8">
              <h3 className="text-3xl font-bold text-purple-200 mb-4">
                {activeContent.title}
              </h3>
              <p className="text-xl text-purple-200/70 mb-8 font-body">
                {activeContent.description}
              </p>
              <motion.ul
                variants={container}
                initial="hidden"
                animate="show"
                className="space-y-4"
              >
                {activeContent.benefits.map((benefit, index) => (
                  <motion.li
                    key={index}
                    variants={item}
                    className="flex items-start space-x-3"
                  >
                    <CheckCircle2 className="w-6 h-6 text-purple-400 mt-1 flex-shrink-0" />
                    <span className="text-lg text-purple-200/80 font-body">{benefit}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
