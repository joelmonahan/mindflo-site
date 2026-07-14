'use client';

import { useState, useEffect, useRef, type FormEvent } from 'react';
import { useInView } from 'framer-motion';
import Image from 'next/image';
import {
  CheckSquare, BookOpen, Calendar, Target, Repeat, BarChart3,
  Brain, Zap, FolderOpen, MessageSquare, ArrowRight, ChevronRight,
  Star, Shield, Users, Globe, Sparkles, Menu, X, Play, Clock,
  Inbox, PenTool, Lock, ArrowUpRight, Check, Flame, FileText,
} from 'lucide-react';

/* ─────────── DATA ─────────── */



const FEATURES = [
  { icon: Inbox, title: 'Inbox', desc: 'Capture thoughts, links, and ideas from anywhere. Chrome extension, quick-add, drag-and-drop. Nothing slips through.', color: 'from-blue-500 to-cyan-400' },
  { icon: CheckSquare, title: 'Tasks & Key 3', desc: 'Eisenhower Matrix meets daily focus. Prioritize ruthlessly, then lock in on your top 3 for the day.', color: 'from-blue-500 to-blue-400' },
  { icon: BookOpen, title: 'Notes', desc: 'Rich text editor with real-time save. YouTube summaries, book notes, lists, meeting notes — all searchable.', color: 'from-yellow-500 to-amber-400' },
  { icon: FolderOpen, title: 'Files', desc: 'Google Drive-style browser with folders, breadcrumbs, and auto-sync to NextCloud, Google Drive, or Dropbox.', color: 'from-cyan-500 to-teal-400' },
  { icon: Calendar, title: 'Calendar', desc: 'Day, week, month, year views. Click any slot to create events. Drag to reschedule. Syncs with Google & Apple.', color: 'from-purple-500 to-violet-400' },
  { icon: Target, title: 'Goals', desc: 'SMART framework with custom KPIs, metric tracking, and linked tasks. See exactly how close you are.', color: 'from-green-500 to-emerald-400' },
  { icon: Repeat, title: 'Habits', desc: 'Per-day scheduling, streak tracking, milestone celebrations. Build the routines that build everything else.', color: 'from-orange-500 to-amber-400' },
  { icon: BarChart3, title: 'Dashboards', desc: 'Drag-and-drop widgets pulling live KPIs from goals, tasks, projects, and habits. Your cockpit.', color: 'from-indigo-500 to-blue-400' },
  { icon: MessageSquare, title: 'Team Chat', desc: 'Built-in messaging with file sharing, drag-and-drop attachments, and workspace-scoped channels.', color: 'from-emerald-500 to-green-400' },
  { icon: PenTool, title: 'Whiteboards', desc: 'Excalidraw-powered infinite canvas. Embed notes and files directly — double-click to edit inline.', color: 'from-pink-500 to-rose-400' },
  { icon: Brain, title: 'AI Agent', desc: 'Your personal AI that sees your tasks, calendar, goals, and files. It doesn\'t just answer — it acts.', color: 'from-violet-500 to-purple-400' },
  { icon: Zap, title: 'Automations', desc: 'Set triggers and scheduled actions. Habit reminders, task overdue alerts, daily summaries — on autopilot.', color: 'from-yellow-500 to-orange-400' },
];

const PROBLEMS = [
  { stat: '9.5', label: 'Average number of apps used daily by knowledge workers', source: 'Harvard Business Review' },
  { stat: '23', unit: 'min', label: 'Average time to refocus after switching between apps', source: 'University of California, Irvine' },
  { stat: '60', unit: '%', label: 'Of the workday is spent on "work about work" — not real work', source: 'Asana Anatomy of Work Index' },
  { stat: '32', unit: 'days', label: 'Lost per employee per year to context switching alone', source: 'RingCentral Research' },
  { stat: '4.1', unit: 'hrs', label: 'Spent per week recreating context that already exists somewhere', source: 'Panopto Workplace Knowledge Report' },
  { stat: '70', unit: '%', label: 'Of workers say they struggle to find information across tools', source: 'McKinsey Global Institute' },
];

const STEPS = [
  { num: '01', title: 'Capture everything', desc: 'Inbox grabs thoughts, links, and ideas from anywhere. Nothing gets lost.', icon: Inbox },
  { num: '02', title: 'Organize with purpose', desc: 'Convert inbox items into tasks, notes, or files. Prioritize with the Eisenhower Matrix.', icon: CheckSquare },
  { num: '03', title: 'Execute with focus', desc: 'Key 3 locks you into what matters today. Habits build daily momentum. Calendar keeps the rhythm.', icon: Flame },
  { num: '04', title: 'Let AI multiply you', desc: 'Your agent sees everything you see. It drafts, reminds, summarizes, and acts — so you can think bigger.', icon: Brain },
];

const PRICING = [
  {
    name: 'Personal', price: 'Free', period: '', desc: 'For individuals getting organized',
    features: ['Unlimited tasks, notes & habits', 'SMART goal tracking', 'Inbox capture & conversion', 'Custom dashboards', 'Whiteboards', '1 workspace', 'Community support'],
    cta: 'Join Early Access', popular: false,
  },
  {
    name: 'Pro', price: '$12', period: '/mo', desc: 'For power users who want the full system',
    features: ['Everything in Personal', 'Built-in AI agent', 'Calendar integration', 'Cloud sync (NextCloud, Google Drive, Dropbox)', 'Virtual meetings', 'Custom KPI tracking', 'Up to 3 workspaces', 'Chrome extension', 'Priority support'],
    cta: 'Join Early Access', popular: true,
  },
  {
    name: 'Team', price: '$29', period: '/seat/mo', desc: 'For teams that ship together',
    features: ['Everything in Pro', 'Team workspaces & permissions', 'Role-based access (Owner/Admin/Member/Viewer)', 'Shared projects & goals', 'Team chat channels', 'Agent audit trail', 'Admin controls', 'Unlimited workspaces', 'Dedicated support'],
    cta: 'Join Early Access', popular: false,
  },
];

const SECURITY_POINTS = [
  { icon: Lock, title: 'Inherited Permissions', desc: 'The AI agent can never see more than the user can see. Permissions mirror your existing tools.' },
  { icon: Shield, title: 'Role-Based Access', desc: 'Four-tier roles: Owner, Admin, Member, Viewer. The agent respects every boundary.' },
  { icon: FileText, title: 'Full Audit Trail', desc: 'Every agent action is logged — who asked, what was accessed, what happened. Total transparency.' },
  { icon: Globe, title: 'Your Data, Your Cloud', desc: 'Self-host on your own infrastructure. Connect your own NextCloud, Google Drive, or S3.' },
];

/* ─────────── COMPONENTS ─────────── */

function AnimatedCounter({ value, suffix = '' }: { value: string; suffix?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <span ref={ref} className="tabular-nums">
      {isInView ? value : '0'}{suffix}
    </span>
  );
}

// CSS fade flipper — one word at a time, no scrolling
function RotatingText() {
  const words = ['Asana', 'Trello', 'Notion', 'Todoist', 'Monday.com', 'Evernote', 'Google Keep', 'Slack', 'Google Drive', 'Dropbox'];
  return (
    <span className="inline-block relative" style={{ margin: '0 10px', minWidth: '150px', textAlign: 'center', height: '1.2em', verticalAlign: 'baseline' }}>
      {words.map((word, i) => (
        <span key={word} className="flipper-fade-word" style={{ animationDelay: `${i * 1.5}s` }}>
          {word}
        </span>
      ))}
    </span>
  );
}



/* ─────────── PAGE ─────────── */

export default function LandingPage() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState(''); // honeypot — real users leave this empty
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  async function handleEarlyAccessSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (website) return; // honeypot tripped — silently drop

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!trimmedName || !emailValid) {
      setStatus('error');
      setErrorMessage('Please enter your name and a valid email address.');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      const res = await fetch('https://app.mindflo.io/api/early-access', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: trimmedName, email: trimmedEmail, website }),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('success');
    } catch {
      setStatus('error');
      setErrorMessage('Something went wrong. Please try again.');
    }
  }

  return (
    <div className="min-h-screen grid-pattern">

      {/* ═══════ NAV ═══════ */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/[0.04]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2.5">
            <Image src="/logo.png" alt="MindFlo" width={36} height={36} className="rounded-lg" />
            <span className="text-lg font-bold tracking-tight">MindFlo<span className="text-blue-400">.io</span></span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            {[['Features', '#features'], ['How It Works', '#how-it-works'], ['Security', '#security'], ['Pricing', '#pricing']].map(([label, href]) => (
              <a key={href} href={href} className="text-sm text-gray-400 hover:text-white transition-colors">{label}</a>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-3">
            <a href="https://app.mindflo.io" className="text-sm text-gray-300 hover:text-white px-4 py-2 transition-colors">Log In</a>
            <a href="#early-access" className="text-sm font-medium bg-blue-600 hover:bg-blue-500 px-5 py-2 rounded-lg transition-all hover:shadow-lg hover:shadow-blue-600/20">
              Join Early Access
            </a>
          </div>
          <button onClick={() => setMobileMenu(!mobileMenu)} className="md:hidden p-2 text-gray-400">
            {mobileMenu ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {mobileMenu && (
          <div className="md:hidden bg-[#0a0a0a]/95 backdrop-blur-xl border-t border-white/5 px-6 py-4 space-y-2">
            {[['Features', '#features'], ['How It Works', '#how-it-works'], ['Security', '#security'], ['Pricing', '#pricing']].map(([l, h]) => (
              <a key={h} href={h} onClick={() => setMobileMenu(false)} className="block py-2 text-gray-300">{l}</a>
            ))}
            <a href="#early-access" onClick={() => setMobileMenu(false)} className="block w-full text-center bg-blue-600 py-2.5 rounded-lg font-medium mt-3">Join Early Access</a>
          </div>
        )}
      </nav>

      {/* ═══════ HERO ═══════ */}
      <section className="relative pt-18 pb-16 md:pt-20 md:pb-20 px-6 overflow-hidden">
        {/* Background effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-blue-600/[0.07] rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute top-40 right-0 w-[400px] h-[400px] bg-purple-600/[0.05] rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative">
          {/* Badge */}
          <div>
            <div className="flex items-center justify-center mb-1">
              <Image src="/logo.png" alt="MindFlo" width={364} height={364} className="mix-blend-lighten -my-8" />
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-sm text-blue-400 mb-6">
              <Sparkles size={14} /> Coming soon — early access open
            </div>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.08] tracking-tight mb-6">
            One workspace.<br />
            Every tool.<br />
            <span className="gradient-text">Built-in AI.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-gray-400 mx-auto mb-4 whitespace-nowrap">
            No more switching between <RotatingText /> where context doesn&apos;t carry over.
          </p>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
            Keep all your context in one place — supercharged with built-in AI.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="#early-access" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-500 rounded-xl font-semibold text-lg transition-all hover:scale-[1.02] hover:shadow-xl hover:shadow-blue-600/20">
              Join Early Access <ArrowRight size={18} />
            </a>
            <a href="#how-it-works" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 rounded-xl font-medium text-lg transition-all">
              <Play size={18} /> See How It Works
            </a>
          </div>

          <p className="text-sm text-gray-600 mt-5">
            Be first in line — we&apos;re onboarding teams in waves.
          </p>
        </div>

        {/* App Preview */}
        <div className="max-w-6xl mx-auto mt-16 md:mt-20">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-b from-blue-600/10 via-purple-600/5 to-transparent rounded-3xl blur-2xl" />
            <div className="relative bg-[#1a1a1a] rounded-2xl border border-white/[0.06] shadow-2xl overflow-hidden glow-blue">
              {/* Window chrome */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.04] bg-[#212121]">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                  <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                  <div className="w-3 h-3 rounded-full bg-[#28c840]" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="bg-[#1a1a1a] rounded-lg px-4 py-1 text-xs text-gray-500 border border-white/[0.04]">app.mindflo.io</div>
                </div>
              </div>
              {/* App content mockup */}
              <div className="flex h-[420px] md:h-[520px]">
                {/* Sidebar */}
                <div className="w-44 md:w-48 bg-[#212121] border-r border-white/[0.04] p-3 flex-shrink-0 hidden sm:block">
                  <div className="flex items-center gap-2 mb-5 px-2">
                    <Image src="/logo.png" alt="" width={24} height={24} className="rounded-md" />
                    <span className="text-xs font-semibold text-gray-200">My Workspace</span>
                  </div>
                  <div className="text-[10px] text-gray-600 uppercase tracking-wider px-2 mb-1.5">Execution</div>
                  {[
                    { emoji: '📥', label: 'Inbox', active: false },
                    { emoji: '✅', label: 'Tasks', active: true },
                    { emoji: '📝', label: 'Notes', active: false },
                    { emoji: '📁', label: 'Files', active: false },
                    { emoji: '📅', label: 'Calendar', active: false },
                  ].map(i => (
                    <div key={i.label} className={`flex items-center gap-2 px-2 py-1.5 rounded-md text-[11px] mb-0.5 ${i.active ? 'bg-blue-600/20 text-blue-300' : 'text-gray-500'}`}>
                      <span className="text-xs">{i.emoji}</span> {i.label}
                    </div>
                  ))}
                  <div className="text-[10px] text-gray-600 uppercase tracking-wider px-2 mb-1.5 mt-4">Strategy</div>
                  {[
                    { emoji: '🎯', label: 'Goals' },
                    { emoji: '📊', label: 'Projects' },
                    { emoji: '🔄', label: 'Habits' },
                  ].map(i => (
                    <div key={i.label} className="flex items-center gap-2 px-2 py-1.5 text-[11px] text-gray-500 mb-0.5">
                      <span className="text-xs">{i.emoji}</span> {i.label}
                    </div>
                  ))}
                </div>
                {/* Main content area */}
                <div className="flex-1 p-4 md:p-6 overflow-hidden">
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-2">
                      <CheckSquare className="text-blue-400" size={18} />
                      <span className="font-bold text-sm text-white">Tasks</span>
                    </div>
                    <div className="px-3 py-1 bg-blue-600 rounded-md text-[10px] font-medium">+ Add Task</div>
                  </div>
                  <div className="text-[10px] text-gray-500 mb-2 flex items-center gap-1">
                    <Flame size={10} className="text-orange-400" /> Key 3 — Today&apos;s Focus <span className="text-gray-600 ml-1">2/3</span>
                  </div>
                  <div className="space-y-1.5 mb-5">
                    {[
                      { title: 'Finalize Q2 strategy presentation', done: true, color: 'border-l-green-500' },
                      { title: 'Review team performance metrics', done: true, color: 'border-l-green-500' },
                      { title: 'Prepare board update — financials', done: false, color: 'border-l-blue-500' },
                    ].map((t, i) => (
                      <div key={i} className={`flex items-center gap-2.5 p-2 bg-[#2a2a2a] rounded-md border-l-2 ${t.color}`}>
                        <div className={`w-3.5 h-3.5 rounded border-2 flex items-center justify-center flex-shrink-0 ${t.done ? 'bg-green-500 border-green-500' : 'border-gray-600'}`}>
                          {t.done && <Check size={8} className="text-white" />}
                        </div>
                        <span className={`text-[11px] ${t.done ? 'text-gray-500 line-through' : 'text-gray-200'}`}>{t.title}</span>
                      </div>
                    ))}
                  </div>
                  <div className="text-[10px] text-gray-500 mb-2">📋 Board View</div>
                  <div className="grid grid-cols-4 gap-2 hidden md:grid">
                    {['Take Action', 'Schedule', 'Delegate', 'Archive'].map((col, i) => (
                      <div key={col} className="bg-[#2a2a2a] rounded-md p-2 border border-white/[0.04]">
                        <div className={`text-[9px] font-medium mb-1.5 ${['text-red-400','text-blue-400','text-yellow-400','text-gray-400'][i]}`}>{col}</div>
                        <div className="space-y-1">
                          {[1, 2].map(j => (
                            <div key={j} className="h-5 bg-[#333333] rounded" />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                {/* Calendar sidebar */}
                <div className="w-44 md:w-52 bg-[#212121] border-l border-white/[0.04] p-3 flex-shrink-0 hidden lg:block">
                  <div className="text-[10px] font-semibold text-gray-300 mb-2">📅 Today</div>
                  <div className="space-y-1.5">
                    {[
                      { time: '9:00 AM', title: 'Team standup', color: 'border-l-blue-500' },
                      { time: '11:30', title: 'Client discovery', color: 'border-l-purple-500' },
                      { time: '2:00 PM', title: 'Strategy review', color: 'border-l-green-500' },
                      { time: '4:00 PM', title: '🔄 Workout', color: 'border-l-orange-500' },
                    ].map((e, i) => (
                      <div key={i} className={`p-1.5 rounded-md bg-[#2a2a2a] border-l-2 ${e.color}`}>
                        <div className="text-[9px] text-gray-500">{e.time}</div>
                        <div className="text-[10px] text-gray-200">{e.title}</div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 text-[10px] font-semibold text-gray-300 mb-2">🔥 Habits</div>
                  <div className="space-y-1">
                    {['💧 Hydration', '🏋️ Workout', '📖 Reading'].map((h, i) => (
                      <div key={h} className="flex items-center gap-1.5 text-[10px]">
                        <div className={`w-3 h-3 rounded border ${i < 2 ? 'bg-green-500 border-green-500' : 'border-gray-600'}`}>
                          {i < 2 && <Check size={8} className="text-white" />}
                        </div>
                        <span className={i < 2 ? 'text-gray-400 line-through' : 'text-gray-300'}>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ PROBLEM STATS ═══════ */}
      <section className="py-20 md:py-24 px-6 border-y border-white/[0.04] relative">
        <div className="absolute inset-0 bg-gradient-to-b from-red-600/[0.02] via-orange-600/[0.02] to-transparent pointer-events-none" />
        <div className="max-w-6xl mx-auto relative">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-bold mb-3 tracking-tight">The context-switching tax is real</h2>
            <p className="text-gray-500 text-sm md:text-base max-w-xl mx-auto">Every time you switch apps, you lose momentum. Here&apos;s what the research says.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            {PROBLEMS.map((p, i) => (
              <div key={i} className="bg-[#1a1a1a] border border-white/[0.04] rounded-xl p-5 text-center hover:border-white/[0.08] transition-colors">
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-1.5">
                  <AnimatedCounter value={p.stat} />
                  {(p as any).unit && <span className="text-xl md:text-2xl ml-0.5">{(p as any).unit}</span>}
                </div>
                <p className="text-sm text-gray-300 mb-2 leading-snug">{p.label}</p>
                <p className="text-[10px] text-gray-600 italic">{p.source}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ FEATURES ═══════ */}
      <section id="features" className="py-24 md:py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
              12 tools. One platform.<br />
              <span className="text-gray-400">Zero app-switching.</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Everything your team needs to capture, organize, execute, and reflect — with AI woven into every layer.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {FEATURES.map((f, i) => (
              <div key={i}
                className="group bg-[#1a1a1a] border border-white/[0.04] rounded-xl p-5 hover:border-white/[0.08] transition-all duration-300 hover:bg-[#252525]">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${f.color} flex items-center justify-center mb-3 opacity-80 group-hover:opacity-100 transition-opacity`}>
                  <f.icon size={20} className="text-white" />
                </div>
                <h3 className="text-sm font-semibold mb-1.5">{f.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ AI AGENT HIGHLIGHT ═══════ */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-600/[0.03] to-transparent pointer-events-none" />
        <div className="max-w-6xl mx-auto relative">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-violet-500/10 border border-violet-500/20 rounded-full text-sm text-violet-400 mb-6">
              <Brain size={14} /> Not just another chatbot
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
              An AI agent that actually<br />
              <span className="gradient-text">knows your work</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Unlike ChatGPT or Copilot, MindFlo&apos;s agent lives inside your workspace.
              It sees your tasks, calendar, goals, and files — and uses that context to genuinely help.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'Full Context', desc: 'Your agent knows your Key 3, upcoming deadlines, habit streaks, and project status. No more re-explaining.', icon: '🧠' },
              { title: 'Takes Action', desc: 'Ask it to create tasks, draft notes, schedule events, or summarize meeting threads. It doesn\'t just suggest — it does.', icon: '⚡' },
              { title: 'Stays in Bounds', desc: 'Inherited permissions mean the agent can only access what you can access. Full audit trail. Zero data leaks.', icon: '🔒' },
            ].map((item, i) => (
              <div key={i}
                className="bg-[#1a1a1a] border border-white/[0.04] rounded-xl p-6 text-center">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ HOW IT WORKS ═══════ */}
      <section id="how-it-works" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">From chaos to clarity<br /><span className="text-gray-400">in four moves</span></h2>
          </div>

          <div className="space-y-6">
            {STEPS.map((step, i) => (
              <div key={i}
                className="flex gap-5 items-start group">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-600/20 to-purple-600/10 border border-blue-500/10 flex items-center justify-center flex-shrink-0 group-hover:border-blue-500/30 transition-colors">
                  <step.icon size={22} className="text-blue-400" />
                </div>
                <div className="pt-1">
                  <div className="text-xs text-blue-400/60 font-mono mb-0.5">Step {step.num}</div>
                  <h3 className="text-lg font-semibold mb-1">{step.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ SECURITY ═══════ */}
      <section id="security" className="py-24 px-6 border-y border-white/[0.04]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Enterprise-grade security<br /><span className="text-gray-400">without the enterprise complexity</span></h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Leadership can trust AI adoption because the agent plays by the same rules as every employee.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {SECURITY_POINTS.map((s, i) => (
              <div key={i}
                className="flex gap-4 bg-[#1a1a1a] border border-white/[0.04] rounded-xl p-5">
                <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center flex-shrink-0">
                  <s.icon size={18} className="text-green-400" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1 text-sm">{s.title}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ PRICING ═══════ */}
      <section id="pricing" className="py-24 md:py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Simple pricing.<br /><span className="text-gray-400">Start free, scale when ready.</span></h2>
            <p className="text-gray-500 text-sm md:text-base max-w-xl mx-auto mt-4">
              Pricing is being finalized. Early access members get founding-member perks — final plans announced at launch.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {PRICING.map((plan, i) => (
              <div key={i}
                className={`relative bg-[#1a1a1a] rounded-2xl p-6 border ${plan.popular ? 'border-blue-500/30' : 'border-white/[0.04]'}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-blue-600 rounded-full text-xs font-medium">
                    Most Popular
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold">{plan.name}</h3>
                  <p className="text-xs text-gray-500 mt-0.5 mb-4">{plan.desc}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    {plan.period && <span className="text-gray-500 text-sm">{plan.period}</span>}
                  </div>
                </div>
                <ul className="space-y-2.5 mb-8">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-300">
                      <Check size={14} className="text-blue-400 flex-shrink-0 mt-0.5" /> {f}
                    </li>
                  ))}
                </ul>
                <a href="#early-access" className={`w-full py-2.5 rounded-xl font-medium text-sm transition-all flex items-center justify-center ${
                  plan.popular ? 'bg-blue-600 hover:bg-blue-500 text-white hover:shadow-lg hover:shadow-blue-600/20' : 'bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-gray-300'
                }`}>
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ EARLY ACCESS ═══════ */}
      <section id="early-access" className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-blue-600/[0.04] to-transparent pointer-events-none" />
        <div className="max-w-3xl mx-auto text-center relative">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
              Be first to experience MindFlo
            </h2>
            <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
              Join the early access list — we&apos;re onboarding teams in waves.
            </p>

            {status === 'success' ? (
              <div className="max-w-md mx-auto bg-white/[0.04] border border-white/10 rounded-xl px-6 py-8">
                <p className="text-gray-200 font-medium">You&apos;re on the list.</p>
                <p className="text-gray-400 text-sm mt-2">We&apos;ll email you the moment a spot opens.</p>
              </div>
            ) : (
              <form onSubmit={handleEarlyAccessSubmit} className="flex flex-col gap-3 justify-center max-w-md mx-auto">
                {/* Honeypot — visually hidden, real users never fill this in */}
                <input
                  type="text"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="absolute -left-[9999px] w-px h-px opacity-0"
                />
                <div className="flex flex-col sm:flex-row gap-3">
                  <input type="text" value={name} onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="flex-1 bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3.5 text-sm outline-none focus:border-blue-500 placeholder-gray-600" />
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="flex-1 bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3.5 text-sm outline-none focus:border-blue-500 placeholder-gray-600" />
                </div>
                <button type="submit" disabled={status === 'loading'}
                  className="px-6 py-3.5 bg-blue-600 hover:bg-blue-500 rounded-xl font-medium text-sm transition-all flex items-center justify-center gap-2 flex-shrink-0 hover:shadow-lg hover:shadow-blue-600/20 disabled:opacity-60 disabled:cursor-not-allowed">
                  {status === 'loading' ? 'Joining…' : <>Join Early Access <ArrowRight size={16} /></>}
                </button>
                {status === 'error' && (
                  <p className="text-sm text-red-400 mt-1">{errorMessage}</p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ═══════ FOOTER ═══════ */}
      <footer className="border-t border-white/[0.04] py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <Image src="/logo.png" alt="MindFlo" width={28} height={28} className="rounded-md" />
                <span className="font-bold">MindFlo<span className="text-blue-400">.io</span></span>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">
                One workspace. Every tool. Built-in AI.<br />
                Stop switching apps. Start building momentum.
              </p>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Product</h4>
              <div className="space-y-2 text-sm text-gray-500">
                <a href="#features" className="block hover:text-gray-300 transition-colors">Features</a>
                <a href="#pricing" className="block hover:text-gray-300 transition-colors">Pricing</a>
                <a href="#security" className="block hover:text-gray-300 transition-colors">Security</a>
                <a href="#" className="block hover:text-gray-300 transition-colors">Changelog</a>
              </div>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Resources</h4>
              <div className="space-y-2 text-sm text-gray-500">
                <a href="#" className="block hover:text-gray-300 transition-colors">Documentation</a>
                <a href="#" className="block hover:text-gray-300 transition-colors">Blog</a>
                <a href="#" className="block hover:text-gray-300 transition-colors">Community</a>
                <a href="#" className="block hover:text-gray-300 transition-colors">Contact</a>
              </div>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Legal</h4>
              <div className="space-y-2 text-sm text-gray-500">
                <a href="#" className="block hover:text-gray-300 transition-colors">Privacy Policy</a>
                <a href="#" className="block hover:text-gray-300 transition-colors">Terms of Service</a>
                <a href="#" className="block hover:text-gray-300 transition-colors">Cookie Policy</a>
              </div>
            </div>
          </div>
          <div className="border-t border-white/[0.04] pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-600">&copy; {new Date().getFullYear()} MindFlo. All rights reserved.</p>
            <p className="text-xs text-gray-600">Built with the +IMPACT Framework</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
