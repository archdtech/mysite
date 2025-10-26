import { motion } from 'framer-motion';
import { useState } from 'react';
import { ChevronDown, ChevronUp, Code, Brain, Target, Users, Settings, Rocket, Zap, LineChart } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface FAQItem {
  question: string;
  answer: string[];
  category: string;
  icon: keyof typeof categoryIcons;
}

const categoryIcons = {
  technical: Code,
  process: Brain,
  strategy: Target,
  team: Users,
  delivery: Settings,
  mvp: Rocket,
  growth: LineChart,
  innovation: Zap,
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
    answer: [
      "Frontend: React, TypeScript, and modern frameworks for intuitive user experiences.",
      "Design: User-centered design tools for comprehensive solutions.",
      "Architecture: Scalable systems that support long-term growth.",
      "Cloud Infrastructure: Robust and flexible cloud-based solutions.",
      "AI & Emerging Tech: Strategic integration for future-proof products."
    ]
  },
  {
    category: "process",
    icon: "process",
    question: "How do you approach complex digital challenges?",
    answer: [
      "Strategic discovery to understand your unique business needs.",
      "User-centered design thinking and rapid prototyping.",
      "Continuous iteration based on real-world feedback.",
      "Integration of modern technologies for competitive advantage.",
      "Scalable architecture planning for sustainable growth."
    ]
  },
  {
    category: "strategy",
    icon: "strategy",
    question: "What makes your strategic process unique?",
    answer: [
      "Initial strategic sprints to align vision and goals.",
      "Data-driven decision frameworks to guide development.",
      "Rapid MVP development with a focus on core features.",
      "Continuous performance optimization.",
      "Strategic roadmap creation and execution."
    ]
  },
  {
    category: "team",
    icon: "team",
    question: "What engagement models do you offer?",
    answer: [
      "MVP Sprint: A 4-week intensive development program to launch your MVP.",
      "Growth Partner: Ongoing development and optimization support.",
      "Each model includes strategic working sessions and continuous support."
    ]
  },
  {
    category: "delivery",
    icon: "delivery",
    question: "How do you ensure successful project delivery?",
    answer: [
      "Clear strategic frameworks and measurable outcomes.",
      "Regular strategy sessions and sprint-based development.",
      "Efficient resource allocation and feature prioritization.",
      "Continuous testing and user feedback integration.",
      "Transparent communication and progress tracking."
    ]
  },
  {
    category: "mvp",
    icon: "mvp",
    question: "What's included in your MVP Sprint?",
    answer: [
      "Comprehensive product strategy.",
      "Full UI/UX design.",
      "Development of core features.",
      "Testing and launch preparation.",
      "Two rounds of revisions."
    ]
  },
  {
    category: "growth",
    icon: "growth",
    question: "How does the Growth Partner model work?",
    answer: [
      "Dedicated ongoing support.",
      "Weekly strategy sessions.",
      "Unlimited design and development requests.",
      "Continuous analytics and optimization.",
      "Scalable infrastructure management."
    ]
  },
  {
    category: "innovation",
    icon: "innovation",
    question: "Who is the ideal partner for collaboration?",
    answer: [
      "Founders and entrepreneurs looking to bring their ideas to life.",
      "Startups seeking to launch and scale their digital products.",
      "Businesses ready to embrace digital transformation.",
      "Companies requiring technical leadership and innovative solutions."
    ]
  }
];

interface FAQProps extends FAQItem {}

const FAQ = ({ question, answer, icon }: FAQProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const Icon = categoryIcons[icon];

  return (
    <motion.div variants={itemVariants}>
      <Card className="bg-purple-900/10 border-purple-700/30 transition-colors">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full p-6 text-left"
        >
          <div className="flex justify-between items-start">
            <div className="flex items-start gap-4">
              <div className="bg-purple-900/30 p-2 rounded-full mt-1">
                <Icon className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-purple-200 pr-8">
                  {question}
                </h3>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="mt-4 space-y-2"
                  >
                    {answer.map((point, index) => (
                      <p key={index} className="text-purple-200/70 font-body">
                        {point}
                      </p>
                    ))}
                  </motion.div>
                )}
              </div>
            </div>
            <div className="text-purple-400">
              {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            </div>
          </div>
        </button>
      </Card>
    </motion.div>
  );
};

export function WhatFAQSection() {
  return (
    <section className="py-24 bg-purple-900/10">
      <div className="container max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0">
            FAQ
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold font-sans mb-6 bg-gradient-to-r from-purple-400 to-pink-400 text-transparent bg-clip-text">
            Common Questions
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-4"
        >
          {faqs.map((faq, index) => (
            <FAQ key={index} {...faq} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
