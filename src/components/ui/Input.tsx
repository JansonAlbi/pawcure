'use client';

import React from 'react';

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
};

export function Input({ label, error, className = '', ...props }: InputProps) {
  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      {label && (
        <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-light dark:text-gray-400">
          {label}
        </label>
      )}
      <input
        className={`w-full px-4 py-3 rounded-xl border bg-warm-beige/60 backdrop-blur-sm dark:bg-dark-card/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-blue/40 dark:focus:ring-primary-blue-light/40 text-sm ${
          error
            ? 'border-red-500 focus:border-red-500'
            : 'border-primary-blue/10 dark:border-dark-border focus:border-primary-blue dark:focus:ring-primary-blue-light'
        } dark:text-gray-100 text-charcoal`}
        {...props}
      />
      {error && <span className="text-xs text-red-500 font-medium">{error}</span>}
    </div>
  );
}

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  error?: string;
};

export function Textarea({ label, error, className = '', ...props }: TextareaProps) {
  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      {label && (
        <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-light dark:text-gray-400">
          {label}
        </label>
      )}
      <textarea
        rows={4}
        className={`w-full px-4 py-3 rounded-xl border bg-warm-beige/60 backdrop-blur-sm dark:bg-dark-card/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-blue/40 dark:focus:ring-primary-blue-light/40 text-sm resize-none ${
          error
            ? 'border-red-500 focus:border-red-500'
            : 'border-primary-blue/10 dark:border-dark-border focus:border-primary-blue dark:focus:ring-primary-blue-light'
        } dark:text-gray-100 text-charcoal`}
        {...props}
      />
      {error && <span className="text-xs text-red-500 font-medium">{error}</span>}
    </div>
  );
}

type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
};

export function Select({ label, error, options, className = '', ...props }: SelectProps) {
  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      {label && (
        <label className="text-xs font-semibold uppercase tracking-wider text-charcoal-light dark:text-gray-400">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          className={`w-full px-4 py-3 rounded-xl border bg-warm-beige/60 backdrop-blur-sm dark:bg-dark-card/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-blue/40 dark:focus:ring-primary-blue-light/40 text-sm appearance-none ${
            error
              ? 'border-red-500 focus:border-red-500'
              : 'border-primary-blue/10 dark:border-dark-border focus:border-primary-blue dark:focus:border-primary-blue-light'
          } dark:text-gray-100 text-charcoal cursor-pointer`}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-warm-beige dark:bg-dark-bg text-charcoal dark:text-gray-100">
              {opt.label}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-charcoal-light dark:text-gray-400">
          <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
            <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
          </svg>
        </div>
      </div>
      {error && <span className="text-xs text-red-500 font-medium">{error}</span>}
    </div>
  );
}
