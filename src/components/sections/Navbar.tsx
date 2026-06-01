'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Heart } from 'lucide-react';
import Button from '../ui/Button';
import ThemeToggle from '../ui/ThemeToggle';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleScrollTo = (id: string) => {
    setIsOpen(false);
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? 'glass-panel py-3 shadow-lg border-b border-primary-blue/10 dark:border-primary-blue-dark/35'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex items-center gap-3 focus:outline-none my-[-6px] sm:my-[-10px] group transition-all duration-300">
              <div className="relative w-12 h-12 sm:w-16 sm:h-16 overflow-hidden rounded-2xl border-2 border-primary-blue/20 dark:border-primary-blue-dark/50 group-hover:border-primary-blue dark:group-hover:border-primary-blue-light shadow-md bg-warm-beige shrink-0 transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg group-hover:shadow-primary-blue/10 dark:group-hover:shadow-primary-blue-light/5">
                <Image
                  src="/logo.jpg"
                  alt="Pawcure Logo"
                  fill
                  sizes="64px"
                  className="object-cover scale-105"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-extrabold text-xl sm:text-2xl md:text-3xl tracking-tight text-primary-blue dark:text-primary-blue-light leading-none group-hover:text-primary-blue-dark dark:group-hover:text-white transition-colors duration-300">
                  PawCure
                </span>
                <span className="text-[9px] sm:text-xs uppercase tracking-widest font-bold text-charcoal-light dark:text-gray-400 mt-1 transition-colors duration-300">
                  Pet Hospital
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleScrollTo(link.href)}
                  className="text-sm font-medium text-charcoal/80 dark:text-gray-300 hover:text-primary-blue dark:hover:text-primary-blue-light transition-colors duration-250 cursor-pointer focus:outline-none focus:text-primary-blue"
                >
                  {link.name}
                </button>
              ))}
            </div>

            {/* Actions */}
            <div className="hidden lg:flex items-center gap-4">
              <ThemeToggle />
              <a
                href="tel:+918904803003"
                className="flex items-center gap-2 text-sm font-semibold text-primary-blue dark:text-primary-blue-light hover:text-primary-blue-dark dark:hover:text-primary-blue-light transition-colors focus:outline-none"
              >
                <Phone className="w-4 h-4" />
                <span>+91 89048 03003</span>
              </a>
              <Button
                variant="primary"
                size="sm"
                onClick={() => handleScrollTo('#booking')}
              >
                Book Appointment
              </Button>
            </div>

            {/* Mobile Menu Actions & Toggle */}
            <div className="flex items-center gap-3 lg:hidden">
              <ThemeToggle />
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-xl glass-panel border border-primary-blue/10 dark:border-primary-blue-dark/30 text-primary-blue dark:text-primary-blue-light focus:outline-none focus:ring-2 focus:ring-primary-blue/40 cursor-pointer"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="lg:hidden w-full glass-panel border-b border-primary-blue/10 dark:border-primary-blue-dark/30 overflow-hidden bg-warm-beige/98 dark:bg-dark-bg/95"
            >
              <div className="px-4 pt-4 pb-6 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => handleScrollTo(link.href)}
                    className="text-left py-2 text-base font-medium text-charcoal/80 dark:text-gray-300 hover:text-primary-blue dark:hover:text-primary-blue-light border-b border-gray-100 dark:border-dark-border cursor-pointer focus:outline-none"
                  >
                    {link.name}
                  </button>
                ))}
                
                {/* Emergency Hotline inside mobile menu */}
                <div className="flex flex-col gap-4 mt-2">
                  <a
                    href="tel:+918904803003"
                    className="flex items-center justify-center gap-2 p-3 rounded-xl border border-red-500/20 text-red-500 font-semibold bg-red-500/5 hover:bg-red-500/10 transition-colors"
                  >
                    <Heart className="w-4 h-4 fill-current animate-pulse text-red-500" />
                    <span>Emergency: +91 89048 03003</span>
                  </a>
                  <Button
                    variant="primary"
                    className="w-full justify-center"
                    onClick={() => handleScrollTo('#booking')}
                  >
                    Book Appointment
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
