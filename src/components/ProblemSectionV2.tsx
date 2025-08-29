'use client';

import { motion } from 'framer-motion';
import { AlertTriangle, TrendingDown, Clock, DollarSign } from 'lucide-react';

export default function ProblemSectionV2() {
  return (
    <section id="problem" className="py-20 bg-red-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-6">
            Your AI is <span className="text-yellow-300">Confidently Wrong</span>
          </h2>
          <p className="text-2xl text-red-100 max-w-3xl mx-auto">
            Enterprise AI fails <span className="font-bold">67% of the time</span> because it doesn't understand your business context
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <TrendingDown className="w-12 h-12 text-yellow-300 mx-auto mb-4" />
            <div className="text-3xl font-bold text-yellow-300 mb-2">67%</div>
            <div className="text-red-100">AI Failure Rate</div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Clock className="w-12 h-12 text-yellow-300 mx-auto mb-4" />
            <div className="text-3xl font-bold text-yellow-300 mb-2">80%</div>
            <div className="text-red-100">Time Explaining Data</div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <DollarSign className="w-12 h-12 text-yellow-300 mx-auto mb-4" />
            <div className="text-3xl font-bold text-yellow-300 mb-2">$2.6T</div>
            <div className="text-red-100">Lost to Bad Data</div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <AlertTriangle className="w-12 h-12 text-yellow-300 mx-auto mb-4" />
            <div className="text-3xl font-bold text-yellow-300 mb-2">47</div>
            <div className="text-red-100">NULL Meanings</div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white/10 backdrop-blur-sm rounded-lg p-8 border border-white/20 max-w-4xl mx-auto"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0">
              <DollarSign className="w-6 h-6 text-red-900" />
            </div>
            <div>
              <p className="text-xl font-semibold mb-2">
                "We spent $2M on AI tools that couldn't tell the difference between active users and registered users."
              </p>
              <p className="text-red-200">— Fortune 500 CTO</p>
              <div className="mt-4 pt-4 border-t border-white/20">
                <p className="text-red-100 font-medium">
                  Sound familiar? Your Databricks, Snowflake, and custom agents are making the same mistakes right now.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}