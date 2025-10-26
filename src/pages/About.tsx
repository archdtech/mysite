import { motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { X, ArrowRight, Target, Brain, Rocket, Users, CheckCircle2, Wallet } from "lucide-react";
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { CTASection } from "@/components/CTASection";
import Typewriter from 'typewriter-effect';
import PortfolioIntro from "@/components/PortfolioIntro";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false)
  const sectionsRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = sectionsRef.current?.querySelectorAll('.feature-card');
      cards?.forEach((card, index) => {
        gsap.from(card, {
          opacity: 0,
          y: 30,
          duration: 0.8,
          delay: index * 0.2,
          scrollTrigger: {
            trigger: card,
            start: 'top 80%'
          }
        });
      });

      gsap.from(servicesRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        scrollTrigger: {
          trigger: servicesRef.current,
          start: 'top 80%'
        }
      });
    });

    return () => ctx.revert();
  }, []);

  const services = [
    {
      title: "Curiosity-Driven Development",
      icon: Brain,
      methodologies: [
        {
          name: "Product Architecture",
          description: "Building scalable and maintainable system architectures.",
          benefits: [
            "Future-proof systems",
            "Optimized performance",
            "Technical excellence"
          ]
        },
        {
          name: "Innovation Pipeline",
          description: "Implementing responsive and intuitive solutions.",
          benefits: [
            "Enhanced user experience",
            "Rapid iteration",
            "Continuous improvement"
          ]
        }
      ]
    },
    {
      title: "Strategic Advisory",
      icon: Target,
      methodologies: [
        {
          name: "Executive Consultation",
          description: "Personalized strategic guidance for senior leadership teams.",
          benefits: [
            "Data-driven decision frameworks",
            "Strategic roadmap creation",
            "Value chain optimization"
          ]
        },
        {
          name: "Implementation Strategy",
          description: "Guiding teams through successful execution of initiatives.",
          benefits: [
            "Team empowerment",
            "Efficient resource allocation",
            "Measurable outcomes"
          ]
        }
      ]
    },
    {
      title: "Innovation & Technology",
      icon: Rocket,
      methodologies: [
        {
          name: "Emerging Tech Integration",
          description: "Leveraging AI and automation for transformative solutions.",
          benefits: [
            "Competitive advantage",
            "Process automation",
            "Enhanced capabilities"
          ]
        },
        {
          name: "Scalability Planning",
          description: "Ensuring solutions grow seamlessly with market needs.",
          benefits: [
            "Market adaptability",
            "Growth readiness",
            "Resource optimization"
          ]
        }
      ]
    }
  ];

  const engagementModels = [
    {
      title: "Pricing Options",
      icon: Wallet,
      methodologies: [
        {
          name: "Flexible Engagement Models",
          description: "Tailored pricing structures to match your project needs.",
          benefits: [
            "Monthly retainer packages",
            "Performance-based pricing",
            "Strategic partnerships"
          ]
        }
      ]
    },
    {
      title: "Delivery Approach",
      icon: Users,
      methodologies: [
        {
          name: "Collaborative Execution",
          description: "Efficient and transparent project delivery process.",
          benefits: [
            "Remote collaboration",
            "Strategic working sessions",
            "Continuous support"
          ]
        }
      ]
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-gradient-to-b from-[#1a0033] to-[#2a0044]"
    >
      <div className="container max-w-[930px] mx-auto px-4">
        <section className="py-24">
          <PortfolioIntro />
        </section>
        {/* Hero Section */}
        

        {/* Introduction Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-12 mb-24"
        >  
          {/* Core Services */}
          <div ref={sectionsRef} className="grid grid-cols-1 gap-8 mb-24">
            {/* Full-width Curiosity-Driven Development */}
            <Card 
              className="feature-card bg-purple-900/10 border-purple-700/30 p-8 h-full transform-gpu transition-shadow duration-300 hover:shadow-xl hover:shadow-purple-900/20"
            >
              <div className="flex flex-col items-center text-center mb-8">
                <div className="card-icon bg-purple-900/30 p-4 rounded-full transform-gpu mb-4">
                  <Brain className="w-8 h-8 text-purple-400" />
                </div>
                <h3 className="text-2xl font-semibold font-sans text-white">
                  Curiosity-Driven Development
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="pb-6 last:pb-0">
                    <h4 className="text-lg font-medium font-sans text-purple-200 mb-3">
                      Product Architecture
                    </h4>
                    <p className="text-purple-200/70 mb-4 text-sm leading-relaxed font-body">
                      Creating robust, adaptable systems that evolve with your business needs and technological advances.
                    </p>
                    <ul className="space-y-2">
                      {[
                        "Future-ready infrastructure design",
                        "Performance-optimized systems",
                        "Scalable technical foundations"
                      ].map((benefit, j) => (
                        <li key={j} className="flex items-center text-sm text-purple-200/80 font-body">
                          <CheckCircle2 className="card-icon w-4 h-4 text-purple-400 mr-2 flex-shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="pb-6 last:pb-0">
                    <h4 className="text-lg font-medium font-sans text-purple-200 mb-3">
                      Innovation Pipeline
                    </h4>
                    <p className="text-purple-200/70 mb-4 text-sm leading-relaxed font-body">
                      Building intuitive solutions that adapt to user needs while driving continuous improvement.
                    </p>
                    <ul className="space-y-2">
                      {[
                        "User-centric design approach",
                        "Rapid prototyping & testing",
                        "Data-driven improvements"
                      ].map((benefit, j) => (
                        <li key={j} className="flex items-center text-sm text-purple-200/80 font-body">
                          <CheckCircle2 className="card-icon w-4 h-4 text-purple-400 mr-2 flex-shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Card>

            {/* Two-column grid for remaining services */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Strategic Advisory */}
              <Card 
                className="feature-card bg-purple-900/10 border-purple-700/30 p-8 h-full transform-gpu transition-shadow duration-300 hover:shadow-xl hover:shadow-purple-900/20"
              >
                <div className="flex flex-col items-center text-center mb-6">
                  <div className="card-icon bg-purple-900/30 p-4 rounded-full transform-gpu mb-4">
                    <Target className="w-8 h-8 text-purple-400" />
                  </div>
                  <h3 className="text-2xl font-semibold font-sans text-white">
                    Strategic Advisory
                  </h3>
                </div>
                <div className="space-y-6">
                  {services[1].methodologies.map((methodology, i) => (
                    <div key={i} className="pb-6 last:pb-0 border-b border-purple-700/30 last:border-0">
                      <h4 className="text-lg font-medium font-sans text-purple-200 mb-3">
                        {methodology.name}
                      </h4>
                      <p className="text-purple-200/70 mb-4 text-sm leading-relaxed font-body">
                        {methodology.description}
                      </p>
                      <ul className="space-y-2">
                        {methodology.benefits.map((benefit, j) => (
                          <li key={j} className="flex items-center text-sm text-purple-200/80 font-body">
                            <CheckCircle2 className="card-icon w-4 h-4 text-purple-400 mr-2 flex-shrink-0" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Innovation & Technology */}
              <Card 
                className="feature-card bg-purple-900/10 border-purple-700/30 p-8 h-full transform-gpu transition-shadow duration-300 hover:shadow-xl hover:shadow-purple-900/20"
              >
                <div className="flex flex-col items-center text-center mb-6">
                  <div className="card-icon bg-purple-900/30 p-4 rounded-full transform-gpu mb-4">
                    <Rocket className="w-8 h-8 text-purple-400" />
                  </div>
                  <h3 className="text-2xl font-semibold font-sans text-white">
                    Innovation & Technology
                  </h3>
                </div>
                <div className="space-y-6">
                  {services[2].methodologies.map((methodology, i) => (
                    <div key={i} className="pb-6 last:pb-0 border-b border-purple-700/30 last:border-0">
                      <h4 className="text-lg font-medium font-sans text-purple-200 mb-3">
                        {methodology.name}
                      </h4>
                      <p className="text-purple-200/70 mb-4 text-sm leading-relaxed font-body">
                        {methodology.description}
                      </p>
                      <ul className="space-y-2">
                        {methodology.benefits.map((benefit, j) => (
                          <li key={j} className="flex items-center text-sm text-purple-200/80 font-body">
                            <CheckCircle2 className="card-icon w-4 h-4 text-purple-400 mr-2 flex-shrink-0" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
          
        </motion.section>

        {/* Quote Section */}
        <div className="relative mb-24">
          <div className="absolute left-0 top-0 text-6xl text-purple-500/20">"</div>
          <div className="absolute right-0 bottom-0 text-6xl text-purple-500/20">"</div>
          <p className="text-2xl italic font-medium font-body text-center bg-gradient-to-r from-purple-400 via-pink-400 to-purple-200 bg-clip-text px-12 leading-relaxed">
            In the dance between people and their environment, echos of innovation emerge. We don't just design spaces or products—we orchestrate experiences.
          </p>
        </div>
        
        {/* Engagement Models */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {engagementModels.map((model, index) => (
            <Card 
              key={model.title}
              className="bg-purple-900/10 border-purple-700/30 p-8 h-full transform-gpu transition-shadow duration-300 hover:shadow-xl hover:shadow-purple-900/20"
            >
              <div className="flex flex-col items-center text-center mb-6">
                <div className="card-icon bg-purple-900/30 p-4 rounded-full transform-gpu mb-4">
                  <model.icon className="w-8 h-8 text-purple-400" />
                </div>
                <h3 className="text-2xl font-semibold font-sans text-white">
                  {model.title}
                </h3>
              </div>
              <div className="space-y-6">
                {model.methodologies.map((methodology, i) => (
                  <div key={i} className="pb-6 last:pb-0">
                    <h4 className="text-lg font-medium font-sans text-purple-200 mb-3">
                      {methodology.name}
                    </h4>
                    <p className="text-purple-200/70 mb-4 text-sm leading-relaxed font-body">
                      {methodology.description}
                    </p>
                    <ul className="space-y-2">
                      {methodology.benefits.map((benefit, j) => (
                        <li key={j} className="flex items-center text-sm text-purple-200/80 font-body">
                          <CheckCircle2 className="card-icon w-4 h-4 text-purple-400 mr-2 flex-shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>

        {/* Design Engineering Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-8 mb-24"
        >
          <div className="text-3xl md:text-5xl font-bold font-sans bg-gradient-to-r from-purple-400 to-purple-200 text-transparent bg-clip-text mb-8 min-h-[4rem] flex items-center justify-center">
            <Typewriter
              options={{
                strings: [
                  'Future Building',
                  'Design Engineering',
                  'Digital Orchestration',
                  'Impact Scaling'
                ],
                autoStart: true,
                loop: true,
                cursor: '|',
                delay: 85,
                deleteSpeed: 35,
                pauseFor: 2500,
                wrapperClassName: "inline-block",
              }}
            />
          </div>
          <p className="text-2xl text-purple-200/80 font-medium font-body max-w-2xl mx-auto leading-relaxed">
            Shaping Complexity into Actionable Frameworks
          </p>
        </motion.div>
      </div>

      {/* Call to Action */}
      <CTASection onBookingClick={() => setIsBookingModalOpen(true)} />
    </motion.div>
  )
}
