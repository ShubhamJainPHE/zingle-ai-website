'use client';

import { motion } from 'framer-motion';
import { Target, Zap, Rocket, Shield, DollarSign } from 'lucide-react';

export default function ValuePropsSection() {
  const valueProps = [
    {
      icon: <Target className="w-8 h-8" />,
      title: '100% AI Accuracy, Guaranteed',
      description: 'Before Zingle: 3 different \'revenue\' numbers from our AI tools. After Zingle: Perfect alignment across all systems.',
      color: 'blue'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Platform Agnostic Enhancement',
      description: 'Don\'t replace your existing AI stack - make it 10x smarter. Works with every tool you already love.',
      color: 'purple'
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      title: 'Minutes to Value, Not Months',
      description: 'VS Code extension → Codebase scan → Rich metadata → Perfect AI responses. Deploy in one afternoon.',
      color: 'green'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Enterprise-Grade Security',
      description: 'SOC 2 certified. We never store your code. Your data never leaves your environment.',
      color: 'gray'
    },
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: 'ROI Within First Query',
      description: 'Stop paying data teams to manually explain what "customer_status = 3" means. Stop getting wrong answers from AI.',
      color: 'emerald'
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'text-blue-600 bg-blue-50 border-blue-200',
      purple: 'text-purple-600 bg-purple-50 border-purple-200',
      green: 'text-green-600 bg-green-50 border-green-200',
      gray: 'text-gray-600 bg-gray-50 border-gray-200',
      emerald: 'text-emerald-600 bg-emerald-50 border-emerald-200'
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <section id="value-props" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Why Enterprises Choose <span className="text-blue-600">Zingle</span>
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Transform your AI infrastructure with the metadata foundation that enterprises trust
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {valueProps.map((prop, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`p-8 rounded-lg border-2 ${getColorClasses(prop.color)} hover:shadow-lg transition-shadow`}
            >
              <div className="mb-6">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${getColorClasses(prop.color).replace('border-', 'bg-').replace('bg-', 'bg-opacity-20 ')}`}>
                  <div className={prop.color === 'blue' ? 'text-blue-600' : 
                                 prop.color === 'purple' ? 'text-purple-600' :
                                 prop.color === 'green' ? 'text-green-600' :
                                 prop.color === 'gray' ? 'text-gray-600' : 'text-emerald-600'}>
                    {prop.icon}
                  </div>
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-start gap-2">
                <span className={prop.color === 'blue' ? 'text-blue-600' : 
                               prop.color === 'purple' ? 'text-purple-600' :
                               prop.color === 'green' ? 'text-green-600' :
                               prop.color === 'gray' ? 'text-gray-600' : 'text-emerald-600'}>
                  🎯
                </span>
                {prop.title}
              </h3>
              
              <p className="text-gray-700 leading-relaxed">
                {prop.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">
              The Bottom Line
            </h3>
            <p className="text-lg mb-6">
              Your existing AI tools aren't broken - they're just blind. We give them perfect vision into your data's true meaning.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors">
                Calculate Your ROI
              </button>
              <button className="px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition-colors">
                See Live Demo
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}