'use client';

import { motion } from 'framer-motion';
import { Award, Shield, Globe, Users, CheckCircle } from 'lucide-react';

export default function SocialProofSection() {
  const certifications = [
    { icon: <CheckCircle className="w-6 h-6" />, text: 'SOC 2 Type II Certified' },
    { icon: <CheckCircle className="w-6 h-6" />, text: 'GDPR & CCPA Compliant' },
    { icon: <CheckCircle className="w-6 h-6" />, text: 'Multi-cloud deployment' },
    { icon: <CheckCircle className="w-6 h-6" />, text: 'Single sign-on integration' }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-8">
              Backed by <span className="text-blue-600">the Best</span>
            </h2>
            
            <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Funded by Accel and Nexus</h3>
                  <p className="text-gray-600">The same VCs who backed Facebook, Dropbox, and Slack</p>
                </div>
              </div>
              
              <div className="flex items-center gap-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600 mb-1">$15M</div>
                  <div className="text-sm text-gray-600">Series A</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600 mb-1">500+</div>
                  <div className="text-sm text-gray-600">Enterprise Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600 mb-1">99.9%</div>
                  <div className="text-sm text-gray-600">Uptime SLA</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-8 h-8" />
                <h3 className="text-xl font-bold">Enterprise Trust</h3>
              </div>
              <p className="text-green-100 mb-4">
                Used by Fortune 500 companies to secure their AI infrastructure and eliminate data confusion
              </p>
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5" />
                <span className="text-sm">Available in 40+ countries</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-gray-900 mb-8">
              Built for <span className="text-blue-600">Enterprise Scale</span>
            </h3>
            
            <div className="space-y-4 mb-8">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-sm border border-green-200"
                >
                  <div className="text-green-600">
                    {cert.icon}
                  </div>
                  <span className="font-medium text-gray-900">{cert.text}</span>
                </motion.div>
              ))}
            </div>

            <div className="bg-gray-900 text-white rounded-lg p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Trusted by Data Leaders</h4>
                  <p className="text-gray-300 text-sm mb-4">
                    "Zingle eliminated 80% of our data team's time spent on column explanations. 
                    Our AI responses went from 'maybe correct' to 'definitely correct' overnight."
                  </p>
                  <div className="text-sm text-gray-400">
                    — Head of Data, Fortune 100 Retailer
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-gray-800">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-400 mb-1">15TB+</div>
                  <div className="text-xs text-gray-400">Data Processed</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-400 mb-1">50K+</div>
                  <div className="text-xs text-gray-400">Tables Mapped</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-400 mb-1">2M+</div>
                  <div className="text-xs text-gray-400">AI Queries Enhanced</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}