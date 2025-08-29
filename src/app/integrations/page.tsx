import { Database, Code, Cpu, Cloud, CheckCircle, ArrowRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function IntegrationsPage() {
  const aiPlatforms = [
    { name: "Databricks Genie", logo: "🧞", status: "Native Integration" },
    { name: "Snowflake Cortex", logo: "❄️", status: "Native Integration" },
    { name: "MongoDB Atlas", logo: "🍃", status: "Native Integration" },
    { name: "OpenAI GPT", logo: "🤖", status: "API Ready" },
    { name: "Claude", logo: "🧠", status: "API Ready" },
    { name: "Custom Agents", logo: "⚡", status: "Universal Support" }
  ];

  const devTools = [
    { name: "VS Code", logo: "💻", status: "Extension Available" },
    { name: "GitHub", logo: "🐙", status: "Integration Ready" },
    { name: "GitLab", logo: "🦊", status: "Integration Ready" },
    { name: "Bitbucket", logo: "🪣", status: "Integration Ready" },
    { name: "Slack", logo: "💬", status: "Notifications" },
    { name: "Teams", logo: "👥", status: "Notifications" }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-purple-600 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">
              Works With <span className="text-yellow-300">Everything</span>
            </h1>
            <p className="text-2xl text-purple-100 mb-8 max-w-3xl mx-auto">
              Enhance your existing AI stack instead of replacing it
            </p>
            <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-6 py-3">
              <CheckCircle className="w-5 h-5 text-green-300" />
              <span className="text-white font-medium">15+ Platform Integrations</span>
            </div>
          </div>
        </div>
      </section>

      {/* AI Platform Integrations */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">AI Platform Integrations</h2>
            <p className="text-xl text-gray-700">Make your existing AI tools 100% accurate</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {aiPlatforms.map((platform, index) => (
              <div key={index} className="p-6 bg-blue-50 rounded-lg border border-blue-200 text-center">
                <div className="text-4xl mb-4">{platform.logo}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{platform.name}</h3>
                <span className="inline-flex items-center gap-1 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                  <CheckCircle className="w-4 h-4" />
                  {platform.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Developer Tools */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Developer Ecosystem</h2>
            <p className="text-xl text-gray-700">Seamless integration with your development workflow</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {devTools.map((tool, index) => (
              <div key={index} className="p-6 bg-white rounded-lg border border-gray-200 text-center shadow-sm">
                <div className="text-4xl mb-4">{tool.logo}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{tool.name}</h3>
                <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                  <CheckCircle className="w-4 h-4" />
                  {tool.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Implementation */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-8">Ready to Integrate?</h2>
          <p className="text-xl mb-8">Our enterprise team handles everything for you</p>
          <div className="flex gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-blue-600 font-bold rounded-lg flex items-center gap-2">
              Book Integration Call
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}