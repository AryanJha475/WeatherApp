import React from 'react';
import { FaLinkedin } from 'react-icons/fa';

export const AboutSection: React.FC = () => {
  return (
    <footer className="w-full bg-slate-900 border-t border-slate-800 mt-12 py-8 px-4 text-slate-400">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="text-lg font-semibold text-slate-200">
            Built by Aryan <span className="mx-2 text-slate-600">|</span> VIT-AP University
          </p>
          <p className="text-sm mt-1">B.Tech CSE (AI & ML)</p>
        </div>
        
        <div className="text-center md:text-right max-w-lg bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
          <p className="text-xs leading-relaxed mb-2">
            <strong>PM Accelerator</strong> is a product management training program that equips aspiring and experienced PMs with real-world skills, mentorship, and a global community to accelerate their careers in product management.
          </p>
          <a 
            href="https://linkedin.com/company/pmaccelerator" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors"
          >
            <FaLinkedin /> Learn more on LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
};
