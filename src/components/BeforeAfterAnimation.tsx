'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, CheckCircle, AlertCircle, Users, DollarSign } from 'lucide-react';

const scenarios = [
  {
    title: "Data Team Interruptions",
    before: {
      icon: <AlertCircle className="w-8 h-8 text-red-600" />,
      metric: "47 times/day",
      description: "Engineers interrupt data teams for column explanations",
      visual: "bg-red-500"
    },
    after: {
      icon: <CheckCircle className="w-8 h-8 text-green-600" />,
      metric: "2 times/day",
      description: "AI understands context automatically",
      visual: "bg-green-500"
    }
  },
  {
    title: "AI Response Time",
    before: {
      icon: <Clock className="w-8 h-8 text-red-600" />,
      metric: "3+ hours",
      description: "Back-and-forth to clarify data meanings",
      visual: "bg-red-500"
    },
    after: {
      icon: <CheckCircle className="w-8 h-8 text-green-600" />,
      metric: "3 seconds",
      description: "Instant, accurate responses every time",
      visual: "bg-green-500"
    }
  },
  {
    title: "Annual Data Team Cost",
    before: {
      icon: <DollarSign className="w-8 h-8 text-red-600" />,
      metric: "$2.4M wasted",
      description: "80% time spent explaining, not analyzing",
      visual: "bg-red-500"
    },
    after: {
      icon: <CheckCircle className="w-8 h-8 text-green-600" />,
      metric: "$1.2M saved",
      description: "Team focuses on insights, not explanations",
      visual: "bg-green-500"
    }
  }
];

export default function BeforeAfterAnimation() {
  const [currentScenario, setCurrentScenario] = useState(0);
  const [showAfter, setShowAfter] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isAnimating) {
        setIsAnimating(true);
        setShowAfter(!showAfter);
        
        if (showAfter) {
          // After showing "after", move to next scenario
          setTimeout(() => {
            setCurrentScenario((prev) => (prev + 1) % scenarios.length);
            setIsAnimating(false);
          }, 2000);
        } else {
          setIsAnimating(false);
        }
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [showAfter, isAnimating]);

  const current = scenarios[currentScenario];

  return (
    <div className="bg-white rounded-lg shadow-xl p-8">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">
          Real Enterprise Impact
        </h3>
        <p className="text-gray-600">Watch how Zingle transforms daily operations</p>
      </div>

      <div className="mb-6">
        <h4 className="text-xl font-semibold text-center text-gray-800 mb-8">
          {current.title}
        </h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Before */}
          <div className={`p-6 rounded-lg transition-all duration-500 ${
            !showAfter ? 'ring-4 ring-red-300 bg-red-50' : 'bg-gray-100'
          }`}>
            <div className="text-center">
              <div className="mb-4 flex justify-center">
                {current.before.icon}
              </div>
              <div className="text-3xl font-bold text-red-600 mb-2">
                {current.before.metric}
              </div>
              <p className="text-gray-700 text-sm">
                {current.before.description}
              </p>
              
              {/* Animated bar */}
              <div className="mt-4 bg-gray-200 rounded-full h-4 overflow-hidden">
                <motion.div
                  className={`h-full ${current.before.visual}`}
                  initial={{ width: '0%' }}
                  animate={{ width: !showAfter ? '85%' : '85%' }}
                  transition={{ duration: 1 }}
                />
              </div>
            </div>
          </div>

          {/* After */}
          <div className={`p-6 rounded-lg transition-all duration-500 ${
            showAfter ? 'ring-4 ring-green-300 bg-green-50' : 'bg-gray-100'
          }`}>
            <div className="text-center">
              <div className="mb-4 flex justify-center">
                {current.after.icon}
              </div>
              <div className="text-3xl font-bold text-green-600 mb-2">
                {current.after.metric}
              </div>
              <p className="text-gray-700 text-sm">
                {current.after.description}
              </p>
              
              {/* Animated bar */}
              <div className="mt-4 bg-gray-200 rounded-full h-4 overflow-hidden">
                <motion.div
                  className={`h-full ${current.after.visual}`}
                  initial={{ width: '0%' }}
                  animate={{ width: showAfter ? '95%' : '0%' }}
                  transition={{ duration: 1 }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Progress indicators */}
      <div className="flex justify-center space-x-2 mb-6">
        {scenarios.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setCurrentScenario(index);
              setShowAfter(false);
            }}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentScenario 
                ? 'bg-blue-600' 
                : 'bg-gray-300 hover:bg-gray-400'
            }`}
          />
        ))}
      </div>

      {/* Toggle button */}
      <div className="text-center">
        <button
          onClick={() => setShowAfter(!showAfter)}
          className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
            showAfter
              ? 'bg-red-600 text-white hover:bg-red-700'
              : 'bg-green-600 text-white hover:bg-green-700'
          }`}
        >
          {showAfter ? 'Show Before Zingle' : 'Show After Zingle'}
        </button>
      </div>

      {/* Bottom impact summary */}
      <AnimatePresence>
        {showAfter && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mt-6 p-4 bg-green-100 rounded-lg border border-green-300"
          >
            <div className="text-center">
              <div className="text-green-800 font-semibold mb-2">
                Enterprise Transformation Complete ✓
              </div>
              <div className="text-sm text-green-700">
                Average setup time: 30 minutes • ROI: 847% in first year
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}