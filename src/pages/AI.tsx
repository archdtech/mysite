import { AILeverageSection } from "@/components/AILeverageSection"
import { CTASection } from "@/components/CTASection"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Brain, Lightbulb, Rocket, Code, Palette, FileText, Search, Compass, Wrench, ArrowUpRight } from "lucide-react"

const aiCapabilities = [
  {
    title: "Design & Development Made Faster",
    description: "Speed up your project timeline with smart tools",
    icon: Code,
    features: [
      "AI helps designers work better in Figma",
      "Write code faster and with fewer bugs",
      "Make websites that work great for everyone",
      "Get designs to working products 40% faster"
    ]
  },
  {
    title: "Better Business Decisions",
    description: "Make choices with confidence using data",
    icon: Brain,
    features: [
      "See trends before they happen",
      "Plan better with AI insights",
      "Know where to focus your resources",
      "Make decisions twice as fast"
    ]
  },
  {
    title: "3D Design & Models",
    description: "Create better designs in less time",
    icon: Palette,
    features: [
      "Design buildings and spaces smarter",
      "Get documentation done automatically",
      "Test different options quickly",
      "Cut design time in half"
    ]
  },
  {
    title: "Custom AI Solutions",
    description: "AI that works for your specific needs",
    icon: FileText,
    features: [
      "Works in multiple languages",
      "Trains on your business data",
      "Understands your industry",
      "Fits with your current tools"
    ]
  }
]

const approachFeatures = [
  "Tools that fit your current workflow",
  "Solutions that help your business grow",
  "Continuous improvements based on your needs",
  "AI that's safe and reliable"
]

const AI = () => {
  return (
    <div className="min-h-screen bg-[#1a0033]">
      {/* Hero Section */}
      <section className="py-24">
        <div className="container max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <Badge className="mb-4 bg-purple-600 text-white">AI Solutions</Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Smart Design for Real People
            </h1>
            <p className="text-xl text-purple-200/80 max-w-3xl mx-auto leading-relaxed font-body">
              Making your business better with AI that's simple to use. We help you work smarter, 
              not harder, across your design, development, and planning needs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* AI Capabilities Section */}
      <section className="py-20 bg-[#1a0033]/50">
        <div className="container max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <Badge className="mb-4 bg-purple-600 text-white">What We Do</Badge>
            <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent">
              Simple ways we help your business grow with AI
            </h2>
            <p className="text-lg text-purple-200/80 max-w-2xl mx-auto font-body mb-12">
              Tools and solutions that make a real difference in your day-to-day work
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {aiCapabilities.map((capability, index) => (
              <motion.div
                key={capability.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="bg-purple-900/10 border-purple-700/30 p-6 h-full">
                  <div className="flex items-start mb-4">
                    <div className="bg-purple-900/30 p-2 rounded-full mr-4">
                      <capability.icon className="w-6 h-6 text-purple-300" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-purple-200 mb-2">
                        {capability.title}
                      </h3>
                      <p className="text-purple-200/80 leading-relaxed mb-4">
                        {capability.description}
                      </p>
                      <ul className="space-y-2">
                        {capability.features.map((feature, i) => (
                          <li key={i} className="flex items-center text-purple-200/80">
                            <span className="text-purple-400 mr-2">•</span>
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className="py-20 bg-[#1a0033]/60">
        <div className="container max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <Badge className="mb-4 bg-purple-600 text-white">How We Work</Badge>
            <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent">
              We make AI work for you
            </h2>
            <p className="text-lg text-purple-200/80 max-w-2xl mx-auto font-body mb-12">
              Our goal is to help your team do their best work
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {approachFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-center space-x-4"
              >
                <div className="bg-purple-900/30 p-2 rounded-full">
                  <Lightbulb className="w-5 h-5 text-purple-400" />
                </div>
                <p className="text-purple-200/80">{feature}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Value Proposition */}
      <section className="py-20 bg-[#1a0033]/40">
        <div className="container max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Card className="bg-purple-900/10 border-purple-700/30 p-12">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex-1">
                  <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    We make AI work for you
                  </h2>
                  <p className="text-xl text-purple-200/80 font-body">
                    Transform your business with practical AI solutions that deliver real results
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <div className="w-24 h-24 rounded-full bg-purple-900/30 text-purple-400 flex items-center justify-center">
                    <Brain className="w-12 h-12" />
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Implementation Process */}
      <section className="py-20 bg-[#1a0033]/60">
        <div className="container max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <Badge className="mb-4 bg-purple-600 text-white">Our Process</Badge>
            <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent">
              How we make it happen
            </h2>
            <p className="text-lg text-purple-200/80 max-w-2xl mx-auto font-body mb-12">
              A clear path to better results
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                icon: Search,
                title: "Discover",
                description: "We learn about your business"
              },
              {
                icon: Compass,
                title: "Plan",
                description: "We create a simple roadmap"
              },
              {
                icon: Wrench,
                title: "Build",
                description: "We set up tools that work for you"
              },
              {
                icon: ArrowUpRight,
                title: "Improve",
                description: "We keep making things better"
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="bg-purple-900/10 border-purple-700/30 p-6 h-full">
                  <div className="text-center">
                    <div className="w-12 h-12 rounded-full bg-purple-900/30 text-purple-400 flex items-center justify-center mx-auto mb-4">
                      <step.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-semibold text-purple-200 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-purple-200/80">
                      {step.description}
                    </p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-[#1a0033]/50">
        <div className="container max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <Badge className="mb-4 bg-purple-600 text-white">Real Results</Badge>
            <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent">
              Numbers that matter to your business
            </h2>
            <p className="text-lg text-purple-200/80 max-w-2xl mx-auto font-body mb-12">
              See the difference our solutions make
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                metric: "40%",
                label: "Faster from idea to finished product",
                description: "Get your projects done quicker with AI help"
              },
              {
                metric: "2x",
                label: "Faster decision making",
                description: "Make better choices with data-backed insights"
              },
              {
                metric: "50%",
                label: "Less time spent on design changes",
                description: "More time for creativity, less for repetitive tasks"
              }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="bg-purple-900/10 border-purple-700/30 p-6 h-full">
                  <div className="text-center">
                    <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                      {benefit.metric}
                    </div>
                    <h3 className="text-xl font-semibold text-purple-200 mb-2">
                      {benefit.label}
                    </h3>
                    <p className="text-purple-200/80">
                      {benefit.description}
                    </p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <CTASection onBookingClick={() => {}} />
    </div>
  )
}

export default AI
