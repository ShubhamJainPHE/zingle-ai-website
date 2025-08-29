import { TrendingUp, Users, Clock, DollarSign, Quote } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function CaseStudiesPage() {
  const caseStudies = [
    {
      company: "Fortune 100 Retailer",
      industry: "Retail",
      problem: "AI tools giving conflicting customer metrics across 15 different databases",
      solution: "87% reduction in data team interruptions, $1.2M annual savings",
      quote: "Our CEO went from questioning every AI insight to trusting them completely. The transformation was immediate.",
      metrics: [
        { label: "Data Team Interruptions", before: "47/day", after: "6/day", improvement: "87% ↓" },
        { label: "AI Response Accuracy", before: "33%", after: "100%", improvement: "67% ↑" },
        { label: "Annual Cost Savings", before: "$0", after: "$1.2M", improvement: "$1.2M ↑" }
      ],
      timeline: "2 weeks to full implementation"
    },
    {
      company: "Global SaaS Platform",
      industry: "Technology",
      problem: "Customer support AI giving wrong billing information, causing escalations",
      solution: "100% accurate customer data context, 73% reduction in support tickets",
      quote: "Zingle eliminated the gap between our data reality and AI understanding. Game changer.",
      metrics: [
        { label: "Support Ticket Escalations", before: "245/week", after: "67/week", improvement: "73% ↓" },
        { label: "Customer Satisfaction", before: "67%", after: "94%", improvement: "27% ↑" },
        { label: "Support Team Efficiency", before: "45%", after: "89%", improvement: "44% ↑" }
      ],
      timeline: "3 weeks to full deployment"
    },
    {
      company: "Financial Services Giant",
      industry: "FinTech",
      problem: "Regulatory reporting AI using inconsistent data definitions across compliance systems",
      solution: "Perfect regulatory alignment, 95% faster compliance reporting",
      quote: "Went from dreading audit season to being audit-ready year-round. Compliance is now automatic.",
      metrics: [
        { label: "Compliance Report Generation", before: "3 weeks", after: "2 days", improvement: "95% ↓" },
        { label: "Regulatory Accuracy", before: "78%", after: "100%", improvement: "22% ↑" },
        { label: "Audit Preparation Time", before: "240 hours", after: "12 hours", improvement: "95% ↓" }
      ],
      timeline: "1 month including compliance verification"
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-green-600 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">
              Enterprise <span className="text-yellow-300">Success Stories</span>
            </h1>
            <p className="text-2xl text-green-100 mb-8 max-w-3xl mx-auto">
              How Fortune 500 companies transformed their AI with Zingle
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-4xl font-bold text-yellow-300 mb-2">500+</div>
                <div className="text-green-200">Enterprise Customers</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-yellow-300 mb-2">$50M</div>
                <div className="text-green-200">Total Savings Generated</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-yellow-300 mb-2">847%</div>
                <div className="text-green-200">Average ROI</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {caseStudies.map((study, index) => (
            <div key={index} className="mb-16 last:mb-0">
              <div className="bg-white rounded-lg shadow-xl overflow-hidden">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <Users className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">{study.company}</h3>
                      <p className="text-blue-200">{study.industry}</p>
                    </div>
                  </div>
                  <p className="text-lg text-blue-100">{study.timeline}</p>
                </div>

                <div className="p-8">
                  {/* Problem & Solution */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    <div>
                      <h4 className="text-lg font-bold text-red-600 mb-4 flex items-center gap-2">
                        <div className="w-4 h-4 bg-red-600 rounded-full"></div>
                        The Problem
                      </h4>
                      <p className="text-gray-700">{study.problem}</p>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-green-600 mb-4 flex items-center gap-2">
                        <div className="w-4 h-4 bg-green-600 rounded-full"></div>
                        The Result
                      </h4>
                      <p className="text-gray-700">{study.solution}</p>
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="bg-gray-50 rounded-lg p-6 mb-8">
                    <h4 className="text-xl font-bold text-gray-900 mb-6 text-center">
                      Impact Metrics
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {study.metrics.map((metric, metricIndex) => (
                        <div key={metricIndex} className="text-center">
                          <h5 className="font-semibold text-gray-800 mb-3">{metric.label}</h5>
                          <div className="space-y-2">
                            <div className="bg-red-100 rounded px-3 py-2">
                              <span className="text-red-800 font-medium">Before: {metric.before}</span>
                            </div>
                            <div className="bg-green-100 rounded px-3 py-2">
                              <span className="text-green-800 font-medium">After: {metric.after}</span>
                            </div>
                            <div className="text-lg font-bold text-blue-600">
                              {metric.improvement}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quote */}
                  <div className="bg-blue-50 rounded-lg p-6 border-l-4 border-blue-500">
                    <Quote className="w-8 h-8 text-blue-600 mb-4" />
                    <p className="text-lg text-gray-800 italic mb-4">"{study.quote}"</p>
                    <p className="text-blue-600 font-medium">— {study.company} Leadership</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Be Our Next Success Story?</h2>
          <p className="text-xl mb-8">Join 500+ enterprises who've eliminated AI confusion</p>
          <div className="flex gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-blue-600 font-bold rounded-lg">
              Start Your Transformation
            </button>
            <button className="px-8 py-4 border-2 border-white text-white font-bold rounded-lg">
              Download Case Study PDF
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}