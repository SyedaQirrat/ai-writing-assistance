import React, { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useWritingStore } from '../utils/store'
import { 
  Bold, 
  Italic, 
  List, 
  Heading1, 
  Heading2, 
  Quote, 
  Code, 
  Link,
  Save,
  Download
} from 'lucide-react'

const Editor = () => {
  const { 
    content, 
    setContent, 
    setPreviewContent, 
    isAnalyzing,
    exportToMarkdown 
  } = useWritingStore()
  
  const [isFullscreen, setIsFullscreen] = useState(false)
  const textareaRef = useRef(null)

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px'
    }
  }, [content])

  // Update preview content
  useEffect(() => {
    setPreviewContent(content)
  }, [content, setPreviewContent])

  const handleContentChange = (e) => {
    setContent(e.target.value)
  }

  const insertMarkdown = (markdown, placeholder = '') => {
    const textarea = textareaRef.current
    if (!textarea) return

    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const selectedText = content.substring(start, end)
    
    let insertText = markdown
    if (placeholder && !selectedText) {
      insertText = markdown.replace('SELECTED_TEXT', placeholder)
    } else if (selectedText) {
      insertText = markdown.replace('SELECTED_TEXT', selectedText)
    }

    const newContent = content.substring(0, start) + insertText + content.substring(end)
    setContent(newContent)

    // Set cursor position
    setTimeout(() => {
      const newCursorPos = start + insertText.length
      textarea.setSelectionRange(newCursorPos, newCursorPos)
      textarea.focus()
    }, 0)
  }

  const toolbarItems = [
    { icon: Bold, action: () => insertMarkdown('**SELECTED_TEXT**', 'bold text'), tooltip: 'Bold' },
    { icon: Italic, action: () => insertMarkdown('*SELECTED_TEXT*', 'italic text'), tooltip: 'Italic' },
    { icon: Heading1, action: () => insertMarkdown('# SELECTED_TEXT', 'Heading 1'), tooltip: 'Heading 1' },
    { icon: Heading2, action: () => insertMarkdown('## SELECTED_TEXT', 'Heading 2'), tooltip: 'Heading 2' },
    { icon: List, action: () => insertMarkdown('- SELECTED_TEXT', 'List item'), tooltip: 'List' },
    { icon: Quote, action: () => insertMarkdown('> SELECTED_TEXT', 'Quote'), tooltip: 'Quote' },
    { icon: Code, action: () => insertMarkdown('`SELECTED_TEXT`', 'code'), tooltip: 'Code' },
    { icon: Link, action: () => insertMarkdown('[SELECTED_TEXT](url)', 'link text'), tooltip: 'Link' },
  ]

  const handleSave = () => {
    exportToMarkdown()
  }

  const handleFullscreen = () => {
    setIsFullscreen(!isFullscreen)
  }

  return (
    <motion.div 
      className={`editor-container ${isFullscreen ? 'fixed inset-0 z-50' : ''}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Toolbar */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50">
        <div className="flex items-center space-x-2">
          {toolbarItems.map((item, index) => (
            <motion.button
              key={index}
              onClick={item.action}
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-200 rounded-md transition-colors duration-200 focus-ring"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              title={item.tooltip}
            >
              <item.icon size={18} />
            </motion.button>
          ))}
        </div>
        
        <div className="flex items-center space-x-2">
          {isAnalyzing && (
            <div className="flex items-center space-x-2 text-sm text-blue-600">
              <div className="spinner w-4 h-4"></div>
              <span>Analyzing...</span>
            </div>
          )}
          
          <motion.button
            onClick={handleSave}
            className="btn-secondary flex items-center space-x-1"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Save size={16} />
            <span>Save</span>
          </motion.button>
          
          <motion.button
            onClick={handleFullscreen}
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-200 rounded-md transition-colors duration-200 focus-ring"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
          >
            {isFullscreen ? (
              <svg size={18} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg size={18} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
              </svg>
            )}
          </motion.button>
        </div>
      </div>

      {/* Editor */}
      <div className="relative">
        <textarea
          ref={textareaRef}
          value={content}
          onChange={handleContentChange}
          placeholder="Start writing your content here... You can use Markdown formatting!"
          className="editor-textarea"
          autoFocus
        />
        
        {/* Character count */}
        <div className="absolute bottom-4 right-4 text-xs text-gray-500 bg-white px-2 py-1 rounded">
          {content.length} characters
        </div>
      </div>

      {/* Markdown help */}
      {!content && (
        <motion.div 
          className="p-4 bg-blue-50 border-t border-blue-200"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <h4 className="text-sm font-medium text-blue-900 mb-2">Markdown Tips:</h4>
          <div className="text-xs text-blue-700 space-y-1">
            <p>• Use <code className="bg-blue-100 px-1 rounded"># Heading</code> for headers</p>
            <p>• Use <code className="bg-blue-100 px-1 rounded">**bold**</code> and <code className="bg-blue-100 px-1 rounded">*italic*</code> for emphasis</p>
            <p>• Use <code className="bg-blue-100 px-1 rounded">- item</code> for lists</p>
            <p>• Use <code className="bg-blue-100 px-1 rounded">`code`</code> for inline code</p>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}

export default Editor 