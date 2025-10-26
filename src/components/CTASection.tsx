import { motion } from "framer-motion";
import { AnimatedButton } from "./ui/animated-button";
import { ArrowRight } from "lucide-react";

interface CTASectionProps {
  onBookingClick: () => void;
}

export function CTASection({ onBookingClick }: CTASectionProps) {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#2a0052] via-[#1a0033] to-[#2a0052]" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="font-sans text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
            Ready to Build Something Amazing?
          </h2>
          <p className="font-body text-lg md:text-xl text-gray-300 mb-8">
            Let's collaborate to bring your vision to life. Schedule a call
            to discuss your project and explore how we can create
            exceptional digital experiences together.
          </p>
          <div className="flex justify-center">
            <AnimatedButton
              text="Schedule a Call"
              variant="blue"
              onClick={() => window.open('https://calendly.com/alaa-almallah/call', '_blank')}
              className="!w-64"
              icon={<ArrowRight className="w-5 h-5" />}
            />
          </div>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-500/10 via-transparent to-transparent transform rotate-12 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-tl from-blue-500/10 via-transparent to-transparent transform -rotate-12 blur-3xl" />
      </div>
    </section>
  );
}
