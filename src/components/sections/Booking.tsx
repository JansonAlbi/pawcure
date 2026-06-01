'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageSquare, Clock, ShieldCheck, Sparkles } from 'lucide-react';
import Card from '../ui/Card';

export default function Booking() {
  const phone = '+91 89048 03003';
  const whatsappUrl = `https://wa.me/918904803003?text=Hi%20Pawcure%20Pet%20Hospital,%20I%20would%20like%20to%20book%20an%20appointment%20for%20my%20pet.`;

  return (
    <section id="booking" className="py-24 bg-warm-beige dark:bg-dark-bg relative overflow-hidden">
      {/* Background blurs and lighting effects */}
      <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] rounded-full bg-primary-blue/5 blur-[100px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-accent-orange/5 blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          {/* Card Wrapper */}
          <Card className="p-8 md:p-16 bg-gradient-to-br from-warm-beige to-warm-beige-dark border border-primary-blue/10 dark:from-dark-card/90 dark:to-dark-card/60 shadow-2xl rounded-[40px] relative overflow-hidden">
            
            {/* Soft decorative glow behind content */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary-blue/[0.02] via-transparent to-accent-orange/[0.02] pointer-events-none" />
            
            {/* Header */}
            <div className="max-w-2xl mx-auto mb-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary-blue/10 dark:bg-primary-blue-dark/40 text-primary-blue dark:text-primary-blue-light mb-6 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Instant Scheduling</span>
              </div>
              
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-charcoal dark:text-white mb-6 leading-tight">
                Connect Instantly With Our Veterinary Desk
              </h2>
              <p className="text-base text-charcoal-light dark:text-gray-300 leading-relaxed">
                Skip the complicated registration forms and hold times. Choose your preferred communication channel below to secure your pet&apos;s slot in real-time.
              </p>
            </div>

            {/* Quick Actions Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto mb-10">
              
              {/* Call Card */}
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
              >
                <a href={`tel:${phone.replace(/\s+/g, '')}`} className="block h-full">
                  <Card className="p-6 bg-warm-beige/60 dark:bg-dark-card/40 border-primary-blue/10 hover:border-primary-blue/30 transition-all flex flex-col items-center justify-between text-center group cursor-pointer h-full">
                    <div className="w-12 h-12 rounded-full bg-primary-blue/10 dark:bg-primary-blue-dark/30 flex items-center justify-center text-primary-blue dark:text-primary-blue-light mb-4 group-hover:scale-110 transition-transform">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-lg text-charcoal dark:text-white mb-2">Call Our Clinic</h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">Direct telephonic booking and consultation</p>
                    </div>
                    <span className="inline-block text-sm font-extrabold text-primary-blue dark:text-primary-blue-light group-hover:underline">
                      {phone}
                    </span>
                  </Card>
                </a>
              </motion.div>

              {/* WhatsApp Card */}
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
              >
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="block h-full">
                  <Card className="p-6 bg-warm-beige/60 dark:bg-dark-card/40 border-primary-blue/10 hover:border-emerald-500/30 transition-all flex flex-col items-center justify-between text-center group cursor-pointer h-full">
                    <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-4 group-hover:scale-110 transition-transform">
                      <MessageSquare className="w-5 h-5 fill-current" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-lg text-charcoal dark:text-white mb-2">WhatsApp Chat</h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">Quick dispatch, symptoms check, and updates</p>
                    </div>
                    <span className="inline-block text-sm font-extrabold text-emerald-600 dark:text-emerald-400 group-hover:underline">
                      Chat with Desk
                    </span>
                  </Card>
                </a>
              </motion.div>

            </div>

            {/* Sub-footer inside Booking Card */}
            <div className="flex flex-wrap justify-center items-center gap-6 border-t border-primary-blue/10 dark:border-dark-border pt-8 text-xs font-semibold text-charcoal-light dark:text-gray-400">
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-accent-orange" />
                <span>Open Daily: 10:00 AM – 9:30 PM</span>
              </div>
              <div className="w-1.5 h-1.5 rounded-full bg-primary-blue/30 dark:bg-primary-blue-light/30 hidden sm:block" />
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>Average Response: Under 5 Mins</span>
              </div>
            </div>

          </Card>
        </motion.div>
      </div>
    </section>
  );
}
