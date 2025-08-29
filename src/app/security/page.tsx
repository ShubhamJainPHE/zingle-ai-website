import { Shield, Lock, Eye, Server, CheckCircle, Download } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function SecurityPage() {
  const securityFeatures = [
    {
      icon: <Lock className="w-8 h-8 text-blue-600" />,
      title: "Zero Code Storage",
      description: "We never store, cache, or transmit your source code. Analysis happens locally in your VS Code environment."
    },
    {
      icon: <Eye className="w-8 h-8 text-blue-600" />,
      title: "Local Processing Only", 
      description: "Metadata generation runs entirely within your development environment using your own LLM keys."
    },
    {
      icon: <Server className="w-8 h-8 text-blue-600" />,
      title: "Your Infrastructure",
      description: "Deploy on your AWS, Azure, GCP, or on-premises infrastructure. Complete control over data flow."
    },
    {
      icon: <Shield className="w-8 h-8 text-blue-600" />,
      title: "Enterprise SSO",
      description: "Integrate with Active Directory, Okta, Ping Identity, and all major identity providers."
    }
  ];

  const certifications = [
    { name: "SOC 2 Type II", status: "Certified", year: "2024" },
    { name: "ISO 27001", status: "Certified", year: "2024" },
    { name: "GDPR", status: "Compliant", year: "2024" },
    { name: "CCPA", status: "Compliant", year: "2024" },
    { name: "HIPAA", status: "Ready", year: "2024" }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-green-600 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">
              Your Code <span className="text-green-300">Stays Yours</span>
            </h1>
            <p className="text-2xl text-green-100 mb-8 max-w-3xl mx-auto">
              Enterprise-grade security with zero-trust architecture
            </p>
            <div className="flex gap-4 justify-center">
              <button className="px-8 py-4 bg-white text-blue-600 font-bold rounded-lg flex items-center gap-2">
                <Download className="w-5 h-5" />
                Download Security Datasheet
              </button>
              <button className="px-8 py-4 border-2 border-white text-white font-bold rounded-lg">
                Schedule Security Review
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Security Architecture */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-16">Zero-Trust Security Model</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {securityFeatures.map((feature, index) => (
              <div key={index} className="p-8 bg-green-50 rounded-lg border border-green-200">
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

      {/* Certifications */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-16">Compliance & Certifications</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {certifications.map((cert, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-lg shadow border">
                <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="font-bold text-gray-900 mb-1">{cert.name}</h3>
                <p className="text-sm text-green-600 font-medium">{cert.status}</p>
                <p className="text-xs text-gray-500">{cert.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}