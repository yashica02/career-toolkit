import React, { useState } from 'react'
import FileUploadDropzone from '../components/FileUploadDropzone'
import FormCard from '../components/FormCard'
import AIOutputBox from '../components/AIOutputBox'
import LoadingIndicator from '../components/LoadingIndicator'
import ErrorBanner from '../components/ErrorBanner'
import { generateCoverLetter } from '../lib/apiClient'
import { useUploadValidation } from '../lib/useUploadValidation'

/**
 * Cover Letter Generation Page
 * User uploads resume, enters job details, and receives AI-generated cover letter
 */
export default function CoverLetterPage() {
  const [resume, setResume] = useState(null)
  const [jobTitle, setJobTitle] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [jobDescription, setJobDescription] = useState('')
  const [tone, setTone] = useState('professional')
  const [output, setOutput] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const { validationError, validateFile, validateFormData, clearError } = useUploadValidation()

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()
    clearError()

    // Validate inputs
    if (!validateFile(resume)) return
    if (!validateFormData({ jobTitle, companyName, jobDescription })) return

    setIsLoading(true)

    try {
      const result = await generateCoverLetter(resume, jobTitle, companyName, jobDescription, tone)
      setOutput(result.cover_letter)
    } catch (error) {
      clearError()
      // Error will show in ErrorBanner via validationError state
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Page Header */}
        <div>
          <h1 className="text-4xl font-bold text-slate-900">📝 Generate Cover Letter</h1>
          <p className="text-slate-600 mt-2">
            Upload your resume and tell us about the position. Our AI will create a personalized cover letter.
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
                title="Job Details" 
                onSubmit={handleSubmit}
                submitLabel="Generate Cover Letter"
                isLoading={isLoading}
              >
                {/* Job Title */}
                <div>
                  <label htmlFor="job-title" className="block text-sm font-semibold text-slate-900 mb-1">
                    Job Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="job-title"
                    type="text"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    disabled={isLoading}
                    placeholder="e.g., Senior React Developer"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-100"
                  />
                </div>

                {/* Company Name */}
                <div>
                  <label htmlFor="company" className="block text-sm font-semibold text-slate-900 mb-1">
                    Company Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="company"
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    disabled={isLoading}
                    placeholder="e.g., Acme Corp"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-100"
                  />
                </div>

                {/* Tone Selection */}
                <div>
                  <label htmlFor="tone" className="block text-sm font-semibold text-slate-900 mb-1">
                    Tone
                  </label>
                  <select
                    id="tone"
                    value={tone}
                    onChange={(e) => setTone(e.target.value)}
                    disabled={isLoading}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-100"
                  >
                    <option value="professional">Professional</option>
                    <option value="confident">Confident</option>
                    <option value="friendly">Friendly</option>
                  </select>
                </div>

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
                    rows="6"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-100 font-mono text-sm"
                  />
                </div>
              </FormCard>
            </div>
          </div>

          {/* Output Section */}
          <div>
            {isLoading && <LoadingIndicator message="✨ Generating your cover letter..." />}
            {output && !isLoading && (
              <AIOutputBox 
                text={output}
                onRegenerate={() => setOutput(null)}
              />
            )}
            {!output && !isLoading && (
              <div className="bg-white rounded-xl border border-dashed border-slate-300 p-8 text-center h-full flex items-center justify-center">
                <div>
                  <p className="text-4xl mb-2">📄</p>
                  <p className="text-slate-600 font-medium">
                    Fill in the form and click "Generate" to see your cover letter here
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
