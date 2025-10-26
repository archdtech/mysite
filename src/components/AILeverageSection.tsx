import { motion } from "framer-motion"
import { Card, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Lightbulb, Settings, Zap, Users } from "lucide-react"

export function AILeverageSection() {
  const features = [
    {
      title: "Strategy First",
      description: "Starting with comprehensive research and planning, we craft solutions that align with your business goals and market opportunities.",
      icon: <Lightbulb className="w-6 h-6 text-purple-300" />
    },
    {
      title: "Custom Development",
      description: "Delivering scalable, custom digital solutions built using modern technologies and best practices for your specific needs.",
      icon: <Settings className="w-6 h-6 text-purple-300" />
    },
    {
      title: "Rapid Delivery",
      description: "Two-week design sprints with clear deliverables and regular updates keep your project moving at optimal speed.",
      icon: <Zap className="w-6 h-6 text-purple-300" />
    },
    {
      title: "Full Support",
      description: "Direct access to expertise with response times as fast as 4 hours, ensuring you're never stuck waiting for answers.",
      icon: <Users className="w-6 h-6 text-purple-300" />
    }
  ];

  return (
    <section className="py-20 bg-[#1a0033]/50">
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
            How We Deliver Results
          </h2>
          <p className="text-lg text-purple-200/80 max-w-2xl mx-auto">
            A proven approach to turning your vision into reality
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="bg-purple-900/10 border-purple-700/30 hover:bg-purple-900/20 transition-colors h-full flex flex-col">
                <CardHeader className="flex-grow">
                  <div className="flex items-center mb-4">
                    <div className="bg-purple-900/30 p-2 rounded-full mr-4">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-purple-200">
                      {feature.title}
                    </h3>
                  </div>
                  <p className="text-purple-200/80 leading-relaxed">
                    {feature.description}
                  </p>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}