'use client';

import { motion } from 'framer-motion';
import { AlertTriangle, X, DollarSign, Clock, Brain, Database } from 'lucide-react';

export default function ProblemSection() {
  const problems = [
    {
      icon: <Database className="w-6 h-6" />,
      text: '"Revenue" means different things in sales_table vs billing_table'
    },
    {
      icon: <AlertTriangle className="w-6 h-6" />,
      text: 'NULL values have 47 different business meanings across your systems'
    },
    {
      icon: <Brain className="w-6 h-6" />,
      text: 'AI agents make decisions on incomplete, mislabeled, or conflicting data'
    },
    {
      icon: <Clock className="w-6 h-6" />,
      text: 'Data teams spend 80% of their time explaining what columns actually mean'
    }
  ];

  return (
    <section id="problem" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            The <span className="text-red-600">$2.6 Trillion</span> AI Accuracy Crisis
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Enterprise AI tools fail <span className="font-bold text-red-600">67% of the time</span>. Here's why:
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex items-start gap-4 p-6 bg-red-50 rounded-lg border border-red-200"
            >
              <div className="flex-shrink-0 text-red-600 mt-1">
                <X className="w-6 h-6" />
              </div>
              <div className="flex items-center gap-3">
                <div className="text-red-600">
                  {problem.icon}
                </div>
                <p className="text-gray-800 font-medium">{problem.text}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-lg text-gray-700 mb-8">
            The result? Your <span className="font-semibold">Databricks Genie</span> gives wrong answers. 
            Your <span className="font-semibold">Snowflake Cortex</span> hallucinates. 
            Your <span className="font-semibold">custom AI agents</span> are confidently incorrect.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gray-900 text-white rounded-lg p-8 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 to-orange-500"></div>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0">
              <DollarSign className="w-6 h-6" />
            </div>
            <div>
              <p className="text-lg italic mb-2">
                "We spent $2M on AI tools that couldn't tell the difference between 'active users' and 'registered users'"
              </p>
              <p className="text-gray-400 font-medium">— Fortune 500 CTO</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}