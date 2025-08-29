'use client';

import { motion } from 'framer-motion';
import { Clock, CheckCircle, AlertTriangle } from 'lucide-react';

export default function UseCasesSection() {
  return (
    <section id="use-cases" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            See the <span className="text-blue-600">Magic</span> in Action
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Transform confusing AI interactions into precise, business-aligned responses
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-red-50 border-2 border-red-200 rounded-lg p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <AlertTriangle className="w-8 h-8 text-red-600" />
                <h3 className="text-2xl font-bold text-red-800">Before Zingle</h3>
              </div>

              <div className="space-y-6">
                <div className="bg-white rounded-lg p-6 border-l-4 border-red-500">
                  <div className="mb-3">
                    <span className="font-semibold text-gray-900">CEO:</span>
                    <span className="text-gray-700 ml-2">"Show me Q4 revenue by region"</span>
                  </div>
                  <div className="mb-3">
                    <span className="font-semibold text-red-600">AI Tool:</span>
                    <span className="text-gray-700 ml-2">"Which revenue? We have 7 different definitions across your databases"</span>
                  </div>
                  <div className="flex items-center gap-2 mt-4">
                    <Clock className="w-5 h-5 text-red-600" />
                    <span className="font-semibold text-red-600">Result: 3 hours of data team troubleshooting</span>
                  </div>
                </div>

                <div className="bg-gray-100 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-3">Common Problems:</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Data teams constantly interrupted for clarifications</li>
                    <li>• Multiple conflicting answers from different AI tools</li>
                    <li>• Business decisions delayed by data confusion</li>
                    <li>• Lost confidence in AI-generated insights</li>
                  </ul>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-green-50 border-2 border-green-200 rounded-lg p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <CheckCircle className="w-8 h-8 text-green-600" />
                <h3 className="text-2xl font-bold text-green-800">After Zingle</h3>
              </div>

              <div className="space-y-6">
                <div className="bg-white rounded-lg p-6 border-l-4 border-green-500">
                  <div className="mb-3">
                    <span className="font-semibold text-gray-900">CEO:</span>
                    <span className="text-gray-700 ml-2">"Show me Q4 revenue by region"</span>
                  </div>
                  <div className="mb-3">
                    <span className="font-semibold text-green-600">AI Tool:</span>
                    <span className="text-gray-700 ml-2">"Here's your recognized revenue by region, excluding refunds and pending transactions, as defined in your billing system"</span>
                  </div>
                  <div className="flex items-center gap-2 mt-4">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="font-semibold text-green-600">Result: Perfect answer in 3 seconds</span>
                  </div>
                </div>

                <div className="bg-green-100 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-3">Zingle Benefits:</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• AI understands exact business context</li>
                    <li>• Consistent answers across all platforms</li>
                    <li>• Data teams focus on analysis, not explanations</li>
                    <li>• Instant confidence in AI-generated insights</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <div className="bg-gradient-to-r from-gray-900 to-blue-900 text-white rounded-lg p-8">
              <h3 className="text-2xl font-bold mb-6">Real Impact Metrics</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-blue-400 mb-2">87%</div>
                  <div className="text-sm text-gray-300">Reduction in data team interruptions</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-blue-400 mb-2">3 sec</div>
                  <div className="text-sm text-gray-300">Average AI response time</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-blue-400 mb-2">100%</div>
                  <div className="text-sm text-gray-300">AI response accuracy</div>
                </div>
              </div>
              
              <div className="mt-8 pt-6 border-t border-gray-700">
                <p className="text-lg mb-4">
                  "Our CEO went from questioning every AI insight to trusting them completely. 
                  The transformation was immediate and dramatic."
                </p>
                <p className="text-sm text-gray-300">— VP of Data, Global SaaS Company</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}