import {
  SiPython,
  SiCplusplus,
  SiReact,
  SiTypescript,
  SiJavascript,
  SiFastapi,
  SiNumpy,
  SiPandas,
  SiPlotly,
  SiGit,
  SiPostgresql,
  SiLangchain,
} from 'react-icons/si'
import { Brain, Database, Zap } from 'lucide-react'
import type { IconType } from 'react-icons'

export interface Technology {
  name: string
  Icon: IconType
  color: string
}

export interface TechnologyCategory {
  label: string
  technologies: Technology[]
  note?: string
}

export const technologyStack: TechnologyCategory[] = [
  {
    label: 'AI Engineering',
    technologies: [
      { name: 'Python', Icon: SiPython, color: '#3776AB' },
      { name: 'LLMs', Icon: Brain, color: '#FFD43B' },
      { name: 'RAG', Icon: Database, color: '#00D4AA' },
      { name: 'LangChain', Icon: SiLangchain, color: '#1C3C3C' },
      { name: 'LangGraph', Icon: Zap, color: '#FF6B6B' },
      { name: 'AI Agents', Icon: Brain, color: '#4ECDC4' },
      { name: 'Groq API', Icon: Zap, color: '#F38181' },
    ],
  },
  {
    label: 'Data Science',
    technologies: [
      { name: 'NumPy', Icon: SiNumpy, color: '#013243' },
      { name: 'Pandas', Icon: SiPandas, color: '#150458' },
      { name: 'Matplotlib', Icon: SiPlotly, color: '#11557c' },
      { name: 'Seaborn', Icon: SiPlotly, color: '#3776AB' },
      { name: 'SQL', Icon: SiPostgresql, color: '#4169E1' },
      { name: 'Machine Learning', Icon: Brain, color: '#FF6B9D' },
    ],
  },
  {
    label: 'Full-Stack Development',
    technologies: [
      { name: 'Python', Icon: SiPython, color: '#3776AB' },
      { name: 'React', Icon: SiReact, color: '#61DAFB' },
      { name: 'JavaScript', Icon: SiJavascript, color: '#F7DF1E' },
      { name: 'TypeScript', Icon: SiTypescript, color: '#3178C6' },
      { name: 'FastAPI', Icon: SiFastapi, color: '#009688' },
      { name: 'PostgreSQL', Icon: SiPostgresql, color: '#4169E1' },
    ],
  },
  {
    label: 'Computer Science',
    technologies: [
      { name: 'C++', Icon: SiCplusplus, color: '#00599C' },
      { name: 'Data Structures', Icon: Database, color: '#7B68EE' },
      { name: 'Algorithms', Icon: Zap, color: '#FF6347' },
      { name: 'System Design', Icon: SiGit, color: '#32CD32' },
    ],
    note: 'Currently strengthening',
  },
]
