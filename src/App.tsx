/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  Code2, 
  Briefcase, 
  GraduationCap, 
  Trophy, 
  Github, 
  Linkedin, 
  Mail, 
  Phone,
  Send,
  Plus,
  MessageSquare,
  Menu,
  X,
  ExternalLink,
  ChevronRight,
  Database,
  Layout,
  Terminal,
  Cpu,
  Star
} from 'lucide-react';
import { askResume } from './services/geminiService';

// --- DATA ---
const RESUME = {
  name: "Trisha Iragattapu",
  title: "Java Full Stack Developer",
  contact: {
    phone: "+91 9347892527",
    email: "iragattaputrisha@gmail.com",
    linkedin: "https://linkedin.com",
    github: "https://github.com"
  },
  objective: "To obtain a challenging position as a Java Full Stack Developer where I can utilize my skills in Java, SQL, and web technologies to build efficient applications while continuously learning and contributing to the growth of the organization.",
  skills: [
    { name: "Programming", items: ["Java", "Python", "C++", "C"], icon: <Terminal size={18} /> },
    { name: "Core Concepts", items: ["OOPs", "Data Structures", "DBMS"], icon: <Cpu size={18} /> },
    { name: "Web Technologies", items: ["HTML", "CSS", "JavaScript", "React JS"], icon: <Layout size={18} /> },
    { name: "Database", items: ["SQL", "MySQL"], icon: <Database size={18} /> },
    { name: "Tools", items: ["VS Code", "Eclipse", "Git", "GitHub"], icon: <Code2 size={18} /> }
  ],
  projects: [
    {
      name: "IOMT Smart Healthcare System",
      tech: "Java, JavaScript, React JS, JDBC",
      description: "Developed a secure cloud-based healthcare system for real-time patient monitoring. Integrated IoMT devices to collect and process patient data efficiently.",
      highlights: ["Real-time patient monitoring", "IoMT integration", "Cloud data handling"]
    },
    {
      name: "AI Interior Design",
      tech: "Generative AI, Web Tools",
      description: "Designed interior layouts using Generative AI tools for modern and creative design solutions. Automated suggestions based on preferences.",
      highlights: ["AI-driven design", "Personalized suggestions", "Modern UI"]
    },
    {
      name: "Portfolio Website",
      tech: "HTML, CSS",
      description: "Built a responsive website to showcase projects, skills, and contact information with a clean UI design.",
      highlights: ["Responsive design", "Self-branding", "Clean layout"]
    }
  ],
  experience: [
    {
      role: "Java Full Stack Intern",
      company: "Ongoing",
      period: "Dec 2025 - Present",
      tasks: ["Developed frontend and backend applications", "Worked on UI development", "Database integration"]
    },
    {
      role: "Python Developer Intern",
      company: "Python Intern",
      period: "May 2024 - July 2024",
      tasks: ["Implemented Python programs", "Gained practical exposure"]
    }
  ],
  education: [
    { degree: "B.Tech (CSE)", school: "Sri Venkateswara College of Eng & Tech", period: "2022 - Present", score: "8.03 CGPA" },
    { degree: "Intermediate", school: "Sri Sampath Sai Junior College", period: "2020 - 2022", score: "91.3%" },
    { degree: "SSC", school: "Sri Chanukya School", period: "2020", score: "100%" }
  ],
  achievements: [
    "Pursuing Java Full Stack Development Training",
    "Completed Python Programming Internship (45 days)",
    "5-star rating in Java and SQL on coding platforms",
    "Employability Skills Certificate"
  ]
};

// --- TYPES ---
type Message = {
  id: string;
  role: 'bot' | 'user';
  content: string | JSX.Element;
  timestamp: Date;
};

// --- COMPONENTS ---

export default function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'bot',
      content: `Hello! I'm the AI assistant for ${RESUME.name}. I've loaded her full-stack developer portfolio. How can I help you today?`,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const addMessage = (role: 'bot' | 'user', content: string | JSX.Element) => {
    setMessages(prev => [...prev, {
      id: Math.random().toString(36).substring(7),
      role,
      content,
      timestamp: new Date()
    }]);
  };

  const handleSend = async (text: string = input) => {
    if (!text.trim()) return;
    
    addMessage('user', text);
    setInput("");
    setIsLoading(true);

    try {
      const response = await askResume(text);
      addMessage('bot', response || "I'm sorry, I couldn't process that request.");
    } catch (error) {
      addMessage('bot', "There was an error connecting to the AI service. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  const showSection = (section: keyof typeof RESUME | 'Intro') => {
    switch (section) {
      case 'Intro':
        addMessage('bot', (
          <div className="space-y-4">
            <p>Hi, I'm **${RESUME.name}**. I'm a ${RESUME.title} passionate about building scalable web applications.</p>
            <p>{RESUME.objective}</p>
            <div className="flex flex-wrap gap-2">
              <a href={RESUME.contact.github} className="flex items-center gap-1 text-teal-500 hover:underline"><Github size={16}/> GitHub</a>
              <a href={RESUME.contact.linkedin} className="flex items-center gap-1 text-teal-500 hover:underline"><Linkedin size={16}/> LinkedIn</a>
              <a href={`mailto:${RESUME.contact.email}`} className="flex items-center gap-1 text-teal-500 hover:underline"><Mail size={16}/> Email</a>
            </div>
          </div>
        ));
        break;
      case 'skills':
        addMessage('bot', (
          <div className="space-y-4 w-full">
            <h3 className="text-xl font-bold text-teal-400">Technical Skills</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {RESUME.skills.map((s, i) => (
                <div key={i} className="p-3 bg-zinc-800 rounded-lg border border-zinc-700">
                  <div className="flex items-center gap-2 mb-2 text-zinc-300">
                    {s.icon}
                    <span className="font-semibold">{s.name}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {s.items.map(item => (
                      <span key={item} className="px-2 py-0.5 text-xs bg-zinc-900 text-teal-500 rounded border border-teal-500/20">{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ));
        break;
      case 'projects':
        addMessage('bot', (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-teal-400">Featured Projects</h3>
            {RESUME.projects.map((p, i) => (
              <div key={i} className="p-4 bg-zinc-800 rounded-xl border border-zinc-700 hover:border-teal-500/50 transition-colors">
                <h4 className="text-lg font-bold text-zinc-100">{p.name}</h4>
                <p className="text-xs text-teal-500 mb-2">{p.tech}</p>
                <p className="text-sm text-zinc-400 mb-3">{p.description}</p>
                <ul className="list-disc list-inside text-xs text-zinc-500 space-y-1">
                  {p.highlights.map((h, idx) => <li key={idx}>{h}</li>)}
                </ul>
              </div>
            ))}
          </div>
        ));
        break;
      case 'experience':
        addMessage('bot', (
          <div className="space-y-4">
             <h3 className="text-xl font-bold text-teal-400 font-mono tracking-tight underline decoration-teal-500/30 underline-offset-8">Work Experience</h3>
             <div className="space-y-6">
                {RESUME.experience.map((ex, i) => (
                  <div key={i} className="relative pl-6 border-l border-zinc-700">
                    <div className="absolute -left-1.5 top-1 w-3 h-3 bg-teal-500 rounded-full" />
                    <div className="flex justify-between items-start mb-1">
                       <h4 className="font-bold text-zinc-100">{ex.role}</h4>
                       <span className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">{ex.period}</span>
                    </div>
                    <p className="text-xs text-teal-400 mb-2">{ex.company}</p>
                    <ul className="text-xs text-zinc-400 space-y-1">
                      {ex.tasks.map((t, idx) => <li key={idx} className="flex gap-2"><ChevronRight size={12} className="shrink-0 mt-0.5 text-teal-500"/> {t}</li>)}
                    </ul>
                  </div>
                ))}
             </div>
          </div>
        ));
        break;
      case 'education':
        addMessage('bot', (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-teal-400">Academic Background</h3>
            <div className="grid gap-3">
              {RESUME.education.map((e, i) => (
                <div key={i} className="flex justify-between p-3 bg-zinc-900 border border-zinc-800 rounded-lg">
                  <div>
                    <p className="font-bold text-zinc-200">{e.degree}</p>
                    <p className="text-xs text-zinc-500">{e.school}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-mono text-teal-500">{e.score}</p>
                    <p className="text-[10px] text-zinc-600">{e.period}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ));
        break;
      case 'achievements':
        addMessage('bot', (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-teal-400">Honors & Achievements</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {RESUME.achievements.map((a, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-gradient-to-r from-teal-500/10 to-transparent border border-teal-500/20 rounded-xl">
                  <Star size={16} className="text-teal-400" />
                  <span className="text-sm text-zinc-300">{a}</span>
                </div>
              ))}
            </div>
          </div>
        ));
        break;
    }
  };

  return (
    <div className="flex h-screen bg-zinc-950 text-zinc-200 font-sans selection:bg-teal-500 selection:text-white">
      {/* --- Sidebar --- */}
      <AnimatePresence>
        {(isSidebarOpen || window.innerWidth > 768) && (
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            className={`fixed md:relative z-40 w-72 h-full bg-zinc-900 border-r border-zinc-800 flex flex-col p-4 transition-all overflow-y-auto`}
          >
            <div className="flex items-center gap-3 mb-8 px-2 py-3 bg-zinc-800/50 rounded-xl border border-zinc-700/50">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-teal-500 to-emerald-400 flex items-center justify-center text-zinc-950 font-bold">
                TI
              </div>
              <div>
                <h1 className="text-sm font-bold truncate tracking-tight">{RESUME.name}</h1>
                <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Full Stack Dev</p>
              </div>
            </div>

            <nav className="flex-1 space-y-1">
              <p className="text-[10px] text-zinc-600 uppercase tracking-widest font-bold px-2 mb-3">Portfolio sections</p>
              <SidebarItem icon={<User size={18}/>} label="About Me" onClick={() => showSection('Intro')} />
              <SidebarItem icon={<Code2 size={18}/>} label="Skills" onClick={() => showSection('skills')} />
              <SidebarItem icon={<Briefcase size={18}/>} label="Experience" onClick={() => showSection('experience')} />
              <SidebarItem icon={<Terminal size={18}/>} label="Projects" onClick={() => showSection('projects')} />
              <SidebarItem icon={<GraduationCap size={18}/>} label="Education" onClick={() => showSection('education')} />
              <SidebarItem icon={<Trophy size={18}/>} label="Achievements" onClick={() => showSection('achievements')} />
            </nav>

            <div className="mt-8 space-y-2">
              <div className="h-px bg-zinc-800 mx-2 mb-4" />
              <a href={RESUME.contact.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 p-2 text-sm text-zinc-500 hover:text-white transition-colors">
                <Github size={18} /> @trishairagattapu
              </a>
              <a href={RESUME.contact.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 p-2 text-sm text-zinc-500 hover:text-white transition-colors">
                <Linkedin size={18} /> LinkedIn
              </a>
              <a href={`mailto:${RESUME.contact.email}`} className="flex items-center gap-3 p-2 text-sm text-zinc-500 hover:text-white transition-colors">
                <Mail size={18} /> Email Me
              </a>
            </div>
            
            {/* Mobile Close */}
            <button className="md:hidden absolute top-4 right-4" onClick={() => setIsSidebarOpen(false)}>
              <X size={20}/>
            </button>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* --- Main Chat Area --- */}
      <main className="flex-1 flex flex-col relative h-full overflow-hidden">
        {/* Header (Mobile) */}
        <header className="md:hidden h-14 border-b border-zinc-800 flex items-center justify-between px-4 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-30">
          <button onClick={() => setIsSidebarOpen(true)}>
            <Menu size={24}/>
          </button>
          <span className="font-bold text-sm tracking-tight">{RESUME.name} AI</span>
          <Plus size={20} className="text-zinc-600"/>
        </header>

        {/* Messaging Area */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-4 md:p-8 space-y-8 pb-32">
          {messages.length === 1 && (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-6 max-w-2xl mx-auto opacity-50 select-none pointer-events-none">
              <div className="w-16 h-16 rounded-full border-2 border-zinc-800 flex items-center justify-center">
                <MessageSquare size={32} className="text-zinc-700"/>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-zinc-400">Ask anything about Trisha's experience</h2>
              <div className="grid grid-cols-2 gap-4 w-full">
                {["Key Projects", "Current Internship", "Top Skills", "Contact Info"].map(s => (
                  <div key={s} className="p-3 border border-zinc-800 rounded-xl text-xs">{s}</div>
                ))}
              </div>
            </div>
          )}

          <AnimatePresence>
            {messages.map((m) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-4 max-w-4xl mx-auto w-full ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.role === 'bot' && (
                  <div className="w-8 h-8 rounded bg-teal-600 shrink-0 flex items-center justify-center text-[10px] font-bold text-zinc-950">
                    GPT
                  </div>
                )}
                <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                  m.role === 'user' 
                  ? 'bg-zinc-800 text-zinc-100 max-w-[80%]' 
                  : 'bg-transparent text-zinc-300 w-full'
                }`}>
                  {typeof m.content === 'string' ? (
                    <div className="prose prose-invert prose-zinc prose-sm whitespace-pre-wrap">
                      {m.content}
                    </div>
                  ) : m.content}
                </div>
                {m.role === 'user' && (
                  <div className="w-8 h-8 rounded-full bg-zinc-700 shrink-0 flex items-center justify-center text-xs font-bold">
                    U
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
          
          {isLoading && (
            <div className="flex gap-4 max-w-4xl mx-auto w-full opacity-50 animate-pulse">
               <div className="w-8 h-8 rounded bg-teal-600 shrink-0 flex items-center justify-center" />
               <div className="space-y-2 flex-1">
                 <div className="h-4 bg-zinc-800 rounded w-1/4" />
                 <div className="h-4 bg-zinc-800 rounded w-3/4" />
               </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-zinc-950 via-zinc-950 to-transparent pt-10 pb-6 px-4 md:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Quick Actions */}
            <div className="flex flex-wrap gap-2 mb-4 overflow-x-auto pb-2 scrollbar-hide no-scrollbar">
              <QuickAction label="View Projects" onClick={() => showSection('projects')} />
              <QuickAction label="Technical Skills" onClick={() => showSection('skills')} />
              <QuickAction label="Academic Record" onClick={() => showSection('education')} />
              <QuickAction label="Work History" onClick={() => showSection('experience')} />
            </div>

            <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className="relative group"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={`Ask about Trisha's skills or experience...`}
                className="w-full bg-zinc-900 border border-zinc-800 focus:border-zinc-700 rounded-2xl py-4 pl-4 pr-14 text-sm outline-none transition-all placeholder:text-zinc-600 focus:shadow-[0_0_20px_rgba(0,0,0,0.3)] shadow-xl"
              />
              <button 
                type="submit"
                disabled={!input.trim() || isLoading}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-zinc-100 text-zinc-900 flex items-center justify-center disabled:bg-zinc-800 disabled:text-zinc-600 transition-colors"
                title="Send Message"
              >
                <Send size={18} />
              </button>
            </form>
            <p className="text-[10px] text-zinc-600 text-center mt-3 font-mono opacity-50">
              Trisha Iragattapu AI Portfolio Assistant. Built with React & Gemini.
            </p>
          </div>
        </div>
      </main>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #27272a;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #3f3f46;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}

function SidebarItem({ icon, label, onClick }: { icon: JSX.Element, label: string, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-zinc-400 hover:bg-zinc-800 hover:text-white transition-all text-sm group"
    >
      <span className="text-zinc-500 group-hover:text-teal-500 transition-colors">{icon}</span>
      <span className="font-medium">{label}</span>
    </button>
  );
}

function QuickAction({ label, onClick }: { label: string, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="shrink-0 px-3 py-1.5 rounded-lg border border-zinc-800 bg-zinc-900/50 text-[11px] font-medium text-zinc-400 hover:bg-zinc-800 hover:border-zinc-700 hover:text-zinc-200 transition-all whitespace-nowrap"
    >
      {label}
    </button>
  );
}
