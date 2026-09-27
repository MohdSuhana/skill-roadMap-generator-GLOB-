import { useEffect, useMemo, useState } from 'react'
import { BookOpen, Check, ChevronDown, ChevronRight, CircleHelp, Code2, Compass, LayoutDashboard, LogOut, Menu, Search, Sparkles, Target, UserRound, X } from 'lucide-react'

const roadmapData = [
  {
    id: 'frontend', title: 'Frontend Development', category: 'Development', level: 'Beginner', duration: '10–12 weeks', icon: 'code',
    description: 'Build responsive, accessible websites and interactive user experiences.',
    phases: [
      { title: 'Web foundations', subtitle: 'Understand how the web works', topics: [
        ['HTML essentials', 'Semantic tags, forms, tables, document structure'],
        ['CSS foundations', 'Selectors, box model, typography, colors'],
        ['Responsive layouts', 'Flexbox, Grid, media queries'],
        ['Git and GitHub', 'Commits, branches, repositories, README files']
      ]},
      { title: 'JavaScript', subtitle: 'Make pages interactive', topics: [
        ['JavaScript basics', 'Variables, types, operators, conditionals'],
        ['Functions and arrays', 'Functions, objects, array methods'],
        ['DOM and events', 'Selecting elements, event listeners, forms'],
        ['Async JavaScript', 'Promises, async/await, fetch']
      ]},
      { title: 'React', subtitle: 'Build component-based applications', topics: [
        ['React fundamentals', 'JSX, components, props'],
        ['State and events', 'useState, event handling, conditional rendering'],
        ['Effects and data', 'useEffect, API requests, loading states'],
        ['Routing and polish', 'Routes, reusable components, accessibility']
      ]},
      { title: 'Portfolio project', subtitle: 'Ship a complete project', topics: [
        ['Plan the app', 'Define users, features, and wireframes'],
        ['Build and test', 'Implement pages, interactions, and validation'],
        ['Deploy', 'Publish the app and document it on GitHub']
      ]}
    ]
  },
  {
    id: 'java-dsa', title: 'Java + Data Structures', category: 'Programming', level: 'Beginner', duration: '12–16 weeks', icon: 'book',
    description: 'Strengthen Java fundamentals and learn core problem-solving patterns.',
    phases: [
      { title: 'Java foundations', subtitle: 'Get comfortable writing Java', topics: [
        ['Syntax and control flow', 'Variables, input/output, loops, conditions'],
        ['Methods and arrays', 'Methods, 1D/2D arrays, strings'],
        ['OOP basics', 'Classes, objects, inheritance, polymorphism'],
        ['Collections', 'ArrayList, HashMap, HashSet, Stack, Queue']
      ]},
      { title: 'Core data structures', subtitle: 'Learn how data is organized', topics: [
        ['Time and space complexity', 'Big-O, best/average/worst case'],
        ['Searching and sorting', 'Binary search, insertion, merge, quick sort'],
        ['Linked lists', 'Traversal, insertion, deletion, reversal'],
        ['Stacks and queues', 'Operations, applications, deque']
      ]},
      { title: 'Problem-solving patterns', subtitle: 'Turn concepts into solutions', topics: [
        ['Two pointers', 'Sorted arrays, pairs, in-place updates'],
        ['Sliding window', 'Fixed and variable window problems'],
        ['Recursion and backtracking', 'Call stack, subsets, permutations'],
        ['Trees and graphs', 'Traversals, BFS, DFS, basic graph models']
      ]},
      { title: 'Practice and review', subtitle: 'Build consistency', topics: [
        ['Daily problem practice', 'Solve, trace, and explain solutions'],
        ['Debug and optimize', 'Test edge cases and compare approaches'],
        ['Revision notes', 'Summarize patterns and revisit mistakes']
      ]}
    ]
  },
  {
    id: 'uiux', title: 'UI/UX Design', category: 'Design', level: 'Beginner', duration: '6–8 weeks', icon: 'spark',
    description: 'Learn user-centered design and turn ideas into clear interfaces.',
    phases: [
      { title: 'Design foundations', subtitle: 'Learn the language of interfaces', topics: [
        ['UI vs UX', 'Understand interface design and user experience'],
        ['Visual hierarchy', 'Spacing, alignment, typography, color'],
        ['Design principles', 'Consistency, feedback, affordances']
      ]},
      { title: 'Research and structure', subtitle: 'Design around real user needs', topics: [
        ['User research', 'Interviews, surveys, assumptions'],
        ['Personas and journeys', 'User goals, pain points, journey maps'],
        ['Information architecture', 'Content grouping, navigation, user flows']
      ]},
      { title: 'Wireframes and prototypes', subtitle: 'Explore and test ideas', topics: [
        ['Low-fidelity wireframes', 'Sketch screens and key interactions'],
        ['High-fidelity UI', 'Create polished screens and reusable styles'],
        ['Prototyping', 'Connect screens and demonstrate flows'],
        ['Usability testing', 'Observe users, gather feedback, iterate']
      ]},
      { title: 'Case study', subtitle: 'Show your design process', topics: [
        ['Choose a problem', 'Define audience and design challenge'],
        ['Document decisions', 'Research, iterations, and trade-offs'],
        ['Present the outcome', 'Create a concise portfolio case study']
      ]}
    ]
  }
]

const readProgress = () => {
  try { return JSON.parse(localStorage.getItem('skillpath-progress') || '{}') } catch { return {} }
}
const readUser = () => {
  try { return JSON.parse(localStorage.getItem('skillpath-user') || 'null') } catch { return null }
}

function App() {
  const [user, setUser] = useState(readUser)
  const [activeId, setActiveId] = useState('frontend')
  const [progress, setProgress] = useState(readProgress)
  const [query, setQuery] = useState('')
  const [expanded, setExpanded] = useState([0])
  const [authOpen, setAuthOpen] = useState(false)
  const [authMode, setAuthMode] = useState('signup')
  const [mobileMenu, setMobileMenu] = useState(false)

  useEffect(() => localStorage.setItem('skillpath-progress', JSON.stringify(progress)), [progress])
  useEffect(() => {
    if (user) localStorage.setItem('skillpath-user', JSON.stringify(user))
    else localStorage.removeItem('skillpath-user')
  }, [user])

  const filtered = useMemo(() => roadmapData.filter(r => r.title.toLowerCase().includes(query.toLowerCase()) || r.category.toLowerCase().includes(query.toLowerCase())), [query])
  const active = roadmapData.find(r => r.id === activeId) || roadmapData[0]
  const completed = progress[active.id] || []
  const allTopics = active.phases.flatMap((p, pi) => p.topics.map((_, ti) => `${pi}-${ti}`))
  const percent = allTopics.length ? Math.round(allTopics.filter(k => completed.includes(k)).length / allTopics.length * 100) : 0
  const overallCount = roadmapData.reduce((sum, r) => sum + (progress[r.id]?.length || 0), 0)

  function toggleTopic(key) {
    setProgress(prev => {
      const current = prev[active.id] || []
      return { ...prev, [active.id]: current.includes(key) ? current.filter(k => k !== key) : [...current, key] }
    })
  }
  function chooseRoadmap(id) { setActiveId(id); setExpanded([0]); setMobileMenu(false) }
  function submitAuth(e) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = (data.get('name') || '').toString().trim()
    const email = (data.get('email') || '').toString().trim()
    if (!email) return
    setUser({ name: name || email.split('@')[0], email })
    setAuthOpen(false)
  }

  return <div className="app-shell">
    <aside className={`sidebar ${mobileMenu ? 'sidebar-open' : ''}`}>
      <div className="brand"><div className="brand-mark"><Sparkles size={19}/></div><span>skill<span className="brand-accent">path</span></span><button className="mobile-close" onClick={() => setMobileMenu(false)}><X size={18}/></button></div>
      <div className="nav-label">WORKSPACE</div>
      <button className="nav-item active"><LayoutDashboard size={18}/> Dashboard</button>
      <button className="nav-item" onClick={() => document.getElementById('roadmaps')?.scrollIntoView({behavior:'smooth'})}><Compass size={18}/> Explore roadmaps</button>
      <div className="nav-label nav-label-road">YOUR LEARNING PATHS</div>
      {roadmapData.map(r => <button key={r.id} className={`roadmap-nav ${active.id === r.id ? 'selected' : ''}`} onClick={() => chooseRoadmap(r.id)}><span className="mini-icon">{r.icon === 'code' ? <Code2 size={16}/> : r.icon === 'book' ? <BookOpen size={16}/> : <Sparkles size={16}/>}</span><span>{r.title}</span></button>)}
      <div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><CircleHelp size={17}/></div><strong>Need a little help?</strong><p>Break your goals into small steps and keep moving.</p></div><div className="profile-row"><div className="avatar">{user?.name?.[0]?.toUpperCase() || 'S'}</div><div className="profile-text"><strong>{user?.name || 'Guest learner'}</strong><small>{user?.email || 'Your learning space'}</small></div>{user && <button className="icon-button" title="Sign out" onClick={() => setUser(null)}><LogOut size={16}/></button>}</div></div>
    </aside>
    {mobileMenu && <div className="scrim" onClick={() => setMobileMenu(false)} />}
    <main className="main-content">
      <header className="topbar"><button className="mobile-menu" onClick={() => setMobileMenu(true)}><Menu size={20}/></button><div className="breadcrumb">Workspace <ChevronRight size={14}/> <span>Dashboard</span></div><div className="top-actions"><button className="top-help"><CircleHelp size={16}/> Help center</button>{user ? <div className="top-user"><div className="avatar small">{user.name?.[0]?.toUpperCase()}</div><span>{user.name}</span></div> : <button className="signin-button" onClick={() => {setAuthMode('signin');setAuthOpen(true)}}>Sign in</button>}</div></header>
      <div className="page-wrap">
        <section className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-dot"/> YOUR PERSONAL LEARNING SPACE</div><h1>Turn your ambition<br/><span>into a roadmap.</span></h1><p className="welcome-copy">Choose a skill, follow a clear path, and celebrate every step forward.</p></div><div className="welcome-art"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-card"><Sparkles size={26}/><span>Keep growing</span><b>1% better<br/>every day</b></div><div className="art-dot dot-a"/><div className="art-dot dot-b"/></div></section>
        <section className="stats-grid"><div className="stat-card"><div className="stat-icon purple"><Target size={19}/></div><div><small>Active roadmaps</small><strong>{roadmapData.length}</strong><span>Ready to explore</span></div></div><div className="stat-card"><div className="stat-icon mint"><Check size={19}/></div><div><small>Topics completed</small><strong>{overallCount}</strong><span>Small wins add up</span></div></div><div className="stat-card"><div className="stat-icon peach"><Sparkles size={19}/></div><div><small>Current focus</small><strong className="focus-stat">{active.title}</strong><span>{percent}% of this path done</span></div></div></section>
        <section className="roadmap-section" id="roadmaps"><div className="section-heading"><div><div className="section-kicker">LET'S MAKE PROGRESS</div><h2>Your learning roadmap</h2><p>Follow each phase at your own pace. You’ve got this.</p></div><div className="search-wrap"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Find a roadmap..." aria-label="Find a roadmap"/></div></div>
          <div className="roadmap-layout"><div className="path-list"><div className="path-list-title">EXPLORE SKILLS <span>{filtered.length}</span></div>{filtered.map(r => <button key={r.id} onClick={() => chooseRoadmap(r.id)} className={`path-card ${active.id === r.id ? 'path-active' : ''}`}><div className={`path-icon ${r.id}`}>{r.icon === 'code' ? <Code2 size={19}/> : r.icon === 'book' ? <BookOpen size={19}/> : <Sparkles size={19}/>}</div><div className="path-info"><strong>{r.title}</strong><small>{r.level} · {r.duration}</small><div className="mini-progress"><i style={{width: `${Math.round((progress[r.id]?.length || 0) / r.phases.reduce((n,p)=>n+p.topics.length,0)*100)}%`}}/></div></div><ChevronRight size={17} className="path-arrow"/></button>)}{filtered.length === 0 && <p className="empty-search">No matching roadmap found.</p>}</div>
            <div className="roadmap-detail"><div className="detail-head"><div className={`detail-icon ${active.id}`}>{active.icon === 'code' ? <Code2 size={22}/> : active.icon === 'book' ? <BookOpen size={22}/> : <Sparkles size={22}/>}</div><div className="detail-title"><div className="detail-meta"><span>{active.category}</span><span className="meta-dot"/> {active.level}</div><h3>{active.title}</h3><p>{active.description}</p></div></div><div className="progress-panel"><div className="progress-copy"><div><strong>Your progress</strong><small>{completed.length} of {allTopics.length} topics completed</small></div><b>{percent}%</b></div><div className="progress-track"><i style={{width:`${percent}%`}}/></div></div><div className="phase-heading"><h4>Roadmap phases</h4><span>{active.phases.length} phases · {active.duration}</span></div><div className="phases">{active.phases.map((phase, pi) => {const phaseKeys = phase.topics.map((_,ti)=>`${pi}-${ti}`); const done = phaseKeys.filter(k=>completed.includes(k)).length; const open = expanded.includes(pi); return <div className={`phase ${open?'phase-open':''}`} key={phase.title}><button className="phase-toggle" onClick={()=>setExpanded(prev=>prev.includes(pi)?prev.filter(x=>x!==pi):[...prev,pi])}><div className={`phase-number ${done===phase.topics.length?'phase-done':''}`}>{done===phase.topics.length?<Check size={15}/>:String(pi+1).padStart(2,'0')}</div><div className="phase-main"><strong>{phase.title}</strong><small>{phase.subtitle}</small></div><span className="phase-count">{done}/{phase.topics.length}</span>{open?<ChevronDown size={18}/>:<ChevronRight size={18}/>}</button>{open && <div className="topic-list">{phase.topics.map(([name,desc],ti)=>{const key=`${pi}-${ti}`;const checked=completed.includes(key);return <label className={`topic ${checked?'topic-checked':''}`} key={key}><input type="checkbox" checked={checked} onChange={()=>toggleTopic(key)}/><span className="custom-check"><Check size={12}/></span><span className="topic-copy"><strong>{name}</strong><small>{desc}</small></span></label>})}</div>}</div>})}</div><div className="detail-foot"><span><Sparkles size={15}/> Progress is saved in this browser.</span><button onClick={()=>setProgress(prev=>({...prev,[active.id]:[]}))}>Reset this path</button></div></div></div>
        </section>
        <footer>Made for curious minds <span>✦</span> Keep learning, one step at a time.</footer>
      </div>
    </main>
    {authOpen && <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setAuthOpen(false)}}><div className="auth-modal"><button className="modal-close" onClick={()=>setAuthOpen(false)}><X size={18}/></button><div className="modal-brand"><div className="brand-mark"><Sparkles size={18}/></div><span>skill<span className="brand-accent">path</span></span></div><h2>{authMode==='signup'?'Start your learning journey':'Welcome back'}</h2><p>{authMode==='signup'?'Create a demo profile to personalize your space.':'Sign in to your demo learning space.'}</p><form onSubmit={submitAuth}>{authMode==='signup' && <label className="form-field">Your name<input name="name" placeholder="e.g. Suhana" required/></label>}<label className="form-field">Email address<input name="email" type="email" placeholder="you@example.com" required/></label><button className="auth-submit" type="submit">{authMode==='signup'?'Create account':'Continue'} <ChevronRight size={16}/></button></form><div className="auth-switch">{authMode==='signup'?'Already have an account?':'New here?'} <button onClick={()=>setAuthMode(authMode==='signup'?'signin':'signup')}>{authMode==='signup'?'Sign in':'Create an account'}</button></div><small className="demo-note">Demo only — no password or server account is created.</small></div></div>}
  </div>
}

export default App
