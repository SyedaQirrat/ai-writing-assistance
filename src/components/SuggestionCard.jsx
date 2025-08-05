import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Check,
  X,
  AlertCircle,
  Lightbulb,
  MessageSquare,
  Zap,
  Copy,
  ExternalLink
} from 'lucide-react'
import { useWritingStore } from '../utils/store'
import toast from 'react-hot-toast'
import { AnimatePresence } from 'framer-motion'

const SuggestionCard = ({ suggestion, index }) => {
  const { content, setContent, removeSuggestion } = useWritingStore()
  const [isExpanded, setIsExpanded] = useState(false)

  const getTypeIcon = (type) => {
    switch (type) {
      case 'grammar':
        return <AlertCircle size={16} className="text-red-500" />
      case 'clarity':
        return <Lightbulb size={16} className="text-blue-500" />
      case 'tone':
        return <MessageSquare size={16} className="text-purple-500" />
      case 'structure':
        return <Zap size={16} className="text-yellow-500" />
      default:
        return <Lightbulb size={16} className="text-gray-500" />
    }
  }

  const getTypeColor = (type) => {
    switch (type) {
      case 'grammar':
        return 'border-red-200 bg-white/60 dark:bg-gray-800/60 backdrop-blur-md'
      case 'clarity':
        return 'border-blue-200 bg-white/60 dark:bg-gray-800/60 backdrop-blur-md'
      case 'tone':
        return 'border-purple-200 bg-white/60 dark:bg-gray-800/60 backdrop-blur-md'
      case 'structure':
        return 'border-yellow-200 bg-white/60 dark:bg-gray-800/60 backdrop-blur-md'
      default:
        return 'border-gray-200 bg-white/60 dark:bg-gray-800/60 backdrop-blur-md'
    }
  }

  const getTypeLabel = (type) => {
    switch (type) {
      case 'grammar':
        return 'Grammar'
      case 'clarity':
        return 'Clarity'
      case 'tone':
        return 'Tone'
      case 'structure':
        return 'Structure'
      default:
        return 'Suggestion'
    }
  }

  const applySuggestion = () => {
    if (suggestion.original && suggestion.suggestion) {
      const newContent = content.replace(suggestion.original, suggestion.suggestion)
      setContent(newContent)
      removeSuggestion(index)
      toast.success('Suggestion applied!')
    }
  }

  const copySuggestion = () => {
    navigator.clipboard.writeText(suggestion.suggestion)
    toast.success('Suggestion copied to clipboard!')
  }

  const dismissSuggestion = () => {
    removeSuggestion(index)
    toast.success('Suggestion dismissed')
  }

  const confidencePercentage = Math.round(suggestion.confidence * 100)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.2 }}
      className={`suggestion-card border rounded-lg p-3 shadow-md transition-all duration-200 ease-in-out hover:shadow-xl hover:-translate-y-1 ${getTypeColor(suggestion.type)}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center space-x-2">
          {getTypeIcon(suggestion.type)}
          <div>
            <h4 className="text-sm font-medium text-gray-900 dark:text-white">
              {suggestion.title}
            </h4>
            <div className="flex items-center space-x-2">
              <span className="text-xs text-gray-500 dark:text-gray-300">
                {getTypeLabel(suggestion.type)}
              </span>
              <span className="text-xs text-gray-400 dark:text-gray-400">
                {confidencePercentage}% confidence
              </span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-1">
          <motion.button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 rounded"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title={isExpanded ? 'Collapse' : 'Expand'}
          >
            <svg
              className={`w-4 h-4 transform transition-transform ${isExpanded ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </motion.button>
          
          <motion.button
            onClick={dismissSuggestion}
            className="p-1 text-gray-400 hover:text-red-600 dark:hover:text-red-400 rounded"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title="Dismiss"
          >
            <X size={14} />
          </motion.button>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-gray-700 dark:text-gray-200 mb-3">
        {suggestion.description}
      </p>

      {/* Expanded content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-3"
          >
            {/* Original text */}
            <div>
              <h5 className="text-xs font-medium text-gray-600 dark:text-gray-300 mb-1">Original:</h5>
              <div className="bg-white/80 dark:bg-gray-900/80 border border-gray-200 dark:border-gray-700 rounded p-2 text-sm text-gray-700 dark:text-gray-200">
                {suggestion.original}
              </div>
            </div>

            {/* Suggested text */}
            <div>
              <h5 className="text-xs font-medium text-gray-600 dark:text-gray-300 mb-1">Suggestion:</h5>
              <div className="bg-green-50/80 dark:bg-green-900/40 border border-green-200 dark:border-green-700 rounded p-2 text-sm text-gray-700 dark:text-gray-200">
                {suggestion.suggestion}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Actions */}
      <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-2">
          <motion.button
            onClick={applySuggestion}
            className="flex items-center space-x-1 px-2 py-1 bg-green-600 hover:bg-green-700 text-white text-xs rounded transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title="Apply suggestion"
          >
            <Check size={12} />
            <span>Apply</span>
          </motion.button>
          
          <motion.button
            onClick={copySuggestion}
            className="flex items-center space-x-1 px-2 py-1 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 text-xs rounded transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title="Copy suggestion"
          >
            <Copy size={12} />
            <span>Copy</span>
          </motion.button>
        </div>

        {/* Confidence indicator */}
        <div className="flex items-center space-x-1">
          <div className="w-16 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div 
              className="h-full bg-green-500 rounded-full transition-all duration-300"
              style={{ width: `${confidencePercentage}%` }}
            />
          </div>
          <span className="text-xs text-gray-500 dark:text-gray-300">{confidencePercentage}%</span>
        </div>
      </div>
    </motion.div>
  )
}

export default SuggestionCard 