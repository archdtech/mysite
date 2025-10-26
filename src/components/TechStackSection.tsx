import { motion } from "framer-motion"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { content } from "@/data/content"
import { Code, Figma, GitBranch, BarChart2, Brain, Users, Building2 } from 'lucide-react'

const icons = {
  Code,
  Figma,
  GitBranch,
  BarChart2,
  Brain,
  Users,
  Building2
}

export function TechStackSection() {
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
          <Badge className="mb-4 bg-purple-600 text-white">Tech Stack</Badge>
          <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent">
            Modern Technology Stack
          </h2>
          <p className="text-lg text-purple-200/80 max-w-2xl mx-auto">
            Leveraging the latest technologies to build scalable, performant, and future-proof applications
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {content.techStack.map((tech, index) => {
            const IconComponent = icons[tech.icon as keyof typeof icons]
            return (
              <motion.div
                key={tech.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="bg-purple-900/10 border-purple-700/30 hover:bg-purple-900/20 transition-colors h-full flex flex-col">
                  <CardHeader className="flex-grow">
                    <div className="flex items-center mb-4">
                      <div className="bg-purple-900/30 p-2 rounded-full mr-4">
                        <IconComponent className="w-6 h-6 text-purple-300" />
                      </div>
                      <h3 className="text-xl font-semibold text-purple-200">
                        {tech.title}
                      </h3>
                    </div>
                    <ul className="space-y-2">
                      {tech.skills.map((skill, skillIndex) => (
                        <li key={skillIndex} className="flex items-start text-purple-200/80">
                          <span className="text-purple-400 mr-2">•</span>
                          <span className="text-base leading-relaxed">{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </CardHeader>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}