'use client';

import { motion } from 'framer-motion';
import { Database, Brain, RefreshCw, Code } from 'lucide-react';

export default function TechnicalSection() {
  const technicalFeatures = [
    {
      icon: <Database className="w-8 h-8" />,
      title: 'Beyond Traditional Data Catalogs',
      description: 'We don\'t just list your columns. We understand your business logic at the code level.',
      details: [
        'Code-level analysis of data transformations',
        'Business rule extraction from application logic',
        'Automatic relationship mapping',
        'Context-aware semantic understanding'
      ]
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: 'Context-Aware Intelligence',
      description: 'Same NULL value, completely different business meanings. We capture all of it.',
      details: [
        'Column A: NULL = customer declined to provide data',
        'Column B: NULL = data not yet available from API',
        'Column C: NULL = system error during import'
      ]
    },
    {
      icon: <RefreshCw className="w-8 h-8" />,
      title: 'Always Up-to-Date',
      description: 'As your codebase evolves, we automatically update metadata and documentation.',
      details: [
        'Real-time codebase monitoring',
        'Automatic schema change detection',
        'Self-healing documentation',
        'Zero manual maintenance required'
      ]
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-6">
            The <span className="text-blue-400">Science</span> Behind the Magic
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Advanced metadata intelligence that goes beyond traditional approaches
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {technicalFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-sm rounded-lg p-8 border border-white/20"
            >
              <div className="text-blue-400 mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
              <p className="text-gray-300 mb-6">{feature.description}</p>
              <ul className="space-y-2">
                {feature.details.map((detail, detailIndex) => (
                  <li key={detailIndex} className="flex items-start gap-2 text-sm text-gray-400">
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-black/30 rounded-lg p-8 border border-blue-500/30"
        >
          <div className="flex items-center gap-4 mb-8">
            <Code className="w-10 h-10 text-blue-400" />
            <h3 className="text-2xl font-bold">How It Works Under the Hood</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold text-blue-400 mb-4">1. Code Analysis</h4>
              <div className="bg-gray-900 rounded p-4 font-mono text-sm text-green-400 mb-4">
                <div>// Zingle analyzes your code patterns</div>
                <div className="text-gray-500">if (user.status === 'active') &#123;</div>
                <div className="text-gray-500 ml-4">// Business logic extracted</div>
                <div className="text-gray-500">&#125;</div>
              </div>
              <p className="text-gray-300 text-sm">
                We parse your application code to understand how data is actually used in business logic.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-blue-400 mb-4">2. Metadata Generation</h4>
              <div className="bg-gray-900 rounded p-4 font-mono text-sm text-blue-400 mb-4">
                <div>user.status: &#123;</div>
                <div className="ml-4">meaning: "Customer lifecycle stage"</div>
                <div className="ml-4">values: &#123; active, trial, churned &#125;</div>
                <div className="ml-4">business_rules: [...] &#125;</div>
                <div>&#125;</div>
              </div>
              <p className="text-gray-300 text-sm">
                Rich metadata is automatically generated with complete business context.
              </p>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-700">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-blue-400 mb-2">10M+</div>
                <div className="text-sm text-gray-400">Lines of code analyzed</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-400 mb-2">50K+</div>
                <div className="text-sm text-gray-400">Tables mapped</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-400 mb-2">500ms</div>
                <div className="text-sm text-gray-400">Average processing time</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-400 mb-2">99.9%</div>
                <div className="text-sm text-gray-400">Context accuracy</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}