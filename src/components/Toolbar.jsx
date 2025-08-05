import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Download,
  FileText,
  Settings,
  Sparkles,
  RefreshCw,
  Eye,
  EyeOff,
  Sun,
  Moon
} from 'lucide-react'
import { useWritingStore } from '../utils/store'
import { exportToPDF } from '../utils/pdfExport'
import { isApiConfigured } from '../utils/api'
import toast from 'react-hot-toast'

const Toolbar = ({ darkMode, setDarkMode }) => {
  const {
    content,
    settings,
    updateSettings,
    analyzeContent,
    reset,
    isAnalyzing
  } = useWritingStore()
  
  const [showSettings, setShowSettings] = useState(false)
  const [showPreview, setShowPreview] = useState(true)

  const handleExportPDF = async () => {
    if (!content.trim()) {
      toast.error('No content to export!')
      return
    }

    try {
      toast.loading('Generating PDF...')
      await exportToPDF(content, 'ai-writing-assistant-document.pdf')
      toast.success('PDF exported successfully!')
    } catch (error) {
      toast.error('Failed to export PDF')
      console.error('PDF export error:', error)
    }
  }

  const handleAnalyze = async () => {
    if (!content.trim()) {
      toast.error('No content to analyze!')
      return
    }

    if (!isApiConfigured()) {
      toast.error('OpenAI API key not configured. Using demo suggestions.')
    }

    await analyzeContent()
    toast.success('Analysis complete!')
  }

  const handleReset = () => {
    if (window.confirm('Are you sure you want to clear all content? This action cannot be undone.')) {
      reset()
      toast.success('Content cleared!')
    }
  }

  const toggleAutoAnalyze = () => {
    updateSettings({ autoAnalyze: !settings.autoAnalyze })
    toast.success(`Auto-analysis ${!settings.autoAnalyze ? 'enabled' : 'disabled'}`)
  }

  return (
    <div className="flex items-center space-x-2">
      {/* Export PDF */}
      <motion.button
        onClick={handleExportPDF}
        className="btn-primary flex items-center space-x-1"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        disabled={!content.trim()}
        title="Export to PDF"
      >
        <Download size={16} />
        <span className="hidden sm:inline">PDF</span>
      </motion.button>

      {/* Analyze Content */}
      <motion.button
        onClick={handleAnalyze}
        className="btn-secondary flex items-center space-x-1"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        disabled={!content.trim() || isAnalyzing}
        title="Analyze with AI"
      >
        {isAnalyzing ? (
          <RefreshCw size={16} className="animate-spin" />
        ) : (
          <Sparkles size={16} />
        )}
        <span className="hidden sm:inline">Analyze</span>
      </motion.button>

      {/* Toggle Preview */}
      <motion.button
        onClick={() => setShowPreview(!showPreview)}
        className="btn-secondary flex items-center space-x-1"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        title={showPreview ? 'Hide Preview' : 'Show Preview'}
      >
        {showPreview ? <EyeOff size={16} /> : <Eye size={16} />}
        <span className="hidden sm:inline">Preview</span>
      </motion.button>

      {/* Settings */}
      <div className="relative">
        <motion.button
          onClick={() => setShowSettings(!showSettings)}
          className="btn-secondary flex items-center space-x-1"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          title="Settings"
        >
          <Settings size={16} />
          <span className="hidden sm:inline">Settings</span>
        </motion.button>

        <AnimatePresence>
          {showSettings && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              className="absolute right-0 top-full mt-2 w-64 bg-white dark:bg-gray-900 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-4 z-50"
            >
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Settings</h3>
              <div className="space-y-3">
                {/* Auto Analysis Toggle */}
                <div className="flex items-center justify-between">
                  <label className="text-sm text-gray-700 dark:text-gray-200">Auto Analysis</label>
                  <button
                    onClick={toggleAutoAnalyze}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      settings.autoAnalyze ? 'bg-blue-600' : 'bg-gray-200'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        settings.autoAnalyze ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {/* Analysis Delay */}
                <div>
                  <label className="text-sm text-gray-700 dark:text-gray-200 block mb-1">
                    Analysis Delay: {settings.analysisDelay / 1000}s
                  </label>
                  <input
                    type="range"
                    min="1000"
                    max="5000"
                    step="500"
                    value={settings.analysisDelay}
                    onChange={(e) => updateSettings({ analysisDelay: parseInt(e.target.value) })}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                {/* API Status */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700 dark:text-gray-200">API Status</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    isApiConfigured() 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {isApiConfigured() ? 'Configured' : 'Demo Mode'}
                  </span>
                </div>

                {/* Reset Button */}
                <motion.button
                  onClick={handleReset}
                  className="w-full btn-danger text-sm"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Clear All Content
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Click outside to close settings */}
      {showSettings && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setShowSettings(false)}
        />
      )}

      {/* Dark mode toggle */}
      <motion.button
        onClick={() => setDarkMode(!darkMode)}
        className="ml-2 btn-secondary flex items-center justify-center p-2 rounded-full"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      >
        {darkMode ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} className="text-gray-700" />}
      </motion.button>
    </div>
  )
}

export default Toolbar 