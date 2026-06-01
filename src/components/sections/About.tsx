'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Award, Heart } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { PET_IMAGES } from './assets';

export default function About() {
  const handleScrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const values = [
    {
      id: 'mission',
      icon: <Heart className="w-5 h-5 text-emerald-500" />,
      title: 'Our Mission',
      description: 'To provide absolute excellence in medical treatment while rendering warmth, validation, and emotional comfort to both pets and their owners.',
    },
    {
      id: 'values',
      icon: <Award className="w-5 h-5 text-primary-blue dark:text-primary-blue-light" />,
      title: 'Our Core Standards',
      description: 'Continuous medical training, clinical transparency, state-of-the-art diagnostic testing, and sterilizations at surgical grade.',
    },
  ];

  return (
    <section id="about" className="py-24 bg-warm-beige dark:bg-dark-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Layered Visuals Column */}
          <div className="lg:col-span-5 relative flex justify-center items-center h-[460px] sm:h-[500px]">
            {/* Background pattern */}
            <div className="absolute inset-0 bg-primary-blue/5 dark:bg-primary-blue-dark/10 rounded-[60px] scale-95 -rotate-3 pointer-events-none" />

            {/* Overlapping Main Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7 }}
              className="absolute left-6 top-6 w-[260px] h-[340px] sm:w-[300px] sm:h-[380px] rounded-[30px] overflow-hidden shadow-xl border-4 border-warm-beige-dark dark:border-dark-card z-10"
            >
              <Image
                src={PET_IMAGES.about}
                alt="Compassionate veterinarian"
                fill
                sizes="(max-w-768px) 260px, 300px"
                className="object-cover"
              />
            </motion.div>

            {/* Overlapping Second Image (Grooming / Spa) */}
            <motion.div
              initial={{ opacity: 0, x: 30, y: 30 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="absolute right-6 bottom-6 w-[200px] h-[260px] sm:w-[220px] sm:h-[280px] rounded-[30px] overflow-hidden shadow-2xl border-4 border-warm-beige-dark dark:border-dark-card z-20"
            >
              <Image
                src={PET_IMAGES.grooming}
                alt="Pet Grooming Spa"
                fill
                sizes="(max-w-768px) 200px, 220px"
                className="object-cover"
              />
            </motion.div>

            {/* Brand Seal overlapping the images */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.35, type: 'spring', stiffness: 120 }}
              className="absolute z-30 left-[52%] top-[48%] -translate-x-1/2 -translate-y-1/2 bg-warm-beige p-2 rounded-2xl border-2 border-primary-blue/20 dark:border-primary-blue-dark shadow-2xl w-18 h-18 sm:w-22 sm:h-22 flex items-center justify-center cursor-default hover:scale-105 transition-transform duration-300"
            >
              <div className="relative w-full h-full rounded-xl overflow-hidden shadow-inner bg-warm-beige">
                <Image
                  src="/logo.jpg"
                  alt="PawCure Brand Seal"
                  fill
                  sizes="88px"
                  className="object-cover scale-105"
                />
              </div>
            </motion.div>
          </div>

          {/* Narrative text Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-charcoal dark:text-white mb-6">
                Where Advanced Medical Science Meets Deep Compassion
              </h2>
              <p className="text-base text-charcoal-light dark:text-gray-300 leading-relaxed mb-8">
                Founded as a sanctuary of premium healing, Pawcure Pet Hospital represents a shift in modern veterinary care. Located in Electronic City, Bengaluru, our clinic provides pet owners with diagnostic clarity and luxury treatment environments, keeping emotional trust at the core of everything we do.
              </p>
            </motion.div>

            {/* Core Values Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full mb-8">
              {values.map((val, index) => (
                <motion.div
                  key={val.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex"
                >
                  <Card className="border border-primary-blue/5 flex flex-col p-5 bg-warm-beige/70 backdrop-blur-sm">
                    <div className="w-9 h-9 rounded-xl bg-primary-blue/10 dark:bg-primary-blue-dark/30 flex items-center justify-center mb-4 shrink-0 text-primary-blue dark:text-primary-blue-light">
                      {val.icon}
                    </div>
                    <h3 className="font-heading font-bold text-lg text-charcoal dark:text-white mb-2">
                      {val.title}
                    </h3>
                    <p className="text-xs text-charcoal-light dark:text-gray-400 leading-relaxed">
                      {val.description}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Action */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Button
                variant="outline"
                size="md"
                onClick={() => handleScrollTo('#why-us')}
                className="flex items-center gap-2"
              >
                <span>Discover Why Parents Trust Us</span>
              </Button>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
