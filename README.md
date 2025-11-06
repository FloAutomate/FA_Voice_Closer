# FloAutomate AI Sales Closer 🚀

An advanced AI-powered sales assistant that uses OpenAI's Whisper, GPT-4, and TTS APIs to conduct intelligent sales conversations for FloAutomate, the UK's leading AI automation company.

## Features ✨

- **Voice-to-Voice Conversations**: Real-time speech recognition and synthesis
- **Intelligent Sales AI**: World-class closing strategies powered by GPT-4
- **Live Insights**: Real-time sentiment analysis and interest tracking
- **Knowledge Base Integration**: Automatically scrapes and uses FloAutomate website content
- **Professional UI**: Modern, responsive interface with call controls
- **Analytics Dashboard**: Track conversation metrics and key topics

## Technologies Used 🛠️

- **OpenAI Whisper API**: Speech-to-text transcription
- **OpenAI GPT-4 API**: Intelligent response generation (GPT-5 ready when available)
- **OpenAI TTS API**: Text-to-speech synthesis
- **Web Scraping**: Dynamic knowledge base from floautomate.com
- **Vanilla JavaScript**: No framework dependencies
- **CSS3**: Modern styling with animations
- **HTML5**: Semantic markup

## Setup Instructions 📋

### Prerequisites

1. OpenAI API Key with access to:
   - Whisper API
   - GPT-4 API (or GPT-3.5-turbo)
   - TTS API

2. Modern web browser with microphone permissions

### Local Development

1. Clone the repository:
```bash
git clone <your-repo-url>
cd floautomate-ai-closer
```

2. Install dependencies (optional, for local server):
```bash
npm install
```

3. Start local server:
```bash
npm start
```

4. Open `http://localhost:3000` in your browser

5. Enter your OpenAI API key in the settings panel

6. Click "Start Call" to begin

## Deployment to Vercel 🚀

### Method 1: Vercel CLI

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts to link to your Vercel account

### Method 2: Git Integration

1. Push code to GitHub/GitLab/Bitbucket

2. Import project in Vercel dashboard:
   - Go to https://vercel.com/new
   - Import your repository
   - Deploy automatically

### Method 3: Direct Upload

1. Go to https://vercel.com/new
2. Drag and drop the project folder
3. Deploy instantly

## Configuration ⚙️

### Environment Variables (Optional)

Create a `.env` file for API keys (not included in frontend code for security):

```env
OPENAI_API_KEY=your_api_key_here
```

**Note**: For production, implement a backend API to securely handle OpenAI requests.

## File Structure 📁

```
floautomate-ai-closer/
├── index.html          # Main HTML structure
├── script.js           # Core JavaScript logic
├── styles.css          # Styling and animations
├── package.json        # Node.js dependencies
├── vercel.json         # Vercel configuration
└── README.md           # Documentation
```

## API Integration Details 🔌

### Whisper API
- Model: `whisper-1`
- Supports multiple languages
- Real-time transcription

### GPT-4 API
- Model: `gpt-4-turbo-preview` (upgradeable to GPT-5)
- Custom system prompt for sales optimization
- Context-aware responses

### TTS API
- Model: `tts-1`
- Multiple voice options
- Natural-sounding speech

## Sales Strategy 💼

The AI closer is trained to:

1. **Build Rapport**: Establish trust and understanding
2. **Identify Pain Points**: Discover business challenges
3. **Present Solutions**: Match AI automation to needs
4. **Handle Objections**: Professional response to concerns
5. **Create Urgency**: Highlight competitive advantages
6. **Close Deals**: Guide to next steps or trial

## Security Considerations 🔒

### Important Notes:

1. **API Key Security**: 
   - Never commit API keys to version control
   - Use environment variables in production
   - Implement backend proxy for API calls

2. **CORS Handling**:
   - Uses AllOrigins proxy for website scraping
   - Consider implementing your own CORS proxy

3. **Rate Limiting**:
   - Implement rate limiting for API calls
   - Monitor usage to avoid excessive costs

## Production Recommendations 🏭

1. **Backend API**: Create a secure backend to handle OpenAI API calls
2. **Authentication**: Add user authentication
3. **Database**: Store conversation history and analytics
4. **WebSocket**: Implement real-time communication
5. **Error Handling**: Enhanced error recovery
6. **Monitoring**: Add application monitoring (Sentry, etc.)
7. **SSL**: Ensure HTTPS for production

## Browser Compatibility 🌐

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**Note**: Requires microphone permissions

## Troubleshooting 🔧

### Common Issues:

1. **Microphone Not Working**:
   - Check browser permissions
   - Ensure HTTPS connection (required for getUserMedia)

2. **API Errors**:
   - Verify API key is correct
   - Check OpenAI account credits
   - Ensure API access is enabled

3. **CORS Issues**:
   - Website scraping may fail due to CORS
   - Consider using a proper backend service

## Future Enhancements 🔮

- [ ] Multi-language support expansion
- [ ] CRM integration
- [ ] Call recording and playback
- [ ] Advanced analytics dashboard
- [ ] Team collaboration features
- [ ] Mobile app version
- [ ] Video calling capability
- [ ] Calendar integration for scheduling

## License 📄

MIT License - Feel free to use and modify for your needs.

## Support 💬

For questions or support, contact FloAutomate at:
- Website: https://www.floautomate.com
- Email: support@floautomate.com

---

**Built with ❤️ for FloAutomate - Revolutionizing Business with AI Automation**