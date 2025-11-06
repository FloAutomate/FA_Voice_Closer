// FloAutomate AI Sales Closer - Main Script
class FloAutomateAICloser {
    constructor() {
        this.isRecording = false;
        this.mediaRecorder = null;
        this.audioChunks = [];
        this.conversationHistory = [];
        this.callStartTime = null;
        this.callTimer = null;
        this.knowledgeBase = '';
        
        // Initialize elements
        this.initElements();
        this.initEventListeners();
        this.loadSettings();
        this.fetchKnowledgeBase();
    }

    initElements() {
        this.callBtn = document.getElementById('callBtn');
        this.conversation = document.getElementById('conversation');
        this.clearBtn = document.getElementById('clearBtn');
        this.apiKeyInput = document.getElementById('apiKey');
        this.voiceSelect = document.getElementById('voiceSelect');
        this.languageSelect = document.getElementById('language');
        this.voiceVisualizer = document.getElementById('voiceVisualizer');
        this.loadingOverlay = document.getElementById('loadingOverlay');
        this.callDuration = document.getElementById('callDuration');
        this.sentiment = document.getElementById('sentiment');
        this.interestLevel = document.getElementById('interestLevel');
        this.keyTopics = document.getElementById('keyTopics');
        this.statusDot = document.querySelector('.status-dot');
        this.statusText = document.querySelector('.status-text');
    }

    initEventListeners() {
        this.callBtn.addEventListener('click', () => this.toggleCall());
        this.clearBtn.addEventListener('click', () => this.clearConversation());
        this.apiKeyInput.addEventListener('change', () => this.saveSettings());
        this.voiceSelect.addEventListener('change', () => this.saveSettings());
        this.languageSelect.addEventListener('change', () => this.saveSettings());
    }

    loadSettings() {
        const apiKey = localStorage.getItem('openai_api_key');
        const voice = localStorage.getItem('voice_preference');
        const language = localStorage.getItem('language_preference');
        
        if (apiKey) this.apiKeyInput.value = apiKey;
        if (voice) this.voiceSelect.value = voice;
        if (language) this.languageSelect.value = language;
    }

    saveSettings() {
        localStorage.setItem('openai_api_key', this.apiKeyInput.value);
        localStorage.setItem('voice_preference', this.voiceSelect.value);
        localStorage.setItem('language_preference', this.languageSelect.value);
    }

    async fetchKnowledgeBase() {
        try {
            // Using a CORS proxy for fetching website content
            const proxyUrl = 'https://api.allorigins.win/get?url=';
            const targetUrl = encodeURIComponent('https://www.floautomate.com');
            
            const response = await fetch(proxyUrl + targetUrl);
            const data = await response.json();
            
            // Extract text content from HTML
            const parser = new DOMParser();
            const doc = parser.parseFromString(data.contents, 'text/html');
            
            // Extract meaningful text content
            const textContent = this.extractTextFromHTML(doc);
            this.knowledgeBase = textContent.substring(0, 3000); // Limit to 3000 chars
            
            console.log('Knowledge base loaded successfully');
        } catch (error) {
            console.error('Error fetching knowledge base:', error);
            // Fallback knowledge base
            this.knowledgeBase = `
                FloAutomate is a leading AI automation company based in the UK. 
                We specialize in:
                - Business Process Automation
                - AI-powered Customer Service Solutions
                - Intelligent Document Processing
                - Workflow Optimization
                - Custom AI Integration
                - Machine Learning Solutions
                - Robotic Process Automation (RPA)
                
                Our solutions help businesses:
                - Reduce operational costs by up to 60%
                - Increase productivity by 3x
                - Eliminate manual errors
                - Scale operations efficiently
                - Improve customer satisfaction
                - Free up staff for strategic work
                
                Industries we serve: Finance, Healthcare, Retail, Manufacturing, Legal, Real Estate
            `;
        }
    }

    extractTextFromHTML(doc) {
        // Remove script and style elements
        const scripts = doc.querySelectorAll('script, style');
        scripts.forEach(el => el.remove());
        
        // Get text content
        const text = doc.body.textContent || '';
        
        // Clean up the text
        return text.replace(/\s+/g, ' ').trim();
    }

    async toggleCall() {
        if (!this.apiKeyInput.value) {
            alert('Please enter your OpenAI API key first');
            return;
        }

        if (this.isRecording) {
            this.stopRecording();
        } else {
            this.startRecording();
        }
    }

    async startRecording() {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            
            this.mediaRecorder = new MediaRecorder(stream);
            this.audioChunks = [];
            
            this.mediaRecorder.ondataavailable = (event) => {
                this.audioChunks.push(event.data);
            };
            
            this.mediaRecorder.onstop = async () => {
                const audioBlob = new Blob(this.audioChunks, { type: 'audio/webm' });
                await this.processAudio(audioBlob);
            };
            
            this.mediaRecorder.start();
            this.isRecording = true;
            
            // Update UI
            this.callBtn.innerHTML = `
                <svg class="call-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <rect x="7" y="7" width="10" height="10" rx="1" stroke="white" stroke-width="2"/>
                </svg>
                <span>End Call</span>
            `;
            this.callBtn.classList.add('recording');
            this.voiceVisualizer.classList.add('active');
            
            // Update status
            this.statusDot.classList.add('active');
            this.statusText.textContent = 'Recording';
            
            // Start call timer
            this.callStartTime = Date.now();
            this.startCallTimer();
            
            // Add initial AI greeting after a short delay
            setTimeout(() => {
                this.speakResponse("Hello! I'm your AI sales assistant from FloAutomate. I'm here to help you discover how AI automation can transform your business operations. Could you tell me a bit about your company and what challenges you're facing?");
            }, 1000);
            
        } catch (error) {
            console.error('Error accessing microphone:', error);
            alert('Error accessing microphone. Please ensure you have granted microphone permissions.');
        }
    }

    stopRecording() {
        if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
            this.mediaRecorder.stop();
            this.mediaRecorder.stream.getTracks().forEach(track => track.stop());
            this.isRecording = false;
            
            // Update UI
            this.callBtn.innerHTML = `
                <svg class="call-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <span>Start Call</span>
            `;
            this.callBtn.classList.remove('recording');
            this.voiceVisualizer.classList.remove('active');
            
            // Update status
            this.statusDot.classList.remove('active');
            this.statusText.textContent = 'Ready';
            
            // Stop call timer
            this.stopCallTimer();
        }
    }

    async processAudio(audioBlob) {
        this.showLoading(true);
        
        try {
            // Convert audio to text using Whisper API
            const transcription = await this.transcribeAudio(audioBlob);
            
            if (transcription) {
                // Add user message to conversation
                this.addMessage('user', transcription);
                
                // Generate AI response
                const response = await this.generateResponse(transcription);
                
                // Add AI response to conversation
                this.addMessage('ai', response);
                
                // Convert response to speech
                await this.speakResponse(response);
                
                // Update insights
                this.updateInsights(transcription, response);
            }
            
        } catch (error) {
            console.error('Error processing audio:', error);
            this.addMessage('system', 'Error processing audio. Please try again.');
        } finally {
            this.showLoading(false);
            
            // Continue recording for continuous conversation
            if (this.isRecording) {
                this.mediaRecorder.start();
            }
        }
    }

    async transcribeAudio(audioBlob) {
        const formData = new FormData();
        formData.append('file', audioBlob, 'audio.webm');
        formData.append('model', 'whisper-1');
        formData.append('language', this.languageSelect.value);
        
        try {
            const response = await fetch('https://api.openai.com/v1/audio/transcriptions', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${this.apiKeyInput.value}`
                },
                body: formData
            });
            
            if (!response.ok) {
                throw new Error(`Whisper API error: ${response.statusText}`);
            }
            
            const data = await response.json();
            return data.text;
            
        } catch (error) {
            console.error('Transcription error:', error);
            return null;
        }
    }

    async generateResponse(userInput) {
        const systemPrompt = `
You are the world's best sales closer for FloAutomate, an AI automation company in the UK. Your goal is to understand the caller's business needs and demonstrate how AI automation systems can systemise, improve, and supercharge their business.

Company Knowledge Base:
${this.knowledgeBase}

Sales Approach:
1. Build rapport and understand their business
2. Identify pain points and inefficiencies
3. Present relevant AI automation solutions
4. Emphasize ROI and competitive advantages
5. Handle objections professionally
6. Create urgency without being pushy
7. Close the deal or schedule next steps

Key Selling Points:
- ROI typically 300-500% in first year
- Implementation in weeks, not months
- No technical expertise required
- 24/7 support and training included
- Proven track record with similar businesses
- Risk-free 30-day trial available

Be conversational, enthusiastic, and solution-focused. Ask strategic questions to uncover opportunities. Always be closing but maintain a consultative approach.
        `;
        
        const messages = [
            { role: 'system', content: systemPrompt },
            ...this.conversationHistory,
            { role: 'user', content: userInput }
        ];
        
        try {
            const response = await fetch('https://api.openai.com/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${this.apiKeyInput.value}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    model: 'gpt-4-turbo-preview', // Using GPT-4 as GPT-5 doesn't exist yet
                    messages: messages,
                    temperature: 0.8,
                    max_tokens: 300,
                    presence_penalty: 0.6,
                    frequency_penalty: 0.3
                })
            });
            
            if (!response.ok) {
                throw new Error(`OpenAI API error: ${response.statusText}`);
            }
            
            const data = await response.json();
            const aiResponse = data.choices[0].message.content;
            
            // Update conversation history
            this.conversationHistory.push(
                { role: 'user', content: userInput },
                { role: 'assistant', content: aiResponse }
            );
            
            // Keep conversation history manageable
            if (this.conversationHistory.length > 20) {
                this.conversationHistory = this.conversationHistory.slice(-20);
            }
            
            return aiResponse;
            
        } catch (error) {
            console.error('Response generation error:', error);
            return "I apologize, but I'm having trouble processing that. Let me try to help you another way. What specific business challenges are you looking to solve with AI automation?";
        }
    }

    async speakResponse(text) {
        try {
            const response = await fetch('https://api.openai.com/v1/audio/speech', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${this.apiKeyInput.value}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    model: 'tts-1',
                    input: text,
                    voice: this.voiceSelect.value,
                    speed: 1.0
                })
            });
            
            if (!response.ok) {
                throw new Error(`TTS API error: ${response.statusText}`);
            }
            
            const audioBlob = await response.blob();
            const audioUrl = URL.createObjectURL(audioBlob);
            const audio = new Audio(audioUrl);
            
            // Play the audio
            await audio.play();
            
            // Clean up
            audio.addEventListener('ended', () => {
                URL.revokeObjectURL(audioUrl);
            });
            
        } catch (error) {
            console.error('TTS error:', error);
            // Continue without audio if TTS fails
        }
    }

    addMessage(type, content) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;
        
        const icon = type === 'user' ? '👤' : type === 'ai' ? '🤖' : 'ℹ️';
        
        messageDiv.innerHTML = `
            <div class="message-icon">${icon}</div>
            <div class="message-content">
                <p>${this.escapeHtml(content)}</p>
                <span class="message-time">${new Date().toLocaleTimeString()}</span>
            </div>
        `;
        
        this.conversation.appendChild(messageDiv);
        this.conversation.scrollTop = this.conversation.scrollHeight;
    }

    updateInsights(userInput, aiResponse) {
        // Analyze sentiment
        const sentimentKeywords = {
            positive: ['great', 'excellent', 'love', 'interested', 'excited', 'perfect', 'amazing'],
            negative: ['not sure', 'expensive', 'difficult', 'problem', 'concerned', 'worried'],
            neutral: ['okay', 'maybe', 'possibly', 'considering', 'thinking']
        };
        
        let sentimentScore = 0;
        const lowerInput = userInput.toLowerCase();
        
        sentimentKeywords.positive.forEach(word => {
            if (lowerInput.includes(word)) sentimentScore += 1;
        });
        
        sentimentKeywords.negative.forEach(word => {
            if (lowerInput.includes(word)) sentimentScore -= 1;
        });
        
        // Update sentiment display
        if (sentimentScore > 0) {
            this.sentiment.textContent = 'Positive';
            this.sentiment.style.color = '#10B981';
        } else if (sentimentScore < 0) {
            this.sentiment.textContent = 'Negative';
            this.sentiment.style.color = '#EF4444';
        } else {
            this.sentiment.textContent = 'Neutral';
            this.sentiment.style.color = '#F59E0B';
        }
        
        // Update interest level
        const interestKeywords = ['how much', 'pricing', 'when can', 'demo', 'trial', 'implement'];
        let interestLevel = 50;
        
        interestKeywords.forEach(keyword => {
            if (lowerInput.includes(keyword)) {
                interestLevel = Math.min(100, interestLevel + 15);
            }
        });
        
        this.interestLevel.style.width = `${interestLevel}%`;
        
        // Extract key topics
        const topics = this.extractTopics(userInput + ' ' + aiResponse);
        this.updateTopics(topics);
    }

    extractTopics(text) {
        const topicKeywords = [
            'automation', 'AI', 'efficiency', 'cost', 'productivity',
            'integration', 'workflow', 'process', 'ROI', 'implementation',
            'support', 'training', 'trial', 'pricing', 'custom'
        ];
        
        const topics = [];
        const lowerText = text.toLowerCase();
        
        topicKeywords.forEach(keyword => {
            if (lowerText.includes(keyword) && !topics.includes(keyword)) {
                topics.push(keyword.charAt(0).toUpperCase() + keyword.slice(1));
            }
        });
        
        return topics.slice(0, 5); // Limit to 5 topics
    }

    updateTopics(topics) {
        this.keyTopics.innerHTML = topics.map(topic => 
            `<span class="topic-tag">${topic}</span>`
        ).join('');
    }

    startCallTimer() {
        this.callTimer = setInterval(() => {
            const elapsed = Date.now() - this.callStartTime;
            const minutes = Math.floor(elapsed / 60000);
            const seconds = Math.floor((elapsed % 60000) / 1000);
            this.callDuration.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }, 1000);
    }

    stopCallTimer() {
        if (this.callTimer) {
            clearInterval(this.callTimer);
            this.callTimer = null;
        }
    }

    clearConversation() {
        this.conversation.innerHTML = `
            <div class="message system">
                <div class="message-icon">🤖</div>
                <div class="message-content">
                    <p>Welcome to FloAutomate! I'm your AI sales assistant. Click "Start Call" to begin our conversation about how AI automation can transform your business.</p>
                </div>
            </div>
        `;
        this.conversationHistory = [];
        this.callDuration.textContent = '00:00';
        this.sentiment.textContent = 'Neutral';
        this.sentiment.style.color = '#6B7280';
        this.interestLevel.style.width = '0%';
        this.keyTopics.innerHTML = '<span class="topic-tag">Automation</span><span class="topic-tag">Efficiency</span>';
    }

    showLoading(show) {
        this.loadingOverlay.style.display = show ? 'flex' : 'none';
    }

    escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, m => map[m]);
    }
}

// Initialize the application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new FloAutomateAICloser();
});