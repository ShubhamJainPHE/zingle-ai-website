'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';

export default function AccuracyChart() {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-white rounded-lg shadow-xl p-8">
      <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
        AI Accuracy: Before vs After Zingle
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Before Zingle */}
        <div className="text-center">
          <div className="mb-6">
            <div className="flex items-center justify-center gap-2 mb-4">
              <TrendingDown className="w-6 h-6 text-red-600" />
              <h4 className="text-xl font-bold text-red-800">Without Zingle</h4>
            </div>
            
            <div className="relative h-64 bg-gray-100 rounded-lg overflow-hidden">
              <motion.div
                className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-red-600 to-red-400 flex items-end justify-center pb-4"
                initial={{ height: '0%' }}
                animate={{ height: animated ? '33%' : '0%' }}
                transition={{ duration: 2, ease: 'easeOut' }}
              >
                <span className="text-white font-bold text-2xl">33%</span>
              </motion.div>
              
              {/* Animated failure indicators */}
              <div className="absolute inset-0 flex flex-col justify-center items-center space-y-2 p-4">
                {animated && (
                  <>
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 2.5, duration: 0.5 }}
                      className="text-red-700 text-sm bg-red-100 px-2 py-1 rounded"
                    >
                      "Which revenue?"
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 3, duration: 0.5 }}
                      className="text-red-700 text-sm bg-red-100 px-2 py-1 rounded"
                    >
                      "Data unclear"
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 3.5, duration: 0.5 }}
                      className="text-red-700 text-sm bg-red-100 px-2 py-1 rounded"
                    >
                      "Need clarification"
                    </motion.div>
                  </>
                )}
              </div>
            </div>
            
            <div className="mt-4 space-y-2">
              <div className="text-red-700 font-medium">Accuracy Rate: 33%</div>
              <div className="text-sm text-gray-600">67% of queries fail or confuse users</div>
            </div>
          </div>
        </div>

        {/* After Zingle */}
        <div className="text-center">
          <div className="mb-6">
            <div className="flex items-center justify-center gap-2 mb-4">
              <TrendingUp className="w-6 h-6 text-green-600" />
              <h4 className="text-xl font-bold text-green-800">With Zingle</h4>
            </div>
            
            <div className="relative h-64 bg-gray-100 rounded-lg overflow-hidden">
              <motion.div
                className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-green-600 to-green-400 flex items-end justify-center pb-4"
                initial={{ height: '0%' }}
                animate={{ height: animated ? '100%' : '0%' }}
                transition={{ duration: 2, ease: 'easeOut', delay: 0.5 }}
              >
                <span className="text-white font-bold text-2xl">100%</span>
              </motion.div>
              
              {/* Animated success indicators */}
              <div className="absolute inset-0 flex flex-col justify-center items-center space-y-2 p-4">
                {animated && (
                  <>
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 3, duration: 0.5 }}
                      className="text-green-700 text-sm bg-green-100 px-2 py-1 rounded"
                    >
                      ✓ Instant accuracy
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 3.5, duration: 0.5 }}
                      className="text-green-700 text-sm bg-green-100 px-2 py-1 rounded"
                    >
                      ✓ Perfect context
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 4, duration: 0.5 }}
                      className="text-green-700 text-sm bg-green-100 px-2 py-1 rounded"
                    >
                      ✓ Zero confusion
                    </motion.div>
                  </>
                )}
              </div>
            </div>
            
            <div className="mt-4 space-y-2">
              <div className="text-green-700 font-medium">Accuracy Rate: 100%</div>
              <div className="text-sm text-gray-600">Every query gets the right answer</div>
            </div>
          </div>
        </div>
      </div>

      {/* Impact Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: animated ? 1 : 0, y: animated ? 0 : 20 }}
        transition={{ delay: 4.5, duration: 0.8 }}
        className="mt-8 pt-8 border-t border-gray-200"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="bg-green-50 rounded-lg p-4">
            <div className="text-2xl font-bold text-green-600 mb-1">+67%</div>
            <div className="text-sm text-green-800">Accuracy Improvement</div>
          </div>
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="text-2xl font-bold text-blue-600 mb-1">-87%</div>
            <div className="text-sm text-blue-800">Support Tickets</div>
          </div>
          <div className="bg-purple-50 rounded-lg p-4">
            <div className="text-2xl font-bold text-purple-600 mb-1">$1.2M</div>
            <div className="text-sm text-purple-800">Annual Savings</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}