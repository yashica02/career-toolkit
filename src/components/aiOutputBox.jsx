import React from 'react'

/**
 * AI Output Display Box
 * Shows generated text in a ChatGPT-like bubble with actions
 * 
 * Props:
 *   - text: content to display
 *   - onRegenerate: callback for regenerate button
 *   - isRegenerating: loading state for regenerate
 */
export default function AIOutputBox({ 
  text, 
  onRegenerate, 
  isRegenerating = false 
}) {
  const [copied, setCopied] = React.useState(false)

  // Copy to clipboard
  const handleCopy = () => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Download as text file
  const handleDownload = () => {
    const element = document.createElement('a')
    const file = new Blob([text], { type: 'text/plain' })
    element.href = URL.createObjectURL(file)
    element.download = 'output.txt'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-200 bg-white">
        <h3 className="font-semibold text-slate-900 flex items-center gap-2">
          <span className="text-xl">✨</span>
          Generated Result
        </h3>
      </div>

      {/* Content */}
      <div className="px-6 py-4">
        <div className="prose prose-sm max-w-none whitespace-pre-wrap text-slate-700 leading-relaxed font-content">
          {text}
        </div>
      </div>

      {/* Actions */}
      <div className="px-6 py-4 border-t border-slate-200 bg-white flex gap-3 flex-wrap">
        <button
          onClick={handleCopy}
          className={`
            px-4 py-2 rounded-lg font-medium text-sm transition-all
            ${copied 
              ? 'bg-green-100 text-green-700' 
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }
          `}
        >
          {copied ? '✓ Copied' : '📋 Copy'}
        </button>

        <button
          onClick={handleDownload}
          className="px-4 py-2 rounded-lg font-medium text-sm bg-slate-100 text-slate-700 hover:bg-slate-200 transition-all"
        >
          📥 Download
        </button>

        {onRegenerate && (
          <button
            onClick={onRegenerate}
            disabled={isRegenerating}
            className={`
              px-4 py-2 rounded-lg font-medium text-sm transition-all
              ${isRegenerating
                ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
                : 'bg-blue-500 text-white hover:bg-blue-600 active:scale-95'
              }
            `}
          >
            {isRegenerating ? '⏳ Regenerating...' : '🔄 Regenerate'}
          </button>
        )}
      </div>
    </div>
  )
}
