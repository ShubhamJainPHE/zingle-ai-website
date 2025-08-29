import { Shield, Users, Globe, Zap, CheckCircle, ArrowRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function EnterprisePage() {
  const enterpriseFeatures = [
    {
      icon: <Shield className="w-8 h-8 text-blue-600" />,
      title: "White-Glove Implementation",
      description: "Dedicated team handles setup, training, and integration with your existing systems"
    },
    {
      icon: <Users className="w-8 h-8 text-blue-600" />,
      title: "Unlimited Scale",
      description: "Support for 10,000+ tables, unlimited team members, custom deployment options"
    },
    {
      icon: <Globe className="w-8 h-8 text-blue-600" />,
      title: "Multi-Cloud Deployment",
      description: "AWS, Azure, GCP, or on-premises. Your infrastructure, your control"
    },
    {
      icon: <Zap className="w-8 h-8 text-blue-600" />,
      title: "Custom Integrations",
      description: "Direct API access, custom connectors for legacy systems, enterprise SSO"
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-blue-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">
              Enterprise <span className="text-yellow-300">AI Foundation</span>
            </h1>
            <p className="text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Fortune 500-grade metadata infrastructure for your AI transformation
            </p>
            <div className="flex gap-4 justify-center">
              <button className="px-8 py-4 bg-white text-blue-600 font-bold rounded-lg">
                Schedule Enterprise Demo
              </button>
              <button className="px-8 py-4 border-2 border-white text-white font-bold rounded-lg">
                Download Security Datasheet
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-16">Built for Enterprise Scale</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {enterpriseFeatures.map((feature, index) => (
              <div key={index} className="p-8 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-4 mb-4">
                  {feature.icon}
                  <h3 className="text-xl font-bold">{feature.title}</h3>
                </div>
                <p className="text-gray-700">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security & Compliance */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Enterprise Security First</h2>
            <p className="text-xl text-gray-300">Built to meet the highest security standards</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white/10 rounded-lg">
              <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">SOC 2 Type II</h3>
              <p className="text-gray-300">Annual compliance audits</p>
            </div>
            <div className="text-center p-6 bg-white/10 rounded-lg">
              <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">GDPR + CCPA</h3>
              <p className="text-gray-300">Full data privacy compliance</p>
            </div>
            <div className="text-center p-6 bg-white/10 rounded-lg">
              <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Zero Data Storage</h3>
              <p className="text-gray-300">Your code never leaves your environment</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}