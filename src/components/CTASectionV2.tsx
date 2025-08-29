'use client';

import { motion } from 'framer-motion';
import { Download, Calendar, ArrowRight, Zap } from 'lucide-react';

export default function CTASectionV2() {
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
          <h2 className="text-5xl font-bold mb-6">
            Stop Wasting Money on <span className="text-red-300">Wrong AI</span>
          </h2>
          <p className="text-2xl text-blue-100 max-w-2xl mx-auto mb-8">
            30 minutes to perfect AI. Forever.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-yellow-400 text-blue-900 text-xl font-bold rounded-lg hover:bg-yellow-300 transition-colors shadow-lg flex items-center gap-3"
            >
              <Download className="w-6 h-6" />
              Install VS Code Extension
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border-2 border-white text-white text-xl font-bold rounded-lg hover:bg-white hover:text-blue-600 transition-colors flex items-center gap-3"
            >
              <Calendar className="w-6 h-6" />
              Book Enterprise Demo
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-white/10 backdrop-blur-sm rounded-lg p-8 border border-white/20 max-w-4xl mx-auto mb-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-yellow-300 mb-2">Free</div>
              <div className="text-blue-100 mb-4">Developer Trial</div>
              <ul className="text-sm text-blue-200 space-y-2">
                <li>✅ VS Code extension</li>
                <li>✅ Up to 10 tables</li>
                <li>✅ Basic metadata</li>
              </ul>
            </div>
            <div className="border-2 border-yellow-400 rounded-lg p-6">
              <div className="text-3xl font-bold text-yellow-300 mb-2">$499/mo</div>
              <div className="text-blue-100 mb-4">Team</div>
              <ul className="text-sm text-blue-200 space-y-2">
                <li>✅ Unlimited tables</li>
                <li>✅ 10 team members</li>
                <li>✅ API access</li>
                <li>✅ Slack integration</li>
              </ul>
            </div>
            <div>
              <div className="text-3xl font-bold text-yellow-300 mb-2">Custom</div>
              <div className="text-blue-100 mb-4">Enterprise</div>
              <ul className="text-sm text-blue-200 space-y-2">
                <li>✅ White-glove setup</li>
                <li>✅ Custom integrations</li>
                <li>✅ Dedicated support</li>
                <li>✅ SLA guarantees</li>
              </ul>
            </div>
          </div>
          
          <div className="text-center mt-8 pt-8 border-t border-white/20">
            <p className="text-blue-100 mb-2">
              ⚡ Setup in 30 minutes • 🔒 SOC 2 certified • 💰 14-day money-back guarantee
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-2xl font-bold text-yellow-300 mb-4">
            Every enterprise needs accurate AI.
          </p>
          <p className="text-xl text-blue-100">
            Build the foundation now, or keep fixing symptoms forever.
          </p>
          
          <div className="mt-8">
            <div className="inline-flex items-center gap-2 text-blue-200">
              <Zap className="w-5 h-5 text-yellow-300" />
              <span>Join 500+ enterprises who've eliminated AI confusion</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}