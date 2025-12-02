import React from 'react'

/**
 * Error Banner Component
 * Displays error messages from validation or API responses
 */
export default function ErrorBanner({ message, onDismiss }) {
  if (!message) return null

  return (
    <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start justify-between gap-3">
      <div className="flex items-start gap-3">
        <span className="text-2xl mt-0.5">⚠️</span>
        <div>
          <p className="font-semibold text-red-900">Error</p>
          <p className="text-sm text-red-700 mt-1">{message}</p>
        </div>
      </div>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="text-red-700 hover:text-red-900 font-semibold"
        >
          ✕
        </button>
      )}
    </div>
  )
}
