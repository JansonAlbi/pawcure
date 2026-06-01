'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, MessageSquare, ExternalLink, Share2 } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';

export default function Contact() {
  const address = '1235, basement, 9th Cross Rd, below Sangeetha Mobile, Ananth Nagar Phase 2, Electronic City, Bengaluru, Karnataka 560100';
  const phone = '+91 89048 03003';
  const timings = 'Open Daily: 10:00 AM – 9:30 PM';

  const socialLinks = [
    { 
      name: 'Facebook', 
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
        </svg>
      ), 
      href: 'https://facebook.com' 
    },
    { 
      name: 'Instagram', 
      icon: (
        <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ), 
      href: 'https://instagram.com' 
    },
    { 
      name: 'Twitter', 
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      ), 
      href: 'https://twitter.com' 
    },
    { 
      name: 'YouTube', 
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.518 3.5 12 3.5 12 3.5s-7.518 0-9.388.553a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11C4.482 20.5 12 20.5 12 20.5s7.518 0 9.388-.553a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      ), 
      href: 'https://youtube.com' 
    },
  ];

  // WhatsApp link with prefilled text
  const whatsappUrl = `https://wa.me/918904803003?text=Hi%20Pawcure%20Pet%20Hospital,%20I%20would%20like%20to%20inquire%20about%20booking%20an%20appointment%20for%20my%20pet.`;

  return (
    <section id="contact" className="py-24 bg-warm-beige dark:bg-dark-bg relative overflow-hidden">
      {/* Background blurs */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full bg-primary-blue/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-charcoal dark:text-white mb-4"
          >
            Visit Our Clinic
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-base text-charcoal-light dark:text-gray-300"
          >
            We are conveniently located in Electronic City, Ananth Nagar Phase 2. Visit us directly or connect through our priority communications.
          </motion.p>
        </div>

        {/* Info & Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Contact Info Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 text-left">
            <div className="flex flex-col gap-6">
              
              {/* Address Card */}
              <motion.div
                initial={{ opacity: 0, x: -25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5 }}
                className="flex"
              >
                <Card className="flex gap-4 p-5 bg-warm-beige/70 border-primary-blue/5 w-full">
                  <div className="w-10 h-10 rounded-xl bg-primary-blue/10 dark:bg-primary-blue-dark/30 flex items-center justify-center shrink-0 text-primary-blue dark:text-primary-blue-light">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-base text-charcoal dark:text-white mb-1.5">
                      Address
                    </h3>
                    <p className="text-sm text-charcoal-light dark:text-gray-400 leading-relaxed">
                      {address}
                    </p>
                  </div>
                </Card>
              </motion.div>

              {/* Phone Card */}
              <motion.div
                initial={{ opacity: 0, x: -25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex"
              >
                <Card className="flex gap-4 p-5 bg-warm-beige/70 border-primary-blue/5 w-full">
                  <div className="w-10 h-10 rounded-xl bg-primary-blue/10 dark:bg-primary-blue-dark/30 flex items-center justify-center shrink-0 text-primary-blue dark:text-primary-blue-light">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-base text-charcoal dark:text-white mb-1.5">
                      Phone & Hotline
                    </h3>
                    <p className="text-sm text-charcoal-light dark:text-gray-400">
                      <a href={`tel:${phone.replace(/\s+/g, '')}`} className="hover:text-primary-blue font-semibold transition-colors">
                        {phone}
                      </a>
                    </p>
                  </div>
                </Card>
              </motion.div>

              {/* Timings Card */}
              <motion.div
                initial={{ opacity: 0, x: -25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex"
              >
                <Card className="flex gap-4 p-5 bg-warm-beige/70 border-primary-blue/5 w-full">
                  <div className="w-10 h-10 rounded-xl bg-primary-blue/10 dark:bg-primary-blue-dark/30 flex items-center justify-center shrink-0 text-primary-blue dark:text-primary-blue-light">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-base text-charcoal dark:text-white mb-1.5">
                      Hospital Timings
                    </h3>
                    <p className="text-sm text-charcoal-light dark:text-gray-400">
                      {timings}
                    </p>
                  </div>
                </Card>
              </motion.div>
            </div>

            {/* Dynamic CTAs & Socials */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col gap-6"
            >
              {/* WhatsApp direct triage CTA */}
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <Button
                  variant="primary"
                  className="w-full py-4 rounded-2xl flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba56] border-none text-white font-bold shadow-lg hover:shadow-green-500/25 cursor-pointer"
                >
                  <MessageSquare className="w-5 h-5 fill-current" />
                  <span>Start WhatsApp Consultation</span>
                </Button>
              </a>

              {/* Social Channels Row */}
              <div className="flex flex-col gap-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-light dark:text-gray-400 flex items-center gap-1.5">
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Join Our Social Community</span>
                </p>
                <div className="flex gap-3">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-3 rounded-xl glass-panel border border-primary-blue/10 dark:border-primary-blue-dark/30 text-primary-blue dark:text-primary-blue-light hover:text-primary-blue-dark dark:hover:text-primary-blue-light focus:outline-none focus:ring-2 focus:ring-primary-blue/40 cursor-pointer"
                      aria-label={`Follow on ${social.name}`}
                    >
                      {social.icon}
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Map Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 relative h-[380px] lg:h-auto rounded-[36px] overflow-hidden shadow-2xl border border-primary-blue/15 dark:border-primary-blue-dark/10 min-h-[380px] bg-warm-beige-dark/30 dark:bg-dark-card"
          >
            {/* Embedded Google Map iframe targeting correct coordinates */}
            <iframe
              src="https://maps.google.com/maps?q=12.835283507057376,77.6938040826916&z=17&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 grayscale dark:invert dark:opacity-80"
              title="Pawcure Pet Hospital Location Map"
            />
            {/* Compass badge on top right */}
            <a
              href="https://www.google.com/maps/search/?api=1&query=12.835283507057376,77.6938040826916"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-4 right-4 glass-panel border-white/10 px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-md bg-warm-beige/90 dark:bg-dark-card/85 text-xs text-primary-blue dark:text-primary-blue-light select-none hover:bg-warm-beige dark:hover:bg-dark-card transition-colors cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="font-semibold">Open in Navigation</span>
            </a>
          </motion.div>

        </div>
      </div>
      {/* Subtle logo watermark */}
      <div className="absolute -bottom-16 -left-16 w-80 h-80 opacity-[0.03] dark:opacity-[0.015] pointer-events-none select-none blur-[1px]">
        <Image
          src="/logo.jpg"
          alt="Pawcure Logo Watermark"
          fill
          sizes="320px"
          className="object-contain grayscale rounded-full"
        />
      </div>

    </section>
  );
}
