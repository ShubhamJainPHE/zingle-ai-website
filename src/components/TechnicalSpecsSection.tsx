'use client';

import { motion } from 'framer-motion';
import { Server, Database, Code, Cloud, Shield, Zap } from 'lucide-react';

export default function TechnicalSpecsSection() {
  const techSpecs = [
    {
      category: "Architecture",
      icon: <Server className="w-8 h-8 text-blue-600" />,
      specs: [
        { label: "Processing Model", value: "Local-first, zero data transmission" },
        { label: "Deployment Options", value: "On-premises, AWS, Azure, GCP" },
        { label: "Scaling", value: "Horizontal auto-scaling" },
        { label: "Latency", value: "< 500ms metadata generation" }
      ]
    },
    {
      category: "Data Support",
      icon: <Database className="w-8 h-8 text-green-600" />,
      specs: [
        { label: "Database Types", value: "SQL, NoSQL, Data Lakes, Warehouses" },
        { label: "Table Limit", value: "Unlimited (tested up to 50K+ tables)" },
        { label: "Schema Evolution", value: "Real-time automatic detection" },
        { label: "Metadata Types", value: "Business context, relationships, constraints" }
      ]
    },
    {
      category: "Development",
      icon: <Code className="w-8 h-8 text-purple-600" />,
      specs: [
        { label: "Languages Supported", value: "Python, Java, JavaScript, SQL, R" },
        { label: "IDE Integration", value: "VS Code (native), others via API" },
        { label: "Version Control", value: "Git, GitLab, Bitbucket integration" },
        { label: "API Access", value: "REST API, GraphQL, Webhooks" }
      ]
    },
    {
      category: "Security",
      icon: <Shield className="w-8 h-8 text-red-600" />,
      specs: [
        { label: "Data Storage", value: "Zero storage - local processing only" },
        { label: "Encryption", value: "AES-256 in transit, at rest" },
        { label: "Authentication", value: "SSO, SAML, OAuth 2.0, API Keys" },
        { label: "Compliance", value: "SOC 2, GDPR, CCPA, HIPAA-ready" }
      ]
    }
  ];

  const performanceMetrics = [
    { metric: "Metadata Generation", value: "< 500ms", description: "Per table analysis" },
    { metric: "API Response Time", value: "< 100ms", description: "Metadata retrieval" },
    { metric: "Concurrent Users", value: "10,000+", description: "Enterprise scale" },
    { metric: "Uptime SLA", value: "99.9%", description: "Enterprise guarantee" }
  ];

  return (
    <section className="py-20 bg-white">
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
            Built for <span className="text-blue-600">Enterprise IT</span>
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Technical specifications designed for Fortune 500 infrastructure requirements
          </p>
        </motion.div>

        {/* Technical Specs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {techSpecs.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-50 rounded-lg p-8 border border-gray-200"
            >
              <div className="flex items-center gap-3 mb-6">
                {category.icon}
                <h3 className="text-2xl font-bold text-gray-900">{category.category}</h3>
              </div>
              
              <div className="space-y-4">
                {category.specs.map((spec, specIndex) => (
                  <div key={specIndex} className="flex justify-between items-start">
                    <div className="font-medium text-gray-700 flex-1">{spec.label}</div>
                    <div className="text-gray-900 font-semibold text-right flex-1">{spec.value}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Performance Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-blue-600 text-white rounded-lg p-8 mb-16"
        >
          <div className="text-center mb-8">
            <Zap className="w-12 h-12 text-yellow-300 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">Performance Guarantees</h3>
            <p className="text-blue-200">Enterprise-grade performance at scale</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {performanceMetrics.map((item, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-yellow-300 mb-2">{item.value}</div>
                <div className="font-semibold mb-1">{item.metric}</div>
                <div className="text-sm text-blue-200">{item.description}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Integration Architecture */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gray-900 text-white rounded-lg p-8"
        >
          <div className="text-center mb-8">
            <Cloud className="w-12 h-12 text-blue-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">Integration Architecture</h3>
            <p className="text-gray-300">How Zingle fits into your existing infrastructure</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold">1</span>
              </div>
              <h4 className="font-bold mb-2">Code Analysis</h4>
              <p className="text-gray-300 text-sm">VS Code extension analyzes your repositories locally</p>
            </div>
            <div className="text-center">
              <div className="bg-green-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold">2</span>
              </div>
              <h4 className="font-bold mb-2">Metadata Generation</h4>
              <p className="text-gray-300 text-sm">Business context extracted and stored in your environment</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold">3</span>
              </div>
              <h4 className="font-bold mb-2">AI Enhancement</h4>
              <p className="text-gray-300 text-sm">Your existing AI tools get perfect context via API</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}