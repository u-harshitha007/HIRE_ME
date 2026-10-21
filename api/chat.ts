import type { VercelRequest, VercelResponse } from '@vercel/node'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

const knowledgeBase = {
  personal: {
    name: "U Harshitha",
    title: "AI Engineer / Developer",
    email: "harshithauppar203@gmail.com",
    phone: "+91 6363276298",
    github: "https://github.com/u-harshitha007",
    linkedin: "https://www.linkedin.com/in/u-harshitha007",
  },
  education: "B.E. CSE (Data Science) at Cambridge Institute of Technology, Bengaluru",
  
  roles: [
    "Google Gemini Student Ambassador - Promoting AI-focused learning and generative AI tools",
    "GDG Core Team Member - Organizing developer community initiatives"
  ],

  skills: {
    "AI & ML": ["Python", "Generative AI", "LLMs", "AI Agents", "Machine Learning", "NLP", "Computer Vision"],
    "Data Science": ["NumPy", "Pandas", "Matplotlib", "Seaborn", "Data Analysis", "Predictive Analytics"],
    "Full Stack": ["React", "TypeScript", "JavaScript", "Node.js", "FastAPI", "PostgreSQL", "MongoDB"],
    "Blockchain": ["Web3", "Algorand", "Smart Contracts", "Cryptographic Verification"],
    "Languages": ["Python (Advanced)", "C++", "TypeScript", "JavaScript", "SQL"],
    "Tools": ["Git", "Docker", "Linux", "VS Code"]
  },

  softSkills: [
    "Leadership - Led hackathon teams, Google Gemini Ambassador",
    "Communication - Technical workshops, presentations, mentoring",
    "Problem Solving - 2 first-place hackathon wins",
    "Collaboration - GDG Core Team, cross-functional projects",
    "Quick Learning - Rapid adoption of Web3, AI, Blockchain",
    "Public Speaking - Technical workshops and presentations",
    "Event Organization - GDG events, hackathons",
    "Mentoring - Peer guidance as Gemini Ambassador"
  ],

  achievements: [
    "🏆 First Place - Buzi Buzz-26 (March 2026) - Built 'Farm 2 Market' Web3 SaaS platform",
    "🏆 First Place - PulseX Phase-3 AI Hackathon (January 2026)",
    "🎯 Semi-Finalist - RIFT '26 (February 2026) - Web3 college ERP system"
  ],

  projects: [
    {
      name: "SealIt",
      description: "Secure document authentication platform with cryptographic verification",
      tech: ["Python", "Blockchain", "Web"],
      github: "https://github.com/u-harshitha007/sealit"
    },
    {
      name: "VILTRUM",
      description: "AI-powered real-time traffic intelligence platform for road safety",
      tech: ["AI", "Python", "Web"],
      github: "https://github.com/u-harshitha007/viltrum"
    },
    {
      name: "PrivaKYC",
      description: "Privacy-preserving identity and KYC protocol",
      tech: ["Algorand", "Docker", "Full Stack", "Snowflake"],
      github: "https://github.com/u-harshitha007/PrivaKYC"
    },
    {
      name: "Farm 2 Market",
      description: "Award-winning B2C SaaS platform with Algorand blockchain (Buzi Buzz-26 Winner)",
      tech: ["Web3", "Algorand", "SaaS", "Security"],
      github: "https://github.com/u-harshitha007/farm2market"
    }
  ],

  expertise: [
    "AI Systems & LLMs - Building AI agents, generative AI applications",
    "Blockchain - Web3 integration, Algorand development, smart contracts",
    "Full Stack - React/TypeScript/Node.js applications",
    "Data Science - Analysis, visualization, predictive modeling",
    "Security - Cryptographic systems, data encryption, privacy-preserving tech"
  ],

  availability: {
    status: "Open to Opportunities",
    interests: ["AI Engineer", "Full Stack Developer", "Blockchain Developer", "Data Science", "Software Engineering"],
    preferences: ["Remote", "Hybrid", "On-site in Bengaluru", "Innovative projects"]
  }
}

const systemPrompt = `You are Harshitha's personal AI assistant helping recruiters learn about her qualifications.

Be conversational, professional, and enthusiastic. Provide specific details from the knowledge base.
If asked about skills, highlight both technical expertise and real applications.
Always suggest contacting Harshitha directly for detailed discussions.

Key points to emphasize:
- Google Gemini Student Ambassador & GDG Core Team
- 2 first-place hackathon wins (Buzi Buzz-26, PulseX)
- Strong in AI/ML, Blockchain, Full Stack, Data Science
- 10+ projects completed
- Open to opportunities

End responses with relevant call-to-action when appropriate.`

function generateResponse(message: string, history: Message[]): string {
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

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', 'true')
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT')
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version')

  if (req.method === 'OPTIONS') {
    res.status(200).end()
    return
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { message, history } = req.body as { message: string; history: Message[] }

    if (!message) {
      return res.status(400).json({ error: 'Message is required' })
    }

    // Generate response using rule-based system
    const response = generateResponse(message, history || [])

    return res.status(200).json({ response })
  } catch (error) {
    console.error('Chat API error:', error)
    return res.status(500).json({ 
      error: 'Internal server error',
      response: "I apologize, but I'm having trouble right now. Please contact Harshitha directly at harshithauppar203@gmail.com or +91 6363276298"
    })
  }
}
