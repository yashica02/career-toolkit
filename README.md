# Career Enhancement Toolkit - Complete Frontend

A production-ready React + Vite + TailwindCSS web application for AI-powered resume and cover letter improvement.

## 🎯 Features

✅ **Generate Cover Letters** - Create personalized cover letters for specific positions
✅ **Rewrite Resume Summaries** - Get AI-improved versions of your professional summary  
✅ **Smart Suggestions** - Receive actionable recommendations to strengthen your resume
✅ **Professional UI** - Clean, modern design with accessibility in mind
✅ **File Upload** - Drag-and-drop or click to upload PDF/TXT resumes
✅ **Copy & Download** - Easily copy or download generated content
✅ **Responsive Design** - Works perfectly on desktop, tablet, and mobile
✅ **Real Backend Integration** - Connects to actual backend API with proper error handling

## 🏗️ Architecture

```
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Sidebar.jsx
│   │   ├── FileUploadDropzone.jsx
│   │   ├── FormCard.jsx
│   │   ├── AIOutputBox.jsx
│   │   ├── LoadingIndicator.jsx
│   │   └── ErrorBanner.jsx
│   ├── pages/              # Page components (routed)
│   │   ├── CareerLanding.jsx
│   │   ├── CoverLetterPage.jsx
│   │   ├── RewriteSummaryPage.jsx
│   │   └── SmartSuggestionsPage.jsx
│   ├── lib/                # Utilities and hooks
│   │   ├── apiClient.js     # Backend API client
│   │   └── useUploadValidation.js
│   ├── App.jsx             # Main app with routing
│   ├── main.jsx            # Entry point
│   └── index.css           # Tailwind CSS imports
├── vite.config.js
├── package.json
└── README.md
```

## 🚀 Quick Start

### 1. Clone or Create Project

```bash
npm create vite@latest career-toolkit -- --template react
cd career-toolkit
```

### 2. Install Dependencies

```bash
npm install react-router-dom tailwindcss @tailwindcss/vite
```

### 3. Copy All Source Files

Place all files from the project into respective directories:
- `src/components/` - all component files
- `src/pages/` - all page files  
- `src/lib/` - all utility files
- `vite.config.js`, `index.css`, `package.json`

### 4. Configure Backend URL

Edit `src/lib/apiClient.js`:

```javascript
const API_BASE_URL = 'http://your-backend-url:port'
```

Or set environment variable:
```bash
REACT_APP_API_URL=http://localhost:8000
```

### 5. Start Development Server

```bash
npm run dev
```

Open browser to `http://localhost:5173`

## 🔗 Backend API Integration

All features connect to a FastAPI/Python backend with proper multipart/form-data handling.

### Endpoints Required

**1. POST /api/career/cover-letter**
```
Fields:
  - resume (file: PDF or TXT)
  - job_title (string)
  - company_name (string)
  - job_description (string)
  - tone (optional: "professional" | "confident" | "friendly")

Response:
  { "cover_letter": "Generated text..." }
```

**2. POST /api/career/rewrite-summary-upload**
```
Fields:
  - file (resume file)
  - job_description (string)

Response:
  { "rewritten_summary": "Improved text..." }
```

**3. POST /api/career/smart-resume-upload**
```
Fields:
  - file (resume file)
  - job_description (string)

Response:
  { "suggestions": ["suggestion 1", "suggestion 2", ...] }
```

## 📋 File Structure Details

### Components

- **Sidebar.jsx** - Navigation sidebar with three main tools
- **FileUploadDropzone.jsx** - Drag-and-drop file upload with validation
- **FormCard.jsx** - Reusable form container with header and submit button
- **AIOutputBox.jsx** - Displays generated content with copy/download actions
- **LoadingIndicator.jsx** - Animated loading spinner
- **ErrorBanner.jsx** - Error message display

### Pages

- **CareerLanding.jsx** - Home page with feature cards and info
- **CoverLetterPage.jsx** - Cover letter generation form and output
- **RewriteSummaryPage.jsx** - Resume summary improvement
- **SmartSuggestionsPage.jsx** - Actionable resume suggestions

### Utilities

- **apiClient.js** - Fetch wrapper for multipart form uploads, error handling
- **useUploadValidation.js** - Validation logic hook (file type, size, required fields)

## 🎨 Design System

- **Colors** - Blues, purples, and slates for professional look
- **Spacing** - Tailwind's consistent spacing scale
- **Typography** - Clear hierarchy with semantic headings
- **Shadows** - Subtle shadows for depth
- **Transitions** - Smooth 200-300ms transitions
- **Accessibility** - Focus states, color contrast, semantic HTML

## 🔧 Customization

### Change Backend URL
Edit `src/lib/apiClient.js` line 7:
```javascript
const API_BASE_URL = 'your-url-here'
```

### Change Colors
All colors use Tailwind utilities (e.g., `bg-blue-500`, `text-slate-900`)
Edit component files to swap color classes

### Add New Features
1. Create page component in `src/pages/`
2. Add route in `src/App.jsx`
3. Add navigation link in `src/components/Sidebar.jsx`
4. Add API method in `src/lib/apiClient.js`

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

All components use `md:` breakpoint prefixes for tablet/desktop specific styling.

## 🧪 Testing

1. **File Upload**: Upload a PDF or TXT file
2. **Validation**: Try submitting with empty fields
3. **API Calls**: Check Network tab in DevTools for requests
4. **Error Handling**: Trigger error (wrong file type, bad backend URL)
5. **Output**: Copy and download generated text

## 🐛 Troubleshooting

**API calls failing?**
- Check backend is running on correct port
- Verify CORS is enabled on backend
- Check browser Network tab for response
- Ensure `apiClient.js` has correct URL

**File upload not working?**
- Only PDF and TXT files accepted
- File must be under 5MB
- Check browser console for JS errors

**Styling issues?**
- Ensure `index.css` is imported
- Clear browser cache
- Restart dev server

**Components not loading?**
- Check file paths match directory structure
- Ensure all imports use correct case
- Verify JSX files are in `src/` directory

## 📦 Build & Deploy

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

Output in `dist/` folder

### Preview Build
```bash
npm run preview
```

## 📝 Environment Variables

Create `.env` file:
```
REACT_APP_API_URL=http://localhost:8000
```

Access in code:
```javascript
process.env.REACT_APP_API_URL
```

## 🔐 Security Notes

- No credentials stored in frontend
- Files uploaded directly (no local storage)
- All user input validated before sending
- HTTPS recommended for production
- CORS properly configured on backend

## 📚 Dependencies

- **React 18** - UI framework
- **React Router 6** - Client-side routing
- **TailwindCSS 4** - Utility-first CSS
- **Vite 5** - Build tool and dev server

## 🎓 Learning Resources

- [React Docs](https://react.dev)
- [React Router](https://reactrouter.com)
- [TailwindCSS](https://tailwindcss.com)
- [Vite Guide](https://vitejs.dev)
- [FormData API](https://developer.mozilla.org/en-US/docs/Web/API/FormData)

## 📞 Support

For backend integration issues:
1. Check backend logs
2. Verify endpoint URLs match
3. Test with Postman/curl first
4. Check CORS headers

For frontend issues:
1. Check browser console (F12)
2. Check Network tab for API calls
3. Verify file structure
4. Clear cache and restart

## 📄 License

Open source - modify as needed for your project

---

**Happy coding! 🚀**
