"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { content } from "@/data/content"
import { ArrowRight, Lightbulb, Target, Brain, Rocket } from "lucide-react"

const methodologySteps = [
  {
    title: "Build",
    description: "Rapidly develop and deploy your MVP with modern tech stack",
    icon: Rocket,
    timeline: "Weeks 1-4",
    outcomes: [
      "Technical architecture design",
      "Core feature development",
      "Initial deployment setup",
      "Basic analytics integration"
    ]
  },
  {
    title: "Measure",
    description: "Implement analytics and gather user feedback systematically",
    icon: Target,
    timeline: "Weeks 5-8",
    outcomes: [
      "User behavior tracking",
      "Performance monitoring",
      "Customer feedback loops",
      "Data-driven insights"
    ]
  },
  {
    title: "Learn",
    description: "Analyze data and iterate based on real user insights",
    icon: Brain,
    timeline: "Weeks 9-12",
    outcomes: [
      "User behavior analysis",
      "Feature optimization",
      "Product roadmap refinement",
      "Growth strategy planning"
    ]
  }
]

export function LeanStartupSection() {
  return (
    <section className="py-20 bg-[#1a0033]/50" aria-labelledby="lean-startup-title">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 bg-purple-600 text-white">Methodology</Badge>
          <h2 id="lean-startup-title" className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-200 text-transparent bg-clip-text">
            Lean Startup Methodology
          </h2>
          <p className="text-xl text-purple-200/80 max-w-2xl mx-auto leading-relaxed">
            A proven approach to rapidly validate ideas and build successful products through iterative development and continuous learning.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {methodologySteps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="bg-purple-900/10 border-purple-700/30 p-8 h-full transform-gpu transition-shadow duration-300 hover:shadow-xl hover:shadow-purple-900/20">
                <div className="flex flex-col items-center text-center mb-6">
                  <div className="card-icon bg-purple-900/30 p-4 rounded-full transform-gpu mb-4">
                    <step.icon className="w-8 h-8 text-purple-400" />
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-2">
                    {step.title}
                  </h3>
                  <Badge className="bg-purple-600/20 text-purple-200 mb-4">
                    {step.timeline}
                  </Badge>
                </div>
                <p className="text-purple-200/80 mb-6 text-center">
                  {step.description}
                </p>
                <ul className="space-y-3">
                  {step.outcomes.map((outcome, i) => (
                    <li key={i} className="flex items-center text-sm text-purple-200/80">
                      <ArrowRight className="w-4 h-4 text-purple-400 mr-2 flex-shrink-0" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}