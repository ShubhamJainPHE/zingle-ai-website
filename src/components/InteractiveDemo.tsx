'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RefreshCw, Zap, AlertTriangle } from 'lucide-react';

const demoQueries = [
  "Show me Q4 revenue by region",
  "How many active customers do we have?", 
  "What's our customer churn rate?",
  "Which products have the highest margins?"
];

const wrongResponses = [
  "Which revenue? I found 7 different definitions: gross_revenue, net_revenue, recognized_revenue, billing_revenue...",
  "I found 'active_users', 'registered_users', 'paying_customers', and 'current_subscribers'. Which one?",
  "Churn rate varies by definition. Monthly? Annual? By revenue? By user count? Please clarify.",
  "Found multiple margin calculations. Which methodology should I use for 'highest margins'?"
];

const rightResponses = [
  "Q4 recognized revenue by region (excluding refunds, including pending): North America $2.4M, Europe $1.8M, Asia $900K",
  "47,832 active customers (logged in within 30 days, excluding trial accounts)",
  "Monthly revenue churn: 3.2% (customers who canceled paid subscriptions this month)",
  "Premium Analytics: 67% margin, Enterprise Security: 61% margin, Basic Plan: 23% margin"
];

export default function InteractiveDemo() {
  const [currentQuery, setCurrentQuery] = useState(0);
  const [showWrong, setShowWrong] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);

  const cycleQuery = () => {
    setCurrentQuery((prev) => (prev + 1) % demoQueries.length);
    setShowWrong(true);
  };

  const toggleResponse = () => {
    setIsTyping(true);
    setTimeout(() => {
      setShowWrong(!showWrong);
      setIsTyping(false);
    }, 800);
  };

  useEffect(() => {
    if (autoPlay) {
      const interval = setInterval(() => {
        if (showWrong) {
          toggleResponse();
        } else {
          setTimeout(cycleQuery, 2000);
        }
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [autoPlay, showWrong]);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            See the Difference <span className="text-blue-600">Live</span>
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            Ask the same question to AI with and without Zingle
          </p>
          
          <div className="flex items-center justify-center gap-4 mb-8">
            <button
              onClick={cycleQuery}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Try Different Question
            </button>
            <button
              onClick={() => setAutoPlay(!autoPlay)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                autoPlay 
                  ? 'bg-red-600 text-white hover:bg-red-700' 
                  : 'bg-green-600 text-white hover:bg-green-700'
              }`}
            >
              {autoPlay ? 'Stop Auto-Play' : 'Start Auto-Play'}
            </button>
          </div>
        </motion.div>

        <div className="bg-white rounded-lg shadow-xl p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <div className="ml-4 text-lg font-semibold text-gray-900">CEO Question</div>
          </div>
          
          <motion.div
            key={currentQuery}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-100 rounded p-4 mb-6"
          >
            <div className="font-mono text-lg text-gray-800">
              "_{demoQueries[currentQuery]}_"
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="border-2 border-red-200 rounded-lg p-6 bg-red-50">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="w-6 h-6 text-red-600" />
                <h3 className="text-xl font-bold text-red-800">Without Zingle</h3>
              </div>
              
              <AnimatePresence mode="wait">
                {(showWrong || isTyping) && (
                  <motion.div
                    key="wrong"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: isTyping ? 0.5 : 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white rounded p-4 border-l-4 border-red-500"
                  >
                    {isTyping ? (
                      <div className="flex items-center gap-2 text-gray-500">
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        AI thinking...
                      </div>
                    ) : (
                      <p className="text-gray-800">{wrongResponses[currentQuery]}</p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="border-2 border-green-200 rounded-lg p-6 bg-green-50">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-6 h-6 text-green-600" />
                <h3 className="text-xl font-bold text-green-800">With Zingle</h3>
              </div>
              
              <AnimatePresence mode="wait">
                {(!showWrong || isTyping) && (
                  <motion.div
                    key="right"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: isTyping ? 0.5 : 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white rounded p-4 border-l-4 border-green-500"
                  >
                    {isTyping ? (
                      <div className="flex items-center gap-2 text-gray-500">
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        AI thinking...
                      </div>
                    ) : (
                      <p className="text-gray-800">{rightResponses[currentQuery]}</p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="text-center mt-8">
            <button
              onClick={toggleResponse}
              className="px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 mx-auto"
              disabled={isTyping}
            >
              {isTyping ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Play className="w-5 h-5" />
                  {showWrong ? 'See With Zingle' : 'See Without Zingle'}
                </>
              )}
            </button>
          </div>
        </div>

        <div className="text-center">
          <div className="bg-blue-600 text-white rounded-lg p-6 max-w-2xl mx-auto">
            <h3 className="text-xl font-bold mb-2">The Difference is Night and Day</h3>
            <p className="text-blue-100">
              Same question. Same data. Perfect context makes all the difference.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}