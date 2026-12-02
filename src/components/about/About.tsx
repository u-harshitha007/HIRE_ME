import Reveal from '../ui/Reveal'
import { ANIMATION_TIMING, theme } from '../../styles/theme'

const SKILL_TAGS = ['AI & GenAI', 'Full-Stack', 'Problem Solving', 'Hackathons']

export default function About() {
  return (
    <section className="py-12 md:py-16" id="about">
      <div className="container">
        <Reveal delay={ANIMATION_TIMING.revealDelay}>
          <h2 className={theme.headingSection}>
            About
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 mt-8 md:mt-10">
          <Reveal delay={ANIMATION_TIMING.revealDelay + ANIMATION_TIMING.revealStagger}>
            <div>
              <h3 className="text-4xl md:text-5xl lg:text-6xl font-light leading-[1.15] mb-8 md:mb-10">
                I build things that bring AI and software together.
              </h3>
            </div>
          </Reveal>

          <div className="space-y-5 md:space-y-6">
            <Reveal delay={ANIMATION_TIMING.revealDelay + ANIMATION_TIMING.revealStagger * 2}>
              <p className="text-lg md:text-xl text-muted leading-relaxed">
                I'm U Harshitha, a Computer Science student specializing in Data Science at Cambridge Institute of Technology, Bengaluru.
              </p>
            </Reveal>

            <Reveal delay={ANIMATION_TIMING.revealDelay + ANIMATION_TIMING.revealStagger * 3}>
              <p className="text-lg md:text-xl text-muted leading-relaxed">
                My interests include Generative AI, LLM applications, RAG systems, AI agents, and Python full-stack development.
              </p>
            </Reveal>

            <Reveal delay={ANIMATION_TIMING.revealDelay + ANIMATION_TIMING.revealStagger * 4}>
              <p className="text-lg md:text-xl text-muted leading-relaxed">
                I'm involved in the Google Gemini Student Ambassador community and GDG activities. I've also participated in and won multiple hackathons.
              </p>
            </Reveal>

            <Reveal delay={ANIMATION_TIMING.revealDelay + ANIMATION_TIMING.revealStagger * 5}>
              <div className="flex flex-wrap gap-3 pt-4">
                {SKILL_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 text-sm border border-border text-muted hover:border-primary hover:text-primary transition-colors duration-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
