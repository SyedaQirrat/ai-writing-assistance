# AI Writing Assistant

A modern, responsive, and interactive web-based writing assistant tool that uses AI to suggest improvements in grammar, tone, clarity, and structure. Built with React, Tailwind CSS, and OpenAI's GPT-4 Turbo.

## ✨ Features

- **Real-time AI Analysis**: Get instant suggestions for grammar, clarity, tone, and structure improvements
- **Markdown Support**: Write with full Markdown formatting and see live preview
- **Beautiful UI**: Modern, responsive design with smooth animations
- **PDF Export**: Export your documents as PDF files
- **Auto-save**: Automatic content saving and recovery
- **Settings Panel**: Customize analysis delay and other preferences
- **Demo Mode**: Works without API key using mock suggestions

## 🚀 Tech Stack

- **Frontend**: React.js 18
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **AI Integration**: OpenAI API (GPT-4 Turbo)
- **Animation**: Framer Motion
- **PDF Export**: html2pdf.js
- **Build Tool**: Vite
- **Icons**: Lucide React

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-writing-assistant
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   VITE_OPENAI_API_KEY=your_openai_api_key_here
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 🔧 Configuration

### OpenAI API Setup

1. Get your API key from [OpenAI Platform](https://platform.openai.com/api-keys)
2. Add it to your `.env` file:
   ```env
   VITE_OPENAI_API_KEY=sk-your-api-key-here
   ```

### Demo Mode

If you don't have an OpenAI API key, the app will work in demo mode with mock suggestions.

## 📖 Usage

### Writing

1. **Start Writing**: Begin typing in the main editor
2. **Markdown Support**: Use Markdown syntax for formatting:
   - `# Heading 1`
   - `## Heading 2`
   - `**bold text**`
   - `*italic text*`
   - `- list item`
   - `> quote`
   - `` `code` ``

### AI Analysis

1. **Auto Analysis**: Content is automatically analyzed after you stop typing
2. **Manual Analysis**: Click the "Analyze" button for immediate feedback
3. **Suggestion Types**:
   - **Grammar**: Spelling and grammar corrections
   - **Clarity**: Suggestions for clearer expression
   - **Tone**: Tone and style improvements
   - **Structure**: Organization and flow suggestions

### Applying Suggestions

1. **View Suggestions**: Check the right sidebar for AI suggestions
2. **Apply Changes**: Click "Apply" to automatically replace text
3. **Copy Text**: Use "Copy" to copy suggestions to clipboard
4. **Dismiss**: Click "X" to dismiss unwanted suggestions

### Export Options

1. **PDF Export**: Click "PDF" button to download as PDF
2. **Markdown Export**: Use "Save" to download as .md file

## 🎨 Customization

### Styling

The app uses Tailwind CSS. You can customize styles in:
- `src/styles/index.css` - Main stylesheet
- `tailwind.config.js` - Tailwind configuration

### Settings

Access settings via the gear icon in the toolbar:
- **Auto Analysis**: Toggle automatic content analysis
- **Analysis Delay**: Adjust delay before analysis (1-5 seconds)
- **Reset Content**: Clear all content

## 🚀 Deployment

### Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Set Environment Variables**
   Add your `VITE_OPENAI_API_KEY` in the Vercel dashboard

### Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Drag the `dist` folder to Netlify
   - Or connect your GitHub repository

3. **Set Environment Variables**
   Add your `VITE_OPENAI_API_KEY` in Netlify settings

## 🔒 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_OPENAI_API_KEY` | Your OpenAI API key | No (demo mode available) |

## 📁 Project Structure

```
ai-writing-assistant/
├── public/
├── src/
│   ├── components/
│   │   ├── Editor.jsx          # Main text editor
│   │   ├── PreviewPane.jsx     # Markdown preview
│   │   ├── Toolbar.jsx         # Toolbar with actions
│   │   └── SuggestionCard.jsx  # AI suggestion cards
│   ├── utils/
│   │   ├── store.js           # Zustand state management
│   │   ├── api.js             # OpenAI API integration
│   │   └── pdfExport.js       # PDF export functionality
│   ├── styles/
│   │   └── index.css          # Main stylesheet
│   ├── App.jsx                # Main app component
│   └── main.jsx               # React entry point
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [OpenAI](https://openai.com/) for providing the GPT-4 API
- [Tailwind CSS](https://tailwindcss.com/) for the styling framework
- [Framer Motion](https://www.framer.com/motion/) for animations
- [Lucide](https://lucide.dev/) for the beautiful icons

## 🐛 Troubleshooting

### Common Issues

1. **API Key Not Working**
   - Ensure your API key is correct
   - Check if you have sufficient credits
   - Verify the key is in the `.env` file

2. **Build Errors**
   - Clear node_modules and reinstall: `rm -rf node_modules && npm install`
   - Check Node.js version (requires 16+)

3. **PDF Export Issues**
   - Ensure you have content to export
   - Check browser console for errors

### Support

If you encounter any issues, please:
1. Check the browser console for errors
2. Verify your environment variables
3. Open an issue on GitHub

---

**Happy Writing! ✍️** 