import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Toaster } from 'react-hot-toast'
import Editor from './components/Editor'
import PreviewPane from './components/PreviewPane'
import Toolbar from './components/Toolbar'
import SuggestionCard from './components/SuggestionCard'
import { useWritingStore } from './utils/store'

function App() {
  const { suggestions } = useWritingStore()
  const [darkMode, setDarkMode] = useState(() => {
    // Try to use system preference or localStorage
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('darkMode')
      if (stored !== null) return stored === 'true'
      return window.matchMedia('(prefers-color-scheme: dark)').matches
    }
    return false
  })

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode')
    } else {
      document.body.classList.remove('dark-mode')
    }
    localStorage.setItem('darkMode', darkMode)
  }, [darkMode])

  return (
    <div className={`min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 fade-in${darkMode ? ' dark-mode' : ''}`}>
      <Toaster position="top-right" />
      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white shadow-sm border-b border-gray-200 dark:bg-gray-900 dark:border-gray-700"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.h1 
              className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
              whileHover={{ scale: 1.05 }}
            >
              AI Writing Assistant
            </motion.h1>
            <Toolbar darkMode={darkMode} setDarkMode={setDarkMode} />
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Editor Section */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            <Editor />
          </motion.div>

          {/* Sidebar */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Preview Pane */}
            <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-md rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Preview</h3>
              <PreviewPane />
            </div>

            {/* Suggestions */}
            <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-md rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">AI Suggestions</h3>
              <div className="space-y-3">
                {suggestions.length === 0 ? (
                  <p className="text-gray-500 text-sm dark:text-gray-300">Start writing to get AI suggestions...</p>
                ) : (
                  suggestions.map((suggestion, index) => (
                    <SuggestionCard key={index} suggestion={suggestion} />
                  ))
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  )
}

export default App 