'use client';

import { motion } from 'framer-motion';
import { Download, Calendar, Play, FileText, Calculator, Users } from 'lucide-react';

export default function MultipleCTAs() {
  const ctas = [
    {
      id: 'primary',
      icon: <Download className="w-5 h-5" />,
      title: 'Install VS Code Extension',
      subtitle: 'Start fixing your AI in 30 seconds',
      buttonText: 'Free Install',
      buttonClass: 'bg-blue-600 text-white hover:bg-blue-700',
      priority: 'primary'
    },
    {
      id: 'demo',
      icon: <Calendar className="w-5 h-5" />,
      title: 'Book Enterprise Demo',
      subtitle: 'See ROI calculations for your specific use case',
      buttonText: 'Schedule Demo',
      buttonClass: 'bg-green-600 text-white hover:bg-green-700',
      priority: 'secondary'
    },
    {
      id: 'trial',
      icon: <Play className="w-5 h-5" />,
      title: 'Try Interactive Demo',
      subtitle: 'See wrong vs right AI responses live',
      buttonText: 'Play Demo',
      buttonClass: 'bg-purple-600 text-white hover:bg-purple-700',
      priority: 'tertiary'
    },
    {
      id: 'whitepaper',
      icon: <FileText className="w-5 h-5" />,
      title: 'Download Case Studies',
      subtitle: 'How Fortune 500s saved millions',
      buttonText: 'Free Download',
      buttonClass: 'border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white',
      priority: 'lead-magnet'
    },
    {
      id: 'calculator',
      icon: <Calculator className="w-5 h-5" />,
      title: 'Calculate Your ROI',
      subtitle: 'See potential savings in real-time',
      buttonText: 'Try Calculator',
      buttonClass: 'border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white',
      priority: 'lead-magnet'
    },
    {
      id: 'talk',
      icon: <Users className="w-5 h-5" />,
      title: 'Talk to Customer Success',
      subtitle: 'Learn from existing enterprise deployments',
      buttonText: 'Book Call',
      buttonClass: 'border-2 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white',
      priority: 'support'
    }
  ];

  const handleCTAClick = (ctaId: string) => {
    // Track analytics
    console.log(`CTA clicked: ${ctaId}`);
    
    switch (ctaId) {
      case 'primary':
        // Redirect to VS Code marketplace
        window.open('https://marketplace.visualstudio.com/items?itemName=zingle.zingle-ai', '_blank');
        break;
      case 'demo':
        // Open Calendly or booking system
        window.open('https://calendly.com/zingle-demo', '_blank');
        break;
      case 'trial':
        // Scroll to interactive demo
        document.querySelector('[data-demo="interactive"]')?.scrollIntoView({ behavior: 'smooth' });
        break;
      case 'whitepaper':
        // Trigger lead magnet popup
        break;
      case 'calculator':
        // Scroll to ROI calculator
        document.querySelector('[data-calculator="roi"]')?.scrollIntoView({ behavior: 'smooth' });
        break;
      case 'talk':
        // Open support booking
        window.open('https://calendly.com/zingle-support', '_blank');
        break;
    }
  };

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to <span className="text-blue-600">Transform Your AI?</span>
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Choose your path to 100% accurate enterprise AI
          </p>
        </motion.div>

        {/* Primary CTAs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {ctas.filter(cta => cta.priority === 'primary' || cta.priority === 'secondary' || cta.priority === 'tertiary').map((cta, index) => (
            <motion.div
              key={cta.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow"
            >
              <div className="flex justify-center mb-4">
                <div className={`p-3 rounded-full ${
                  cta.priority === 'primary' ? 'bg-blue-100 text-blue-600' :
                  cta.priority === 'secondary' ? 'bg-green-100 text-green-600' :
                  'bg-purple-100 text-purple-600'
                }`}>
                  {cta.icon}
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-2">{cta.title}</h3>
              <p className="text-gray-600 mb-6">{cta.subtitle}</p>
              
              <button
                onClick={() => handleCTAClick(cta.id)}
                data-cta={cta.priority}
                className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${cta.buttonClass}`}
              >
                {cta.buttonText}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Secondary CTAs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ctas.filter(cta => cta.priority === 'lead-magnet' || cta.priority === 'support').map((cta, index) => (
            <motion.div
              key={cta.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg border-2 border-gray-200 p-6 text-center hover:border-gray-300 transition-colors"
            >
              <div className="flex justify-center mb-4">
                <div className="p-2 rounded-full bg-gray-100 text-gray-600">
                  {cta.icon}
                </div>
              </div>
              
              <h3 className="text-lg font-bold text-gray-900 mb-2">{cta.title}</h3>
              <p className="text-gray-600 mb-4 text-sm">{cta.subtitle}</p>
              
              <button
                onClick={() => handleCTAClick(cta.id)}
                className={`w-full py-2 px-4 rounded-lg font-semibold transition-colors ${cta.buttonClass}`}
              >
                {cta.buttonText}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Bottom Trust Signal */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-12 pt-8 border-t border-gray-200"
        >
          <p className="text-gray-600 text-sm">
            ✅ No credit card required • 🔒 SOC 2 certified • ⚡ 30-minute setup
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Trusted by 500+ enterprises • $50M+ in documented savings
          </p>
        </motion.div>
      </div>
    </section>
  );
}