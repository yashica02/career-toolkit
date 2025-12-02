import React, { useState } from 'react'
import FileUploadDropzone from '../components/FileUploadDropzone'
import FormCard from '../components/FormCard'
import LoadingIndicator from '../components/LoadingIndicator'
import ErrorBanner from '../components/ErrorBanner'
import { getSmartSuggestions } from '../lib/apiClient'
import { useUploadValidation } from '../lib/useUploadValidation'

/**
 * Smart Resume Suggestions Page
 * User uploads resume and job description, receives actionable improvement suggestions
 */
export default function SmartSuggestionsPage() {
  const [resume, setResume] = useState(null)
  const [jobDescription, setJobDescription] = useState('')
  const [suggestions, setSuggestions] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const { validationError, validateFile, validateFormData, clearError } = useUploadValidation()

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()
    clearError()

    // Validate inputs
    if (!validateFile(resume)) return
    if (!validateFormData({ jobDescription })) return

    setIsLoading(true)

    try {
      const result = await getSmartSuggestions(resume, jobDescription)
      setSuggestions(result.suggestions)
    } catch (error) {
      // Error handling
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Page Header */}
        <div>
          <h1 className="text-4xl font-bold text-slate-900">💡 Smart Resume Suggestions</h1>
          <p className="text-slate-600 mt-2">
            Get actionable recommendations to improve your resume for specific positions.
          </p>
        </div>

        {/* Error Banner */}
        <ErrorBanner message={validationError} onDismiss={clearError} />

        <div className="grid md:grid-cols-2 gap-8">
          {/* Input Section */}
          <div>
            <div className="space-y-6">
              {/* File Upload */}
              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">
                  Resume <span className="text-red-500">*</span>
                </label>
                <FileUploadDropzone onFileSelect={setResume} disabled={isLoading} />
              </div>

              {/* Form Card */}
              <FormCard 
                title="Job Requirements" 
                onSubmit={handleSubmit}
                submitLabel="Get Suggestions"
                isLoading={isLoading}
              >
                {/* Job Description */}
                <div>
                  <label htmlFor="job-desc" className="block text-sm font-semibold text-slate-900 mb-1">
                    Job Description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="job-desc"
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    disabled={isLoading}
                    placeholder="Paste the job description here..."
                    rows="10"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-100 font-mono text-sm"
                  />
                </div>
              </FormCard>
            </div>
          </div>

          {/* Output Section */}
          <div>
            {isLoading && <LoadingIndicator message="💡 Analyzing your resume..." />}
            
            {suggestions && !isLoading && (
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                {/* Header */}
                <div className="px-6 py-4 border-b border-slate-200 bg-white">
                  <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                    <span className="text-xl">✨</span>
                    Actionable Suggestions
                  </h3>
                </div>

                {/* Content */}
                <div className="px-6 py-4">
                  <ul className="space-y-3">
                    {suggestions.map((suggestion, index) => (
                      <li key={index} className="flex gap-3">
                        <span className="text-lg flex-shrink-0">→</span>
                        <span className="text-slate-700 leading-relaxed">{suggestion}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Actions */}
                <div className="px-6 py-4 border-t border-slate-200 bg-white flex gap-3 flex-wrap">
                  <button
                    onClick={() => {
                      const text = suggestions.map((s, i) => `${i + 1}. ${s}`).join('\n')
                      navigator.clipboard.writeText(text)
                    }}
                    className="px-4 py-2 rounded-lg font-medium text-sm bg-slate-100 text-slate-700 hover:bg-slate-200 transition-all"
                  >
                    📋 Copy All
                  </button>

                  <button
                    onClick={() => setSuggestions(null)}
                    className="px-4 py-2 rounded-lg font-medium text-sm bg-blue-500 text-white hover:bg-blue-600 transition-all active:scale-95"
                  >
                    🔄 Get More
                  </button>
                </div>
              </div>
            )}

            {!suggestions && !isLoading && (
              <div className="bg-white rounded-xl border border-dashed border-slate-300 p-8 text-center h-full flex items-center justify-center">
                <div>
                  <p className="text-4xl mb-2">💡</p>
                  <p className="text-slate-600 font-medium">
                    Your suggestions will appear here
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
