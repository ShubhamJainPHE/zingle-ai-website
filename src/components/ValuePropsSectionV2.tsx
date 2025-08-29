'use client';

import { motion } from 'framer-motion';
import { Target, Zap, Clock, Shield } from 'lucide-react';

export default function ValuePropsSectionV2() {
  const valueProps = [
    {
      icon: <Target className="w-8 h-8" />,
      title: '100% Accuracy Guarantee',
      metric: '67% → 100%',
      description: 'No more wrong answers from Databricks, Snowflake, or custom agents'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Works With Everything',
      metric: '15+ Platforms',
      description: 'Enhance existing AI tools instead of replacing your entire stack'
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: '30-Minute Setup',
      metric: '< 1 Hour',
      description: 'Install extension, scan code, perfect AI responses immediately'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Enterprise Security',
      metric: 'SOC 2 + GDPR',
      description: 'Your code stays in your environment. We never store anything.'
    }
  ];

  return (
    <section id="value-props" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Why Fortune 500s Choose <span className="text-blue-600">Zingle</span>
          </h2>
          <p className="text-xl text-gray-700">
            The only AI accuracy solution built for enterprise scale
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {valueProps.map((prop, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-8 bg-blue-50 rounded-lg border-2 border-blue-100 hover:border-blue-300 transition-colors"
            >
              <div className="text-blue-600 mb-4 flex justify-center">
                {prop.icon}
              </div>
              <div className="text-2xl font-bold text-blue-600 mb-2">{prop.metric}</div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">{prop.title}</h3>
              <p className="text-gray-700 text-sm">{prop.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gray-900 text-white rounded-lg p-8 text-center"
        >
          <h3 className="text-2xl font-bold mb-4">Real Enterprise Impact</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
            <div>
              <div className="text-3xl font-bold text-green-400 mb-2">$1.2M</div>
              <div className="text-gray-300 text-sm">Annual savings from eliminating data team interruptions</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-400 mb-2">3 sec</div>
              <div className="text-gray-300 text-sm">Average time to get accurate AI response</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-400 mb-2">87%</div>
              <div className="text-gray-300 text-sm">Reduction in AI-related support tickets</div>
            </div>
          </div>
          <p className="text-gray-300 italic">
            "Our CEO went from questioning every AI insight to trusting them completely"
          </p>
        </motion.div>
      </div>
    </section>
  );
}