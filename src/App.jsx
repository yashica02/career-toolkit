import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import CareerLanding from './pages/CareerLanding'
import CoverLetterPage from './pages/CoverLetterPage'
import RewriteSummaryPage from './pages/RewriteSummaryPage'
import SmartSuggestionsPage from './pages/SmartSuggestionsPage'

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-slate-50">
        {/* Sidebar Navigation */}
        <Sidebar />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto">
          <Routes>
            <Route path="/" element={<CareerLanding />} />
            <Route path="/cover-letter" element={<CoverLetterPage />} />
            <Route path="/rewrite-summary" element={<RewriteSummaryPage />} />
            <Route path="/smart-suggestions" element={<SmartSuggestionsPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
