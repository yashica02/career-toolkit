import React from 'react'
import { Link } from 'react-router-dom'

/**
 * Sidebar Navigation Component
 * Displays three main feature links with icons and styling
 */
export default function Sidebar() {
  const navItems = [
    {
      label: 'Cover Letter',
      path: '/cover-letter',
      icon: '📝',
      description: 'Generate tailored cover letters',
    },
    {
      label: 'Rewrite Summary',
      path: '/rewrite-summary',
      icon: '✨',
      description: 'Improve your resume summary',
    },
    {
      label: 'Smart Suggestions',
      path: '/smart-suggestions',
      icon: '💡',
      description: 'Get actionable improvements',
    },
  ]

  return (
    <aside className="w-64 bg-white border-r border-slate-200 shadow-sm flex flex-col">
      {/* Logo / Header */}
      <div className="p-6 border-b border-slate-200">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-3xl">🚀</span>
          <div>
            <h1 className="text-lg font-bold text-slate-900">Career Toolkit</h1>
            <p className="text-xs text-slate-500">AI-Powered Resume Tools</p>
          </div>
        </Link>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className="block p-4 rounded-lg hover:bg-blue-50 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{item.icon}</span>
              <div>
                <div className="font-semibold text-slate-900 group-hover:text-blue-600">
                  {item.label}
                </div>
                <div className="text-xs text-slate-500">{item.description}</div>
              </div>
            </div>
          </Link>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-200 bg-slate-50">
        <p className="text-xs text-slate-500">
          Powered by AI • v1.0
        </p>
      </div>
    </aside>
  )
}
