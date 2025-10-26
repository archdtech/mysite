"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { AnimatedButton } from "@/components/ui/animated-button"
import {
  ArrowRight,
  CheckCircle2,
  Rocket,
  BarChart3,
  Target,
  Lightbulb,
  Users,
  Building2,
  Briefcase,
  Shield,
  ArrowUpRight
} from "lucide-react"
import { CTASection } from "@/components/CTASection"
import { Link } from 'react-router-dom';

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
    <section className="pt-32 pb-24">
      <div className="container max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl"
        >
          <Badge className="bg-purple-900/30 text-purple-300 mb-4">
            Business Consulting
          </Badge>
          <h1 className="font-sans text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
            Transform Your Business Vision into Results
          </h1>
          <p className="text-xl text-purple-200/80 font-body mb-8">
            Ready to accelerate your growth? Let's build something exceptional together.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

function GrowthJourneySection() {
  const months = [
    {
      title: "Month 1: Strategic Foundation",
      weeks: [
        "Week 1-2: Market analysis, competitive positioning, and growth strategy development",
        "Week 3-4: Quick-win implementation and initial system optimization"
      ],
      deliverables: "Strategic roadmap, market analysis report, prioritized action plan"
    },
    {
      title: "Month 2: Validation & Optimization",
      weeks: [
        "Week 5-6: Launch key initiatives and gather real-time market feedback",
        "Week 7-8: Data-driven refinements and performance optimization"
      ],
      deliverables: "Performance dashboard, optimization report, scaling strategy"
    },
    {
      title: "Month 3: Growth Acceleration",
      weeks: [
        "Week 9-10: Scale successful initiatives and optimize operations",
        "Week 11-12: Lock in market position and prepare next growth phase"
      ],
      deliverables: "Growth metrics report, scalability plan, future roadmap"
    }
  ]

  return (
    <section className="py-24">
      <div className="container max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold font-sans text-center mb-6 bg-gradient-to-r from-purple-800 to-purple-600 bg-clip-text text-transparent">
          Your 90-Day Growth Journey
        </h2>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
        >
          {months.map((month, index) => (
            <motion.div
              key={month.title}
              variants={item}
              className="flex"
            >
              <Card className="flex-1 bg-purple-50 border-purple-200">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold font-sans text-purple-900 mb-6">
                    {month.title}
                  </h3>
                  <ul className="space-y-4 mb-6">
                    {month.weeks.map((week, i) => (
                      <li key={i} className="flex items-start space-x-3">
                        <CheckCircle2 className="w-5 h-5 text-purple-600 mt-1 flex-shrink-0" />
                        <span className="text-purple-800 font-body">
                          {week}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-4 border-t border-purple-200">
                    <p className="text-purple-700 font-body">
                      <strong className="text-purple-900">Deliverables:</strong> {month.deliverables}
                    </p>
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

function ServicesSection() {
  const services = [
    {
      title: "Strategic Development",
      features: [
        "Customized growth strategy",
        "Market opportunity analysis",
        "Competitive positioning plan",
        "User experience optimization",
        "Data-driven decision frameworks"
      ],
      icon: <Lightbulb className="w-6 h-6 text-purple-400" />
    },
    {
      title: "Technical Excellence",
      features: [
        "Scalable system architecture",
        "Performance optimization",
        "Automated workflows",
        "Quality assurance protocols",
        "Security implementation"
      ],
      icon: <Building2 className="w-6 h-6 text-purple-400" />
    },
    {
      title: "Ongoing Support",
      features: [
        "Bi-weekly strategy sessions",
        "Performance monitoring",
        "Priority technical support",
        "Regular progress reports",
        "Growth optimization"
      ],
      icon: <Shield className="w-6 h-6 text-purple-400" />
    }
  ]

  return (
    <section className="py-24 bg-purple-900/5">
      <div className="container max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold font-sans text-center mb-6 bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent">
          What's Included
        </h2>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={item}
              className="flex"
            >
              <Card className="flex-1 bg-purple-900/10 border-purple-700/30 transform-gpu transition-all duration-300 hover:shadow-xl hover:shadow-purple-900/20">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="bg-purple-900/30 p-2 rounded-full">
                      {service.icon}
                    </div>
                    <h3 className="text-2xl font-bold font-sans text-purple-200">
                      {service.title}
                    </h3>
                  </div>
                  <ul className="space-y-4">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start space-x-3">
                        <CheckCircle2 className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                        <span className="text-purple-200/80 font-body">
                          {feature}
                        </span>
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

function InvestmentTiersSection() {
  const plans = [
    {
      title: "Enterprise Accelerator",
      price: "$8,000",
      period: "/month",
      description: "Ideal for enterprise companies requiring full-service digital transformation",
      features: [
        "24/7 Priority Support",
        "Custom Strategy Workshops",
        "Dedicated Tech Lead & Design Lead",
        "Weekly Reports",
        "Custom Integration",
        "Data-driven Growth Strategy",
        "Development and Documentation",
        "Unlimited Design Requests",
        "Unlimited Development Requests",
        "Unlimited Revisions"
      ],
      icon: <Rocket className="w-6 h-6 text-purple-400" />
    },
    {
      title: "Scale-Up Partner",
      price: "$6,000",
      period: "/month",
      description: "Perfect for fast-moving agencies and marketing teams ready to scale",
      features: [
        "12hr Support Response",
        "Bi-weekly Strategy Sessions",
        "Dedicated Designer & Developer",
        "Priority Implementation",
        "Advanced Analytics",
        "Unlimited Design Requests",
        "Unlimited Development Requests",
        "Unlimited Revisions"
      ],
      icon: <BarChart3 className="w-6 h-6 text-purple-400" />
    },
    {
      title: "Foundation",
      price: "$3,000",
      period: "/month",
      description: "Designed for startups and small teams building for growth",
      features: [
        "24hr Support Response",
        "Monthly Strategy Session",
        "Unlimited Design Requests",
        "Unlimited Development Requests",
        "Unlimited Revisions",
      ],
      icon: <Target className="w-6 h-6 text-purple-400" />
    }
  ]

  return (
    <section className="py-24">
      <div className="container max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold font-sans text-center mb-6 bg-gradient-to-r from-purple-800 to-purple-600 bg-clip-text text-transparent">
          Investment Options
        </h2>
        <p className="text-purple-800 font-body text-center max-w-2xl mx-auto mb-16">
          Choose the partnership level that best aligns with your growth goals and current stage
        </p>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.title}
              variants={item}
              className="flex"
            >
              <Card className="flex-1 bg-purple-50 border-purple-200 transform-gpu transition-all duration-300 hover:shadow-xl hover:shadow-purple-200">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="bg-purple-100 p-2 rounded-full">
                      {plan.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold font-sans text-purple-900">
                        {plan.title}
                      </h3>
                      <div className="flex items-baseline space-x-1">
                        <span className="text-2xl font-bold text-purple-700">{plan.price}</span>
                        <span className="text-purple-600">{plan.period}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-purple-700 font-body text-sm mb-6">
                    {plan.description}
                  </p>
                  <ul className="space-y-4">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start space-x-3">
                        <CheckCircle2 className="w-5 h-5 text-purple-600 mt-1 flex-shrink-0" />
                        <span className="text-purple-800 font-body">
                          {feature}
                        </span>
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

function TargetAudienceSection() {
  const audiences = {
    ideal: [
      "You're ready to break through growth plateaus",
      "You want data-driven decision making",
      "You're tired of reactive problem-solving",
      "You seek operational excellence",
      "You value strategic, long-term thinking"
    ],
    notFor: [
      "You're looking for overnight success",
      "You're unwilling to embrace change",
      "You prefer maintaining status quo",
      "You want quick fixes without strategy"
    ]
  }

  return (
    <section className="py-24 bg-purple-900/5">
      <div className="container max-w-6xl mx-auto px-4">
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-16"
        >
          <motion.div variants={item}>
            <Card className="h-full bg-purple-900/10 border-purple-700/30">
              <CardContent className="p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="bg-purple-900/30 p-2 rounded-full">
                    <CheckCircle2 className="w-6 h-6 text-purple-400" />
                  </div>
                  <h3 className="text-2xl font-bold font-sans text-purple-200">
                    Perfect For You If...
                  </h3>
                </div>
                <ul className="space-y-4">
                  {audiences.ideal.map((item, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                      <span className="text-purple-200/80 font-body">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={item}>
            <Card className="h-full bg-purple-900/10 border-purple-700/30">
              <CardContent className="p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="bg-purple-900/30 p-2 rounded-full">
                    <ArrowUpRight className="w-6 h-6 text-red-400" />
                  </div>
                  <h3 className="text-2xl font-bold font-sans text-purple-200">
                    Not a Fit If...
                  </h3>
                </div>
                <ul className="space-y-4">
                  {audiences.notFor.map((item, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <ArrowUpRight className="w-5 h-5 text-red-400 mt-1 flex-shrink-0" />
                      <span className="text-purple-200/80 font-body">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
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
      icon: <Briefcase className="w-6 h-6 text-purple-400" />
    },
    {
      title: "Start Seeing Results in 90 Days",
      description: "Experience measurable improvements",
      icon: <BarChart3 className="w-6 h-6 text-purple-400" />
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
          className="bg-purple-50 border border-purple-200 rounded-lg p-8 text-center mb-16"
        >
          <h3 className="text-2xl font-bold font-sans text-purple-900 mb-4">
            The Growth Partner Guarantee
          </h3>
          <p className="text-purple-800 font-body max-w-3xl mx-auto">
            Simple and straightforward: If you don't see measurable improvements in your key metrics within 90 days of following our process, we'll continue working together at no additional cost until you do.
          </p>
        </motion.div>

        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold font-sans text-purple-900 mb-4">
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
              <Card className="flex-1 bg-purple-50 border-purple-200">
                <CardContent className="p-8 text-center">
                  <div className="bg-purple-100 p-3 rounded-full w-fit mx-auto mb-6">
                    {step.icon}
                  </div>
                  <h4 className="text-xl font-bold font-sans text-purple-900 mb-2">
                    {step.title}
                  </h4>
                  <p className="text-purple-700 font-body">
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

export default function ConsultingServicesPage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <div className="bg-[#1a0033]">
      <HeroSection />
      <div className="bg-white text-purple-950">
        <GrowthJourneySection />
      </div>
      <ServicesSection />
      <div className="bg-white text-purple-950">
        <InvestmentTiersSection />
      </div>
      <TargetAudienceSection />
      <div className="bg-white text-purple-950">
        <GuaranteeSection />
      </div>
      <CTASection onBookingClick={() => setIsBookingOpen(true)} />
    </div>
  )
}
