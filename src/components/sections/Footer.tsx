'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Heart, Send, Phone, MapPin, Clock } from 'lucide-react';
import Button from '../ui/Button';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  const handleScrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-charcoal text-gray-300 dark:bg-dark-bg border-t border-white/5 pt-16 pb-8 relative overflow-hidden">
      {/* Background glowing decorations */}
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-primary-blue/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-vet-blue/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Newsletter Banner */}
        <div className="glass-panel border-white/5 rounded-3xl p-8 md:p-12 mb-16 flex flex-col lg:flex-row items-center justify-between gap-8 bg-white/5 backdrop-blur-xl">
          <div className="max-w-md">
            <h3 className="font-heading font-bold text-2xl md:text-3xl text-white mb-2">
              Join the PawCure Family
            </h3>
            <p className="text-sm text-gray-400">
              Subscribe to our monthly newsletter for expert pet care tips, hospital updates, and seasonal health alerts.
            </p>
          </div>
          <form onSubmit={handleSubscribe} className="w-full lg:max-w-md flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              required
              className="w-full px-5 py-3.5 rounded-full bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue/40 focus:border-primary-blue transition-all duration-300"
            />
            <Button type="submit" variant="primary" className="shrink-0 flex items-center justify-center gap-2">
              {subscribed ? (
                <span>Subscribed!</span>
              ) : (
                <>
                  <span>Subscribe</span>
                  <Send className="w-4 h-4" />
                </>
              )}
            </Button>
          </form>
        </div>

        {/* Footer Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <div className="relative w-14 h-14 overflow-hidden rounded-2xl border-2 border-white/10 bg-warm-beige shadow-md shrink-0">
                <Image
                  src="/logo.jpg"
                  alt="Pawcure Logo"
                  fill
                  sizes="56px"
                  className="object-cover scale-105"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-extrabold text-2xl tracking-tight text-white leading-none">
                  PawCure
                </span>
                <span className="text-[9px] sm:text-xs uppercase tracking-widest font-bold text-gray-400 mt-1">
                  Pet Hospital
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Pawcure is Electronic City&apos;s leading veterinary care provider, combining state-of-the-art medical technology with absolute warmth and deep compassion.
            </p>
            <div className="flex flex-col gap-3 mt-2">
              <a
                href="tel:+918904803003"
                className="flex items-center gap-2.5 p-3 rounded-full border border-red-500/20 text-red-400 font-semibold bg-red-500/5 hover:bg-red-500/10 transition-all duration-300 justify-center md:justify-start"
              >
                <Phone className="w-4 h-4 fill-current text-red-400" />
                <span className="text-xs">Emergency Hotline: +91 89048 03003</span>
              </a>
              <a
                href="https://wa.me/918904803003?text=Hi%20Pawcure%20Pet%20Hospital,%20I%20would%20like%20to%20inquire%20about%20booking%20an%20appointment."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 p-3 rounded-full border border-emerald-500/20 text-emerald-400 font-semibold bg-emerald-500/5 hover:bg-emerald-500/10 transition-all duration-300 justify-center md:justify-start"
              >
                <span className="relative flex h-2 w-2 mr-0.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-xs">WhatsApp Consultation Desk</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-white text-base tracking-wide uppercase mb-6">
              Quick Navigation
            </h4>
            <ul className="space-y-4 text-sm text-gray-400">
              {['Services', 'About', 'Why Us', 'Gallery', 'FAQ', 'Contact'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => handleScrollTo(`#${item.toLowerCase().replace(' ', '-')}`)}
                    className="hover:text-primary-blue dark:hover:text-primary-blue-light transition-colors duration-200 cursor-pointer focus:outline-none"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="font-heading font-bold text-white text-base tracking-wide uppercase mb-6">
              Our Specialties
            </h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>General Health Checkups</li>
              <li>Surgical Interventions</li>
              <li>Professional Grooming Spa</li>
              <li>Diagnostics & Digital X-Ray</li>
              <li>Veterinary Dental Care</li>
              <li>24/7 ICU & Pharmacy</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-6 text-sm text-gray-400">
            <h4 className="font-heading font-bold text-white text-base tracking-wide uppercase mb-2">
              Get in Touch
            </h4>
            <div className="flex gap-3">
              <MapPin className="w-5 h-5 shrink-0 text-primary-blue dark:text-primary-blue-light" />
              <p className="leading-relaxed text-gray-400">
                1235, basement, 9th Cross Rd, below Sangeetha Mobile, Ananth Nagar Phase 2, Electronic City, Bengaluru, 560100
              </p>
            </div>
            <div className="flex gap-3 items-center">
              <Phone className="w-5 h-5 shrink-0 text-primary-blue dark:text-primary-blue-light" />
              <a href="tel:+918904803003" className="hover:text-white transition-colors">
                +91 89048 03003
              </a>
            </div>
            <div className="flex gap-3 items-center">
              <Clock className="w-5 h-5 shrink-0 text-primary-blue dark:text-primary-blue-light" />
              <span>Open Daily: 10:00 AM – 9:30 PM</span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/5 mb-8" />

        {/* Footer Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Pawcure Pet Hospital. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-red-500 fill-current" /> in Bengaluru, India
          </p>
        </div>
      </div>
    </footer>
  );
}
