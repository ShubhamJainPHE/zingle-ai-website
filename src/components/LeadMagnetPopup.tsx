'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Mail, FileText, Users } from 'lucide-react';

export default function LeadMagnetPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [selectedMagnet, setSelectedMagnet] = useState('whitepaper');

  const leadMagnets = [
    {
      id: 'whitepaper',
      icon: <FileText className="w-6 h-6" />,
      title: 'The Enterprise AI Accuracy Crisis',
      description: '47-page whitepaper with Fortune 500 case studies',
      cta: 'Download Free Whitepaper'
    },
    {
      id: 'calculator',
      icon: <Users className="w-6 h-6" />,
      title: 'ROI Calculator Spreadsheet',
      description: 'Calculate your potential savings with detailed formulas',
      cta: 'Get ROI Calculator'
    },
    {
      id: 'guide',
      icon: <Download className="w-6 h-6" />,
      title: 'Implementation Playbook',
      description: '30-day enterprise deployment guide',
      cta: 'Download Implementation Guide'
    }
  ];

  // Show popup after 30 seconds or when user tries to exit
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 30000);

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) {
        setIsVisible(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      clearTimeout(timer);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would integrate with your email marketing service
    console.log('Lead captured:', { email, magnet: selectedMagnet });
    setIsVisible(false);
    // Show success message or redirect
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setIsVisible(false)}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-t-lg">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold mb-2">Don't Leave Empty-Handed!</h3>
                  <p className="text-blue-100">Get exclusive enterprise resources before you go</p>
                </div>
                <button
                  onClick={() => setIsVisible(false)}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="p-6">
              {/* Lead Magnet Selection */}
              <div className="mb-6">
                <h4 className="text-lg font-bold text-gray-900 mb-4">Choose Your Free Resource:</h4>
                <div className="space-y-3">
                  {leadMagnets.map((magnet) => (
                    <label
                      key={magnet.id}
                      className={`flex items-start gap-4 p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                        selectedMagnet === magnet.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="leadMagnet"
                        value={magnet.id}
                        checked={selectedMagnet === magnet.id}
                        onChange={() => setSelectedMagnet(magnet.id)}
                        className="sr-only"
                      />
                      <div className={`p-2 rounded-lg ${
                        selectedMagnet === magnet.id ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'
                      }`}>
                        {magnet.icon}
                      </div>
                      <div className="flex-1">
                        <h5 className="font-semibold text-gray-900 mb-1">{magnet.title}</h5>
                        <p className="text-sm text-gray-600">{magnet.description}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Email Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Work Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@company.com"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  {leadMagnets.find(m => m.id === selectedMagnet)?.cta}
                </button>
              </form>

              {/* Trust Signals */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="text-center">
                  <p className="text-sm text-gray-600 mb-3">
                    ✅ Instant download • 🔒 Never shared • 📧 Unsubscribe anytime
                  </p>
                  <div className="text-xs text-gray-500">
                    Join 2,500+ data leaders who've downloaded our resources
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}