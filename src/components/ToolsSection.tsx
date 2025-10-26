import { motion } from 'framer-motion'

const toolCategories = [
  {
    name: 'Product',
    tools: [
      { name: 'Airtable', icon: '/images/tools/airtable.svg' },
      { name: 'Jira', icon: '/images/tools/jira.svg' },
      { name: 'Slack', icon: '/images/tools/slack.svg' },
      { name: 'InVision', icon: '/images/tools/invision.svg' },
      { name: 'Analytics', icon: '/images/tools/analytics.svg' },
      { name: 'Hotjar', icon: '/images/tools/hotjar.svg' },
    ]
  },
  {
    name: 'Development',
    tools: [
      { name: 'React', icon: '/images/tools/reactjs.svg' },
      { name: 'HTML5', icon: '/images/tools/html5.svg' },
      { name: 'Tailwind CSS', icon: '/images/tools/tailwindcss.svg' },
      { name: 'WebFlow', icon: '/images/tools/WebFlow.svg' },
      { name: 'WordPress', icon: '/images/tools/wordpress.svg' },
      { name: 'Claude', icon: '/images/tools/Claude.svg' },
      { name: 'OpenAI', icon: '/images/tools/openai.svg' },
      { name: 'Python', icon: '/images/tools/python.svg' },
      { name: 'Docker', icon: '/images/tools/docker.svg' },
      { name: 'VS Code', icon: '/images/tools/vscode.svg' },
      { name: 'Three.js', icon: '/images/tools/threejs.svg' },
    ]
  },
  {
    name: 'UX & Design',
    tools: [
      { name: 'Illustrator', icon: '/images/tools/ai.svg' },
      { name: 'Figma', icon: '/images/tools/figma.svg' },
      { name: 'Canva', icon: '/images/tools/canva.svg' },
      { name: 'Ant Design', icon: '/images/tools/antd.svg' },
      { name: 'Capcut', icon: '/images/tools/Capcut.svg' },
      { name: 'DaVinci', icon: '/images/tools/DaVinci.svg' },
      { name: 'After Effects', icon: '/images/tools/ae.svg' },
    ]
  },
  {
    name: 'Architecture & Modeling',
    tools: [
      { name: 'Zbrush', icon: '/images/tools/Zbrush.svg' },
      { name: 'Blender', icon: '/images/tools/Blender.svg' },
      { name: 'Revit', icon: '/images/tools/Revit.svg' },
    ]
  }
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
}

export function ToolsSection() {
  return (
    <section className="py-20 bg-[#1a0033]/80">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.h2
            variants={item}
            className="text-3xl font-bold mb-3 text-white font-sans"
          >
            Tools & Technologies
          </motion.h2>
          <motion.p
            variants={item}
            className="text-lg text-gray-300 max-w-2xl mx-auto font-body"
          >
            We leverage cutting-edge tools and technologies to deliver exceptional results
          </motion.p>
        </motion.div>

        <div className="space-y-16">
          {toolCategories.map((category) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center"
            >
              <h3 className="text-2xl font-semibold mb-6 text-white font-sans">
                {category.name}
              </h3>
              <motion.div 
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="flex flex-wrap justify-center gap-6 max-w-6xl mx-auto"
              >
                {category.tools.map((tool) => (
                  <motion.div
                    key={tool.name}
                    variants={item}
                    className="group flex flex-col items-center w-[100px] sm:w-[120px] md:w-[140px]"
                  >
                    <div className="flex items-center justify-center h-12 w-12 mb-2 bg-purple-900/20 rounded-lg p-2 group-hover:bg-purple-900/40 transition-all duration-300">
                      <img
                        src={tool.icon}
                        alt={`${tool.name} icon`}
                        className="w-full h-full object-contain filter brightness-75 group-hover:brightness-100 transition-all duration-200"
                      />
                    </div>
                    <p className="text-sm text-center text-gray-400 group-hover:text-white transition-colors duration-200 font-body">
                      {tool.name}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
