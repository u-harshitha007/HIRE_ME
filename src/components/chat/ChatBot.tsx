import { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, Sparkles, User } from 'lucide-react'

interface Message {
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

const SUGGESTED_QUESTIONS = [
  "What are your technical skills?",
  "Tell me about your hackathon wins",
  "What projects have you worked on?",
  "What's your experience with AI?",
  "Are you available for opportunities?",
]

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Hi! I'm Harshitha's AI assistant. I can answer questions about her skills, experience, projects, and availability. What would you like to know?",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const generateResponse = (message: string): string => {
    const lowerMessage = message.toLowerCase()
    
    // Check for personal/inappropriate questions first
    const personalKeywords = ['single', 'boyfriend', 'girlfriend', 'dating', 'married', 'relationship', 'personal life', 'home address', 'private', 'family', 'age', 'religion', 'caste']
    if (personalKeywords.some(keyword => lowerMessage.includes(keyword))) {
      return "I'm here to answer questions about Harshitha's professional background, projects, skills, and achievements. I can't provide personal information."
    }
    
    // Check for irrelevant/off-topic questions
    const irrelevantKeywords = ['joke', 'funny', 'weather', 'movie', 'song', 'recipe', 'game', 'sports', 'celebrity', 'politics', 'news', 'story', 'chat', 'talk', 'hello', 'hi there', 'how are you', 'what\'s up', 'tell me about yourself']
    const isGreeting = lowerMessage.match(/^(hi|hello|hey)$/i)
    if (!isGreeting && irrelevantKeywords.some(keyword => lowerMessage.includes(keyword))) {
      return "That's outside my scope! I'm designed to answer questions about Harshitha's professional profile and work."
    }

    // Technical Skills - concise version
    if (lowerMessage.includes('skill') || lowerMessage.includes('tech') || lowerMessage.includes('know') || lowerMessage.includes('technology')) {
      return `Harshitha's technical skills span across:

AI ENGINEERING
Python, LLMs, RAG, LangChain, LangGraph, AI Agents, Groq API

DATA SCIENCE
NumPy, Pandas, Matplotlib, Seaborn, SQL, Machine Learning

FULL-STACK DEVELOPMENT
Python, React, JavaScript, TypeScript, FastAPI, PostgreSQL

COMPUTER SCIENCE
C++, Data Structures, Algorithms, System Design (currently strengthening)

She's a Google Gemini Student Ambassador with hands-on experience in cutting-edge AI technologies.`
    }

    // Projects - focused version
    if (lowerMessage.includes('project') || lowerMessage.includes('work') || lowerMessage.includes('built') || lowerMessage.includes('portfolio')) {
      return `Notable projects by Harshitha:

FARM 2 MARKET (1st Place - Buzi Buzz-26)
B2C SaaS platform with Algorand blockchain for connecting farmers to markets

VILTRUM
AI-powered traffic intelligence platform for road safety prediction

PRIVAKYC
Privacy-preserving identity verification using zero-knowledge proofs

SEALIT
Secure document authentication with cryptographic verification

View all projects: github.com/u-harshitha007`
    }

    // Hackathons/Achievements - streamlined
    if (lowerMessage.includes('hackathon') || lowerMessage.includes('win') || lowerMessage.includes('achievement') || lowerMessage.includes('award')) {
      return `Harshitha's hackathon achievements:

1ST PLACE - Buzi Buzz-26 (March 2026)
Built "Farm 2 Market" - Web3 SaaS platform
ISME, Bengaluru

1ST PLACE - PulseX Phase-3 AI Hackathon (January 2026)
Multi-phase AI challenge
GDG, CIT

SEMI-FINALIST - RIFT '26 (February 2026)
Web3 B2B SaaS for college ERP
Physics Wallah Institute`
    }

    // AI/ML specific - focused
    if (lowerMessage.includes(' ai ') || lowerMessage.includes('artificial intelligence') || lowerMessage.includes('machine learning') || lowerMessage.includes('ml') || lowerMessage.includes('llm') || lowerMessage.includes('gemini') || lowerMessage.includes('rag') || lowerMessage.includes('langchain')) {
      return `Harshitha specializes in Generative AI development:

ROLE: Google Gemini Student Ambassador
Promotes AI learning, conducts workshops, mentors students

AI EXPERTISE:
LLMs, RAG systems, LangChain, LangGraph, AI Agents, Groq API, Prompt Engineering

EXPERIENCE:
- Won PulseX Phase-3 AI Hackathon (1st Place)
- Built VILTRUM AI traffic intelligence platform
- Hands-on with modern AI frameworks and tools`
    }

    // Soft Skills - concise
    if (lowerMessage.includes('soft skill') || lowerMessage.includes('leadership') || lowerMessage.includes('communication') || lowerMessage.includes('team')) {
      return `Harshitha's professional strengths include:

Leadership - Led winning hackathon teams, Google Gemini Ambassador
Communication - Technical workshops, presentations, peer mentoring
Problem Solving - 2 first-place hackathon wins
Collaboration - GDG Core Team, cross-functional projects
Quick Learning - Rapidly adopts new technologies
Public Speaking - Presents at technical events
Event Organization - GDG meetups and hackathons`
    }

    // Experience/Background - streamlined
    if (lowerMessage.includes('experience') || lowerMessage.includes('background') || lowerMessage.includes('education') || lowerMessage.includes('about') || lowerMessage.includes('who is')) {
      return `EDUCATION
B.E. CSE (Data Science) at Cambridge Institute of Technology, Bengaluru

CURRENT ROLE
Generative AI Developer building intelligent applications and AI-powered systems

KEY POSITIONS
- Google Gemini Student Ambassador (AI learning initiatives, workshops)
- GDG Core Team Member (Developer events, community growth)

HIGHLIGHTS
2 first-place hackathon wins, multiple AI and full-stack projects, active in developer communities`
    }

    // Availability
    if (lowerMessage.includes('available') || lowerMessage.includes('hire') || lowerMessage.includes('opportunity') || lowerMessage.includes('job') || lowerMessage.includes('position') || lowerMessage.includes('looking for')) {
      return `Yes, Harshitha is currently open to opportunities in:

- Generative AI Developer roles
- AI Engineer positions
- Full Stack Developer positions
- Data Science positions
- Software Engineering internships

She's interested in remote, hybrid, or on-site work in Bengaluru, particularly in innovative projects that offer learning opportunities.

Contact: harshithauppar203@gmail.com`
    }

    // Contact - professional contact only
    if (lowerMessage.includes('contact') || lowerMessage.includes('reach')) {
      return `For professional inquiries, you can reach Harshitha at:

Email: harshithauppar203@gmail.com
LinkedIn: linkedin.com/in/u-harshitha007
GitHub: github.com/u-harshitha007

She's open to discussing opportunities and collaborations.`
    }
    
    // Phone number specifically requested
    if (lowerMessage.includes('phone') || lowerMessage.includes('number') || lowerMessage.includes('call')) {
      return `For professional contact, please reach out via:

Email: harshithauppar203@gmail.com
LinkedIn: linkedin.com/in/u-harshitha007

These are the best channels for initial contact.`
    }

    // Default response - concise and focused
    return `I can help answer questions about Harshitha's professional background. You can ask me about:

- Technical skills (AI, Full-Stack, Data Science)
- Projects and development work
- Hackathon achievements
- Education and experience
- Career interests and availability

What would you like to know?`
  }

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      role: 'user',
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    const currentInput = input
    setInput('')
    setIsLoading(true)

    // Simulate a brief delay for more natural feel
    setTimeout(() => {
      const response = generateResponse(currentInput)
      
      const assistantMessage: Message = {
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])
      setIsLoading(false)
    }, 500)
  }

  const handleSuggestedQuestion = (question: string) => {
    setInput(question)
    inputRef.current?.focus()
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 size-14 md:size-16 rounded-full bg-primary text-black shadow-lg hover:scale-110 transition-all duration-300 flex items-center justify-center group"
        aria-label="Open chat"
      >
        {isOpen ? (
          <X size={24} className="transition-transform group-hover:rotate-90" />
        ) : (
          <div className="relative">
            <MessageCircle size={24} />
            <span className="absolute -top-1 -right-1 size-3 bg-green-500 rounded-full animate-pulse" />
          </div>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 md:bottom-28 right-6 z-50 w-[calc(100vw-3rem)] sm:w-96 h-[600px] max-h-[calc(100vh-10rem)] bg-bg border border-border rounded-lg shadow-2xl flex flex-col overflow-hidden animate-scale-in">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary/10 to-primary/5 border-b border-border p-4 flex items-center gap-3">
            <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center">
              <Sparkles size={20} className="text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-display text-lg uppercase tracking-wide">Harshitha's AI Assistant</h3>
              <p className="text-xs text-muted">Ask me anything about her!</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-muted hover:text-fg transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message, i) => (
              <div
                key={i}
                className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {message.role === 'assistant' && (
                  <div className="size-8 shrink-0 rounded-full bg-primary/20 flex items-center justify-center">
                    <Sparkles size={16} className="text-primary" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-lg p-3 ${
                    message.role === 'user'
                      ? 'bg-primary text-black'
                      : 'bg-border/30 text-fg'
                  }`}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                  <span className="text-xs opacity-60 mt-1 block">
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                {message.role === 'user' && (
                  <div className="size-8 shrink-0 rounded-full bg-fg/10 flex items-center justify-center">
                    <User size={16} className="text-fg" />
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-3 justify-start">
                <div className="size-8 shrink-0 rounded-full bg-primary/20 flex items-center justify-center">
                  <Sparkles size={16} className="text-primary animate-pulse" />
                </div>
                <div className="bg-border/30 rounded-lg p-3">
                  <div className="flex gap-1">
                    <span className="size-2 bg-muted rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="size-2 bg-muted rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="size-2 bg-muted rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Questions */}
          {messages.length === 1 && (
            <div className="px-4 pb-2">
              <p className="text-xs text-muted mb-2 uppercase tracking-wider">Suggested Questions:</p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTED_QUESTIONS.map((question, i) => (
                  <button
                    key={i}
                    onClick={() => handleSuggestedQuestion(question)}
                    className="text-xs px-3 py-1.5 rounded-full border border-border hover:border-primary hover:text-primary transition-colors"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="border-t border-border p-4">
            <div className="flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about skills, projects, experience..."
                className="flex-1 bg-border/30 border border-border rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-primary transition-colors"
                disabled={isLoading}
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className="size-10 rounded-lg bg-primary text-black flex items-center justify-center hover:scale-105 transition-all disabled:opacity-50 disabled:hover:scale-100"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9) translateY(20px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }
      `}</style>
    </>
  )
}
