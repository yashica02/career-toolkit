import React from 'react'

/**
 * Loading Indicator Spinner
 * Animated dots to show processing state
 */
export default function LoadingIndicator({ message = 'Processing your request...' }) {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="text-center">
        <div className="flex justify-center gap-2 mb-4">
          <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
          <div className="w-3 h-3 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
          <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
        </div>
        <p className="text-slate-600 font-medium">{message}</p>
      </div>
    </div>
  )
}
