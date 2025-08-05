// OpenAI API configuration
const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY
const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions'

// Mock suggestions for development (when API key is not available)
const mockSuggestions = [
  {
    type: 'grammar',
    title: 'Grammar Improvement',
    description: 'Consider using "their" instead of "there" for possession.',
    original: 'There books are on the table.',
    suggestion: 'Their books are on the table.',
    confidence: 0.95
  },
  {
    type: 'clarity',
    title: 'Clarity Enhancement',
    description: 'This sentence could be more concise and clear.',
    original: 'The thing that I want to say is that we should go.',
    suggestion: 'We should go.',
    confidence: 0.88
  },
  {
    type: 'tone',
    title: 'Tone Adjustment',
    description: 'Consider a more professional tone for this context.',
    original: 'This is totally awesome!',
    suggestion: 'This is excellent!',
    confidence: 0.82
  }
]

export const analyzeText = async (text) => {
  if (!text.trim()) {
    return []
  }

  // If no API key is available, return mock suggestions
  if (!OPENAI_API_KEY) {
    console.warn('OpenAI API key not found. Using mock suggestions.')
    return mockSuggestions
  }

  try {
    const response = await fetch(OPENAI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-4-turbo-preview',
        messages: [
          {
            role: 'system',
            content: `You are an expert writing assistant. Analyze the provided text and suggest improvements in the following areas:
            1. Grammar and spelling
            2. Clarity and conciseness
            3. Tone and style
            4. Structure and flow
            
            Return suggestions in this JSON format:
            [
              {
                "type": "grammar|clarity|tone|structure",
                "title": "Brief title",
                "description": "Detailed explanation",
                "original": "Original text snippet",
                "suggestion": "Improved version",
                "confidence": 0.95
              }
            ]
            
            Only provide suggestions if there are actual improvements to be made.`
          },
          {
            role: 'user',
            content: text
          }
        ],
        temperature: 0.3,
        max_tokens: 1000
      })
    })

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status}`)
    }

    const data = await response.json()
    const suggestionsText = data.choices[0]?.message?.content

    if (!suggestionsText) {
      throw new Error('No suggestions received from API')
    }

    // Parse the JSON response
    const suggestions = JSON.parse(suggestionsText)
    return suggestions

  } catch (error) {
    console.error('Error analyzing text:', error)
    
    // Fallback to mock suggestions on error
    return mockSuggestions
  }
}

export const generateContent = async (prompt, type = 'general') => {
  if (!OPENAI_API_KEY) {
    return 'Please add your OpenAI API key to generate content.'
  }

  try {
    const response = await fetch(OPENAI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-4-turbo-preview',
        messages: [
          {
            role: 'system',
            content: `You are a helpful writing assistant. Generate ${type} content based on the user's prompt. Be creative, engaging, and well-structured.`
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 2000
      })
    })

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status}`)
    }

    const data = await response.json()
    return data.choices[0]?.message?.content || 'Failed to generate content.'

  } catch (error) {
    console.error('Error generating content:', error)
    return 'Error generating content. Please try again.'
  }
}

// Utility function to check if API key is configured
export const isApiConfigured = () => {
  return !!OPENAI_API_KEY
} 