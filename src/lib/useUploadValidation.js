import { useState, useCallback } from 'react'

/**
 * Custom hook for upload validation
 * Reusable validation logic across pages
 */
export function useUploadValidation() {
  const [validationError, setValidationError] = useState(null)

  const validateFile = useCallback((file, allowedTypes = ['application/pdf', 'text/plain']) => {
    setValidationError(null)

    if (!file) {
      setValidationError('Please select a file')
      return false
    }

    if (!allowedTypes.includes(file.type)) {
      setValidationError('Invalid file type. Please upload a PDF or TXT file.')
      return false
    }

    const maxSize = 5 * 1024 * 1024 // 5MB
    if (file.size > maxSize) {
      setValidationError('File too large. Maximum size is 5MB.')
      return false
    }

    return true
  }, [])

  const validateFormData = useCallback((fields) => {
    setValidationError(null)

    for (const [key, value] of Object.entries(fields)) {
      if (!value || (typeof value === 'string' && !value.trim())) {
        setValidationError(`${key} is required`)
        return false
      }
    }

    return true
  }, [])

  const clearError = useCallback(() => {
    setValidationError(null)
  }, [])

  return {
    validationError,
    validateFile,
    validateFormData,
    clearError,
    setValidationError,
  }
}
