import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { AnimatedButton } from '@/components/ui/animated-button';
import { Badge } from '@/components/ui/badge';
import { 
  CheckCircle2, 
  MessageCircle, 
  Clock, 
  Users, 
  Zap, 
  Target, 
  BarChart3, 
  Rocket
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from "@/lib/utils";

const OutcomeAccelerator = () => {
  // State variables
  const [accelerationPoints, setAccelerationPoints] = useState(2); // Start at 4 weeks (2 acceleration points)
  const [includeDesign, setIncludeDesign] = useState(true);
  const [includeDevelopment, setIncludeDevelopment] = useState(false);

  // Business outcomes based on acceleration points
  const businessOutcomes = {
    1: [
      "Validated concept with user feedback",
      "Core user journey mapped and tested",
      "Key screens designed and prototyped"
    ],
    2: [
      "Complete user experience designed",
      "Interactive prototype for user testing",
      "Visual design system established",
      "Implementation roadmap"
    ],
    3: [
      "MVP ready for development",
      "Complete design system",
      "User testing insights documented",
      "Technical specifications"
    ],
    4: [
      "Production-ready designs",
      "Comprehensive component library",
      "Detailed implementation plan",
      "Scalability framework"
    ],
    5: [
      "Market-ready product design",
      "Growth optimization recommendations",
      "Analytics implementation plan",
      "Future roadmap prioritization"
    ],
    6: [
      "Full product experience designed",
      "Multi-platform design system",
      "Conversion optimization strategy",
      "Retention framework design"
    ],
    7: [
      "Enterprise-grade design system",
      "Cross-platform experience strategy",
      "Personalization framework",
      "Scalable design operations model"
    ],
    8: [
      "Complete product ecosystem design",
      "Brand-to-product experience alignment",
      "Multi-audience journey mapping",
      "Long-term growth strategy"
    ]
  };

  // Development outcomes if selected
  const developmentOutcomes = {
    1: [
      "Core functionality implemented",
      "Basic technical infrastructure"
    ],
    2: [
      "Working MVP with essential features",
      "Responsive implementation",
      "Basic API integration"
    ],
    3: [
      "Feature-complete implementation",
      "Performance optimization",
      "Third-party integrations"
    ],
    4: [
      "Production-ready application",
      "Comprehensive testing suite",
      "Deployment pipeline setup"
    ],
    5: [
      "Scalable architecture implementation",
      "Performance monitoring",
      "Security hardening"
    ],
    6: [
      "Multi-platform deployment",
      "Advanced feature implementation",
      "Automated testing framework"
    ],
    7: [
      "Enterprise integration capabilities",
      "High-performance optimization",
      "Scalable infrastructure"
    ],
    8: [
      "Full-scale production deployment",
      "Comprehensive monitoring system",
      "Continuous improvement framework"
    ]
  };

  // Calculate base price based on acceleration points
  const calculateBasePrice = (points: number) => {
    const baseAmount = 2800;
    if (points === 1) return baseAmount / 2; // 2 weeks
    if (points === 2) return baseAmount; // 4 weeks
    return points * 1500; // More than 4 weeks
  };

  const strategyFee = 0;
  const basePrice = calculateBasePrice(accelerationPoints);

  // Calculate total price based on services
  const calculateTotalPrice = () => {
    const base = basePrice + strategyFee;

    // Only Development
    if (!includeDesign && includeDevelopment) {
      return base;
    }

    // Design + Development
    if (includeDesign && includeDevelopment) {
      return base * 1.62; // 62% increase for adding development
    }

    // Design only or base strategy
    return base;
  };

  const totalPrice = calculateTotalPrice();

  // Get the service level based on acceleration points
  const getServiceLevel = () => {
    if (accelerationPoints <= 2) return "Rapid Launch";
    if (accelerationPoints <= 4) return "Growth Accelerator";
    return "Enterprise Scale";
  };

  // Get the ideal use case based on service level
  const getIdealUseCase = () => {
    const level = getServiceLevel();
    if (level === "Rapid Launch") return "Perfect for MVPs and startups";
    if (level === "Growth Accelerator") return "Ideal for scaling products";
    return "For enterprise-grade solutions";
  };

  // Custom green switch for the always-on Strategy option
  const GreenSwitch = React.forwardRef<HTMLButtonElement, React.ComponentProps<typeof Switch>>((props, ref) => (
    <Switch
      ref={ref}
      className={cn(
        "data-[state=checked]:bg-[#00ff00]",
        "data-[state=checked]:shadow-[0_0_15px_rgba(0,255,0,0.7)]",
        "data-[state=checked]:border-[#00ff00]",
        "[&_span]:data-[state=checked]:bg-white",
        "[&_span]:data-[state=unchecked]:bg-white",
        "transition-all duration-200",
        props.className
      )}
      {...props}
    />
  ));

  // Get current service tier details
  const tiers = {
    "Rapid Launch": {
      icon: Rocket,
      color: "text-purple-400",
      bgColor: "bg-purple-900/20",
      borderColor: "border-purple-700/30",
      accelerationPoints: "1-2",
      ideal: "Perfect for MVPs and startups",
      support: [
        "24hr Support Response",
        "Monthly Strategy Session",
        "3 Design Requests/acceleration point",
        "1 Development Request/acceleration point",
        "2 Revisions/request"
      ]
    },
    "Growth Accelerator": {
      icon: Zap,
      color: "text-purple-400",
      bgColor: "bg-purple-900/20",
      borderColor: "border-purple-700/30",
      accelerationPoints: "3-4",
      ideal: "Ideal for scaling products",
      support: [
        "12hr Support Response",
        "Bi-weekly Strategy Session",
        "6 Design Requests/acceleration point",
        "3 Development Requests/acceleration point",
        "4 Revisions/request"
      ]
    },
    "Enterprise Scale": {
      icon: BarChart3,
      color: "text-purple-400",
      bgColor: "bg-purple-900/20",
      borderColor: "border-purple-700/30",
      accelerationPoints: "5+",
      ideal: "For enterprise-grade solutions",
      support: [
        "6hr Support Response",
        "Weekly Strategy Session",
        "10 Design Requests/acceleration point",
        "5 Development Requests/acceleration point",
        "Unlimited Revisions"
      ]
    }
  };

  const currentService = tiers[getServiceLevel()];
  const Icon = currentService.icon;

  // Handle WhatsApp click to send message with selected options
  const handleWhatsAppClick = () => {
    const servicePlan = getServiceLevel();
    const accelerationPointInfo = `${accelerationPoints} acceleration points (${accelerationPoints * 2} assets/week)`;
    const services = ['Strategy'];
    if (includeDesign) services.push('Design');
    if (includeDevelopment) services.push('Development');
    const servicesText = `Value Streams: ${services.join(' + ')}`;
    const investment = `Investment: $${Math.round(totalPrice).toLocaleString()}/month`;

    const message = `Hi! I'm interested in the ${servicePlan} plan:%0A${accelerationPointInfo}%0A${servicesText}%0A${investment}`;
    window.open(`https://wa.me/46735989133?text=${message}`);
  };

  return (
    <Card className="w-full max-w-4xl bg-purple-900/20 border-purple-700/30">
      <CardHeader className="text-center pb-2">
        <CardTitle className="text-2xl md:text-3xl font-bold text-purple-200">Outcome Accelerator</CardTitle>
        <CardDescription className="text-base md:text-lg text-purple-200/70">
          Accelerate your business outcomes with measurable results
        </CardDescription>
      </CardHeader>
      <CardContent className="p-3 md:p-6">
        <div className="space-y-6">
          {/* Value Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-purple-900/30 rounded-xl p-4 border border-purple-700/30 text-center"
          >
            <p className="text-sm md:text-base text-purple-200/90 italic">
              "Our outcome-focused approach delivers tangible business results through strategic acceleration points. Each point represents a measurable step toward your business goals."
            </p>
          </motion.div>

          {/* Main Calculator */}
          <div className={`${currentService.bgColor} rounded-xl p-4 md:p-6 border ${currentService.borderColor}`}>
            <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="bg-purple-900/30 p-2 rounded-lg">
                  <Icon className="w-5 h-5 md:w-6 md:h-6 text-purple-400" />
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-purple-200">{getServiceLevel()}</h3>
                  <p className="text-sm md:text-base text-purple-200/70">{currentService.ideal}</p>
                </div>
              </div>
              <div className="w-full md:w-auto text-left md:text-right">
                <p className="text-3xl md:text-5xl font-bold text-purple-200 font-mono tracking-tight">
                  ${Math.round(totalPrice).toLocaleString()}
                </p>
                <p className="text-sm text-purple-200/70">per month</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="flex items-center justify-between p-3 md:p-4 rounded-lg bg-green-500/10 border border-green-400/30 shadow-[0_0_20px_rgba(34,197,94,0.3)]">
                  <div>
                    <label className="font-medium text-sm md:text-base text-purple-200/70">Strategy</label>
                  </div>
                  <GreenSwitch checked disabled />
                </div>

                <div className="flex items-center justify-between p-3 md:p-4 rounded-lg bg-purple-900/30">
                  <div>
                    <label className="font-medium text-sm md:text-base text-purple-200">Design</label>
                  </div>
                  <Switch
                    checked={includeDesign}
                    onCheckedChange={setIncludeDesign}
                  />
                </div>

                <div className="flex items-center justify-between p-3 md:p-4 rounded-lg bg-purple-900/30">
                  <div>
                    <label className="font-medium text-sm md:text-base text-purple-200">Development</label>
                  </div>
                  <Switch
                    checked={includeDevelopment}
                    onCheckedChange={setIncludeDevelopment}
                  />
                </div>
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between mb-2">
                  <label className="font-medium text-purple-200">Acceleration Points</label>
                  <Badge className="bg-purple-900/30 border border-purple-700/30">
                    {accelerationPoints} points = {accelerationPoints * 2} weeks
                  </Badge>
                </div>
                <Slider
                  value={[accelerationPoints]}
                  onValueChange={(value) => setAccelerationPoints(value[0])}
                  max={8}
                  min={1}
                  step={1}
                  defaultValue={[2]}
                  className="w-full"
                />
                <div className="flex justify-between mt-2 text-sm">
                  <span className="text-purple-200/70">Faster delivery</span>
                  <span className="text-purple-200/70">More comprehensive</span>
                </div>
              </div>
            </div>
          </div>

          {/* Business Outcomes Section */}
          <div className="bg-purple-900/20 rounded-xl p-4 md:p-6 border border-purple-700/30">
            <h4 className="text-lg md:text-xl font-semibold mb-4 text-purple-200">Business Outcomes You'll Achieve</h4>
            
            {includeDesign && (
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <Target className="w-5 h-5 text-purple-400" />
                  <h5 className="font-medium text-purple-200">Design Outcomes</h5>
                </div>
                <div className="grid gap-2 pl-7">
                  {businessOutcomes[accelerationPoints as keyof typeof businessOutcomes].map((outcome, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-purple-400 mt-1 flex-shrink-0" />
                      <span className="text-sm text-purple-200/80">{outcome}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {includeDevelopment && (
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Rocket className="w-5 h-5 text-purple-400" />
                  <h5 className="font-medium text-purple-200">Development Outcomes</h5>
                </div>
                <div className="grid gap-2 pl-7">
                  {developmentOutcomes[accelerationPoints as keyof typeof developmentOutcomes].map((outcome, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-purple-400 mt-1 flex-shrink-0" />
                      <span className="text-sm text-purple-200/80">{outcome}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            <div className="mt-8 flex justify-center">
              <AnimatedButton
                text="Accelerate Your Outcomes"
                variant="rainbow"
                onClick={handleWhatsAppClick}
                className="w-full md:w-auto"
                icon={<MessageCircle className="w-5 h-5" />}
              />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default OutcomeAccelerator;
