import React, { useState, forwardRef, ComponentProps } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { AnimatedButton } from '@/components/ui/animated-button';
import { Badge } from '@/components/ui/badge';
import {
  CheckCircle2,
  MessageCircle,
  Brain,
  Layers,
  Target,
  BarChart3,
  Layout,
  Code,
  Zap,
  Lightbulb
} from 'lucide-react';
import { cn } from "@/lib/utils";

const CorePlusCalculator = () => {
  // Level 1 - Core Modules (Strategy is always included)
  const [includeDesign, setIncludeDesign] = useState(true); // Start with Design selected
  const [includeDevelopment, setIncludeDevelopment] = useState(false);
  const [includeContent, setIncludeContent] = useState(false);

  // Level 2 - Growth Modules
  const [includeAI, setIncludeAI] = useState(false);
  const [includeMarketing, setIncludeMarketing] = useState(false);
  const [includePlatform, setIncludePlatform] = useState(false);
  const [includeProductMgmt, setIncludeProductMgmt] = useState(false);

  // Billing options
  const [isAnnualBilling, setIsAnnualBilling] = useState(false);

  // Pricing constants
  // Level 1 - Core Modules
  const FOUNDATION_PRICE = 1000; // Always included (renamed from Strategy)
  const DESIGN_PRICE = 1000;
  const DEVELOPMENT_PRICE = 1500;
  const CONTENT_PRICE = 800;

  // Level 2 - Growth Modules
  const AI_PRICE = 1200; // Increased from 1000
  const MARKETING_PRICE = 900; // Decreased from 1000
  const PLATFORM_PRICE = 1500; // Increased from 1000 (renamed from System/Program Dev)
  const PRODUCT_STRATEGY_PRICE = 1000; // Renamed from Product Management

  // Discount thresholds and percentages
  const CORE_DISCOUNT_THRESHOLD = 3; // 3 or more core modules
  const CORE_DISCOUNT_PERCENTAGE = 0.2; // 20% discount

  const GROWTH_DISCOUNT_THRESHOLD = 2; // 2 or more growth modules
  const GROWTH_DISCOUNT_PERCENTAGE = 0.1; // 10% discount

  const FULL_STACK_DISCOUNT_PERCENTAGE = 0.15; // 15% discount on everything if all modules selected

  const ANNUAL_DISCOUNT_PERCENTAGE = 0.15; // 15% discount for annual billing

  // Calculate the number of core modules selected (excluding Strategy)
  const getCoreModulesCount = () => {
    let count = 0;
    if (includeDesign) count++;
    if (includeDevelopment) count++;
    if (includeContent) count++;
    return count;
  };

  // Calculate the number of growth modules selected
  const getGrowthModulesCount = () => {
    let count = 0;
    if (includeAI) count++;
    if (includeMarketing) count++;
    if (includePlatform) count++;
    if (includeProductMgmt) count++;
    return count;
  };

  // Calculate the price of core modules
  const calculateCoreModulesPrice = () => {
    let price = 0;
    if (includeDesign) price += DESIGN_PRICE;
    if (includeDevelopment) price += DEVELOPMENT_PRICE;
    if (includeContent) price += CONTENT_PRICE;
    return price;
  };

  // Calculate the price of growth modules
  const calculateGrowthModulesPrice = () => {
    let price = 0;
    if (includeAI) price += AI_PRICE;
    if (includeMarketing) price += MARKETING_PRICE;
    if (includePlatform) price += PLATFORM_PRICE;
    if (includeProductMgmt) price += PRODUCT_STRATEGY_PRICE;
    return price;
  };

  // Calculate total price based on services with tiered discounts
  const calculateTotalPrice = () => {
    const coreModulesPrice = calculateCoreModulesPrice();
    const growthModulesPrice = calculateGrowthModulesPrice();
    const totalModulesCount = getCoreModulesCount() + getGrowthModulesCount();
    const isFullStack = totalModulesCount === 7; // All modules selected (4 core + 3 growth)

    let finalPrice = FOUNDATION_PRICE;
    let coreDiscount = 0;
    let growthDiscount = 0;
    let fullStackDiscount = 0;

    // Apply Core discount (20% if 3+ core modules)
    if (getCoreModulesCount() >= CORE_DISCOUNT_THRESHOLD) {
      coreDiscount = coreModulesPrice * CORE_DISCOUNT_PERCENTAGE;
    }

    // Apply Growth discount (10% if 2+ growth modules)
    if (getGrowthModulesCount() >= GROWTH_DISCOUNT_THRESHOLD) {
      growthDiscount = growthModulesPrice * GROWTH_DISCOUNT_PERCENTAGE;
    }

    // Apply Full Stack discount (15% on everything if all modules selected)
    // This replaces the individual discounts if it's better
    if (isFullStack) {
      const potentialFullStackDiscount = (coreModulesPrice + growthModulesPrice) * FULL_STACK_DISCOUNT_PERCENTAGE;
      // Use the better discount (either individual discounts or full stack discount)
      if (potentialFullStackDiscount > (coreDiscount + growthDiscount)) {
        fullStackDiscount = potentialFullStackDiscount;
        coreDiscount = 0;
        growthDiscount = 0;
      }
    }

    // Calculate final price
    finalPrice += coreModulesPrice - coreDiscount;
    finalPrice += growthModulesPrice - growthDiscount - fullStackDiscount;

    // Apply annual discount if annual billing is selected
    if (isAnnualBilling) {
      // Annual discount is applied after all other discounts
      const annualDiscount = finalPrice * ANNUAL_DISCOUNT_PERCENTAGE;
      finalPrice -= annualDiscount;
    }

    return finalPrice;
  };

  // Calculate annual price (monthly price × 12 with annual discount)
  const calculateAnnualPrice = () => {
    // First calculate the monthly price with all applicable discounts
    const monthlyPrice = calculateTotalPrice();

    // Then multiply by 12 to get the annual price
    return monthlyPrice * 12;
  };

  const coreModulesCount = getCoreModulesCount();
  const growthModulesCount = getGrowthModulesCount();
  const coreModulesPrice = calculateCoreModulesPrice();
  const growthModulesPrice = calculateGrowthModulesPrice();
  const totalPrice = calculateTotalPrice();
  // Calculate total discounts for display
  const coreDiscount = coreModulesCount >= CORE_DISCOUNT_THRESHOLD ? coreModulesPrice * CORE_DISCOUNT_PERCENTAGE : 0;
  const growthDiscount = growthModulesCount >= GROWTH_DISCOUNT_THRESHOLD ? calculateGrowthModulesPrice() * GROWTH_DISCOUNT_PERCENTAGE : 0;
  const isFullStack = (coreModulesCount + growthModulesCount) === 7;
  const fullStackDiscount = isFullStack ? (coreModulesPrice + calculateGrowthModulesPrice()) * FULL_STACK_DISCOUNT_PERCENTAGE : 0;

  // Determine which discount to display (use the highest one)
  let totalDiscount = coreDiscount + growthDiscount;
  if (isFullStack && fullStackDiscount > totalDiscount) {
    totalDiscount = fullStackDiscount;
  }

  // Dependencies for modules
  const dependencies = {
    "AI & Automation": ["Development"],
    "Platform Development": ["Development"]
  };

  // Check if a module can be enabled based on dependencies
  const canEnableModule = (module: string): boolean => {
    if (module in dependencies) {
      const requiredModules = dependencies[module as keyof typeof dependencies];
      // Check if all required modules are enabled
      if (module === "AI & Automation" && !includeDevelopment) return false;
      if (module === "Platform Development" && !includeDevelopment) return false;
    }
    return true;
  };

  // Get the service level based on number of core modules
  const getServiceLevel = () => {
    const coreCount = getCoreModulesCount();
    const growthCount = getGrowthModulesCount();
    const totalModules = coreCount + growthCount;

    if (totalModules <= 1) return "Core";
    if (totalModules === 2) return "Core+";
    if (totalModules === 3) return "Core++";
    return "Core+++";
  };

  // Get selected services as an array
  const getSelectedServices = () => {
    const services = ['Foundation (Strategy & Oversight)']; // Always included
    if (includeDesign) services.push('Design');
    if (includeDevelopment) services.push('Development');
    if (includeContent) services.push('Content');
    if (includeAI) services.push('AI & Automation');
    if (includeMarketing) services.push('Marketing Management');
    if (includePlatform) services.push('Platform Development');
    if (includeProductMgmt) services.push('Product Strategy');
    return services;
  };

  // Custom green switch for the always-on Strategy option
  const GreenSwitch = forwardRef<HTMLButtonElement, ComponentProps<typeof Switch>>((props, ref) => (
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

  // Handle WhatsApp click to send message with selected options
  const handleWhatsAppClick = () => {
    const servicePlan = getServiceLevel();
    const services = getSelectedServices();
    const servicesText = `Selected Services: ${services.join(' + ')}`;

    // Pricing information
    const monthlyPrice = Math.round(totalPrice).toLocaleString();
    const annualPrice = Math.round(calculateAnnualPrice()).toLocaleString();

    // Discount information
    const moduleDiscountText = totalDiscount > 0
      ? `Module Discount Applied: €${Math.round(totalDiscount).toLocaleString()} ${isAnnualBilling ? 'per year' : 'per month'}`
      : '';

    const annualDiscountText = isAnnualBilling
      ? `Annual Billing Discount: 15% (saves €${Math.round(totalPrice * 12 * ANNUAL_DISCOUNT_PERCENTAGE).toLocaleString()} per year)`
      : '';

    // Create message based on billing type
    let pricingText = '';
    if (isAnnualBilling) {
      pricingText = `Annual Investment: €${annualPrice}%0A` +
                    `Monthly Value: €${monthlyPrice}`;
    } else {
      pricingText = `Monthly Investment: €${monthlyPrice}%0A` +
                    `Annual Cost: €${(Math.round(totalPrice) * 12).toLocaleString()}%0A` +
                    `Consider Annual Billing: €${annualPrice} (15% discount)`;
    }

    const message = `Hi! I'm interested in the ${servicePlan} Studio plan:%0A%0A` +
                    `${servicesText}%0A%0A` +
                    `${pricingText}%0A` +
                    `${moduleDiscountText ? moduleDiscountText + '%0A' : ''}` +
                    `${annualDiscountText ? annualDiscountText + '%0A' : ''}` +
                    `%0AI'd like to discuss how we can work together.`;

    window.open(`https://wa.me/46735989133?text=${message}`);
  };

  // Value Stream details with icons, descriptions and business outcomes
  const valueStreamDetails = {
    "Foundation (Strategy & Oversight)": {
      icon: Brain,
      description: "Ownership facilitation, alignment, insights",
      value: "Facilitate full ownership, keep initiatives on track and aligned with your goals, quick and actionable insights when needed."
    },
    Design: {
      icon: Layout,
      description: "Brand architecture, visual identity, UX/UI",
      value: "Brand identity systems, UX/UI design, visual narratives, digital collateral, design systems that scale."
    },
    Development: {
      icon: Code,
      description: "Web/app dev (front-end, back-end, launch)",
      value: "Full-stack builds, website launches, prototypes, automations, integrations, technical architecture."
    },
    Content: {
      icon: MessageCircle,
      description: "Content strategy, storytelling, messaging",
      value: "Content strategy, visual storytelling, brand messaging, website copy, marketing materials, context marketing."
    },
    "AI & Automation": {
      icon: Lightbulb,
      description: "AI implementation, innovation, automation",
      value: "AI implementation, innovation workshops, prompt systems, automation workflows, opportunity mapping."
    },
    "Marketing Management": {
      icon: BarChart3,
      description: "Campaigns, content calendar, marketing strategy",
      value: "Content planning and publishing, narrative development, marketing strategy, funnels, social media growth, positioning."
    },
    "Platform Development": {
      icon: Zap,
      description: "System architecture, integrations, scalability",
      value: "Enterprise-grade programs, system architecture, complex integrations, scalable solutions, platform security."
    },
    "Product Strategy": {
      icon: Target,
      description: "Product strategy, roadmaps, feature prioritization",
      value: "Product vision, executable roadmaps, feature prioritization, user research, market validation, decision frameworks."
    }
  };



  return (
    <Card className="w-full max-w-4xl bg-purple-900/20 border-purple-700/30 font-body">
      <CardHeader className="text-center pb-2">
        <CardTitle className="text-2xl md:text-3xl font-bold text-purple-200 font-sans">CORE+ Studio Calculator</CardTitle>
        <CardDescription className="text-base md:text-lg text-purple-200/70">
          From Core to Scale — Modular value streams with measurable outcomes
        </CardDescription>
      </CardHeader>
      <CardContent className="p-3 md:p-6">
        <div className="space-y-6">
          {/* Positioning Statement */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-purple-900/30 rounded-xl p-4 border border-purple-700/30 text-center"
          >
            <p className="text-sm md:text-base text-purple-200/90 italic">
              "CORE+ Studio delivers measurable business outcomes through modular value streams. We start with strategic clarity and add specialized capabilities that directly impact your business goals."
            </p>
          </motion.div>

          {/* Key Benefits */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
              { icon: <Target className="w-4 h-4 text-purple-400" />, text: "Outcome-focused" },
              { icon: <Brain className="w-4 h-4 text-purple-400" />, text: "Strategic by default" },
              { icon: <Layers className="w-4 h-4 text-purple-400" />, text: "Modular approach" }
            ].map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 + (i * 0.1) }}
                className="bg-purple-900/20 rounded-lg p-2 flex flex-col items-center justify-center text-center"
              >
                <div className="bg-purple-900/30 p-2 rounded-full mb-2">
                  {benefit.icon}
                </div>
                <span className="text-xs md:text-sm text-purple-200/80">{benefit.text}</span>
              </motion.div>
            ))}
          </div>

          {/* Calculator */}
          <div className="bg-purple-900/20 rounded-xl p-4 md:p-6 border border-purple-700/30">
            <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="bg-purple-900/30 p-2 rounded-lg">
                  <Brain className="w-5 h-5 md:w-6 md:h-6 text-purple-400" />
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-purple-200 font-sans">{getServiceLevel()}</h3>
                  <p className="text-sm md:text-base text-purple-200/70">
                    {coreModulesCount === 0 ? "Strategic foundation" :
                     coreModulesCount === 1 ? "Core with one extension" :
                     coreModulesCount === 2 ? "Core with two extensions" :
                     "Full-service solution"}
                  </p>
                </div>
              </div>
              <div className="w-full md:w-auto text-left md:text-right">
                <div className="flex items-center justify-end mb-2">
                  <span className="text-sm text-purple-200/70 mr-2">Monthly</span>
                  <Switch
                    checked={isAnnualBilling}
                    onCheckedChange={setIsAnnualBilling}
                    className="data-[state=checked]:bg-green-500"
                  />
                  <span className="text-sm text-purple-200/70 ml-2">Annual (15% off)</span>
                </div>

                <p className="text-3xl md:text-5xl font-bold text-purple-200 font-mono tracking-tight">
                  €{isAnnualBilling
                    ? Math.round(calculateAnnualPrice()).toLocaleString()
                    : Math.round(totalPrice).toLocaleString()
                  }
                </p>
                <p className="text-sm text-purple-200/70">
                  {isAnnualBilling ? 'per year' : 'per month'}
                </p>

                {isAnnualBilling && (
                  <p className="text-sm text-purple-200/70">
                    (€{Math.round(totalPrice).toLocaleString()} monthly value)
                  </p>
                )}

                {totalDiscount > 0 && (
                  <p className="text-sm text-green-400">
                    {isFullStack && fullStackDiscount > (coreDiscount + growthDiscount)
                      ? "15% Full Stack discount applied"
                      : coreDiscount > 0 && growthDiscount > 0
                        ? "Core & Growth discounts applied"
                        : coreDiscount > 0
                          ? "20% Core discount applied"
                          : "10% Growth discount applied"
                    }
                    {" "}(€{Math.round(totalDiscount).toLocaleString()})
                  </p>
                )}

                {isAnnualBilling && (
                  <p className="text-sm text-green-400">
                    15% Annual billing discount applied
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-6">
              {/* Level 1 - Core Modules */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Badge className="bg-purple-700 text-white">LEVEL 1</Badge>
                  <h5 className="text-sm font-medium text-purple-200 font-sans">CORE MODULES</h5>
                  <span className="text-xs text-purple-200/60">— Your essential execution stack</span>
                </div>

                <div className="p-3 md:p-4 rounded-lg bg-green-500/10 border border-green-400/30 shadow-[0_0_20px_rgba(34,197,94,0.3)] mb-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <h5 className="font-medium text-sm md:text-base text-purple-200 font-sans">Foundation (Strategy & Oversight)</h5>
                      <p className="text-xs text-purple-200/70">€1,000/month</p>
                    </div>
                    <GreenSwitch checked disabled />
                  </div>
                  <div className="mt-2 text-xs text-purple-200/60">
                    <p>• Facilitate full ownership</p>
                    <p>• Keep initiatives on track and aligned with your goals</p>
                    <p>• Quick, actionable insights when needed</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4">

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

                  <div className="flex items-center justify-between p-3 md:p-4 rounded-lg bg-purple-900/30">
                    <div>
                      <label className="font-medium text-sm md:text-base text-purple-200">Content</label>
                    </div>
                    <Switch
                      checked={includeContent}
                      onCheckedChange={setIncludeContent}
                    />
                  </div>
                </div>

                <div className="mt-2 text-xs text-purple-200/60 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-green-400" />
                  <span>Minimum selection: Base + 1 Core module</span>
                </div>

                <div className="mt-1 text-xs text-purple-200/60 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-green-400" />
                  <span>20% discount applies when 3 or more Core modules are selected</span>
                </div>
              </div>

              {/* Level 2 - Growth Modules */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Badge className="bg-purple-700 text-white">LEVEL 2</Badge>
                  <h5 className="text-sm font-medium text-purple-200 font-sans">GROWTH MODULES</h5>
                  <span className="text-xs text-purple-200/60">— Scale with precision and innovation</span>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between p-3 md:p-4 rounded-lg bg-purple-900/30">
                    <div>
                      <label className="font-medium text-sm md:text-base text-purple-200">AI & Automation</label>
                    </div>
                    <Switch
                      checked={includeAI}
                      onCheckedChange={(checked) => {
                        if (checked && !includeDevelopment) {
                          // Show a tooltip or alert that Development is required
                          alert("Development module is required for AI & Automation");
                          return;
                        }
                        setIncludeAI(checked);
                      }}
                      disabled={!includeDevelopment}
                    />
                  </div>

                  <div className="flex items-center justify-between p-3 md:p-4 rounded-lg bg-purple-900/30">
                    <div>
                      <label className="font-medium text-sm md:text-base text-purple-200">Marketing Management</label>
                    </div>
                    <Switch
                      checked={includeMarketing}
                      onCheckedChange={setIncludeMarketing}
                    />
                  </div>

                  <div className="flex items-center justify-between p-3 md:p-4 rounded-lg bg-purple-900/30">
                    <div>
                      <label className="font-medium text-sm md:text-base text-purple-200">Platform Development</label>
                    </div>
                    <Switch
                      checked={includePlatform}
                      onCheckedChange={(checked) => {
                        if (checked && !includeDevelopment) {
                          // Show a tooltip or alert that Development is required
                          alert("Development module is required for Platform Development");
                          return;
                        }
                        setIncludePlatform(checked);
                      }}
                      disabled={!includeDevelopment}
                    />
                  </div>

                  <div className="flex items-center justify-between p-3 md:p-4 rounded-lg bg-purple-900/30">
                    <div>
                      <label className="font-medium text-sm md:text-base text-purple-200">Product Strategy</label>
                    </div>
                    <Switch
                      checked={includeProductMgmt}
                      onCheckedChange={setIncludeProductMgmt}
                    />
                  </div>
                </div>

                <div className="mt-2 text-xs text-purple-200/60 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-purple-400" />
                  <span>Requires Base + 1 Core module</span>
                </div>

                <div className="mt-1 text-xs text-purple-200/60 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-purple-400" />
                  <span>10% discount when 2+ Growth modules are selected</span>
                </div>

                <div className="mt-1 text-xs text-purple-200/60 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-green-400" />
                  <span>15% Full Stack discount when all modules are selected</span>
                </div>
              </div>

              {/* Pricing Breakdown */}
              <div className="mt-6 p-3 bg-purple-900/30 rounded-lg border border-purple-700/30">
                <h5 className="text-sm font-medium text-purple-200 mb-2 font-sans">Pricing Breakdown</h5>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-purple-200/70">Foundation (Strategy & Oversight)</span>
                    <span className="text-purple-200">€{FOUNDATION_PRICE.toLocaleString()}</span>
                  </div>

                  {coreModulesCount > 0 && (
                    <div className="flex justify-between">
                      <span className="text-purple-200/70">Core Modules</span>
                      <span className="text-purple-200">€{coreModulesPrice.toLocaleString()}</span>
                    </div>
                  )}

                  {growthModulesCount > 0 && (
                    <div className="flex justify-between">
                      <span className="text-purple-200/70">Growth Modules</span>
                      <span className="text-purple-200">€{calculateGrowthModulesPrice().toLocaleString()}</span>
                    </div>
                  )}

                  <div className="flex justify-between font-medium">
                    <span className="text-purple-200/70">Subtotal</span>
                    <span className="text-purple-200">€{(FOUNDATION_PRICE + coreModulesPrice + calculateGrowthModulesPrice()).toLocaleString()}</span>
                  </div>

                  {totalDiscount > 0 && (
                    <div className="flex justify-between text-green-400">
                      <span>
                        {isFullStack && fullStackDiscount > (coreDiscount + growthDiscount)
                          ? "Full Stack Discount (15%)"
                          : coreDiscount > 0 && growthDiscount > 0
                            ? "Core (20%) & Growth (10%) Discounts"
                            : coreDiscount > 0
                              ? "Core Modules Discount (20%)"
                              : "Growth Modules Discount (10%)"
                        }
                      </span>
                      <span>-€{Math.round(totalDiscount).toLocaleString()}</span>
                    </div>
                  )}

                  {isAnnualBilling && (
                    <div className="flex justify-between text-green-400">
                      <span>Annual Billing Discount (15%)</span>
                      <span>-€{Math.round(totalPrice * ANNUAL_DISCOUNT_PERCENTAGE).toLocaleString()}</span>
                    </div>
                  )}

                  <div className="flex justify-between font-bold pt-1 border-t border-purple-700/30">
                    <span className="text-purple-200">Total</span>
                    <span className="text-purple-200">
                      €{isAnnualBilling
                        ? Math.round(totalPrice * (1 - ANNUAL_DISCOUNT_PERCENTAGE)).toLocaleString()
                        : Math.round(totalPrice).toLocaleString()
                      }
                      <span className="text-xs ml-1">{isAnnualBilling ? '/month' : '/month'}</span>
                    </span>
                  </div>

                  {isAnnualBilling && (
                    <div className="flex justify-between font-bold mt-2 pt-1 border-t border-purple-700/30">
                      <span className="text-purple-200">Annual Total</span>
                      <span className="text-purple-200">€{Math.round(calculateAnnualPrice()).toLocaleString()}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Business Outcomes */}
          <div className="bg-purple-900/20 rounded-xl p-4 md:p-6 border border-purple-700/30">
            <h4 className="text-lg md:text-xl font-semibold mb-4 text-purple-200 font-sans">What You Get</h4>
            <div className="grid gap-3">
              {getSelectedServices().map((service, i) => {
                const details = valueStreamDetails[service as keyof typeof valueStreamDetails];
                const Icon = details.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.1 }}
                    className="flex flex-col gap-2 bg-purple-900/30 p-3 md:p-4 rounded-lg border border-purple-700/30"
                  >
                    <div className="flex items-center gap-3">
                      <div className="bg-purple-900/40 p-2 rounded-full">
                        <Icon className="text-purple-400 w-4 h-4 md:w-5 md:h-5 shrink-0" />
                      </div>
                      <div>
                        <h5 className="font-medium text-purple-200 font-sans">{service}</h5>
                        <p className="text-xs text-purple-200/70">{details.description}</p>
                      </div>
                    </div>
                    <p className="text-xs md:text-sm text-purple-200/60 pl-10">{details.value}</p>
                  </motion.div>
                );
              })}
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

export default CorePlusCalculator;

