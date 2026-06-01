'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import Card from '../ui/Card';
import { PET_IMAGES } from './assets';

const testimonials = [
  {
    id: 1,
    name: 'Emily R.',
    pet: 'Toby (Golden Retriever)',
    avatar: PET_IMAGES.avatars.user1,
    rating: 5,
    story: 'When Toby swallowed a chew toy, we were in a complete state of panic. The emergency response at Pawcure was immediate. Within fifteen minutes, they had finished digital X-rays and prepared him for surgery. The veterinary team kept us updated at every stage. Toby is now completely recovered, and we are infinitely grateful for their clinical mastery and emotional comfort.',
  },
  {
    id: 2,
    name: 'Michael K.',
    pet: 'Bella (Persian Cat)',
    avatar: PET_IMAGES.avatars.user2,
    rating: 5,
    story: 'Bella is extremely anxious and aggressive at clinics. The doctors at Pawcure were incredible. They used Fear-Free techniques, dimming the lights and using pheromone sprays. They took their time, let Bella settle, and conducted the vaccination checkup without a single hiss. Seeing this level of patience and empathy is truly refreshing.',
  },
  {
    id: 3,
    name: 'Sophia L.',
    pet: 'Coco & Peanut (Rabbits)',
    avatar: PET_IMAGES.avatars.user3,
    rating: 5,
    story: 'Finding a vet in Bengaluru who genuinely understands exotic animals is hard. Pawcure’s diagnostics are state-of-the-art. They diagnosed Coco’s dental issue instantly and set up a therapeutic diet. Their in-house pharmacy is always fully stocked, saving us from searching the city.',
  },
  {
    id: 4,
    name: 'David M.',
    pet: 'Rocky (German Shepherd)',
    avatar: PET_IMAGES.avatars.user4,
    rating: 5,
    story: 'We take Rocky to the Grooming Spa here monthly. The hygiene levels are immaculate, matching luxury human spas. Rocky actually wags his tail when entering. The groomers are gentle, patient, and highly skilled. He comes back looking clean, smelling great, and completely unstressed.',
  },
];

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const handleNext = () => {
    setDirection(1);
    setActiveIdx((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 8000);
    return () => clearInterval(timer);
  }, [activeIdx]);

  // Slide animation variants
  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  return (
    <section className="py-24 bg-warm-beige dark:bg-dark-bg relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-0 w-96 h-96 rounded-full bg-vet-blue/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 rounded-full bg-primary-blue/5 blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-charcoal dark:text-white mb-4"
          >
            Stories of Healing and Hope
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-base text-charcoal-light dark:text-gray-300"
          >
            Read firsthand accounts from pet parents who have experienced Pawcure’s signature medical attention.
          </motion.p>
        </div>

        {/* Carousel Slider */}
        <div className="relative min-h-[380px] flex items-center justify-center">
          
          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-0 lg:-left-16 p-2 rounded-full glass-panel border border-primary-blue/10 dark:border-primary-blue-dark/30 text-primary-blue dark:text-primary-blue-light hover:text-primary-blue-dark hover:scale-105 transition-all z-20 cursor-pointer focus:outline-none"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-0 lg:-right-16 p-2 rounded-full glass-panel border border-primary-blue/10 dark:border-primary-blue-dark/30 text-primary-blue dark:text-primary-blue-light hover:text-primary-blue-dark hover:scale-105 transition-all z-20 cursor-pointer focus:outline-none"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Testimonial Card Frame */}
          <div className="w-full max-w-3xl overflow-hidden px-4 md:px-12 py-6">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={activeIdx}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="w-full"
              >
                <Card className="relative p-8 md:p-12 border border-primary-blue/10 bg-gradient-to-br from-warm-beige to-warm-beige-dark dark:from-dark-card/90 dark:to-dark-card/60 shadow-xl rounded-[32px]">
                  
                  {/* Quote decoration */}
                  <Quote className="absolute top-6 right-8 w-16 h-16 text-primary-blue/5 dark:text-primary-blue-light/5 rotate-180 shrink-0 pointer-events-none" />

                  {/* Rating Stars */}
                  <div className="flex gap-1 mb-6 text-amber-500">
                    {[...Array(testimonials[activeIdx].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-base sm:text-lg md:text-xl text-charcoal/90 dark:text-gray-200 italic leading-relaxed font-body mb-8">
                    &ldquo;{testimonials[activeIdx].story}&rdquo;
                  </p>

                  {/* User Profile */}
                  <div className="flex items-center gap-4 border-t border-primary-blue/10 dark:border-dark-border pt-6">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-primary-blue/20">
                      <Image
                        src={testimonials[activeIdx].avatar}
                        alt={testimonials[activeIdx].name}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <div className="text-left">
                      <h4 className="font-heading font-bold text-base text-charcoal dark:text-white leading-tight">
                        {testimonials[activeIdx].name}
                      </h4>
                      <p className="text-xs font-semibold text-primary-blue dark:text-primary-blue-light mt-0.5">
                        Owner of {testimonials[activeIdx].pet}
                      </p>
                    </div>
                  </div>

                </Card>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

        {/* Carousel Indicators / Dots */}
        <div className="flex justify-center gap-2.5 mt-8">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setDirection(idx > activeIdx ? 1 : -1);
                setActiveIdx(idx);
              }}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer focus:outline-none ${
                activeIdx === idx 
                  ? 'w-6 bg-primary-blue dark:bg-primary-blue-light' 
                  : 'w-2.5 bg-primary-blue/20 hover:bg-primary-blue/40 dark:bg-primary-blue-dark dark:hover:bg-primary-blue-dark'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
