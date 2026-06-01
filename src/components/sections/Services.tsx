'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Stethoscope, Syringe, HeartPulse, Activity, Scissors, FlaskConical, Pill, Sparkles, ArrowRight } from 'lucide-react';
import Card from '../ui/Card';

const services = [
  {
    id: 'general-checkup',
    icon: <Stethoscope className="w-6 h-6" />,
    title: 'General Checkups',
    description: 'Comprehensive physical exams, weight checks, nutritional counseling, and preventative health screenings for all life stages.',
  },
  {
    id: 'vaccinations',
    icon: <Syringe className="w-6 h-6" />,
    title: 'Vaccinations',
    description: 'Tailored immunization schedules to protect your pets against common infectious diseases and maintain overall immunity.',
  },
  {
    id: 'emergency-care',
    icon: <HeartPulse className="w-6 h-6 text-red-500 dark:text-red-400" />,
    title: 'Emergency Care',
    description: 'Immediate triage, trauma management, and intensive care services available during operating hours with highly trained staff.',
    isEmergency: true,
  },
  {
    id: 'surgery',
    icon: <Activity className="w-6 h-6" />,
    title: 'Surgery',
    description: 'Advanced sterile surgical facility conducting routine procedures and complex soft-tissue surgeries with full anesthesia monitoring.',
  },
  {
    id: 'diagnostics',
    icon: <FlaskConical className="w-6 h-6" />,
    title: 'Diagnostics',
    description: 'In-house laboratory tests, digital X-rays, and blood analysis providing precise diagnostic results within minutes.',
  },
  {
    id: 'pharmacy',
    icon: <Pill className="w-6 h-6" />,
    title: 'Pharmacy',
    description: 'Fully stocked pharmacy carrying verified prescription medicines, flea/tick preventatives, and therapeutic pet foods.',
  },
  {
    id: 'dental-care',
    icon: <Sparkles className="w-6 h-6" />,
    title: 'Dental Care',
    description: 'Professional ultrasonic scaling, polishing, dental radiography, and extractions to combat periodontal disease.',
  },
  {
    id: 'grooming',
    icon: <Scissors className="w-6 h-6" />,
    title: 'Grooming',
    description: 'Professional bathing, styling, nail trimming, and ear cleaning to keep your pets looking, feeling, and smelling clean.',
  },
];

export default function Services() {
  const handleServiceSelect = (serviceTitle: string) => {
    localStorage.setItem('selectedService', serviceTitle);
    window.dispatchEvent(new Event('selectedServiceChanged'));
    const el = document.querySelector('#booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-24 bg-warm-beige dark:bg-dark-bg relative overflow-hidden">
      {/* Background glow decoration */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] rounded-full bg-primary-blue/5 blur-[120px] pointer-events-none" />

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
            Our Veterinary Specialties
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-base text-charcoal-light dark:text-gray-300 leading-relaxed"
          >
            We provide a complete ecosystem of clinical care, surgery, spa, and emergency services designed to give your pets the happiest, healthiest lives possible.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="h-full flex"
            >
              <Card
                className={`flex flex-col justify-between h-full border transition-colors duration-300 w-full ${
                  service.isEmergency
                    ? 'border-red-500/20 dark:border-red-900/30 bg-red-500/[0.01]'
                    : 'border-primary-blue/5 hover:border-primary-blue/20'
                }`}
              >
                <div>
                  {/* Icon Frame */}
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 shadow-sm ${
                      service.isEmergency
                        ? 'bg-red-500/10 text-red-500'
                        : 'bg-primary-blue/10 dark:bg-primary-blue-dark/30 text-primary-blue dark:text-primary-blue-light'
                    }`}
                  >
                    {service.icon}
                  </div>
                  
                  {/* Service Details */}
                  <h3 className="font-heading font-bold text-xl text-charcoal dark:text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm text-charcoal-light dark:text-gray-400 leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                {/* Interactive CTA */}
                <button
                  onClick={() => handleServiceSelect(service.title)}
                  className="flex items-center gap-1.5 text-xs font-bold text-primary-blue dark:text-primary-blue-light hover:text-primary-blue-dark dark:hover:text-primary-blue-light hover:translate-x-1 transition-all duration-300 group cursor-pointer focus:outline-none"
                >
                  <span>Book This Service</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </Card>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
