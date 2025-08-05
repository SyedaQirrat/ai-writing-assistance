import { create } from 'zustand'
import { analyzeText } from './api'

export const useWritingStore = create((set, get) => ({
  // Content state
  content: '',
  previewContent: '',
  
  // UI state
  isLoading: false,
  isAnalyzing: false,
  
  // Suggestions state
  suggestions: [],
  
  // Settings
  settings: {
    autoAnalyze: true,
    analysisDelay: 2000, // ms
    theme: 'light'
  },

  // Actions
  setContent: (content) => {
    set({ content })
    const { settings } = get()
    
    if (settings.autoAnalyze) {
      // Debounce analysis
      clearTimeout(get().analysisTimeout)
      const timeout = setTimeout(() => {
        get().analyzeContent()
      }, settings.analysisDelay)
      set({ analysisTimeout: timeout })
    }
  },

  setPreviewContent: (content) => {
    set({ previewContent: content })
  },

  setLoading: (isLoading) => {
    set({ isLoading })
  },

  setAnalyzing: (isAnalyzing) => {
    set({ isAnalyzing })
  },

  setSuggestions: (suggestions) => {
    set({ suggestions })
  },

  addSuggestion: (suggestion) => {
    const { suggestions } = get()
    set({ suggestions: [...suggestions, suggestion] })
  },

  removeSuggestion: (index) => {
    const { suggestions } = get()
    const newSuggestions = suggestions.filter((_, i) => i !== index)
    set({ suggestions: newSuggestions })
  },

  clearSuggestions: () => {
    set({ suggestions: [] })
  },

  updateSettings: (newSettings) => {
    const { settings } = get()
    set({ settings: { ...settings, ...newSettings } })
  },

  analyzeContent: async () => {
    const { content, isAnalyzing } = get()
    
    if (!content.trim() || isAnalyzing) return
    
    set({ isAnalyzing: true })
    
    try {
      const suggestions = await analyzeText(content)
      set({ suggestions, isAnalyzing: false })
    } catch (error) {
      console.error('Analysis failed:', error)
      set({ isAnalyzing: false })
    }
  },

  // Export functions
  exportToPDF: async () => {
    const { content } = get()
    // This will be implemented in pdfExport.js
    console.log('Exporting to PDF:', content)
  },

  exportToMarkdown: () => {
    const { content } = get()
    const blob = new Blob([content], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'document.md'
    a.click()
    URL.revokeObjectURL(url)
  },

  // Reset state
  reset: () => {
    set({
      content: '',
      previewContent: '',
      suggestions: [],
      isLoading: false,
      isAnalyzing: false
    })
  }
})) 