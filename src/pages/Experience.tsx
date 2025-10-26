"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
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
import { AnimatedButton } from "@/components/ui/animated-button"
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
            Design + Dev
          </h1>
          <p className="text-xl md:text-2xl text-purple-200/80 max-w-3xl mx-auto leading-relaxed font-body">
            Building beautiful, scalable products with a focus on user experience and technical excellence.
          </p>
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

function AISection() {
  const features = [
    {
      title: "Discover Hidden Opportunities",
      features: [
        "Spot trends before they emerge",
        "Find patterns in complexity",
        "Turn insights into action"
      ],
      icon: Lightbulb
    },
    {
      title: "Create With Confidence",
      features: [
        "Test ideas rapidly",
        "Build on what works",
        "Focus on what matters"
      ],
      icon: Brain
    },
    {
      title: "Shape Tomorrow",
      features: [
        "Navigate change confidently",
        "Scale proven successes",
        "Stay ahead of shifts"
      ],
      icon: Compass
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
          <h2 className="text-4xl md:text-5xl font-bold font-sans mb-6 bg-gradient-to-r from-purple-400 to-pink-400 text-transparent bg-clip-text">
            Unlock Your Business Potential
          </h2>
          <p className="text-xl text-purple-200/80 max-w-3xl mx-auto font-body">
            See deeper. Move faster. Grow smarter.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={item}
            >
              <Card className="h-full bg-purple-900/10 border-purple-700/30">
                <CardContent className="p-8">
                  <div className="bg-purple-900/30 p-3 rounded-full w-fit mb-6">
                    <feature.icon className="w-6 h-6 text-purple-400" />
                  </div>
                  <h3 className="text-2xl font-bold font-sans text-purple-200 mb-6">
                    {feature.title}
                  </h3>
                  <ul className="space-y-4">
                    {feature.features.map((item, i) => (
                      <li key={i} className="flex items-start space-x-3">
                        <Check className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                        <span className="text-purple-200/80 font-body">{item}</span>
                      </li>
                    ))}
                  </ul>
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
          <div className="max-w-2xl mx-auto">
            <p className="text-purple-200/80 font-body mb-8">
              Transform how you see, decide, and grow.
            </p>
            <Link to="/ai">
              <AnimatedButton
                text="Start Exploring"
                variant="rainbow"
                className="!w-auto"
                icon={<ArrowRight className="w-5 h-5" />}
              />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function ExperiencePage() {
  return (
    <div className="bg-[#1a0033]">
      <HeroSection />
      <ChallengesSection />
      <ServicesSection />
      <DevelopmentProcessSection />
      <IdealForSection />
      <ImpactSection />
      <AISection />
      <InvestmentOptionsSection />
      <GuaranteeSection />
      <WhatFAQSection />
      <CTASection />
    </div>
  )
}

export default ExperiencePage
