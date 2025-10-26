import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { AnimatedButton } from '@/components/ui/animated-button';
import { AlertCircle, CheckCircle2, Clock, Users, Zap, MessageCircle } from 'lucide-react';
import { cn } from "@/lib/utils";

const PricingCalculator = () => {
  const [sprints, setSprints] = useState(2); // Start at 4 weeks (2 sprints)
  const [includeDesign, setIncludeDesign] = useState(true);
  const [includeDevelopment, setIncludeDevelopment] = useState(false);

  const calculateBasePrice = (sprints: number) => {
    const baseAmount = 2800;
    if (sprints === 1) return baseAmount / 2; // 2 weeks
    if (sprints === 2) return baseAmount; // 4 weeks
    return sprints * 1500; // More than 4 weeks
  };

  const strategyFee = 0;
  const basePrice = calculateBasePrice(sprints);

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

  const tiers = {
    Basic: {
      icon: Clock,
      color: "text-purple-400",
      bgColor: "bg-purple-900/20",
      borderColor: "border-purple-700/30",
      sprints: "1-2",
      ideal: "Quick MVP projects",
      support: [
        "24hr Support Response",
        "Monthly Strategy Session",
        "3 Design Requests/sprint",
        "1 Development Request/sprint",
        "2 Revisions/request"
      ]
    },
    Growth: {
      icon: Zap,
      color: "text-purple-400",
      bgColor: "bg-purple-900/20",
      borderColor: "border-purple-700/30",
      sprints: "3-4",
      ideal: "Growing products",
      support: [
        "12hr Support Response",
        "Bi-weekly Strategy Session",
        "6 Design Requests/sprint",
        "3 Development Requests/sprint",
        "4 Revisions/request"
      ]
    },
    Enterprise: {
      icon: Users,
      color: "text-purple-400",
      bgColor: "bg-purple-900/20",
      borderColor: "border-purple-700/30",
      sprints: "5+",
      ideal: "Complex products",
      support: [
        "4hr Support Response",
        "Weekly Strategy Session",
        "Unlimited Design Requests",
        "Unlimited Development Requests",
        "Unlimited Revisions"
      ]
    }
  };

  const getServiceLevel = () => {
    if (sprints <= 2) return "Basic";
    if (sprints <= 4) return "Growth";
    return "Enterprise";
  };

  const currentService = tiers[getServiceLevel()];
  const Icon = currentService.icon;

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

  const handleWhatsAppClick = () => {
    const servicePlan = getServiceLevel();
    const sprintInfo = `${sprints} sprints (${sprints * 2} assets/week)`;
    const services = ['Strategy'];
    if (includeDesign) services.push('Design');
    if (includeDevelopment) services.push('Development');
    const servicesText = `Services: ${services.join(' + ')}`;
    const investment = `Investment: $${Math.round(totalPrice).toLocaleString()}/month`;

    const message = `Hi! I'm interested in the ${servicePlan} plan:%0A${sprintInfo}%0A${servicesText}%0A${investment}`;
    window.open(`https://wa.me/46735989133?text=${message}`);
  };

  return (
    <Card className="w-full max-w-4xl bg-purple-900/20 border-purple-700/30">
      <CardHeader className="text-center pb-2">
        <CardTitle className="text-2xl md:text-3xl font-bold text-purple-200">Design Sprint Calculator</CardTitle>
        <CardDescription className="text-base md:text-lg text-purple-200/70">Scale your design and development needs</CardDescription>
      </CardHeader>
      <CardContent className="p-3 md:p-6">
        <div className="space-y-6">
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
                    <p className="text-xs text-purple-200/70">Full-stack implementation</p>
                  </div>
                  <Switch
                    checked={includeDevelopment}
                    onCheckedChange={setIncludeDevelopment}
                  />
                </div>
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between mb-2">
                  <label className="font-medium text-purple-200">Sprints</label>
                  <span className={cn(
                    "text-sm font-medium px-2 py-1 rounded-full",
                    (!includeDesign && !includeDevelopment)
                      ? "text-purple-200/70" // Strategy style
                      : "bg-purple-900/30 border border-purple-700/30" // Other services style
                  )}>
                    {includeDesign && includeDevelopment 
                      ? "Design & Dev" 
                      : includeDesign 
                        ? "Design" 
                        : includeDevelopment 
                          ? "Development"
                          : "Strategy"}
                  </span>
                </div>
                <Slider
                  value={[sprints]}
                  onValueChange={(value) => setSprints(value[0])}
                  max={8}
                  min={1}
                  step={1}
                  defaultValue={[2]}
                  className="w-full"
                />
                <div className="flex justify-between mt-2 text-sm">
                  <span className="text-purple-200/70">{sprints * 2} assets/week</span>
                  <span className="text-purple-200/70">{sprints} sprints</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-purple-900/20 rounded-xl p-4 md:p-6 border border-purple-700/30">
            <h4 className="text-lg md:text-xl font-semibold mb-4 text-purple-200">Support & Deliverables</h4>
            <div className="grid gap-2">
              {currentService.support.map((item, i) => (
                <div key={i} className="flex items-center gap-2 md:gap-3 bg-purple-900/30 p-2 md:p-3 rounded-lg border border-purple-700/30">
                  <CheckCircle2 className="text-purple-400 w-4 h-4 md:w-5 md:h-5 shrink-0" />
                  <span className="text-sm md:text-base text-purple-200/80">{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 flex justify-center">
              <AnimatedButton
                text="Get Started"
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

export default PricingCalculator;
