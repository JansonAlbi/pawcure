'use client';

import React from 'react';
import Image from 'next/image';
import { motion, Variants } from 'framer-motion';
import { Phone, MessageSquare, Heart, ShieldCheck, Clock } from 'lucide-react';
import Button from '../ui/Button';
import { PET_IMAGES } from './assets';

export default function Hero() {
  // Variants for staggered entrance animation
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 80,
        damping: 15,
      },
    },
  };

  // Floating card animation (continuous up-down)
  const floatAnimation = (delay: number) => ({
    y: [0, -12, 0],
    transition: {
      duration: 5,
      repeat: Infinity,
      repeatType: 'reverse' as const,
      ease: 'easeInOut' as const,
      delay,
    },
  });

  return (
    <section className="relative min-h-[92vh] flex items-center pt-24 pb-16 overflow-hidden bg-warm-beige dark:bg-dark-bg">
      {/* Dynamic Background Blurs */}
      <div className="absolute top-1/4 left-0 w-80 h-80 rounded-full bg-primary-blue/10 dark:bg-primary-blue/5 blur-3xl animate-pulse-glow-1 pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-vet-blue-light/5 blur-[120px] animate-pulse-glow-2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            {/* Tagline */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border-primary-blue/15 text-primary-blue dark:text-primary-blue-light mb-6 bg-warm-beige/40 backdrop-blur-md shadow-sm"
            >
              <Heart className="w-3.5 h-3.5 fill-current" />
              <span className="text-xs font-semibold uppercase tracking-wider">Compassionate Care in Electronic City</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={itemVariants}
              className="font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight leading-tight text-charcoal dark:text-white mb-6"
            >
              Compassionate Care <span className="text-primary-blue dark:text-primary-blue-light relative">For Every Paw<span className="absolute left-0 bottom-1 w-full h-1.5 bg-primary-blue/20 dark:bg-primary-blue-light/20 rounded-full" /></span>
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
              variants={itemVariants}
              className="text-base md:text-lg text-charcoal-light dark:text-gray-300 mb-8 max-w-xl leading-relaxed"
            >
              Experience veterinary excellence combining precise clinical diagnostics with absolute luxury and warm affection. Trust your pets with Electronic City&apos;s premium healthcare clinic.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <a href="tel:+918904803003" className="w-full sm:w-auto">
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full justify-center flex items-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Now</span>
                </Button>
              </a>
              <a
                href="https://wa.me/918904803003?text=Hi%20Pawcure%20Pet%20Hospital,%20I%20would%20like%20to%20inquire%20about%20booking%20an%20appointment%20for%20my%20pet."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full justify-center flex items-center gap-2 border-emerald-500/20 dark:border-emerald-900/30 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/5 hover:text-emerald-700 focus:ring-emerald-500/20"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  <span>WhatsApp Us</span>
                </Button>
              </a>
            </motion.div>
          </motion.div>

          {/* Right Image + Floating Cards Column */}
          <div className="lg:col-span-5 relative flex justify-center items-center mt-8 lg:mt-0">
            {/* Cinematic Image Frame */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-[320px] h-[360px] sm:w-[400px] sm:h-[460px] rounded-[40px] overflow-hidden shadow-2xl border-4 border-warm-beige-dark dark:border-dark-card"
            >
              <Image
                src={PET_IMAGES.hero}
                alt="Happy Dog and Cat"
                fill
                priority
                sizes="(max-w-768px) 320px, 400px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
            </motion.div>

            {/* Floating Card 1: Doctor Status */}
            <motion.div
              animate={floatAnimation(0)}
              className="absolute -top-6 -left-6 md:-left-12 glass-panel p-4 rounded-2xl flex items-center gap-3 shadow-xl bg-warm-beige/95 dark:bg-dark-card/75 border border-primary-blue/15 dark:border-primary-blue-dark/40 select-none cursor-default"
            >
              <div className="w-10 h-10 rounded-full bg-primary-blue/10 dark:bg-primary-blue-dark/30 flex items-center justify-center text-primary-blue dark:text-primary-blue-light">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Hospital Status</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping absolute" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span className="text-xs font-bold text-charcoal dark:text-white">Emergency Active</span>
                </div>
              </div>
            </motion.div>

            {/* Floating Card 2: Operating Hours */}
            <motion.div
              animate={floatAnimation(2.5)}
              className="absolute -bottom-6 -right-4 md:-right-8 glass-panel p-4 rounded-2xl flex items-center gap-3 shadow-xl bg-warm-beige/95 dark:bg-dark-card/75 border border-primary-blue/15 dark:border-primary-blue-dark/40 select-none cursor-default"
            >
              <div className="w-10 h-10 rounded-full bg-accent-orange/10 flex items-center justify-center text-accent-orange">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-baseline gap-1">
                  <span className="text-sm font-extrabold text-charcoal dark:text-white">10:00 AM - 9:30 PM</span>
                </div>
                <p className="text-[10px] text-gray-500 dark:text-gray-400 font-semibold tracking-wide uppercase">Open Daily</p>
              </div>
            </motion.div>

            {/* Floating Card 3: Elite Quality Badge with Logo */}
            <motion.div
              animate={floatAnimation(1.2)}
              className="absolute top-1/2 -right-8 md:-right-16 glass-panel p-4 rounded-2xl flex items-center gap-3 shadow-xl bg-warm-beige/95 dark:bg-dark-card/80 border border-primary-blue/15 dark:border-primary-blue-dark/40 select-none cursor-default z-30"
            >
              <div className="relative w-11 h-11 rounded-xl overflow-hidden border border-primary-blue/20 bg-warm-beige shrink-0 shadow-inner">
                <Image
                  src="/logo.jpg"
                  alt="Pawcure Logo"
                  fill
                  sizes="44px"
                  className="object-cover scale-105"
                />
              </div>
              <div className="text-left">
                <p className="text-[9px] uppercase font-bold text-charcoal-light dark:text-gray-400 tracking-wider">Accredited by</p>
                <span className="text-xs font-extrabold text-charcoal dark:text-white tracking-tight">PawCure Excellence</span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
