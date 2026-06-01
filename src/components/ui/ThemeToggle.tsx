'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@/app/providers';
import { useMounted } from '@/hooks/use-mounted';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const mounted = useMounted();

  if (!mounted) {
    return <div className="w-10 h-10 rounded-full bg-primary-blue/5 border border-primary-blue/10 animate-pulse" />;
  }

  return (
    <motion.button
      onClick={toggleTheme}
      whileHover={{ scale: 1.1, rotate: theme === 'light' ? 15 : -15 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      className="p-2.5 rounded-full glass-panel border border-primary-blue/10 dark:border-primary-blue-dark/30 text-primary-blue dark:text-primary-blue-light hover:text-primary-blue-dark dark:hover:text-primary-blue-light shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-blue/40 cursor-pointer"
      aria-label="Toggle theme"
    >
      {theme === 'light' ? (
        <Moon className="w-5 h-5" />
      ) : (
        <Sun className="w-5 h-5" />
      )}
    </motion.button>
  );
}
