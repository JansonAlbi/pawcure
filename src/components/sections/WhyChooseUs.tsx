'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Sparkles, Check, X, Shield, Award, HeartPulse, ClipboardCheck, Smile } from 'lucide-react';
import Card from '../ui/Card';

export default function WhyChooseUs() {
  const highlights = [
    {
      id: 'vets',
      title: 'Experienced Veterinarians',
      description: 'Certified practitioners with years of clinical expertise across internal medicine, surgery, and diagnostics.',
      icon: <Award className="w-5 h-5" />,
    },
    {
      id: 'equipment',
      title: 'Modern Equipment',
      description: 'Equipped with in-house laboratory analyzers, digital radiography (X-ray), and surgical grade sterilizers.',
      icon: <Sparkles className="w-5 h-5" />,
    },
    {
      id: 'emergency',
      title: 'Emergency Support',
      description: 'Immediate medical triage, trauma management, and intensive care available during operating hours.',
      icon: <HeartPulse className="w-5 h-5" />,
    },
    {
      id: 'hygiene',
      title: 'Hygienic Environment',
      description: 'Strict surgical-grade sterilization protocols and immaculate clinic cleanliness matching human standards.',
      icon: <ShieldCheck className="w-5 h-5" />,
    },
    {
      id: 'personalized',
      title: 'Personalized Treatment',
      description: 'Customized care plans tailored to your pet\'s breed, life stage, medical history, and specific needs.',
      icon: <ClipboardCheck className="w-5 h-5" />,
    },
    {
      id: 'atmosphere',
      title: 'Pet-friendly Atmosphere',
      description: 'Fear-Free techniques, calming environments, and soft handling to keep pets completely relaxed.',
      icon: <Smile className="w-5 h-5" />,
    },
  ];

  const comparisons = [
    { feature: 'Clinical Staff', pawcure: 'Multi-disciplinary certified vets', standard: 'General practitioners only' },
    { feature: 'Diagnostics Speed', pawcure: 'In-house labs (results in 15 mins)', standard: 'Outsourced labs (24-48 hrs)' },
    { feature: 'Operating Hours', pawcure: '10:00 AM – 9:30 PM (Daily)', standard: 'Typical 9:00 AM – 6:00 PM' },
    { feature: 'Anesthesia Safety', pawcure: 'Multiparameter surgical monitors', standard: 'Basic manual pulse monitoring' },
    { feature: 'Billing Transparency', pawcure: 'Clear digital itemized quotes', standard: 'Surprise add-ons post-procedure' },
  ];

  return (
    <section id="why-us" className="py-24 bg-warm-beige dark:bg-dark-bg relative overflow-hidden">
      {/* Background glow decoration */}
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] rounded-full bg-primary-blue/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Description Column */}
          <div className="lg:col-span-6 text-left">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5 }}
              className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-charcoal dark:text-white mb-6"
            >
              Setting the Standard for Premium Pet Care
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-base text-charcoal-light dark:text-gray-300 mb-10 leading-relaxed"
            >
              We believe quality pet care shouldn&apos;t require compromise. At Pawcure, we integrate hospital-grade clinical machinery with warm bedside manners to create an environment where pets heal and owners feel at ease.
            </motion.p>

            {/* Bullet points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary-blue/10 dark:bg-primary-blue-dark/30 flex items-center justify-center shrink-0 text-primary-blue dark:text-primary-blue-light">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-lg text-charcoal dark:text-white mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-charcoal-light dark:text-gray-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Comparison Matrix Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 w-full"
          >
            <Card className="p-6 md:p-8 bg-gradient-to-br from-warm-beige to-warm-beige-dark border border-primary-blue/10 shadow-xl dark:from-dark-card/80 dark:to-dark-card/45">
              <div className="flex items-center gap-2.5 mb-6 pb-4 border-b border-primary-blue/10 dark:border-dark-border">
                <Shield className="w-6 h-6 text-primary-blue dark:text-primary-blue-light" />
                <h3 className="font-heading font-bold text-xl text-charcoal dark:text-white">
                  Why Pawcure is Different
                </h3>
              </div>

              {/* Comparison Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-primary-blue/10 dark:border-dark-border">
                      <th className="py-3 font-heading font-semibold text-charcoal-light dark:text-gray-400">Feature</th>
                      <th className="py-3 px-4 font-heading font-bold text-primary-blue dark:text-primary-blue-light">Pawcure Care</th>
                      <th className="py-3 font-heading font-semibold text-charcoal-light dark:text-gray-500">Standard Clinic</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisons.map((row, idx) => (
                      <tr
                        key={idx}
                        className="border-b border-primary-blue/5 dark:border-dark-border/40 hover:bg-primary-blue/[0.02] transition-colors"
                      >
                        <td className="py-4 font-medium text-charcoal dark:text-white">{row.feature}</td>
                        <td className="py-4 px-4 font-semibold text-primary-blue dark:text-primary-blue-light flex items-center gap-1.5">
                          <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                          <span>{row.pawcure}</span>
                        </td>
                        <td className="py-4 text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
                          <X className="w-4 h-4 text-red-400 shrink-0" />
                          <span>{row.standard}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
