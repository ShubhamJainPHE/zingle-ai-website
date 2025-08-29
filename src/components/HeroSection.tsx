'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="pt-20 pb-16 bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6"
          >
            Your Enterprise AI is Only as Smart as Your{' '}
            <span className="text-blue-600">Metadata</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl sm:text-2xl text-gray-700 mb-8 max-w-4xl mx-auto"
          >
            We turn your codebase into the foundation for{' '}
            <span className="font-semibold text-blue-600">100% accurate AI</span>{' '}
            across Databricks, Snowflake, MongoDB, and every AI agent you build.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <button className="px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-lg flex items-center gap-2">
              See 100% Accuracy in Action
              <Play size={20} />
            </button>
            <button className="px-8 py-4 border-2 border-blue-600 text-blue-600 text-lg font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition-colors flex items-center gap-2">
              Get VS Code Extension
              <ArrowRight size={20} />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="relative max-w-5xl mx-auto"
          >
            <div className="bg-white rounded-lg shadow-2xl p-8 border">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <div className="ml-4 text-sm text-gray-500 font-mono">VS Code Extension</div>
              </div>
              <div className="bg-gray-50 rounded p-6 font-mono text-sm">
                <div className="text-green-600 mb-2"># Zingle AI automatically generates rich metadata</div>
                <div className="text-gray-800">
                  <span className="text-blue-600">column:</span> customer_status<br/>
                  <span className="text-blue-600">type:</span> INTEGER<br/>
                  <span className="text-blue-600">business_meaning:</span> Customer lifecycle stage<br/>
                  <span className="text-blue-600">values:</span><br/>
                  <span className="ml-4">1 = Active paying customer</span><br/>
                  <span className="ml-4">2 = Trial period</span><br/>
                  <span className="ml-4">3 = Churned, eligible for winback</span><br/>
                  <span className="text-blue-600">null_meaning:</span> Customer record created but status not yet determined
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-12 text-sm text-gray-600"
          >
            <p>✅ SOC 2 Certified • ✅ Your code never leaves your environment • ✅ Works with existing AI tools</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}