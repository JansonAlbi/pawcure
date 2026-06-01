'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Accordion from '../ui/Accordion';

const faqItems = [
  {
    id: 'hours-emergency',
    question: 'What are your operating timings, and do you handle emergencies?',
    answer: 'We are open daily from 10:00 AM to 9:30 PM. For emergency triage during these hours, please call our emergency hotline (+91 89048 03003) or walk in directly. We maintain dedicated clinical staff ready to handle emergencies immediately.',
  },
  {
    id: 'location',
    question: 'Where is Pawcure Pet Hospital located?',
    answer: 'We are located at 1235, basement, 9th Cross Cross Road, below Sangeetha Mobile, Ananth Nagar Phase 2, Electronic City, Bengaluru, Karnataka 560100. Valet/basement parking spaces are available nearby.',
  },
  {
    id: 'surgeries',
    question: 'Do you conduct major soft-tissue and spay/neuter surgeries?',
    answer: 'Yes. We host a high-spec sterile surgical theater where we perform routine procedures (spay/neuter, mass removals) as well as complex soft-tissue operations. Every patient undergoing anesthesia is monitored with multiparameter ECG and pulse-oximetry machines under dedicated veterinary observation.',
  },
  {
    id: 'bookings',
    question: 'How do I book an appointment?',
    answer: 'We have made booking incredibly simple. Instead of filling out lengthy forms, you can contact our desk directly by calling us or starting a chat on WhatsApp. Our team will coordinate and confirm your appointment slot in real-time.',
  },
  {
    id: 'dental',
    question: 'Do you provide veterinary dental cleanings?',
    answer: 'Yes, we provide dental scaling and polishing using high-frequency ultrasonic scalers. Oral health is critical for preventing plaque buildup, which can lead to bacterial heart or kidney issues in older animals.',
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-24 bg-warm-beige dark:bg-dark-bg relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-primary-blue/5 blur-3xl pointer-events-none" />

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
            Frequently Asked Questions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-base text-charcoal-light dark:text-gray-300"
          >
            Find quick answers to common queries about our clinical processes, hours, services, and booking procedures.
          </motion.p>
        </div>

        {/* Accordion Component */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full max-w-4xl mx-auto bg-warm-beige/60 dark:bg-dark-card/30 backdrop-blur-sm rounded-[32px] p-6 md:p-10 border border-primary-blue/10 dark:border-primary-blue-dark/10 shadow-lg"
        >
          <Accordion items={faqItems} />
        </motion.div>

      </div>
    </section>
  );
}
