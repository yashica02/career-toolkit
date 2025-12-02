import React, { useCallback } from 'react'

/**
 * File Upload Dropzone Component
 * Accepts drag-and-drop or click to upload PDF/TXT files
 * 
 * Props:
 *   - onFileSelect: callback with selected file
 *   - acceptedTypes: array of file types (default: ['application/pdf', 'text/plain'])
 *   - maxSize: max file size in bytes (default: 5MB)
 */
export default function FileUploadDropzone({ 
  onFileSelect, 
  acceptedTypes = ['application/pdf', 'text/plain'],
  maxSize = 5 * 1024 * 1024,
  disabled = false
}) {
  const [isDragging, setIsDragging] = React.useState(false)
  const [fileName, setFileName] = React.useState(null)
  const [error, setError] = React.useState(null)
  const inputRef = React.useRef(null)

  // Validate file and call callback
  const handleFile = useCallback((file) => {
    setError(null)

    // Check file type
    if (!acceptedTypes.includes(file.type)) {
      setError('Invalid file type. Please upload a PDF or TXT file.')
      return
    }

    // Check file size
    if (file.size > maxSize) {
      setError(`File too large. Maximum size is ${maxSize / (1024 * 1024)}MB.`)
      return
    }

    setFileName(file.name)
    onFileSelect(file)
  }, [acceptedTypes, maxSize, onFileSelect])

  // Handle drag events
  const handleDragOver = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (!disabled) setIsDragging(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)

    if (disabled) return

    const files = e.dataTransfer.files
    if (files.length > 0) {
      handleFile(files[0])
    }
  }

  // Handle click to select
  const handleClick = () => {
    if (!disabled) inputRef.current?.click()
  }

  const handleInputChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFile(e.target.files[0])
    }
  }

  return (
    <div className="w-full">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
        className={`
          relative border-2 border-dashed rounded-lg p-8 text-center cursor-pointer
          transition-all duration-200
          ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-slate-300 bg-slate-50 hover:border-blue-400'}
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.txt"
          onChange={handleInputChange}
          disabled={disabled}
          className="hidden"
        />

        {fileName ? (
          <div className="flex items-center justify-center gap-3">
            <span className="text-3xl">✓</span>
            <div className="text-left">
              <p className="font-semibold text-slate-900">{fileName}</p>
              <p className="text-sm text-slate-500">Ready to process</p>
            </div>
          </div>
        ) : (
          <>
            <div className="text-4xl mb-3">📄</div>
            <p className="font-semibold text-slate-900">
              {isDragging ? 'Drop your file here' : 'Drag and drop your resume'}
            </p>
            <p className="text-sm text-slate-500 mt-1">
              or click to browse (PDF or TXT, max 5MB)
            </p>
          </>
        )}
      </div>

      {error && (
        <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {fileName && (
        <button
          onClick={() => {
            setFileName(null)
            inputRef.current.value = ''
          }}
          className="mt-2 text-sm text-slate-600 hover:text-slate-900 underline"
        >
          Clear file
        </button>
      )}
    </div>
  )
}
