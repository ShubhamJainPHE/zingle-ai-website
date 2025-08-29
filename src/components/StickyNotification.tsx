'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Users, TrendingUp, X } from 'lucide-react';

export default function StickyNotification() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentNotification, setCurrentNotification] = useState(0);

  const notifications = [
    {
      icon: <Users className="w-5 h-5 text-green-600" />,
      message: "Sarah from Fortune 100 Retailer just saved $1.2M with Zingle",
      time: "2 minutes ago",
      color: "bg-green-50 border-green-200"
    },
    {
      icon: <TrendingUp className="w-5 h-5 text-blue-600" />,
      message: "Global SaaS Platform reduced AI errors by 87% in 30 minutes",
      time: "5 minutes ago", 
      color: "bg-blue-50 border-blue-200"
    },
    {
      icon: <Bell className="w-5 h-5 text-purple-600" />,
      message: "15 new enterprises installed Zingle this week",
      time: "8 minutes ago",
      color: "bg-purple-50 border-purple-200"
    }
  ];

  useEffect(() => {
    // Show first notification after 10 seconds
    const showTimer = setTimeout(() => {
      setIsVisible(true);
    }, 10000);

    // Cycle through notifications every 8 seconds
    const cycleTimer = setInterval(() => {
      if (isVisible) {
        setCurrentNotification((prev) => (prev + 1) % notifications.length);
      }
    }, 8000);

    // Hide notification after 45 seconds
    const hideTimer = setTimeout(() => {
      setIsVisible(false);
    }, 45000);

    return () => {
      clearTimeout(showTimer);
      clearInterval(cycleTimer);
      clearTimeout(hideTimer);
    };
  }, [isVisible]);

  const current = notifications[currentNotification];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ x: 400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 400, opacity: 0 }}
          className="fixed bottom-6 right-6 z-40 max-w-sm"
        >
          <div className={`${current.color} border rounded-lg shadow-lg p-4`}>
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-0.5">
                {current.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 leading-relaxed">
                  {current.message}
                </p>
                <p className="text-xs text-gray-500 mt-1">{current.time}</p>
              </div>
              <button
                onClick={() => setIsVisible(false)}
                className="flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            {/* CTA */}
            <div className="mt-3 pt-3 border-t border-gray-200">
              <button 
                className="text-xs font-medium text-blue-600 hover:text-blue-700 transition-colors"
                onClick={() => {
                  // Scroll to CTA or open demo
                  document.querySelector('[data-cta="primary"]')?.scrollIntoView({ behavior: 'smooth' });
                  setIsVisible(false);
                }}
              >
                See how they did it →
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}