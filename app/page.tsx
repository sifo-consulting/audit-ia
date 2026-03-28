'use client'

import { useState } from 'react'
import ContactForm from './components/ContactForm'

export default function Home() {
  const [showForm, setShowForm] = useState(false)

  const checklist = [
    'AI Infrastructure Readiness',
    'Data Quality Assessment',
    'Talent & Skills Gap',
    'Integration Capabilities',
    'Security & Compliance',
    'Cost-Benefit Analysis',
    'Risk Identification',
    'Roadmap Development',
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
      {/* Hero Section */}
      <section className="px-4 py-20 md:py-32 max-w-6xl mx-auto">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Is Your Business <span className="text-amber-600">AI-Ready?</span>
          </h1>
          <p className="text-xl text-gray-600 mb-6 max-w-2xl mx-auto">
            Get a comprehensive assessment of your AI readiness. Identify opportunities, risks, and your fastest path to AI adoption.
          </p>
          <p className="text-lg text-amber-700 font-semibold mb-8 bg-amber-100 px-6 py-3 rounded-lg inline-block">
            Complete audit delivered in 2 weeks
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition"
          >
            Book Your Audit - 300€
          </button>
        </div>
      </section>

      {/* What's Included */}
      <section className="bg-white py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">What's Included in Your Audit</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {checklist.map((item, i) => (
              <div key={i} className="flex items-start p-6 bg-amber-50 rounded-lg border border-amber-200 hover:shadow-md transition">
                <span className="text-amber-600 text-2xl mr-4 flex-shrink-0">✓</span>
                <span className="font-semibold text-gray-800">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Why Get an AI Audit?</h2>
          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-amber-600 text-white text-xl">📊</div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Make Data-Driven Decisions</h3>
                <p className="text-gray-600">
                  Stop guessing. Get concrete insights into where AI can add value to your business.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-amber-600 text-white text-xl">⚠️</div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Mitigate Risks Early</h3>
                <p className="text-gray-600">
                  Identify potential challenges before implementation. Avoid costly mistakes.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-amber-600 text-white text-xl">🎯</div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Create Your AI Roadmap</h3>
                <p className="text-gray-600">
                  Get a prioritized action plan tailored to your business goals and capabilities.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-amber-600 text-white text-xl">💡</div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Unlock Revenue Opportunities</h3>
                <p className="text-gray-600">
                  Discover new ways to use AI for competitive advantage and growth.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">Simple Pricing</h2>
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-md mx-auto border-2 border-amber-600">
            <h3 className="text-2xl font-bold mb-4">AI Readiness Audit</h3>
            <div className="text-5xl font-bold text-amber-600 mb-2">€300</div>
            <p className="text-gray-600 mb-6">Complete assessment delivered in 2 weeks</p>
            <ul className="text-left mb-8 space-y-3">
              <li className="flex items-center">
                <span className="text-amber-500 mr-3">✓</span>
                <span>Detailed evaluation report</span>
              </li>
              <li className="flex items-center">
                <span className="text-amber-500 mr-3">✓</span>
                <span>Roadmap recommendations</span>
              </li>
              <li className="flex items-center">
                <span className="text-amber-500 mr-3">✓</span>
                <span>Implementation timeline</span>
              </li>
              <li className="flex items-center">
                <span className="text-amber-500 mr-3">✓</span>
                <span>Cost-benefit analysis</span>
              </li>
            </ul>
            <button
              onClick={() => setShowForm(true)}
              className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-lg font-semibold transition"
            >
              Schedule Your Audit
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-amber-600 text-white py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Don't Fall Behind on AI</h2>
          <p className="text-lg mb-8">
            Get clear answers on your AI readiness. Start your transformation journey today.
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="bg-white text-amber-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition"
          >
            Get Your Audit Today
          </button>
        </div>
      </section>

      {/* Contact Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-8 relative">
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
            <h2 className="text-2xl font-bold mb-6">Start Your Audit</h2>
            <ContactForm />
          </div>
        </div>
      )}
    </main>
  )
}
