"use client"

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { AnimatedButton } from '@/components/ui/animated-button';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const engagementOptions = [
  "3-Month Growth Partnership",
  "6-Month Scale-Up Program",
  "12-Month Enterprise Transformation"
];

const projectTypes = [
  "Business Strategy Development",
  "Market Expansion",
  "Digital Transformation",
  "Operational Optimization",
  "Product Innovation",
  "Custom Solution"
];

export default function ConsultingForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    companySize: '',
    projectType: '',
    engagementLength: '',
    objectives: ''
  });

  useEffect(() => {
    document.title = "Consulting Form - Let's Start Your Growth Journey";
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hi, I'm interested in consulting services!

Company Size: ${formData.companySize}
Project Type: ${formData.projectType}
Preferred Engagement: ${formData.engagementLength}
Key Objectives: ${formData.objectives}

Looking forward to discussing this opportunity!`;

    const whatsappUrl = `https://wa.me/46735989133?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white py-24">
      <div className="container max-w-2xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold font-sans text-center mb-6 bg-gradient-to-r from-purple-800 to-purple-600 bg-clip-text text-transparent">
            Let's Start Your Growth Journey
          </h1>
          <p className="text-purple-800 text-center mb-12">
            Please tell us about your business needs so we can better assist you
          </p>

          <Card className="bg-white border-purple-200">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Company Size */}
                <div className="space-y-4">
                  <label className="block text-lg font-semibold text-purple-900">
                    What's your company size?
                  </label>
                  <select
                    required
                    value={formData.companySize}
                    onChange={(e) => setFormData({ ...formData, companySize: e.target.value })}
                    className="w-full p-3 border border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-purple-900"
                  >
                    <option value="">Select company size</option>
                    <option value="1-10 employees">1-10 employees</option>
                    <option value="11-50 employees">11-50 employees</option>
                    <option value="51-200 employees">51-200 employees</option>
                    <option value="201+ employees">201+ employees</option>
                  </select>
                </div>

                {/* Project Type */}
                <div className="space-y-4">
                  <label className="block text-lg font-semibold text-purple-900">
                    What type of project are you looking to pursue?
                  </label>
                  <select
                    required
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full p-3 border border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-purple-900"
                  >
                    <option value="">Select project type</option>
                    {projectTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                {/* Engagement Length */}
                <div className="space-y-4">
                  <label className="block text-lg font-semibold text-purple-900">
                    Preferred engagement length?
                  </label>
                  <select
                    required
                    value={formData.engagementLength}
                    onChange={(e) => setFormData({ ...formData, engagementLength: e.target.value })}
                    className="w-full p-3 border border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-purple-900"
                  >
                    <option value="">Select engagement length</option>
                    {engagementOptions.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>

                {/* Objectives */}
                <div className="space-y-4">
                  <label className="block text-lg font-semibold text-purple-900">
                    What are your key objectives?
                  </label>
                  <textarea
                    required
                    value={formData.objectives}
                    onChange={(e) => setFormData({ ...formData, objectives: e.target.value })}
                    className="w-full p-3 border border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent min-h-[120px] text-purple-900"
                    placeholder="Please describe your main goals and challenges..."
                  />
                </div>

                <div className="flex justify-center">
                  <AnimatedButton
                    text="Submit Application"
                    variant="rainbow"
                    onClick={(e) => handleSubmit(e)}
                    className="!w-64"
                    icon={<ArrowRight className="w-5 h-5" />}
                  />
                </div>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
