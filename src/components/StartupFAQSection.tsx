import { motion } from 'framer-motion';
import { useState } from 'react';
import { ChevronDown, ChevronUp, Rocket, Code, Brain, Target, Users, DollarSign } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface FAQItem {
  question: string;
  answer: string;
  category: string;
  icon: keyof typeof categoryIcons;
}

const categoryIcons = {
  technical: Code,
  strategy: Target,
  process: Brain,
  launch: Rocket,
  team: Users,
  investment: DollarSign,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut"
    }
  }
};

const faqs: FAQItem[] = [
  {
    category: "technical",
    icon: "technical",
    question: "What is your approach to technology and innovation?",
    answer: "As a Value Chain Architect, I work at the intersection of design, development, and strategic innovation. My technology stack includes: Frontend: React, Next.js, TypeScript with Tailwind CSS for intuitive user experiences; Design: Figma, InVision, and Adobe Creative Suite for comprehensive design solutions; Architecture: Advanced modeling tools including AutoCAD and Blender; AI Integration: Custom model training and prompt engineering for enhanced capabilities; Web3 & Emerging Tech: Strategic integration for future-proof solutions."
  },
  {
    category: "process",
    icon: "process",
    question: "How do you approach complex digital challenges?",
    answer: "I follow a curiosity-driven development approach that emphasizes: Strategic discovery to understand your unique value chain, user-centered design thinking and rapid prototyping, continuous iteration based on real-world feedback, integration of emerging technologies for competitive advantage, and scalable architecture planning for sustainable growth."
  },
  {
    category: "strategy",
    icon: "strategy",
    question: "What makes your strategic process unique?",
    answer: "My approach combines technical excellence with strategic innovation: Initial strategic working sessions to align vision and goals, data-driven decision frameworks to guide development, remote collaboration with regular touchpoints, continuous performance optimization, strategic roadmap creation and execution, and value chain optimization at every stage."
  },
  {
    category: "team",
    icon: "team",
    question: "What engagement models do you offer?",
    answer: "I provide flexible partnership options tailored to your needs: Strategic Advisory: Executive consultation and roadmap development; Implementation Partnership: Hands-on technical leadership and execution; Innovation Pipeline: Ongoing development and optimization; Performance-Based Collaboration: Results-driven engagement models. Each model includes strategic working sessions and continuous support."
  },
  {
    category: "investment",
    icon: "investment",
    question: "Who is the ideal partner for collaboration?",
    answer: "My services are particularly valuable for: Senior executives facing critical digital transformation decisions, organizations seeking strategic technological innovation, product teams ready to embrace emerging technologies, companies requiring technical leadership and AI integration, and businesses looking to optimize their value chain through technology."
  },
  {
    category: "launch",
    icon: "launch",
    question: "How do you ensure successful project delivery?",
    answer: "My collaborative execution approach includes: Clear strategic frameworks and measurable outcomes, regular strategic working sessions, efficient resource allocation, team empowerment and knowledge transfer, continuous monitoring and optimization, and transparent communication and progress tracking."
  }
];

interface FAQProps extends FAQItem {}

const FAQ = ({ question, answer, icon }: FAQProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const Icon = categoryIcons[icon];

  return (
    <motion.div variants={itemVariants}>
      <div className="relative">
        <Card className="bg-purple-900/10 border-purple-700/30 transition-colors">
          <div className="p-6">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex justify-between items-center w-full text-left"
            >
              <div className="flex items-center gap-4">
                <div className="bg-purple-900/30 p-2 rounded-full">
                  <Icon className="w-6 h-6 text-purple-400" />
                </div>
                <span className="text-xl font-semibold text-white">
                  {question}
                </span>
              </div>
              {isOpen ? (
                <ChevronUp className="w-5 h-5 text-purple-400 flex-shrink-0" />
              ) : (
                <ChevronDown className="w-5 h-5 text-purple-400 flex-shrink-0" />
              )}
            </button>
            {isOpen && (
              <div className="mt-4 ml-16">
                <p className="text-purple-200/80 font-body">
                  {answer}
                </p>
              </div>
            )}
          </div>
        </Card>
      </div>
    </motion.div>
  );
};

export function StartupFAQSection() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
      className="py-16 sm:py-20"
    >
      <div className="max-w-4xl mx-auto px-4">
        <motion.h2
          variants={itemVariants}
          className="text-3xl sm:text-4xl font-bold text-center mb-4 text-white font-sans"
        >
          Frequently Asked Questions
        </motion.h2>
        <motion.p
          variants={itemVariants}
          className="text-purple-200/80 text-center mb-12 max-w-2xl mx-auto font-body"
        >
          Understanding Our Partnership in Digital Innovation
        </motion.p>

        <div className="space-y-6">
          {faqs.map((item, index) => (
            <FAQ key={index} {...item} />
          ))}
        </div>
      </div>
    </motion.section>
  );
}
