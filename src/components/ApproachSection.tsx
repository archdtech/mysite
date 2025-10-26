import { useLayoutEffect, useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { 
  Lightbulb, 
  LineChart, 
  Rocket, 
  Users, 
  Target, 
  Brain,
  CheckCircle2,
  ArrowRight
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const approaches = [
  {
    title: "Product Design & Strategy",
    icon: Lightbulb,
    description: "Creating intuitive products through data-driven design and market analysis",
    methodologies: [
      {
        name: "User-Centric Design",
        description: "Creating intuitive and engaging user experiences through iterative design processes.",
        benefits: [
          "Enhanced user satisfaction",
          "Increased user retention",
          "Improved product adoption"
        ]
      },
      {
        name: "Market Analysis",
        description: "Comprehensive market research to identify opportunities and validate product decisions.",
        benefits: [
          "Data-driven decision making",
          "Competitive advantage",
          "Market fit validation"
        ]
      }
    ]
  },
  {
    title: "Growth & Analytics",
    icon: LineChart,
    description: "Scaling products through performance optimization and data-driven strategies",
    methodologies: [
      {
        name: "Performance Optimization",
        description: "Continuous improvement through data analysis and performance metrics.",
        benefits: [
          "Increased conversion rates",
          "Optimized user flows",
          "Better ROI"
        ]
      },
      {
        name: "Growth Strategy",
        description: "Scalable growth tactics backed by analytics and market insights.",
        benefits: [
          "Sustainable growth",
          "Market expansion",
          "Revenue optimization"
        ]
      }
    ]
  },
  {
    title: "Technical Leadership",
    icon: Rocket,
    description: "Building scalable systems and high-performing technical teams",
    methodologies: [
      {
        name: "Architecture Design",
        description: "Scalable and maintainable technical architecture for long-term success.",
        benefits: [
          "Future-proof systems",
          "Reduced technical debt",
          "Improved scalability"
        ]
      },
      {
        name: "Team Leadership",
        description: "Building and leading high-performing technical teams.",
        benefits: [
          "Enhanced productivity",
          "Better collaboration",
          "Faster delivery"
        ]
      }
    ]
  },
  {
    title: "Startup Operations",
    icon: Target,
    description: "Optimizing processes and resources for maximum efficiency",
    methodologies: [
      {
        name: "Process Optimization",
        description: "Streamlining operations for maximum efficiency and productivity.",
        benefits: [
          "Reduced costs",
          "Improved efficiency",
          "Better resource allocation"
        ]
      },
      {
        name: "Resource Management",
        description: "Strategic allocation and management of resources for optimal results.",
        benefits: [
          "Cost optimization",
          "Efficient operations",
          "Sustainable growth"
        ]
      }
    ]
  }
];

export function ApproachSection() {
  return (
    <section className="py-20 bg-[#1a0033]/50">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 bg-purple-600 text-white">Our Approach</Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-200 text-transparent bg-clip-text">
            Strategic Approach
          </h2>
          <p className="text-xl text-purple-200/80 max-w-2xl mx-auto leading-relaxed">
            A comprehensive framework for building and scaling successful products through strategic planning and execution.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {approaches.map((approach, index) => (
            <motion.div
              key={approach.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="bg-purple-900/10 border-purple-700/30 p-8 h-full transform-gpu transition-shadow duration-300 hover:shadow-xl hover:shadow-purple-900/20">
                <div className="flex flex-col items-center text-center mb-6">
                  <div className="card-icon bg-purple-900/30 p-4 rounded-full transform-gpu mb-4">
                    <approach.icon className="w-8 h-8 text-purple-400" />
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-3">
                    {approach.title}
                  </h3>
                  <p className="text-purple-200/80 text-sm">
                    {approach.description}
                  </p>
                </div>

                <div className="space-y-6">
                  {approach.methodologies.map((methodology, i) => (
                    <div key={i} className="pb-6 last:pb-0">
                      <h4 className="text-lg font-medium text-purple-200 mb-3">
                        {methodology.name}
                      </h4>
                      <p className="text-purple-200/70 mb-4 text-sm leading-relaxed">
                        {methodology.description}
                      </p>
                      <ul className="space-y-2">
                        {methodology.benefits.map((benefit, j) => (
                          <li key={j} className="flex items-center text-sm text-purple-200/80">
                            <ArrowRight className="w-4 h-4 text-purple-400 mr-2 flex-shrink-0" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}