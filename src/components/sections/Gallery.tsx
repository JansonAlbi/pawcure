'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ZoomIn, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { PET_IMAGES } from './assets';

export default function Gallery() {
  const [filter, setFilter] = useState<'all' | 'consultation' | 'interior' | 'grooming'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { value: 'all', label: 'All Photos' },
    { value: 'consultation', label: 'Consultations' },
    { value: 'interior', label: 'Clinic Interiors' },
    { value: 'grooming', label: 'Grooming Spa' },
  ];

  const filteredImages = filter === 'all' 
    ? PET_IMAGES.gallery 
    : PET_IMAGES.gallery.filter(img => img.category === filter);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredImages.length);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredImages.length) % filteredImages.length);
    }
  };

  return (
    <section id="gallery" className="py-24 bg-warm-beige dark:bg-dark-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-charcoal dark:text-white mb-4"
          >
            Moments From Our Hospital
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-base text-charcoal-light dark:text-gray-300"
          >
            Take a visual tour through our state-of-the-art facilities, grooming suites, and heartwarming vet-patient consultation sessions.
          </motion.p>
        </div>

        {/* Filters Tabs */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setFilter(cat.value as 'all' | 'consultation' | 'interior' | 'grooming')}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary-blue/20 ${
                filter === cat.value
                  ? 'bg-primary-blue text-white shadow-md'
                  : 'glass-panel border-primary-blue/10 hover:border-primary-blue/30 text-charcoal-light dark:text-gray-300 hover:text-primary-blue'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid Layout */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((img, idx) => {
              // Find index in filteredImages to handle lightbox paging correctly
              return (
                <motion.div
                  key={img.src}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => setLightboxIndex(idx)}
                  className="relative group h-[280px] sm:h-[320px] rounded-[30px] overflow-hidden cursor-pointer shadow-md hover:shadow-xl border border-primary-blue/10 dark:border-primary-blue-dark/10"
                >
                  <Image
                    src={img.src}
                    alt={img.caption}
                    fill
                    sizes="(max-w-768px) 100vw, (max-w-1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  {/* Hover mask */}
                  <div className="absolute inset-0 bg-primary-blue-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-center text-white">
                    <motion.div
                      initial={{ scale: 0.8 }}
                      whileHover={{ scale: 1.1 }}
                      className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center mb-3"
                    >
                      <ZoomIn className="w-5 h-5 text-white" />
                    </motion.div>
                    <p className="font-heading font-semibold text-lg leading-snug">{img.caption}</p>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-primary-blue-light mt-1">{img.category}</span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Overlay Popup */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
              className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col justify-center items-center p-4 sm:p-8"
            >
              {/* Close Button */}
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/25 text-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-white/20"
                aria-label="Close Lightbox"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Navigation Arrows */}
              <button
                onClick={handlePrev}
                className="absolute left-4 p-3 rounded-full bg-white/5 hover:bg-white/15 text-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-white/20"
                aria-label="Previous Image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={handleNext}
                className="absolute right-4 p-3 rounded-full bg-white/5 hover:bg-white/15 text-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-white/20"
                aria-label="Next Image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Main Image Frame */}
              <div 
                className="relative w-full max-w-4xl h-[60vh] sm:h-[70vh] flex items-center justify-center"
                onClick={(e) => e.stopPropagation()} // Prevent closing when clicking image
              >
                <Image
                  src={filteredImages[lightboxIndex].src}
                  alt={filteredImages[lightboxIndex].caption}
                  fill
                  sizes="100vw"
                  className="object-contain rounded-2xl"
                  priority
                />
              </div>

              {/* Image Caption */}
              <div 
                className="text-center mt-6 max-w-xl"
                onClick={(e) => e.stopPropagation()}
              >
                <p className="text-white text-lg font-heading font-medium">
                  {filteredImages[lightboxIndex].caption}
                </p>
                <span className="text-xs uppercase font-bold tracking-widest text-primary-blue-light mt-1 inline-block">
                  {filteredImages[lightboxIndex].category}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
