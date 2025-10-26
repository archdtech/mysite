import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useState, useEffect } from 'react';

const testimonials = [
  {
    quote: "Alaa's technical expertise and innovative approach transformed our project. His ability to blend cutting-edge technology with practical solutions is remarkable.",
    role: "CEO"
  },
  {
    quote: "Working with Alaa was a game-changer. His deep understanding of both technical and business aspects helped us navigate complex challenges effectively.",
    role: "Founder"
  },
  {
    quote: "Exceptional talent in translating complex ideas into elegant solutions. Alaa's contributions were instrumental in our product's success.",
    role: "Product Director"
  },
  {
    quote: "A rare combination of technical brilliance and strategic thinking. Alaa consistently delivered solutions that exceeded our expectations.",
    role: "CTO"
  },
  {
    quote: "Alaa's expertise in AI and product development helped us achieve our goals faster than we thought possible. A true technical visionary.",
    role: "Innovation Lead"
  },
  {
    quote: "His ability to see both the big picture and technical details made him an invaluable partner in our digital transformation journey.",
    role: "CTO"
  }
];

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setIsAutoPlaying(false);
    setCurrentIndex((prevIndex) => {
      let nextIndex = prevIndex + newDirection;
      if (nextIndex < 0) nextIndex = testimonials.length - 1;
      if (nextIndex >= testimonials.length) nextIndex = 0;
      return nextIndex;
    });
  };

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

          <h2 className="text-3xl md:text-4xl font-bold mb-6 font-sans">
            What Founders Say
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto font-body">
            Hear from the innovators and leaders who've experienced the impact of our collaboration firsthand.
          </p>
        </motion.div>

        <div className="relative w-full max-w-4xl mx-auto">
          <div className="relative h-[200px] overflow-hidden">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 }
                }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={1}
                onDragEnd={(e, { offset, velocity }) => {
                  const swipe = swipePower(offset.x, velocity.x);
                  if (swipe < -swipeConfidenceThreshold) {
                    paginate(1);
                  } else if (swipe > swipeConfidenceThreshold) {
                    paginate(-1);
                  }
                }}
                className="absolute w-full h-full flex items-center justify-center px-4"
              >
                <div className="bg-purple-900/20 backdrop-blur-lg rounded-2xl p-8 border border-purple-500/20 w-full">
                  <p className="text-white text-lg md:text-xl italic text-center mb-4">
                    "{testimonials[currentIndex].quote}"
                  </p>
                  <div className="text-center">
                    <p className="text-gray-400 text-sm">
                      {testimonials[currentIndex].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <button
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 bg-purple-600/80 p-2 rounded-full shadow-lg text-white hover:bg-purple-600/90 transition-colors z-10"
            onClick={() => paginate(-1)}
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 bg-purple-600/80 p-2 rounded-full shadow-lg text-white hover:bg-purple-600/90 transition-colors z-10"
            onClick={() => paginate(1)}
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Dots navigation */}
          <div className="flex justify-center mt-6 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                  setIsAutoPlaying(false);
                }}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentIndex ? 'bg-purple-600' : 'bg-gray-600'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}