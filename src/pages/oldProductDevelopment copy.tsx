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
  XCircle, 
  Calendar, 
  FileText, 
  TrendingUp 
} from "lucide-react"
import { CTASection } from "@/components/CTASection"
import { useState } from "react"
import { AnimatedButton } from "@/components/ui/animated-button"
import { Link } from "react-router-dom"
import { StartupFAQSection } from "@/components/StartupFAQSection"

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
    <section className="relative py-24 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="container max-w-6xl mx-auto px-4 relative z-10"
      >
        <Badge className="mb-6 border-purple-700/30 bg-purple-900/10">
          Product Development & Growth
        </Badge>
        <h1 className="text-5xl md:text-6xl font-bold font-sans mb-6 bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent">
          Transform Your Business Vision into Results
        </h1>
        <p className="text-xl text-purple-200/80 font-body mb-8 max-w-3xl">
          Ready to accelerate your growth? Let's build something exceptional together.
        </p>
        <div className="flex flex-wrap gap-4">
          <AnimatedButton onClick={() => {}}>
            Schedule Strategy Session
            <ArrowRight className="w-4 h-4 ml-2" />
          </AnimatedButton>
        </div>
      </motion.div>
    </section>
  )
}

function ExpertiseSection() {
  const expertise = [
    {
      title: "Digital Orchestration",
      description: "Shaping complexity into actionable frameworks.",
      icon: <Brain className="w-6 h-6 text-purple-400" />
    },
    {
      title: "Curiosity-Driven Development",
      description: "Creating robust, adaptable systems that evolve with your business needs.",
      icon: <Code className="w-6 h-6 text-purple-400" />
    },
    {
      title: "Product Architecture",
      description: "Designing future-ready infrastructure, performance-optimized systems, and scalable technical foundations.",
      icon: <Layout className="w-6 h-6 text-purple-400" />
    },
    {
      title: "Innovation Pipeline",
      description: "Building intuitive solutions that adapt to user needs while driving continuous improvement.",
      icon: <Lightbulb className="w-6 h-6 text-purple-400" />
    },
    {
      title: "Strategic Advisory",
      description: "Providing personalized strategic guidance for senior leadership teams.",
      icon: <Users className="w-6 h-6 text-purple-400" />
    },
    {
      title: "Implementation Strategy",
      description: "Guiding teams through successful execution of initiatives.",
      icon: <Target className="w-6 h-6 text-purple-400" />
    },
    {
      title: "Innovation & Technology",
      description: "Leveraging AI and automation for transformative solutions.",
      icon: <Rocket className="w-6 h-6 text-purple-400" />
    },
    {
      title: "Scalability Planning",
      description: "Ensuring solutions grow seamlessly with market needs.",
      icon: <LineChart className="w-6 h-6 text-purple-400" />
    }
  ]

  return (
    <section className="py-24 bg-purple-900/5">
      <div className="container max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold font-sans text-center mb-6 bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent">
          My Expertise
        </h2>
        <p className="text-xl text-purple-200/80 font-body text-center mb-16 max-w-3xl mx-auto">
          I specialize in:
        </p>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {expertise.map((item, index) => (
            <motion.div
              key={item.title}
              variants={item}
              className="flex"
            >
              <Card className="flex-1 bg-purple-900/10 border-purple-700/30 transform-gpu transition-all duration-300 hover:shadow-xl hover:shadow-purple-900/20">
                <CardContent className="p-6">
                  <div className="bg-purple-900/30 p-2 rounded-full w-fit mb-4">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold font-sans text-purple-200 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-purple-200/80 font-body text-sm">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function SprintProcessSection() {
  const sprints = [
    {
      title: "Month 1: Strategic Foundation",
      description: "Building the foundation for sustainable growth",
      steps: [
        "Week 1-2: Market analysis, competitive positioning, and growth strategy development",
        "Week 3-4: Quick-win implementation and initial system optimization"
      ],
      deliverables: "Strategic roadmap, market analysis report, prioritized action plan",
      icon: <Target className="w-6 h-6 text-purple-400" />
    },
    {
      title: "Month 2: Validation & Optimization",
      description: "Testing and refining our approach",
      steps: [
        "Week 5-6: Launch key initiatives and gather real-time market feedback",
        "Week 7-8: Data-driven refinements and performance optimization"
      ],
      deliverables: "Performance dashboard, optimization report, scaling strategy",
      icon: <LineChart className="w-6 h-6 text-purple-400" />
    },
    {
      title: "Month 3: Growth Acceleration",
      description: "Scaling what works",
      steps: [
        "Week 9-10: Scale successful initiatives and optimize operations",
        "Week 11-12: Lock in market position and prepare next growth phase"
      ],
      deliverables: "Growth metrics report, scalability plan, future roadmap",
      icon: <Rocket className="w-6 h-6 text-purple-400" />
    }
  ]

  return (
    <section className="py-24">
      <div className="container max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold font-sans text-center mb-6 bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent">
          Your 90-Day Growth Journey
        </h2>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
        >
          {sprints.map((phase, index) => (
            <motion.div
              key={phase.title}
              variants={item}
              className="flex"
            >
              <Card className="flex-1 bg-purple-900/10 border-purple-700/30">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="bg-purple-900/30 p-2 rounded-full">
                      {phase.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold font-sans text-purple-200">
                        {phase.title}
                      </h3>
                      <p className="text-purple-200/60 font-body">
                        {phase.description}
                      </p>
                    </div>
                  </div>
                  <ul className="space-y-4 mb-6">
                    {phase.steps.map((step, i) => (
                      <li key={i} className="flex items-start space-x-3">
                        <CheckCircle2 className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                        <span className="text-purple-200/80 font-body">
                          {step}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-4 border-t border-purple-700/30">
                    <p className="font-semibold text-purple-300 mb-2">Deliverables:</p>
                    <p className="text-purple-200/80 font-body">
                      {phase.deliverables}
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

function ChallengesSection() {
  const challenges = [
    {
      title: "Speed to Market Without Compromise",
      description: "Getting your product to market quickly is crucial, but not at the expense of quality. We help you:",
      solutions: [
        "Launch your MVP in weeks, not months, through strategic feature prioritization",
        "Validate ideas through rapid prototyping and user testing",
        "Maintain development velocity while building on a solid foundation"
      ],
      icon: <Rocket className="w-6 h-6 text-purple-400" />
    },
    {
      title: "Building for Investment Success",
      description: "Create a product that not only works brilliantly but also attracts investment. Our approach ensures:",
      solutions: [
        "A compelling technical story that resonates with investors",
        "Clear market validation through data-driven development",
        "Scalable architecture that supports ambitious growth plans"
      ],
      icon: <Target className="w-6 h-6 text-purple-400" />
    },
    {
      title: "Scaling with Confidence",
      description: "Growth shouldn't break what's working. We help you:",
      solutions: [
        "Build systems that scale seamlessly with your user base",
        "Implement automated testing and continuous integration from day one",
        "Make architectural decisions that support long-term success"
      ],
      icon: <LineChart className="w-6 h-6 text-purple-400" />
    }
  ]

  return (
    <section className="py-24">
      <div className="container max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold font-sans text-center mb-16 bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent">
          Your Challenges, Our Expertise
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
                  <div className="bg-purple-900/30 p-2 rounded-full w-fit mb-4">
                    {challenge.icon}
                  </div>
                  <h3 className="text-2xl font-bold font-sans text-purple-200 mb-4">
                    {challenge.title}
                  </h3>
                  <p className="text-purple-200/80 font-body mb-6">
                    {challenge.description}
                  </p>
                  <ul className="space-y-3">
                    {challenge.solutions.map((solution, i) => (
                      <li key={i} className="flex items-start space-x-3">
                        <CheckCircle2 className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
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

function TechnicalPartnerSection() {
  const expertise = [
    {
      title: "Strategic Product Development",
      items: [
        "User-centered design methodology",
        "Rapid prototyping and iteration",
        "Continuous user feedback integration",
        "Data-driven feature prioritization"
      ],
      icon: <Brain className="w-6 h-6 text-purple-400" />
    },
    {
      title: "Technical Excellence",
      items: [
        "Modern, scalable architecture",
        "Full-stack development expertise",
        "AI/ML integration capabilities",
        "Performance optimization"
      ],
      icon: <Code className="w-6 h-6 text-purple-400" />
    },
    {
      title: "Growth-Focused Approach",
      items: [
        "Market analysis and validation",
        "User analytics implementation",
        "Scalability planning",
        "Technical debt prevention"
      ],
      icon: <BarChart3 className="w-6 h-6 text-purple-400" />
    }
  ]

  return (
    <section className="py-24">
      <div className="container max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold font-sans text-center mb-16 bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent">
          Your Technical Partner for Growth
        </h2>
        <p className="text-xl text-purple-200/80 font-body text-center mb-16 max-w-3xl mx-auto">
          As your dedicated technical partner, we bring expertise across the full product development lifecycle:
        </p>
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {expertise.map((area, index) => (
            <motion.div
              key={area.title}
              variants={item}
            >
              <Card className="h-full bg-purple-900/10 border-purple-700/30 transform-gpu transition-all duration-300 hover:shadow-xl hover:shadow-purple-900/20">
                <CardContent className="p-8">
                  <div className="bg-purple-900/30 p-2 rounded-full w-fit mb-4">
                    {area.icon}
                  </div>
                  <h3 className="text-2xl font-bold font-sans text-purple-200 mb-4">
                    {area.title}
                  </h3>
                  <ul className="space-y-3">
                    {area.items.map((item, i) => (
                      <li key={i} className="flex items-start space-x-3">
                        <CheckCircle2 className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                        <span className="text-purple-200/80 font-body">{item}</span>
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

function ProcessSection() {
  const timeline = [
    {
      title: "Weeks 1-4: Foundation & Launch",
      description: "We focus on getting your core product into users' hands:",
      steps: [
        "Strategic feature prioritization",
        "MVP development and deployment",
        "Analytics implementation",
        "Initial user feedback collection"
      ],
      icon: <Rocket className="w-6 h-6 text-purple-400" />
    },
    {
      title: "Weeks 5-8: Validation & Optimization",
      description: "We refine based on real-world usage:",
      steps: [
        "User behavior analysis",
        "Performance optimization",
        "Feature enhancement",
        "Data-driven improvements"
      ],
      icon: <Gauge className="w-6 h-6 text-purple-400" />
    },
    {
      title: "Weeks 9-12: Scale & Growth",
      description: "We prepare for significant growth:",
      steps: [
        "Scalability improvements",
        "Advanced feature development",
        "Growth strategy implementation",
        "Future roadmap planning"
      ],
      icon: <LineChart className="w-6 h-6 text-purple-400" />
    }
  ]

  const impact = [
    "A product that users genuinely love and actively use",
    "Architecture that supports exponential growth",
    "Clear metrics demonstrating market fit",
    "A solid foundation for future development"
  ]

  return (
    <section className="py-24">
      <div className="container max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold font-sans text-center mb-16 bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent">
          Our Proven Process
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
                  <div className="bg-purple-900/30 p-2 rounded-full w-fit mb-4">
                    {phase.icon}
                  </div>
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
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-purple-900/10 border border-purple-700/30 rounded-lg p-8"
        >
          <h3 className="text-2xl font-bold font-sans text-purple-200 mb-6 text-center">
            The Impact
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {impact.map((item, index) => (
              <div key={index} className="flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                <span className="text-purple-200/80 font-body">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function PartnershipSection() {
  const models = [
    {
      title: "Technical Co-Founder",
      description: "Full technical leadership and execution for early-stage startups",
      features: [
        "Complete technical strategy",
        "Architecture & development",
        "Team building & management",
        "Technical roadmap planning"
      ],
      icon: <Handshake className="w-6 h-6 text-purple-400" />
    },
    {
      title: "Product Development Partner",
      description: "End-to-end product development for growing companies",
      features: [
        "Full-stack development",
        "Product strategy",
        "User research & testing",
        "Iterative improvement"
      ],
      icon: <Users className="w-6 h-6 text-purple-400" />
    },
    {
      title: "Innovation Consultant",
      description: "Strategic technical guidance for established businesses",
      features: [
        "Technology assessment",
        "Innovation strategy",
        "Process optimization",
        "Digital transformation"
      ],
      icon: <Lightbulb className="w-6 h-6 text-purple-400" />
    }
  ]

  return (
    <section className="py-24 bg-purple-900/5">
      <div className="container max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold font-sans text-center mb-16 bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent">
          Partnership Models
        </h2>
        <p className="text-xl text-purple-200/80 font-body text-center mb-16 max-w-3xl mx-auto">
          Choose the partnership model that best fits your needs and stage:
        </p>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {models.map((model) => (
            <motion.div
              key={model.title}
              variants={item}
              className="flex"
            >
              <Card className="flex-1 bg-purple-900/10 border-purple-700/30 transform-gpu transition-all duration-300 hover:shadow-xl hover:shadow-purple-900/20">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="bg-purple-900/30 p-2 rounded-full">
                      {model.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold font-sans text-purple-200">
                        {model.title}
                      </h3>
                      <p className="text-purple-200/60 font-body">
                        {model.description}
                      </p>
                    </div>
                  </div>
                  <ul className="space-y-4">
                    {model.features.map((feature, i) => (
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

function FrameworkSection() {
  const principles = [
    {
      title: "User-Centric Design",
      description: "Every feature and decision is driven by deep user understanding",
      icon: <Users className="w-6 h-6 text-purple-400" />
    },
    {
      title: "Data-Driven Development",
      description: "Metrics and analytics guide our product decisions",
      icon: <BarChart3 className="w-6 h-6 text-purple-400" />
    },
    {
      title: "Rapid Iteration",
      description: "Fast feedback loops and continuous improvement",
      icon: <Rocket className="w-6 h-6 text-purple-400" />
    },
    {
      title: "Strategic Alignment",
      description: "Technical decisions support business objectives",
      icon: <Compass className="w-6 h-6 text-purple-400" />
    }
  ]

  return (
    <section className="py-24">
      <div className="container max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold font-sans text-center mb-16 bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent">
          Strategic Framework
        </h2>
        <p className="text-xl text-purple-200/80 font-body text-center mb-16 max-w-3xl mx-auto">
          Our framework ensures your product is built on a foundation of proven principles:
        </p>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16"
        >
          {principles.map((principle) => (
            <motion.div
              key={principle.title}
              variants={item}
            >
              <Card className="h-full bg-purple-900/10 border-purple-700/30 transform-gpu transition-all duration-300 hover:shadow-xl hover:shadow-purple-900/20">
                <CardContent className="p-8 flex items-start space-x-6">
                  <div className="bg-purple-900/30 p-2 rounded-full">
                    {principle.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold font-sans text-purple-200 mb-2">
                      {principle.title}
                    </h3>
                    <p className="text-purple-200/80 font-body">
                      {principle.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-purple-900/10 border border-purple-700/30 rounded-lg p-8 text-center"
        >
          <h3 className="text-2xl font-bold font-sans text-purple-200 mb-4">
            Ready to Build Something Amazing?
          </h3>
          <p className="text-purple-200/80 font-body mb-8 max-w-2xl mx-auto">
            Let's discuss how our strategic framework can help bring your product vision to life.
          </p>
          <AnimatedButton onClick={() => {}} className="mx-auto">
            Schedule a Strategy Session
            <ArrowRight className="w-4 h-4 ml-2" />
          </AnimatedButton>
        </motion.div>
      </div>
    </section>
  )
}

function PackageDetailsSection() {
  const deliverables = [
    {
      title: "Holistic Product Solutions",
      description: "Transforming Your Business Vision into Reality",
      features: [
        {
          subtitle: "Creating Robust, Adaptable Systems",
          items: [
            "Infrastructure that adapts to emerging technologies",
            "Foundation that scales seamlessly with growth",
            "Systems that remain competitive in changing landscapes"
          ]
        },
        {
          subtitle: "Performance-Optimized Systems",
          items: [
            "Systems optimized for maximum efficiency",
            "Minimal downtime and enhanced performance",
            "Consistently fast and reliable service"
          ]
        },
        {
          subtitle: "Scalable Technical Foundations",
          items: [
            "Solutions that grow naturally with your business",
            "Avoid costly rebuilds and system overhauls",
            "Future-ready technology stack"
          ]
        }
      ],
      icon: <Layout className="w-6 h-6 text-purple-400" />
    },
    {
      title: "Innovation Pipeline",
      description: "User-Centric Design Excellence",
      features: [
        {
          subtitle: "User-Centric Design Approach",
          items: [
            "Intuitive solutions adapting to user behavior",
            "Higher user satisfaction and engagement",
            "Products evolving based on real user needs"
          ]
        },
        {
          subtitle: "Rapid Prototyping & Testing",
          items: [
            "Iterative development with continuous testing",
            "Faster market entry with validated solutions",
            "Refinement through real-world usage data"
          ]
        },
        {
          subtitle: "Data-Driven Improvements",
          items: [
            "Comprehensive analytics implementation",
            "Decision-making based on user behavior",
            "Continuous improvement through insights"
          ]
        }
      ],
      icon: <Lightbulb className="w-6 h-6 text-purple-400" />
    },
    {
      title: "Strategic Advisory",
      description: "Executive Guidance & Optimization",
      features: [
        {
          subtitle: "Executive Consultation",
          items: [
            "Personalized strategic guidance",
            "Clear direction and decision frameworks",
            "Actionable insights for leadership"
          ]
        },
        {
          subtitle: "Value Chain Optimization",
          items: [
            "Enhanced operational workflow",
            "Improved efficiency and reduced costs",
            "Maximum resource impact allocation"
          ]
        },
        {
          subtitle: "Comprehensive Planning",
          items: [
            "Detailed product roadmap creation",
            "Market analysis and positioning",
            "Customer feedback integration"
          ]
        }
      ],
      icon: <Users className="w-6 h-6 text-purple-400" />
    },
    {
      title: "Implementation Strategy",
      description: "Execution Excellence",
      features: [
        {
          subtitle: "Team Empowerment",
          items: [
            "Guided project execution",
            "On-time, on-budget delivery",
            "Enhanced project management capabilities"
          ]
        },
        {
          subtitle: "Process Optimization",
          items: [
            "Streamlined workflows",
            "Automated routine tasks",
            "Increased productivity and accuracy"
          ]
        },
        {
          subtitle: "Quality Assurance",
          items: [
            "Comprehensive testing protocols",
            "Security and compliance implementation",
            "Performance benchmarking"
          ]
        }
      ],
      icon: <Target className="w-6 h-6 text-purple-400" />
    }
  ]

  return (
    <section className="py-24 bg-purple-900/5">
      <div className="container max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold font-sans mb-6 bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent">
            What You'll Get
          </h2>
          <p className="text-purple-200/80 font-body max-w-3xl mx-auto">
            When you partner with us, you'll receive a comprehensive solution designed to drive your business forward through every stage of product development and growth.
          </p>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 gap-8"
        >
          {deliverables.map((pkg, index) => (
            <motion.div
              key={pkg.title}
              variants={item}
              className="flex"
            >
              <Card className="flex-1 bg-purple-900/10 border-purple-700/30 transform-gpu transition-all duration-300 hover:shadow-xl hover:shadow-purple-900/20">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-4 mb-8">
                    <div className="bg-purple-900/30 p-3 rounded-full">
                      {pkg.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold font-sans text-purple-200">
                        {pkg.title}
                      </h3>
                      <p className="text-purple-200/60 font-body">
                        {pkg.description}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {pkg.features.map((feature, i) => (
                      <div key={i} className="space-y-4">
                        <h4 className="text-lg font-semibold text-purple-300">
                          {feature.subtitle}
                        </h4>
                        <ul className="space-y-3">
                          {feature.items.map((item, j) => (
                            <li key={j} className="flex items-start space-x-3">
                              <CheckCircle2 className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                              <span className="text-purple-200/80 font-body text-sm">
                                {item}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <Card className="bg-purple-900/10 border-purple-700/30">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold font-sans text-purple-200 mb-4">
                Measurable Benefits
              </h3>
              <ul className="space-y-3">
                {[
                  "Streamlined workflows and automated processes",
                  "Higher user satisfaction and engagement",
                  "Faster time-to-market and increased share",
                  "Improved ROI on technology investments",
                  "Clear performance metrics and predictable outcomes"
                ].map((benefit, i) => (
                  <li key={i} className="flex items-start space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                    <span className="text-purple-200/80 font-body text-sm">
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-purple-900/10 border-purple-700/30">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold font-sans text-purple-200 mb-4">
                Why Partner With Us
              </h3>
              <ul className="space-y-3">
                {[
                  "Proven track record of successful implementations",
                  "Comprehensive end-to-end solution delivery",
                  "Focus on measurable business outcomes",
                  "Continuous support and optimization",
                  "Future-ready technological solutions"
                ].map((reason, i) => (
                  <li key={i} className="flex items-start space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                    <span className="text-purple-200/80 font-body text-sm">
                      {reason}
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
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
                    <XCircle className="w-6 h-6 text-red-400" />
                  </div>
                  <h3 className="text-2xl font-bold font-sans text-purple-200">
                    Not a Fit If...
                  </h3>
                </div>
                <ul className="space-y-4">
                  {audiences.notFor.map((item, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <XCircle className="w-5 h-5 text-red-400 mt-1 flex-shrink-0" />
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
      icon: <FileText className="w-6 h-6 text-purple-400" />
    },
    {
      title: "Start Seeing Results in 90 Days",
      description: "Experience measurable improvements",
      icon: <TrendingUp className="w-6 h-6 text-purple-400" />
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
            <Link to="/consulting-form">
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
      icon: <Brain className="w-6 h-6 text-purple-400" />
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
      icon: <Code className="w-6 h-6 text-purple-400" />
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
      icon: <Handshake className="w-6 h-6 text-purple-400" />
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

function ProductDevelopmentPage() {
  return (
    <div>
      <HeroSection />
      <SolutionSection />
      <ExpertiseSection />
      <SprintProcessSection />
      <ChallengesSection />
      <TechnicalPartnerSection />
      <ProcessSection />
      <PartnershipSection />
      <FrameworkSection />
      <PackageDetailsSection />
      <InvestmentTiersSection />
      <TargetAudienceSection />
      <GuaranteeSection />
      <StartupFAQSection />
      <CTASection />
    </div>
  )
}

export default ProductDevelopmentPage
