import React from 'react'

/**
 * Reusable Form Card Container
 * Wraps form inputs with consistent styling
 */
export default function FormCard({ title, children, onSubmit, submitLabel = 'Submit', isLoading = false }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      {/* Header */}
      {title && (
        <div className="px-6 py-4 border-b border-slate-200 bg-gradient-to-r from-blue-50 to-purple-50">
          <h2 className="text-lg font-bold text-slate-900">{title}</h2>
        </div>
      )}

      {/* Content */}
      <form onSubmit={onSubmit} className="p-6 space-y-4">
        {children}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className={`
            w-full py-3 px-4 rounded-lg font-semibold text-white
            transition-all duration-200
            ${isLoading 
              ? 'bg-slate-400 cursor-not-allowed' 
              : 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 active:scale-95'
            }
          `}
        >
          {isLoading ? '⏳ Processing...' : submitLabel}
        </button>
      </form>
    </div>
  )
}
