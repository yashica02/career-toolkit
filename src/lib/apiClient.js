/**
 * API Client Module
 * Handles all backend communication with proper FormData multipart uploads
 * 
 * Note: DO NOT set Content-Type header for FormData
 * The browser will set it automatically with the correct boundary
 */

// UPDATE THIS WITH YOUR BACKEND URL
const API_BASE_URL = 'http://localhost:8000'

/**
 * Make an API request with FormData
 * @param {string} endpoint - API endpoint (e.g., '/api/career/cover-letter')
 * @param {FormData} formData - FormData object with fields
 * @returns {Promise<Object>} - Parsed JSON response
 */
export async function apiRequest(endpoint, formData) {
  const url = `${API_BASE_URL}${endpoint}`

  try {
    const response = await fetch(url, {
      method: 'POST',
      body: formData,
      // DO NOT set Content-Type header - browser will set it with boundary
    })

    // Parse response
    const data = await response.json()

    // Handle HTTP errors
    if (!response.ok) {
      const errorMessage = data.detail || data.message || 'An error occurred'
      throw new Error(errorMessage)
    }

    return data
  } catch (error) {
    // Re-throw with message
    throw new Error(error.message || 'Failed to process request')
  }
}

/**
 * Generate cover letter
 * @param {File} resumeFile - Resume file (PDF or TXT)
 * @param {string} jobTitle - Job title
 * @param {string} companyName - Company name
 * @param {string} jobDescription - Job description
 * @param {string} tone - Tone (professional, confident, friendly)
 */
export async function generateCoverLetter(resumeFile, jobTitle, companyName, jobDescription, tone = 'professional') {
  const formData = new FormData()
  formData.append('resume', resumeFile)
  formData.append('job_title', jobTitle)
  formData.append('company_name', companyName)
  formData.append('job_description', jobDescription)
  formData.append('tone', tone)

  return apiRequest('/api/career/cover-letter', formData)
}

/**
 * Rewrite resume summary
 * @param {File} resumeFile - Resume file
 * @param {string} jobDescription - Job description
 */
export async function rewriteSummary(resumeFile, jobDescription) {
  const formData = new FormData()
  formData.append('file', resumeFile)
  formData.append('job_description', jobDescription)

  return apiRequest('/api/career/rewrite-summary-upload', formData)
}

/**
 * Get smart resume suggestions
 * @param {File} resumeFile - Resume file
 * @param {string} jobDescription - Job description
 */
export async function getSmartSuggestions(resumeFile, jobDescription) {
  const formData = new FormData()
  formData.append('file', resumeFile)
  formData.append('job_description', jobDescription)

  return apiRequest('/api/career/smart-resume-upload', formData)
}
