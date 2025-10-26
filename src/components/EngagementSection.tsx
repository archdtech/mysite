import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { AnimatedButton } from "@/components/ui/animated-button";
import { ArrowRight, Layout, Palette, LineChart, Users, Brain, Megaphone, Bot, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    title: "Product Design & Strategy",
    description: "Crafting intuitive and innovative solutions that seamlessly integrate emerging technologies.",
    icon: Layout,
    idealFor: "Startups, product teams, and companies eager to embrace innovation-driven design.",
    features: [
      "User-friendly designs",
      "Strategic frameworks",
      "Web3 integration",
      "AI-powered solutions"
    ]
  },
  {
    title: "Brand Development",
    description: "Transform your vision into a compelling identity that resonates with your audience.",
    icon: Palette,
    idealFor: "Entrepreneurs, early-stage companies, and organizations undergoing rebranding.",
    features: [
      "Brand tone & voice",
      "Visual identity",
      "Messaging strategy",
      "Market presence"
    ]
  },
  {
    title: "Fractional Marketing Services",
    description: "Strategic support tailored to elevate your brand and drive growth.",
    icon: Megaphone,
    idealFor: "Growing businesses that require expert marketing without the commitment of a full-time team.",
    features: [
      "Content strategy",
      "Digital campaigns",
      "Lead generation",
      "Industry-specific solutions"
    ]
  },
  {
    title: "AI Training & Prompt Engineering",
    description: "Refining AI for accuracy and impact with multilingual prompt engineering expertise.",
    icon: Brain,
    idealFor: "Companies developing AI-driven products and solutions seeking enhanced accuracy and effectiveness.",
    features: [
      "Model training",
      "Prompt optimization",
      "Cultural nuance",
      "Dataset creation"
    ]
  }
];

export function EngagementSection() {
  return (
    <section className="py-20 bg-[#1a0033]/80">
      <div className="container max-w-[930px] mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white border-0">Services</Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 text-transparent bg-clip-text">
            How We Can Work Together
          </h2>
          <p className="text-xl text-purple-200 max-w-2xl mx-auto leading-relaxed font-body">
            From concept to execution, I offer comprehensive services to help you achieve your goals
            and turn your vision into reality.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <Card className="bg-purple-900/20 border-purple-700/20 p-6 h-full">
                <div className="relative">
                  <div className="relative">
                    <service.icon className="w-8 h-8 text-purple-400 mb-4" />
                    <h3 className="text-xl font-semibold text-white mb-2">
                      {service.title}
                    </h3>
                    <p className="text-gray-300 leading-relaxed mb-4 font-body">
                      {service.description}
                    </p>
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-semibold text-purple-400 mb-2">Ideal For</h4>
                        <p className="text-gray-300 text-sm font-body">
                          {service.idealFor}
                        </p>
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-purple-400 mb-2">Key Features</h4>
                        <ul className="grid grid-cols-2 gap-2 text-sm font-body">
                          {service.features.map((feature, i) => (
                            <li key={i} className="flex items-center text-gray-300">
                              <CheckCircle2 className="w-4 h-4 text-purple-400 mr-2" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}