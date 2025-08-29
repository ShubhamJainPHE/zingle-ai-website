'use client';

import { motion } from 'framer-motion';
import { Download, Calendar, Play, ArrowRight } from 'lucide-react';

export default function CTASection() {
  const steps = [
    {
      number: '1',
      title: 'Install our VS Code extension',
      subtitle: '(30 seconds)',
      icon: <Download className="w-6 h-6" />
    },
    {
      number: '2',
      title: 'Connect your codebase with one click',
      subtitle: '',
      icon: <ArrowRight className="w-6 h-6" />
    },
    {
      number: '3',
      title: 'Experience 100% accurate AI responses',
      subtitle: '',
      icon: <Play className="w-6 h-6" />
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Transform Your <span className="text-yellow-300">AI Today</span>
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
            Ready to Fix Your AI's Foundation?
          </p>
          <p className="text-lg text-blue-200 max-w-2xl mx-auto">
            Get started in 3 simple steps and experience the difference that perfect metadata makes
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold">{step.number}</span>
                </div>
                <div className="flex justify-center mb-3 text-blue-300">
                  {step.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                {step.subtitle && (
                  <p className="text-sm text-blue-200">{step.subtitle}</p>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-blue-600 text-lg font-bold rounded-lg hover:bg-gray-100 transition-colors shadow-lg flex items-center gap-3"
            >
              <Download className="w-6 h-6" />
              Get VS Code Extension
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border-2 border-white text-white text-lg font-bold rounded-lg hover:bg-white hover:text-blue-600 transition-colors flex items-center gap-3"
            >
              <Calendar className="w-6 h-6" />
              Book Demo
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-yellow-500 text-blue-900 text-lg font-bold rounded-lg hover:bg-yellow-400 transition-colors flex items-center gap-3"
            >
              <Play className="w-6 h-6" />
              See Live Example
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="bg-white/10 backdrop-blur-sm rounded-lg p-8 border border-white/20"
        >
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold mb-4">Start Free, Scale When Ready</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-300 mb-2">Free</div>
                <div className="text-sm text-blue-200">VS Code Extension</div>
                <div className="text-xs text-blue-300 mt-1">Up to 5 tables</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-300 mb-2">$99/mo</div>
                <div className="text-sm text-blue-200">Team Plan</div>
                <div className="text-xs text-blue-300 mt-1">Unlimited tables, 5 users</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-300 mb-2">Custom</div>
                <div className="text-sm text-blue-200">Enterprise</div>
                <div className="text-xs text-blue-300 mt-1">White-glove setup</div>
              </div>
            </div>
          </div>
          
          <div className="text-center pt-6 border-t border-white/20">
            <p className="text-blue-100 mb-4">
              ✅ 14-day free trial • ✅ No credit card required • ✅ Setup in minutes
            </p>
            <p className="text-sm text-blue-200">
              Join 500+ enterprises who've eliminated AI confusion with Zingle
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-xl text-blue-100 font-medium">
            Every enterprise will need AI-ready metadata.
          </p>
          <p className="text-lg text-blue-200 mt-2">
            The question is: will you build the foundation now, or keep bandaging the symptoms?
          </p>
        </motion.div>
      </div>
    </section>
  );
}