'use client';

import { motion } from 'framer-motion';
import { GitBranch, FileText, RefreshCw, Target, ArrowRight } from 'lucide-react';

export default function SolutionSection() {
  const steps = [
    {
      number: '01',
      icon: <GitBranch className="w-8 h-8" />,
      title: 'Connect Your Codebase',
      description: 'Our VS Code extension securely accesses your repository (we never store your code - you use your own LLM keys)'
    },
    {
      number: '02',
      icon: <FileText className="w-8 h-8" />,
      title: 'Auto-Generate Rich Context',
      description: 'We create detailed definitions for every column, including business meaning, data types, NULL meanings, relationships, and constraints'
    },
    {
      number: '03',
      icon: <RefreshCw className="w-8 h-8" />,
      title: 'Sync Business Documentation',
      description: 'Automatically generate and maintain documentation that stays current with your actual codebase'
    },
    {
      number: '04',
      icon: <Target className="w-8 h-8" />,
      title: '100% AI Accuracy',
      description: 'Every AI tool - Databricks Genie, Snowflake Cortex, MongoDB Atlas, your custom agents - now has perfect context'
    }
  ];

  const contextItems = [
    'Business meaning & purpose',
    'Data type specifications',
    'What NULL means in this specific context',
    'Relationships to other tables/columns',
    'Business rules & constraints'
  ];

  return (
    <section id="solution" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            The <span className="text-blue-600">Metadata Foundation</span> Layer
          </h2>
          <p className="text-2xl text-gray-700 font-medium">
            We Don't Build AI. We Make Your AI <span className="text-blue-600">Infinitely Smarter.</span>
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start gap-6"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                    {step.number}
                  </div>
                </div>
                <div className="flex-grow">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="text-blue-600">
                      {step.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-gray-700">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white rounded-lg shadow-xl p-8"
          >
            <h4 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />
              Rich Context Generation
            </h4>
            <div className="space-y-4">
              {contextItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3"
                >
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <p className="text-gray-700">{item}</p>
                </motion.div>
              ))}
            </div>
            
            <div className="mt-8 p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-5 h-5 text-blue-600" />
                <span className="font-medium text-blue-900">Result</span>
              </div>
              <p className="text-blue-800 text-sm">
                Every AI interaction becomes precise, contextual, and business-aligned
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-4 px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer">
            <span className="font-semibold">See the transformation in action</span>
            <ArrowRight className="w-5 h-5" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}