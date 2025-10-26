"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AnimatedButton } from "@/components/ui/animated-button"
import {
  ArrowRight,
  CheckCircle2,
  Rocket,
  Target,
  LineChart,
  Code,
  Layout,
  Gauge,
  Brain,
  BarChart3,
  Handshake,
  Users,
  Lightbulb,
  Compass,
  Flask,
  Zap,
  Shield,
  FileText,
  TrendingUp,
  Check
} from "lucide-react"
import { CTASection } from "@/components/CTASection"
import { IdealForSection } from "@/components/IdealForSection"
import { WhatFAQSection } from "@/components/WhatFAQSection"
import { Link } from "react-router-dom"
import CombinedCalculator from "@/components/CombinedCalculator"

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

function HeroSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 to-transparent"></div>
      <div className="container max-w-6xl mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className="text-6xl md:text-7xl font-bold font-sans mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 text-transparent bg-clip-text">
            Growth Partnership Packages
          </h1>
          <p className="text-xl md:text-2xl text-purple-200/80 max-w-3xl mx-auto leading-relaxed font-body">
            Your success path, made simple with clear, results-driven partnerships.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

function QuickGuideSection() {
  const benefits = [
    "Weekly check-ins and progress tracking",
    "Flexible month-to-month agreements",
    "Cancel anytime with 30-day notice",
    "Direct access to expertise and support"
  ]

  return (
    <section className="py-16 bg-purple-900/10">
      <div className="container max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Badge className="mb-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0">
            Quick Guide
          </Badge>
          <h2 className="text-3xl font-bold font-sans text-purple-200 mb-6">
            Everything You Need to Know
          </h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              variants={item}
            >
              <Card className="h-full bg-purple-900/10 border-purple-700/30">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                    <p className="text-purple-200/80 font-body">{benefit}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function ChallengesSection() {
  const challenges = [
    {
      title: "Speed to Market Without Compromise",
      description: "Getting your product to market quickly is crucial, but not at the expense of quality. I'll help you:",
      icon: Rocket,
      points: [
        "Launch your MVP in weeks, not months, through strategic feature prioritization",
        "Validate ideas through rapid prototyping and user testing",
        "Maintain development velocity while building on a solid foundation"
      ]
    },
    {
      title: "Building for Investment Success",
      description: "Create a product that not only works brilliantly but also attracts investment. My approach ensures:",
      icon: Target,
      points: [
        "A compelling technical story that resonates with investors",
        "Clear market validation through data-driven development",
        "Scalable architecture that supports ambitious growth plans"
      ]
    },
    {
      title: "Scaling with Confidence",
      description: "Growth shouldn't break what's working. I'll help you:",
      icon: LineChart,
      points: [
        "Build systems that scale seamlessly with your user base",
        "Implement automated testing and continuous integration from day one",
        "Make architectural decisions that support long-term success"
      ]
    }
  ]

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
            Your Challenges, My Expertise
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold font-sans mb-6 bg-gradient-to-r from-purple-400 to-pink-400 text-transparent bg-clip-text">
            Solving Your Biggest Challenges
          </h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {challenges.map((challenge, index) => (
            <motion.div
              key={index}
              variants={item}
            >
              <Card className="h-full bg-purple-900/10 border-purple-700/30">
                <CardContent className="p-8">
                  <div className="bg-purple-900/30 p-3 rounded-full w-fit mb-6">
                    <challenge.icon className="w-6 h-6 text-purple-400" />
                  </div>
                  <h3 className="text-2xl font-bold font-sans text-purple-200 mb-4">
                    {challenge.title}
                  </h3>
                  <p className="text-purple-200/70 mb-6 font-body">
                    {challenge.description}
                  </p>
                  <ul className="space-y-4">
                    {challenge.points.map((point, i) => (
                      <li key={i} className="flex items-start space-x-3">
                        <CheckCircle2 className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                        <span className="text-purple-200/80 font-body">{point}</span>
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

function ServicesSection() {
  const services = [
    {
      title: "Product Design",
      description: "User-centered design that solves real problems",
      icon: Layout,
      features: [
        "User Research & Testing",
        "UI/UX Design",
        "Design Systems",
        "Prototyping"
      ]
    },
    {
      title: "Development",
      description: "Modern tech stack with scalable architecture",
      icon: Code,
      features: [
        "Full-Stack Development",
        "React & TypeScript",
        "API Integration",
        "Cloud Infrastructure"
      ]
    },
    {
      title: "Strategy",
      description: "Data-driven decisions for sustainable growth",
      icon: Brain,
      features: [
        "Product Strategy",
        "Technical Planning",
        "Growth Roadmap",
        "Launch Strategy"
      ]
    }
  ]

  return (
    <section className="py-24">
      <div className="container max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0">
            What I Offer
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold font-sans mb-6 bg-gradient-to-r from-purple-400 to-pink-400 text-transparent bg-clip-text">
            End-to-End Product Development
          </h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={item}
            >
              <Card className="h-full bg-purple-900/10 border-purple-700/30">
                <CardContent className="p-8">
                  <div className="bg-purple-900/30 p-3 rounded-full w-fit mb-6">
                    <service.icon className="w-6 h-6 text-purple-400" />
                  </div>
                  <h3 className="text-2xl font-bold font-sans text-purple-200 mb-4">
                    {service.title}
                  </h3>
                  <p className="text-purple-200/70 mb-6 font-body">
                    {service.description}
                  </p>
                  <ul className="space-y-4">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start space-x-3">
                        <CheckCircle2 className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                        <span className="text-purple-200/80 font-body">{feature}</span>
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

function InvestmentOptionsSection() {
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
            Investment Options
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold font-sans mb-6 bg-gradient-to-r from-purple-400 to-pink-400 text-transparent bg-clip-text">
            Everything you need to succeed
          </h2>
          <p className="text-xl text-purple-200/80 font-body max-w-3xl mx-auto">
            Flexible engagement models designed to match your needs and scale with your growth.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <CombinedCalculator />
        </motion.div>
      </div>
    </section>
  )
}

function DevelopmentProcessSection() {
  const sprints = [
    {
      title: "Strategy Sprint",
      description: "Define vision and roadmap",
      icon: <Brain className="w-6 h-6 text-purple-400" />,
      features: [
        "Product strategy",
        "Technical architecture",
        "Development roadmap"
      ]
    },
    {
      title: "Build Sprint",
      description: "Rapid prototype to MVP",
      icon: <Code className="w-6 h-6 text-purple-400" />,
      features: [
        "Working MVP with core features",
        "Initial user feedback"
      ]
    },
    {
      title: "Growth Sprint",
      description: "Scale and optimize",
      icon: <BarChart3 className="w-6 h-6 text-purple-400" />,
      features: [
        "Optimized product",
        "Scalable infrastructure",
        "Growth metrics"
      ]
    }
  ]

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
            Rapid Development Process
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold font-sans mb-6 bg-gradient-to-r from-purple-400 to-pink-400 text-transparent bg-clip-text">
            From concept to launch in focused sprints
          </h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {sprints.map((sprint, index) => (
            <motion.div
              key={index}
              variants={item}
            >
              <Card className="h-full bg-purple-900/10 border-purple-700/30">
                <CardContent className="p-8">
                  <div className="bg-purple-900/30 p-3 rounded-full w-fit mb-6">
                    {sprint.icon}
                  </div>
                  <h3 className="text-2xl font-bold font-sans text-purple-200 mb-2">
                    {sprint.title}
                  </h3>
                  <p className="text-purple-200/70 mb-6 font-body">
                    {sprint.description}
                  </p>
                  <ul className="space-y-4">
                    {sprint.features.map((feature, i) => (
                      <li key={i} className="flex items-start space-x-3">
                        <CheckCircle2 className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                        <span className="text-purple-200/80 font-body">{feature}</span>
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

function ImpactSection() {
  const impacts = [
    {
      title: "A product that users genuinely love and actively use",
      icon: <Users className="w-6 h-6 text-purple-400" />
    },
    {
      title: "Architecture that supports exponential growth",
      icon: <BarChart3 className="w-6 h-6 text-purple-400" />
    },
    {
      title: "A solid foundation for future development",
      icon: <Layout className="w-6 h-6 text-purple-400" />
    }
  ]

  return (
    <section className="py-24">
      <div className="container max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0">
            The Impact
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold font-sans mb-6 bg-gradient-to-r from-purple-400 to-pink-400 text-transparent bg-clip-text">
            Building for Long-Term Success
          </h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {impacts.map((impact, index) => (
            <motion.div
              key={index}
              variants={item}
            >
              <Card className="h-full bg-purple-900/10 border-purple-700/30">
                <CardContent className="p-8">
                  <div className="bg-purple-900/30 p-3 rounded-full w-fit mb-6">
                    {impact.icon}
                  </div>
                  <h3 className="text-2xl font-bold font-sans text-purple-200">
                    {impact.title}
                  </h3>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function GuaranteeSection() {
  const steps = [
    {
      title: "Schedule a Free Strategy Session",
      description: "Let's discuss your goals and challenges",
      icon: <Users className="w-6 h-6 text-purple-400" />
    },
    {
      title: "Get Your Customized Growth Plan",
      description: "Receive a tailored roadmap for success",
      icon: <FileText className="w-6 h-6 text-purple-400" />
    },
    {
      title: "Start Seeing Results in 90 Days",
      description: "Experience measurable improvements",
      icon: <TrendingUp className="w-6 h-6 text-purple-400" />
    }
  ]

  return (
    <section className="py-24 bg-purple-900/10">
      <div className="container max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-purple-900/20 border border-purple-700/30 rounded-lg p-8 text-center mb-16"
        >
          <h3 className="text-2xl font-bold font-sans text-purple-200 mb-4">
            The Growth Partner Guarantee
          </h3>
          <p className="text-purple-200/80 font-body max-w-3xl mx-auto">
            Simple and straightforward: If you don't see measurable improvements in your key metrics within 90 days of following our process, we'll continue working together at no additional cost until you do.
          </p>
        </motion.div>

        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold font-sans text-purple-200 mb-4">
            Next Steps
          </h3>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              variants={item}
              className="flex"
            >
              <Card className="flex-1 bg-purple-900/20 border-purple-700/30">
                <CardContent className="p-8 text-center">
                  <div className="bg-purple-900/30 p-3 rounded-full w-fit mx-auto mb-6">
                    {step.icon}
                  </div>
                  <h4 className="text-xl font-bold font-sans text-purple-200 mb-2">
                    {step.title}
                  </h4>
                  <p className="text-purple-200/80 font-body">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <div className="flex justify-center">
            <Link to="/consulting">
              <AnimatedButton
                text="Start Your Journey"
                variant="rainbow"
                className="!w-64"
                icon={<ArrowRight className="w-5 h-5" />}
              />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function ProcessSection() {
  const steps = [
    {
      title: "Quick Start Process",
      icon: Rocket,
      features: [
        "30-minute discovery call",
        "Custom success plan creation",
        "Same-week kickoff",
        "Clear progress tracking"
      ]
    },
    {
      title: "Ongoing Support",
      icon: Shield,
      features: [
        "Weekly check-ins",
        "Regular progress updates",
        "Quick response times",
        "Flexible adjustments"
      ]
    },
    {
      title: "Measuring Success",
      icon: BarChart3,
      features: [
        "Clear success metrics",
        "Monthly progress reviews",
        "ROI tracking",
        "Growth monitoring"
      ]
    }
  ]

  return (
    <section className="py-24">
      <div className="container max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0">
            How We Work Together
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold font-sans mb-6 bg-gradient-to-r from-purple-400 to-pink-400 text-transparent bg-clip-text">
            A Process Built for Your Success
          </h2>
          <p className="text-xl text-purple-200/80 max-w-3xl mx-auto font-body">
            Simple, transparent, and effective collaboration from day one.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              variants={item}
            >
              <Card className="h-full bg-purple-900/10 border-purple-700/30">
                <CardContent className="p-8">
                  <div className="bg-purple-900/30 p-3 rounded-full w-fit mb-6">
                    <step.icon className="w-6 h-6 text-purple-400" />
                  </div>
                  <h3 className="text-2xl font-bold font-sans text-purple-200 mb-6">
                    {step.title}
                  </h3>
                  <ul className="space-y-4">
                    {step.features.map((feature, i) => (
                      <li key={i} className="flex items-start space-x-3">
                        <Check className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                        <span className="text-purple-200/80 font-body">{feature}</span>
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

function BundleCard({ title, price, description, features, benefits, icon: Icon }) {
  return (
    <Card className="h-full bg-purple-900/10 border-purple-700/30">
      <CardContent className="p-8">
        <div className="bg-purple-900/30 p-3 rounded-full w-fit mb-6">
          <Icon className="w-6 h-6 text-purple-400" />
        </div>
        <h3 className="text-2xl font-bold font-sans text-purple-200 mb-2">
          {title}
        </h3>
        <p className="text-purple-200/70 mb-4 font-body">
          {description}
        </p>
        <p className="text-3xl font-bold text-purple-200 mb-6">
          ${price}<span className="text-lg text-purple-400">/month</span>
        </p>

        <div className="mb-6">
          <h4 className="text-lg font-bold text-purple-200 mb-4">Includes:</h4>
          <ul className="space-y-4">
            {features.map((feature, index) => (
              <li key={index} className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                <span className="text-purple-200/80 font-body">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-8">
          <h4 className="text-lg font-bold text-purple-200 mb-4">Perfect for:</h4>
          <ul className="space-y-4">
            {benefits.map((benefit, index) => (
              <li key={index} className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                <span className="text-purple-200/80 font-body">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <Link to="/consulting" className="block">
          <AnimatedButton
            text="Get Started"
            variant="rainbow"
            className="w-full"
            icon={<ArrowRight className="w-5 h-5" />}
          />
        </Link>
      </CardContent>
    </Card>
  )
}

function GrowthBundlesSection() {
  const bundles = [
    {
      title: "Startup Launcher™",
      price: "4,800",
      description: "Everything you need to start strong",
      icon: Rocket,
      features: [
        "Business GPS™ Package included",
        "Brand Builder™ Package included",
        "2 bonus strategy sessions/month",
        "Priority support access",
        "Weekly progress tracking"
      ],
      benefits: [
        "New businesses getting started",
        "Product launches and MVPs",
        "Market expansion projects",
        "Early-stage startups"
      ]
    },
    {
      title: "Market Leader™",
      price: "6,200",
      description: "Comprehensive growth support",
      icon: Target,
      features: [
        "All core packages included",
        "Weekly strategy sessions",
        "Quarterly planning workshops",
        "VIP support access",
        "Custom growth metrics dashboard"
      ],
      benefits: [
        "Established businesses scaling up",
        "Companies seeking market dominance",
        "Complex growth initiatives",
        "Multi-product launches"
      ]
    }
  ]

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
            Growth Accelerator Bundles
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold font-sans mb-6 bg-gradient-to-r from-purple-400 to-pink-400 text-transparent bg-clip-text">
            Accelerate Your Success
          </h2>
          <p className="text-xl text-purple-200/80 max-w-3xl mx-auto font-body">
            Comprehensive bundles designed for businesses ready to make a bigger impact.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {bundles.map((bundle, index) => (
            <motion.div
              key={index}
              variants={item}
            >
              <BundleCard {...bundle} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function PackageCard({ title, price, description, features, icon: Icon, isPopular = false }) {
  return (
    <Card className={`h-full ${isPopular ? 'border-purple-500' : 'border-purple-700/30'} bg-purple-900/10 relative`}>
      {isPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0">
            Most Popular
          </Badge>
        </div>
      )}
      <CardContent className="p-8">
        <div className="bg-purple-900/30 p-3 rounded-full w-fit mb-6">
          <Icon className="w-6 h-6 text-purple-400" />
        </div>
        <h3 className="text-2xl font-bold font-sans text-purple-200 mb-2">
          {title}
        </h3>
        <p className="text-purple-200/70 mb-4 font-body">
          {description}
        </p>
        <p className="text-3xl font-bold text-purple-200 mb-6">
          ${price}<span className="text-lg text-purple-400">/month</span>
        </p>
        <ul className="space-y-4 mb-8">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start space-x-3">
              <Check className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
              <span className="text-purple-200/80 font-body">{feature}</span>
            </li>
          ))}
        </ul>
        <Link to="/consulting" className="block">
          <AnimatedButton
            text="Get Started"
            variant="rainbow"
            className="w-full"
            icon={<ArrowRight className="w-5 h-5" />}
          />
        </Link>
      </CardContent>
    </Card>
  )
}

function CorePackagesSection() {
  const packages = [
    {
      title: "Business GPS™ Package",
      price: "2,800",
      description: "Your path to clearer, faster decisions",
      icon: Compass,
      features: [
        "Weekly decision mapping sessions",
        "Priority action plans",
        "Growth opportunity spotting",
        "Quick-win implementation guides",
        "Monthly progress reviews"
      ]
    },
    {
      title: "Brand Builder™ Package",
      price: "3,200",
      description: "Make your brand work harder for you",
      icon: Target,
      isPopular: true,
      features: [
        "Brand strategy development",
        "Message clarity workshop",
        "Content planning calendar",
        "Monthly brand analytics",
        "Social media guidance"
      ]
    },
    {
      title: "Product Success™ Package",
      price: "3,800",
      description: "Turn your ideas into winning products",
      icon: Rocket,
      features: [
        "Product strategy sessions",
        "Customer feedback systems",
        "Feature prioritization guide",
        "Launch planning",
        "Success metrics tracking"
      ]
    }
  ]

  return (
    <section className="py-24">
      <div className="container max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0">
            Core Packages
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold font-sans mb-6 bg-gradient-to-r from-purple-400 to-pink-400 text-transparent bg-clip-text">
            Choose Your Growth Path
          </h2>
          <p className="text-xl text-purple-200/80 max-w-3xl mx-auto font-body">
            Flexible packages designed to match your needs and scale with your growth.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 relative pt-4"
        >
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              variants={item}
            >
              <PackageCard {...pkg} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function SuccessStoriesSection() {
  const stories = [
    {
      title: "Local Retail to National Brand",
      description: "From struggling with decisions to clear growth in 3 months",
      icon: TrendingUp,
      results: [
        "40% revenue increase",
        "Expanded to 3 new markets",
        "Clearer team direction",
        "Streamlined operations"
      ]
    },
    {
      title: "Service Business Transformation",
      description: "Finally got our brand and messaging right",
      icon: Target,
      results: [
        "Doubled client quality",
        "30% price increase",
        "Strong market position",
        "Clear differentiation"
      ]
    },
    {
      title: "Product Launch Success",
      description: "From idea to profitable product in 6 months",
      icon: Rocket,
      results: [
        "Successful market entry",
        "Strong customer feedback",
        "Clear scaling path",
        "Predictable growth"
      ]
    }
  ]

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
            Client Success Stories
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold font-sans mb-6 bg-gradient-to-r from-purple-400 to-pink-400 text-transparent bg-clip-text">
            Real Results, Real Growth
          </h2>
          <p className="text-xl text-purple-200/80 max-w-3xl mx-auto font-body">
            See how our partnerships have helped businesses achieve their goals.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {stories.map((story, index) => (
            <motion.div
              key={index}
              variants={item}
            >
              <Card className="h-full bg-purple-900/10 border-purple-700/30">
                <CardContent className="p-8">
                  <div className="bg-purple-900/30 p-3 rounded-full w-fit mb-6">
                    <story.icon className="w-6 h-6 text-purple-400" />
                  </div>
                  <h3 className="text-2xl font-bold font-sans text-purple-200 mb-2">
                    {story.title}
                  </h3>
                  <p className="text-purple-200/70 mb-6 font-body">
                    {story.description}
                  </p>
                  <ul className="space-y-4">
                    {story.results.map((result, i) => (
                      <li key={i} className="flex items-start space-x-3">
                        <Check className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                        <span className="text-purple-200/80 font-body">{result}</span>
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

function FinalCTASection() {
  const steps = [
    {
      title: "Schedule a Free Call",
      description: "30-minute discovery session, no pressure",
      icon: FileText
    },
    {
      title: "Get Your Custom Plan",
      description: "Tailored to your needs with clear pricing",
      icon: Target
    },
    {
      title: "See Quick Results",
      description: "Start achieving your goals from week one",
      icon: Rocket
    }
  ]

  return (
    <section className="py-24">
      <div className="container max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-sans mb-6 bg-gradient-to-r from-purple-400 to-pink-400 text-transparent bg-clip-text">
            Getting Started Is Easy
          </h2>
          <p className="text-xl text-purple-200/80 max-w-3xl mx-auto font-body">
            Take the first step towards accelerated growth today.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              variants={item}
            >
              <Card className="h-full bg-purple-900/10 border-purple-700/30">
                <CardContent className="p-8 text-center">
                  <div className="bg-purple-900/30 p-3 rounded-full w-fit mx-auto mb-6">
                    <step.icon className="w-6 h-6 text-purple-400" />
                  </div>
                  <h3 className="text-2xl font-bold font-sans text-purple-200 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-purple-200/70 font-body">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <Link to="/consulting">
            <AnimatedButton
              text="Schedule Your Free Discovery Call"
              variant="rainbow"
              className="!w-auto"
              icon={<ArrowRight className="w-5 h-5" />}
            />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

function PackagesPage() {
  return (
    <div className="bg-[#1a0033]">
      <HeroSection />
      <QuickGuideSection />
      <CorePackagesSection />
      <GrowthBundlesSection />
      <ProcessSection />
      <SuccessStoriesSection />
      <FinalCTASection />
    </div>
  )
}

export default PackagesPage
