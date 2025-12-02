import React, { useState } from 'react'
import FileUploadDropzone from '../components/FileUploadDropzone'
import FormCard from '../components/FormCard'
import AIOutputBox from '../components/AIOutputBox'
import LoadingIndicator from '../components/LoadingIndicator'
import ErrorBanner from '../components/ErrorBanner'
import { rewriteSummary } from '../lib/apiClient'
import { useUploadValidation } from '../lib/useUploadValidation'

/**
 * Rewrite Resume Summary Page
 * User uploads resume and job description, receives improved summary
 */
export default function RewriteSummaryPage() {
  const [resume, setResume] = useState(null)
  const [jobDescription, setJobDescription] = useState('')
  const [output, setOutput] = useState(null)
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
      const result = await rewriteSummary(resume, jobDescription)
      setOutput(result.rewritten_summary)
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
          <h1 className="text-4xl font-bold text-slate-900">✨ Rewrite Resume Summary</h1>
          <p className="text-slate-600 mt-2">
            Get an improved version of your resume summary tailored to specific job requirements.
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
                submitLabel="Rewrite Summary"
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
            {isLoading && <LoadingIndicator message="✨ Rewriting your summary..." />}
            {output && !isLoading && (
              <AIOutputBox 
                text={output}
                onRegenerate={() => setOutput(null)}
              />
            )}
            {!output && !isLoading && (
              <div className="bg-white rounded-xl border border-dashed border-slate-300 p-8 text-center h-full flex items-center justify-center">
                <div>
                  <p className="text-4xl mb-2">📝</p>
                  <p className="text-slate-600 font-medium">
                    Your improved summary will appear here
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
