"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Calendar, FileCheck, BarChart3, Brain, CheckCircle2 } from "lucide-react"
import { ApproachSection } from "@/components/ApproachSection"
import { StartupFAQSection } from "@/components/StartupFAQSection"
import { CTASection } from "@/components/CTASection"
import { useState } from "react"
import { Link } from "react-router-dom"
import { AnimatedButton } from "@/components/ui/animated-button"

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.5
    }
  }
}

function ChallengesSection() {
  const challenges = [
    {
      title: "Getting from idea to MVP quickly",
      description: "Launch your product fast without compromising quality",
      icon: Calendar,
      solutions: [
        "Rapid prototyping",
        "Iterative development",
        "Continuous testing"
      ]
    },
    {
      title: "Building something investors want to fund",
      description: "Create a compelling product story that attracts investment",
      icon: FileCheck,
      solutions: [
        "Market research",
        "Competitor analysis",
        "Financial modeling"
      ]
    },
    {
      title: "Scaling without technical debt",
      description: "Build with future growth in mind from day one",
      icon: BarChart3,
      solutions: [
        "Scalable architecture",
        "Automated testing",
        "Continuous integration"
      ]
    },
  ]

  return (
    <section className="py-24">
      <div className="container max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold font-sans text-center mb-16 bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent">
          Common Challenges We Solve
        </h2>
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {challenges.map((challenge, index) => (
            <motion.div
              key={index}
              variants={item}
            >
              <Card className="bg-purple-900/10 border-purple-700/30 h-full transform-gpu transition-all duration-300 hover:shadow-xl hover:shadow-purple-900/20">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold font-sans text-purple-200 mb-4">
                    {challenge.title}
                  </h3>
                  <p className="text-purple-200/70 font-body mb-6">
                    {challenge.description}
                  </p>
                  <ul className="space-y-3">
                    {challenge.solutions.map((solution, i) => (
                      <li key={i} className="flex items-start space-x-3">
                        <CheckCircle2 className="w-5 h-5 text-purple-400 mt-1" />
                        <span className="text-purple-200/80 font-body">{solution}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function SolutionSection() {
  return (
    <section className="py-16">
      <div className="container max-w-[930px] mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Badge className="mb-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0">
            My Solution
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold font-sans mb-6 bg-gradient-to-r from-purple-400 to-pink-400 text-transparent bg-clip-text">
            Your Design Engineer Co-Founder
          </h2>
          <p className="text-xl text-purple-200 max-w-2xl mx-auto leading-relaxed font-body">
            I'll be your Design Engineer co-founder, handling everything from prototype to product-market fit. 
            You focus on the vision, I'll handle the creative execution.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

function ExpertiseSection() {
  const expertise = [
    {
      title: "Full-Stack Development",
      description: "Modern tech stack with scalable architecture",
    },
    {
      title: "Product Strategy & MVP Design",
      description: "User-centered design with rapid iteration",
    },
    {
      title: "Technical Architecture",
      description: "Scalable, maintainable infrastructure",
    },
    {
      title: "Startup Advising",
      description: "Strategic guidance for growth",
    },
  ]

  return (
    <section className="py-16">
      <div className="container max-w-[930px] mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {expertise.map((item, index) => (
            <motion.div
              key={index}
              variants={item}
            >
              <Card className="bg-purple-900/10 border-purple-700/30 transition-colors h-full flex flex-col">
                <div className="p-6">
                  <div className="bg-purple-900/30 p-2 rounded-full w-fit mb-4">
                    <Brain className="w-6 h-6 text-purple-400" />
                  </div>
                  <h3 className="text-xl font-semibold font-sans text-white mb-4">{item.title}</h3>
                  <p className="text-purple-200/80 font-body">{item.description}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function IdealForSection() {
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
    }
  };

  const tabs = [
    { id: 'product', label: 'Product Teams' },
    { id: 'design', label: 'Design Teams' },
    { id: 'development', label: 'Development' },
    { id: 'startup', label: 'Startups' }
  ];

  return (
    <motion.section
      variants={container}
      initial="hidden"
      animate="show"
      className="py-24 bg-gradient-to-b from-transparent to-purple-950/20"
    >
      <div className="container mx-auto px-4">
        <motion.h2 
          variants={item}
          className="text-4xl font-bold font-sans text-center mb-16 bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent"
        >
          Let's Find Where I Can Help You Best
        </motion.h2>

        <motion.nav 
          variants={item}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {tabs.map(tab => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-full transition-all duration-200 ${
                activeCategory === tab.id 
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
          className="max-w-4xl mx-auto"
        >
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-purple-50 mb-4">
              {categories[activeCategory].title}
            </h3>
            <p className="text-xl text-purple-100 mb-6">
              {categories[activeCategory].description}
            </p>
            <ul className="space-y-4">
              {categories[activeCategory].benefits.map((benefit, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start space-x-3"
                >
                  <CheckCircle2 className="w-6 h-6 text-purple-400 flex-shrink-0 mt-1" />
                  <span className="text-lg text-purple-100">{benefit}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}

function LeanStartupSection() {
  const timeline = [
    {
      title: "Week 1-4: Getting Your Product Out There",
      description: "First things first – let's build something people can use. Here's what we'll do:",
      steps: [
        "Figure out how to build it right (without overcomplicating things)",
        "Create the key features your users need",
        "Get your product live and working",
        "Set up tools to see how people use it",
        "Make quick fixes based on early feedback"
      ]
    },
    {
      title: "Week 5-8: Learning What Works",
      description: "Now that people are using your product, we'll get smart about it:",
      steps: [
        "Watch how people actually use your product",
        "Make sure everything's running smoothly",
        "Talk to users and gather feedback",
        "Start spotting patterns in the data",
        "Make improvements based on real use"
      ]
    },
    {
      title: "Week 9-12: Making It Even Better",
      description: "Time to take what we've learned and make it count:",
      steps: [
        "Understand what your users really want",
        "Make features work better",
        "Plan what to build next",
        "Figure out how to grow bigger"
      ]
    }
  ]

  const benefits = [
    "You'll get a working product quickly",
    "We learn from real users, not guesswork",
    "Changes are based on actual data",
    "We keep improving as we go",
    "Your product gets better every week"
  ]

  const results = [
    "Works the way users want it to",
    "Is built to grow with your business",
    "Has been tested in the real world",
    "Is ready for your next big step"
  ]

  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold font-sans text-center mb-16 bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent">
          How We'll Build Your Product Together
        </h2>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16"
        >
          {timeline.map((phase, index) => (
            <motion.div
              key={phase.title}
              variants={item}
            >
              <Card className="h-full bg-purple-900/10 border-purple-700/30">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold font-sans text-purple-200 mb-4">
                    {phase.title}
                  </h3>
                  <p className="text-purple-200/80 font-body mb-6">
                    {phase.description}
                  </p>
                  <ul className="space-y-3">
                    {phase.steps.map((step, i) => (
                      <li key={i} className="flex items-start space-x-3">
                        <CheckCircle2 className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                        <span className="text-purple-200/80 font-body">{step}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16"
        >
          <motion.div
            variants={item}
          >
            <Card className="h-full bg-purple-900/10 border-purple-700/30">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold font-sans text-purple-200 mb-4">
                  Why This Works
                </h3>
                <ul className="space-y-3">
                  {benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                      <span className="text-purple-200/80 font-body">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            variants={item}
          >
            <Card className="h-full bg-purple-900/10 border-purple-700/30">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold font-sans text-purple-200 mb-4">
                  The End Result?
                </h3>
                <p className="text-purple-200/80 font-body mb-6">
                  A product that:
                </p>
                <ul className="space-y-3">
                  {results.map((result, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                      <span className="text-purple-200/80 font-body">{result}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        <div className="text-center">
          <p className="text-xl text-purple-200/80 font-body mb-8">
            Want to see some examples of how this has worked for other products?
          </p>
          <Link to="/projects">
            <AnimatedButton
              text="View Projects"
              variant="purple"
              icon={<ArrowRight className="w-5 h-5" />}
              className="!w-64"
            />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default function StartupJourneyPage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <div className="bg-[#1a0033]">
      <header className="py-24">
        <div className="container max-w-6xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="mb-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0 px-4 py-2 text-lg font-sans">
              Startup Journey
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold font-sans bg-gradient-to-r from-purple-400 to-purple-200 text-transparent bg-clip-text mb-8">
              From Vision to Reality
            </h1>
            <p className="text-2xl text-purple-200/80 font-body max-w-3xl mx-auto leading-relaxed">
              We guide startups through their journey of growth, helping transform innovative ideas into successful businesses through strategic planning and execution.
            </p>
          </motion.div>
        </div>
      </header>

      <ChallengesSection />
      <SolutionSection />
      <ExpertiseSection />
      <LeanStartupSection />
      <ApproachSection />
      <IdealForSection />
      <StartupFAQSection />
      <CTASection onBookingClick={() => setIsBookingOpen(true)} />
    </div>
  );
}
