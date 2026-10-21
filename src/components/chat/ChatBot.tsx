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
      content: "👋 Hi! I'm Harshitha's AI assistant. I can answer questions about her skills, experience, projects, and availability. What would you like to know?",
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

    // Technical Skills
    if (lowerMessage.includes('skill') || lowerMessage.includes('tech') || lowerMessage.includes('know')) {
      return `Harshitha has a strong technical foundation across multiple domains:

**AI & Machine Learning:** Python, Generative AI, LLMs, AI Agents, NLP, Computer Vision
**Data Science:** NumPy, Pandas, Matplotlib, Seaborn, Statistical Modeling
**Full Stack:** React, TypeScript, Node.js, FastAPI, PostgreSQL, MongoDB
**Blockchain:** Web3, Algorand, Smart Contracts, Cryptography
**Languages:** Python (Advanced), C++, TypeScript, JavaScript, SQL

She's a Google Gemini Student Ambassador, actively working with cutting-edge AI technologies. Her skills are proven through 2 first-place hackathon wins and 10+ projects.

Would you like to know about specific technologies or see her projects in action?`
    }

    // Projects
    if (lowerMessage.includes('project') || lowerMessage.includes('work') || lowerMessage.includes('built')) {
      return `Here are some of Harshitha's notable projects:

**🏆 Farm 2 Market** (First Place Winner - Buzi Buzz-26)
B2C SaaS platform with Algorand blockchain integration for connecting farmers to markets
Tech: Web3, Algorand, Security

**VILTRUM**
AI-powered real-time traffic intelligence platform for road safety prediction
Tech: AI, Python, Real-time Processing

**PrivaKYC**
Privacy-preserving identity verification system using zero-knowledge proofs
Tech: Algorand, Docker, Full Stack

**SealIt**
Secure document authentication with cryptographic verification
Tech: Python, Blockchain

All projects are on GitHub: https://github.com/u-harshitha007

Want to discuss any specific project in detail?`
    }

    // Hackathons/Achievements
    if (lowerMessage.includes('hackathon') || lowerMessage.includes('win') || lowerMessage.includes('achievement') || lowerMessage.includes('award')) {
      return `Harshitha has an impressive hackathon track record:

🏆 **First Place - Buzi Buzz-26** (March 2026)
Built "Farm 2 Market" - Web3 SaaS platform with Algorand blockchain
Location: ISME, Bengaluru

🏆 **First Place - PulseX Phase-3 AI Hackathon** (January 2026)
Won multi-phase AI challenge, recognized for technical ingenuity
Hosted by: GDG, CIT

🎯 **Semi-Finalist - RIFT '26** (February 2026)
Web3-integrated B2B SaaS for college ERP systems
Location: Physics Wallah Institute of Innovation

These wins demonstrate her ability to deliver complete, production-ready solutions under pressure!`
    }

    // AI/ML specific
    if (lowerMessage.includes(' ai ') || lowerMessage.includes('machine learning') || lowerMessage.includes('ml') || lowerMessage.includes('llm') || lowerMessage.includes('gemini')) {
      return `Harshitha specializes in AI systems and is deeply involved in the AI ecosystem:

**Role:** Google Gemini Student Ambassador
- Promotes AI-focused learning and generative AI tools among students
- Conducts workshops on AI/ML technologies
- Peer-to-peer technical mentoring

**AI Expertise:**
- Generative AI & LLMs
- AI Agents Development  
- Machine Learning & Deep Learning
- Natural Language Processing
- Computer Vision

**Practical Experience:**
- Won PulseX Phase-3 AI Hackathon (First Place)
- Built VILTRUM - AI traffic intelligence platform
- Worked on multiple AI-powered applications

She's at the forefront of AI innovation as a student developer!`
    }

    // Blockchain
    if (lowerMessage.includes('blockchain') || lowerMessage.includes('web3') || lowerMessage.includes('crypto') || lowerMessage.includes('algorand')) {
      return `Harshitha has significant blockchain development experience:

**Blockchain Skills:**
- Web3 Integration
- Algorand Blockchain Development
- Smart Contracts
- Cryptographic Verification
- Decentralized Applications (dApps)

**Blockchain Projects:**
1. **Farm 2 Market** - Algorand-based B2C SaaS (Hackathon Winner)
2. **PrivaKYC** - Privacy-preserving KYC with Algorand
3. **SealIt** - Document authentication on blockchain

She implements security-first architecture with real-world blockchain applications, not just theoretical knowledge!`
    }

    // Soft Skills
    if (lowerMessage.includes('soft skill') || lowerMessage.includes('leadership') || lowerMessage.includes('communication') || lowerMessage.includes('team')) {
      return `Beyond technical skills, Harshitha brings strong professional qualities:

**Leadership:** Led hackathon teams to victory, serves as Google Gemini Student Ambassador

**Communication:** Conducts technical workshops, gives presentations, mentors peers

**Problem Solving:** 2 first-place hackathon wins prove her analytical thinking

**Collaboration:** GDG Core Team member, works effectively in cross-functional teams

**Quick Learning:** Rapidly adopted Web3, AI, and Blockchain technologies

**Event Organization:** Organizes GDG events and community meetups

**Public Speaking:** Comfortable presenting technical concepts to diverse audiences

**Mentoring:** Guides students as Gemini Ambassador

She's not just a strong developer, but also a community builder and effective communicator!`
    }

    // Experience/Background
    if (lowerMessage.includes('experience') || lowerMessage.includes('background') || lowerMessage.includes('education')) {
      return `**Education:**
B.E. CSE (Data Science) student at Cambridge Institute of Technology, Bengaluru

**Key Roles:**

🌟 **Google Gemini Student Ambassador**
- Promotes AI-focused learning initiatives
- Conducts technical workshops
- Builds AI-focused communities

👥 **GDG Core Team Member**
- Organizes developer events
- Supports community growth
- Coordinates technical sessions

**Track Record:**
- 2 First Place Hackathon Wins
- 10+ Projects Completed
- Active in developer communities
- Strong focus on AI, Blockchain, and Full Stack development

She combines academic knowledge with practical, real-world project experience!`
    }

    // Availability
    if (lowerMessage.includes('available') || lowerMessage.includes('hire') || lowerMessage.includes('opportunity') || lowerMessage.includes('job') || lowerMessage.includes('position')) {
      return `Yes, Harshitha is **OPEN TO OPPORTUNITIES**! 

**Interested In:**
✅ AI Engineer roles
✅ Full Stack Developer positions  
✅ Blockchain Developer roles
✅ Data Science positions
✅ Software Engineering internships
✅ Collaborative projects

**Work Preferences:**
- Remote work
- Hybrid arrangements
- On-site in Bengaluru
- Innovative projects with learning opportunities

**Why Consider Harshitha:**
- Proven track record (2 hackathon wins)
- Multi-domain expertise (AI, Blockchain, Full Stack)
- Strong community involvement (Google Gemini Ambassador)
- Quick learner, passionate about building useful products

**Contact:**
📧 harshithauppar203@gmail.com
📱 +91 6363276298
🔗 linkedin.com/in/u-harshitha007

Ready to discuss how she can contribute to your team!`
    }

    // Contact
    if (lowerMessage.includes('contact') || lowerMessage.includes('reach') || lowerMessage.includes('email') || lowerMessage.includes('phone')) {
      return `You can reach Harshitha directly:

📧 **Email:** harshithauppar203@gmail.com
📱 **Phone:** +91 6363276298
💼 **LinkedIn:** linkedin.com/in/u-harshitha007
💻 **GitHub:** github.com/u-harshitha007

She's open to discussing opportunities, collaborations, or answering any detailed technical questions!

Feel free to reach out - she's actively looking for interesting opportunities.`
    }

    // Default response
    return `I'm here to help you learn about Harshitha! Here's a quick overview:

**Who is Harshitha?**
AI Engineer/Developer | B.E. CSE (Data Science) Student | Google Gemini Student Ambassador

**Key Highlights:**
🏆 2 First Place Hackathon Wins (Buzi Buzz-26, PulseX AI)
💡 10+ Projects in AI, Blockchain, and Full Stack
🌟 Google Gemini Ambassador & GDG Core Team
🚀 Open to Opportunities

**Expertise:** AI/ML, Blockchain, Full Stack Development, Data Science

**You can ask me about:**
- Technical skills and technologies
- Projects and achievements
- Hackathon wins
- AI/ML experience
- Blockchain projects  
- Soft skills and leadership
- Availability and opportunities

What would you like to know more about?`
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
