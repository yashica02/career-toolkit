import React from 'react'
import { Link } from 'react-router-dom'

/**
 * Career Landing / Home Page
 * Introduces the app and links to each feature
 */
export default function CareerLanding() {
  const features = [
    {
      icon: '📝',
      title: 'Generate Cover Letter',
      description: 'Create personalized, compelling cover letters tailored to specific positions',
      link: '/cover-letter',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: '✨',
      title: 'Rewrite Summary',
      description: 'Improve your resume summary to better match job requirements',
      link: '/rewrite-summary',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: '💡',
      title: 'Smart Suggestions',
      description: 'Get actionable recommendations to strengthen your resume',
      link: '/smart-suggestions',
      color: 'from-amber-500 to-amber-600',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      {/* Hero Section */}
      <div className="px-6 md:px-8 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900">
            🚀 Career Enhancement Toolkit
          </h1>
          <p className="text-xl text-slate-600">
            AI-powered tools to help you stand out to recruiters and land your dream job
          </p>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Upload your resume and let artificial intelligence help you create compelling cover letters,
            improve your professional summary, and get actionable suggestions for resume enhancement.
          </p>
        </div>
      </div>

      {/* Features Grid */}
      <div className="px-6 md:px-8 pb-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Link
                key={feature.link}
                to={feature.link}
                className="group"
              >
                <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden hover:scale-105">
                  {/* Color Bar */}
                  <div className={`h-2 bg-gradient-to-r ${feature.color}`}></div>

                  {/* Content */}
                  <div className="p-6 space-y-4">
                    <div className="text-5xl">{feature.icon}</div>
                    <div>
                      <h2 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {feature.title}
                      </h2>
                      <p className="text-slate-600 text-sm mt-2">
                        {feature.description}
                      </p>
                    </div>
                    <div className="pt-2">
                      <span className="inline-block text-blue-600 group-hover:translate-x-1 transition-transform">
                        Get started →
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Info Section */}
      <div className="px-6 md:px-8 py-12 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-bold text-blue-600">
                1
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">Upload Your Resume</h3>
              <p className="text-slate-600 text-sm">
                Choose a PDF or TXT file from your computer
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-bold text-purple-600">
                2
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">Provide Job Details</h3>
              <p className="text-slate-600 text-sm">
                Share the job description and position details
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-bold text-amber-600">
                3
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">Get AI Results</h3>
              <p className="text-slate-600 text-sm">
                Receive personalized suggestions instantly
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="px-6 md:px-8 py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center text-white space-y-6">
          <h2 className="text-3xl font-bold">Ready to Enhance Your Career?</h2>
          <p className="text-blue-100 text-lg">
            Choose one of the tools above to get started with AI-powered career enhancement
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link
              to="/cover-letter"
              className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors"
            >
              📝 Generate Cover Letter
            </Link>
            <Link
              to="/smart-suggestions"
              className="px-6 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition-colors"
            >
              💡 Get Suggestions
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
