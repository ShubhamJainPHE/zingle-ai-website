'use client';

import { motion } from 'framer-motion';
import { Download, Scan, RefreshCw, Target, ArrowRight } from 'lucide-react';

export default function SolutionSectionV2() {
  const steps = [
    {
      number: '1',
      icon: <Download className="w-8 h-8" />,
      title: 'Install Extension',
      description: '30-second VS Code install'
    },
    {
      number: '2',
      icon: <Scan className="w-8 h-8" />,
      title: 'Scan Codebase',
      description: 'We read your business logic'
    },
    {
      number: '3',
      icon: <Target className="w-8 h-8" />,
      title: 'Perfect AI',
      description: '100% accurate responses'
    }
  ];

  return (
    <section id="solution" className="py-20 bg-blue-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-6">
            The <span className="text-yellow-300">3-Step Fix</span>
          </h2>
          <p className="text-2xl text-blue-100 max-w-2xl mx-auto">
            We don't replace your AI. We make it actually understand your business.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-20 h-20 bg-yellow-400 text-blue-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold">{step.number}</span>
              </div>
              <div className="text-yellow-300 mb-4 flex justify-center">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-blue-100">{step.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white/10 backdrop-blur-sm rounded-lg p-8 border border-white/20 max-w-4xl mx-auto"
        >
          <h3 className="text-2xl font-bold text-center mb-8">What We Actually Do</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold text-yellow-300 mb-4">Traditional Data Catalogs</h4>
              <div className="bg-red-500/20 rounded p-4 border border-red-400/30">
                <p className="text-sm text-red-100">❌ List column names</p>
                <p className="text-sm text-red-100">❌ Basic data types</p>
                <p className="text-sm text-red-100">❌ Manual updates</p>
                <p className="text-sm text-red-100">❌ No business context</p>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-yellow-300 mb-4">Zingle AI Foundation</h4>
              <div className="bg-green-500/20 rounded p-4 border border-green-400/30">
                <p className="text-sm text-green-100">✅ Understand business logic</p>
                <p className="text-sm text-green-100">✅ Map relationships</p>
                <p className="text-sm text-green-100">✅ Auto-sync with code</p>
                <p className="text-sm text-green-100">✅ Rich context for AI</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button className="inline-flex items-center gap-4 px-8 py-4 bg-yellow-400 text-blue-900 text-lg font-bold rounded-lg hover:bg-yellow-300 transition-colors">
            <span>Try it on your codebase now</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}