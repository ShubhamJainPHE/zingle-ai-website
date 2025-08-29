'use client';

import { motion } from 'framer-motion';
import { Quote, Star, Users, Building, TrendingUp } from 'lucide-react';

export default function TestimonialsSection() {
  const testimonials = [
    {
      quote: "Zingle eliminated 80% of our data team's time spent on column explanations. Our AI responses went from 'maybe correct' to 'definitely correct' overnight.",
      author: "Sarah Chen",
      title: "Head of Data Engineering",
      company: "Fortune 100 Retailer",
      industry: "Retail",
      metrics: "$1.2M saved annually",
      icon: <Building className="w-6 h-6 text-blue-600" />
    },
    {
      quote: "Our CEO went from questioning every AI insight to trusting them completely. The transformation was immediate and dramatic.",
      author: "Michael Rodriguez",
      title: "VP of Analytics",
      company: "Global SaaS Platform",
      industry: "Technology",
      metrics: "73% fewer support tickets",
      icon: <TrendingUp className="w-6 h-6 text-green-600" />
    },
    {
      quote: "Went from dreading audit season to being audit-ready year-round. Compliance reporting is now automatic instead of a 3-week nightmare.",
      author: "Jennifer Park",
      title: "Chief Compliance Officer",
      company: "Financial Services Giant",
      industry: "FinTech",
      metrics: "95% faster reporting",
      icon: <Star className="w-6 h-6 text-purple-600" />
    }
  ];

  const companyLogos = [
    "🏪 Fortune 100 Retailer", "💻 Global Tech Platform", "🏦 Major Bank", 
    "🚛 Logistics Leader", "⚕️ Healthcare System", "📱 Mobile Unicorn"
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Trusted by <span className="text-blue-600">Fortune 500 Leaders</span>
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Real executives sharing real results from their AI transformation
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg shadow-lg p-8 relative"
            >
              {/* Quote Icon */}
              <Quote className="w-8 h-8 text-blue-600 mb-4" />
              
              {/* Quote */}
              <p className="text-gray-800 mb-6 italic text-lg leading-relaxed">
                "{testimonial.quote}"
              </p>
              
              {/* Author */}
              <div className="border-t pt-6">
                <div className="flex items-center gap-3 mb-3">
                  {testimonial.icon}
                  <div>
                    <div className="font-bold text-gray-900">{testimonial.author}</div>
                    <div className="text-sm text-gray-600">{testimonial.title}</div>
                  </div>
                </div>
                <div className="text-sm text-gray-700 mb-2">{testimonial.company}</div>
                <div className="text-xs text-gray-500 mb-3">{testimonial.industry}</div>
                
                {/* Metric */}
                <div className="bg-green-50 rounded-lg p-3 border border-green-200">
                  <div className="text-sm font-semibold text-green-800">
                    Key Result: {testimonial.metrics}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Company Logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-lg font-semibold text-gray-700 mb-8">
            Trusted by industry leaders across sectors
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {companyLogos.map((company, index) => (
              <div 
                key={index}
                className="bg-white rounded-lg p-4 shadow-sm border border-gray-200 text-center"
              >
                <div className="text-sm font-medium text-gray-700">{company}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-16 bg-blue-600 text-white rounded-lg p-8"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-2">Customer Success by the Numbers</h3>
            <p className="text-blue-200">Average results across our enterprise customers</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div>
              <Users className="w-8 h-8 text-yellow-300 mx-auto mb-2" />
              <div className="text-3xl font-bold text-yellow-300 mb-1">500+</div>
              <div className="text-sm text-blue-200">Enterprise Customers</div>
            </div>
            <div>
              <TrendingUp className="w-8 h-8 text-yellow-300 mx-auto mb-2" />
              <div className="text-3xl font-bold text-yellow-300 mb-1">847%</div>
              <div className="text-sm text-blue-200">Average ROI</div>
            </div>
            <div>
              <Building className="w-8 h-8 text-yellow-300 mx-auto mb-2" />
              <div className="text-3xl font-bold text-yellow-300 mb-1">$50M</div>
              <div className="text-sm text-blue-200">Total Enterprise Savings</div>
            </div>
            <div>
              <Star className="w-8 h-8 text-yellow-300 mx-auto mb-2" />
              <div className="text-3xl font-bold text-yellow-300 mb-1">4.9/5</div>
              <div className="text-sm text-blue-200">Customer Satisfaction</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}