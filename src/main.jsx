import React, { createContext, useContext, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, NavLink, useNavigate, useLocation } from 'react-router-dom'
import { MOODS, ACTIVITIES, INTENTS, PERSONALITIES, GENRES, recommend, explain, strategy, parseRequest } from './engine.js'
import './styles.css'

const Ctx = createContext(null)
const useAura = () => useContext(Ctx)
const BLANK = { moods: [], activity: undefined, energy: 50, exploration: 50, intents: [], personality: [], genres: [], avoid: [] }
const NOFB = { liked: [], skipped: [], saved: [] }

// Persist context + feedback so the learning loop survives a refresh.
const load = (k, d) => { try { return { ...d, ...JSON.parse(localStorage.getItem(k)) } } catch { return d } }
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} }

function Provider({ children }) {
  const [ctx, setCtx] = useState(() => load('aura.ctx', BLANK))
  const [feedback, setFeedback] = useState(() => load('aura.feedback', NOFB))
  useEffect(() => save('aura.ctx', ctx), [ctx])
  useEffect(() => save('aura.feedback', feedback), [feedback])
  const set = patch => setCtx(c => ({ ...c, ...patch }))
  return <Ctx.Provider value={{ ctx, set, setCtx, feedback, setFeedback }}>{children}</Ctx.Provider>
}

const toggle = (list, v, max = Infinity) => list.includes(v) ? list.filter(x => x !== v) : list.length < max ? [...list, v] : list
const spotifySearch = q => `https://open.spotify.com/search/${encodeURIComponent(q)}`

const ICONS = { Studying: '📖', 'Working Out': '🏋️', Driving: '🚗', Cooking: '🍳', Walking: '👟', Sleeping: '🌙', Working: '💻', Meditating: '✨', Commuting: '🚇' }

function Section({ title, count, onClear, children }) {
  return <><h3><span>{title}</span>{count !== undefined ? <span>{count}</span> : onClear && <button className="link" onClick={onClear}>Clear</button>}</h3>{children}</>
}

function Chips({ items, selected, onToggle }) {
  return <div className="chips">{items.map(i =>
    <button key={i} className={'chip' + (selected.includes(i) ? ' on' : '')} aria-pressed={selected.includes(i)} onClick={() => onToggle(i)}>{i}</button>)}</div>
}

function Slider({ label, value, onChange, lo, hi }) {
  return <label className="slider"><div className="row"><span>{label}</span><b className="pct">{value}%</b></div>
    <input type="range" min="0" max="100" value={value} onChange={e => onChange(+e.target.value)} style={{ '--v': value + '%' }} />
    <div className="row muted small"><span>{lo}</span><span>{hi}</span></div></label>
}

function MoodActivity() {
  const { ctx, set } = useAura()
  return <>
    <Section title="Mood" onClear={ctx.moods.length ? () => set({ moods: [] }) : null}>
      <Chips items={MOODS} selected={ctx.moods} onToggle={m => set({ moods: toggle(ctx.moods, m, 3) })} /></Section>
    <Section title="Activity" onClear={ctx.activity ? () => set({ activity: undefined }) : null}>
      <div className="grid3">{ACTIVITIES.map(a =>
        <button key={a} className={'tile' + (ctx.activity === a ? ' on' : '')} aria-pressed={ctx.activity === a} onClick={() => set({ activity: ctx.activity === a ? undefined : a })}>
          <span className="ico" aria-hidden>{ICONS[a]}</span>{a}</button>)}</div></Section>
  </>
}

function Sliders({ boxed }) {
  const { ctx, set } = useAura()
  return <div className={boxed ? 'card' : ''}>
    <Slider label="Energy Level" value={ctx.energy} onChange={energy => set({ energy })} lo="Low & chill" hi="High & intense" />
    <Slider label="Exploration Level" value={ctx.exploration} onChange={exploration => set({ exploration })} lo="Stay close" hi="Surprise me" />
  </div>
}

// Short "thinking" pause so the flow feels like the real AI version.
function useDiscover() {
  const nav = useNavigate()
  const [busy, setBusy] = useState(false)
  return [busy, () => { setBusy(true); setTimeout(() => nav('/results'), 900) }]
}

function Home() {
  const { ctx } = useAura()
  const nav = useNavigate()
  const [busy, go] = useDiscover()
  const h = new Date().getHours()
  const greet = h < 12 ? 'Good Morning' : h < 17 ? 'Good Afternoon' : 'Good Evening'
  const summary = [...ctx.moods, ctx.activity].filter(Boolean).join(' · ')
  return <section>
    <p className="greet">{greet} 👋</p>
    <h2>Ready to discover something new?</h2>
    {summary && <div className="pill-summary">{summary}</div>}
    <MoodActivity />
    <div className="gap" /><Sliders boxed />
    <button className="btn" disabled={busy} onClick={go}>{busy ? 'Discovering...' : 'Start Discovery'}</button>
    <button className="btn ghost" onClick={() => nav('/context')}>Fine-tune preferences</button>
  </section>
}

function Context() {
  const { ctx, set, setCtx, setFeedback } = useAura()
  const [busy, go] = useDiscover()
  const [artist, setArtist] = useState('')
  const addArtist = () => { const a = artist.trim(); if (a && !ctx.avoid.includes(a) && ctx.avoid.length < 10) set({ avoid: [...ctx.avoid, a] }); setArtist('') }
  const parts = [ctx.moods.length && `Mood: ${ctx.moods.join(', ')}`, ctx.activity && `Activity: ${ctx.activity}`, ctx.intents.length && `Intent: ${ctx.intents.join(', ')}`, ctx.genres.length && `Genres: ${ctx.genres.join(', ')}`].filter(Boolean)
  return <section>
    <h2>Preferences</h2><p className="muted">Fine-tune what Aura discovers for you.</p>
    <div className="card summary">{parts.length
      ? <><small>YOUR CONTEXT</small>{parts.map(p => <div key={p}>{p}</div>)}<div>Energy {ctx.energy}% · Exploration {ctx.exploration}%</div></>
      : <p className="muted center small">Start selecting preferences below to build your context.</p>}</div>
    <MoodActivity />
    <div className="gap" /><Sliders />
    <Section title="Discovery Intent" count={`${ctx.intents.length}/5`}>
      <Chips items={INTENTS} selected={ctx.intents} onToggle={i => set({ intents: toggle(ctx.intents, i, 5) })} /></Section>
    <Section title="Personality" count={`${ctx.personality.length}/5`}>
      <Chips items={PERSONALITIES} selected={ctx.personality} onToggle={p => set({ personality: toggle(ctx.personality, p, 5) })} /></Section>
    <Section title="Preferred Genres" count={`${ctx.genres.length}/5`}>
      <Chips items={GENRES} selected={ctx.genres} onToggle={g => set({ genres: toggle(ctx.genres, g, 5) })} /></Section>
    <Section title="Artists to Avoid" count={`${ctx.avoid.length}/10`}>
      <form className="composer" onSubmit={e => { e.preventDefault(); addArtist() }}>
        <input className="input" aria-label="Artist to avoid" placeholder="Type artist name and press Enter..." value={artist} onChange={e => setArtist(e.target.value)} />
        <button className="add" disabled={!artist.trim()}>Add</button></form>
      {ctx.avoid.length > 0 && <div className="chips" style={{ marginTop: 8 }}>{ctx.avoid.map(a =>
        <button key={a} className="chip" aria-label={`Remove ${a}`} onClick={() => set({ avoid: ctx.avoid.filter(x => x !== a) })}>{a} ✕</button>)}</div>}
    </Section>
    <button className="btn" disabled={busy} onClick={go}>{busy ? 'Discovering...' : 'Start Discovery'}</button>
    <button className="link center" onClick={() => { setCtx(BLANK); setFeedback(NOFB) }}>Reset all preferences</button>
  </section>
}

function effective(ctx) {
  // intents and personality nudge the raw sliders
  const c = { ...ctx, avoid: ctx.avoid.join(',') }
  if (ctx.intents.includes('Hidden gems') || ctx.intents.includes('New genres') || ctx.personality.includes('Adventurous')) c.exploration = Math.max(c.exploration, 75)
  if (ctx.intents.includes('Energize me') || ctx.intents.includes('Party vibes')) c.energy = Math.max(c.energy, 75)
  if (ctx.intents.includes('Wind down') || ctx.intents.includes('Focus') || ctx.intents.includes('Background')) c.energy = Math.min(c.energy, 35)
  return c
}

const PLAYLISTS = { indie: 'Midnight Indie', 'lo-fi': 'Lo-Fi Focus', ambient: 'Ambient Drift', electronic: 'Electric Dreams', soul: 'Soul Sessions', folk: 'Quiet Folk', 'hip-hop': 'Bars & Beats', jazz: 'Late Jazz', pop: 'Pop Rising', classical: 'Modern Classical', 'alt-rock': 'Alt Explorations', dance: 'Dancefloor Finds', metal: 'Heavy Hours', 'r-n-b': 'R&B Nights' }

function Results() {
  const { ctx, feedback, setFeedback } = useAura()
  const nav = useNavigate()
  const c = effective(ctx)
  const r = recommend(c, feedback)
  const act = (k, title) => setFeedback(f => ({ ...f, [k]: toggle(f[k], title) }))
  const artists = [...new Map(r.tracks.map(t => [t.artist, t])).values()].slice(0, 4)
  return <section>
    <h2><span className="dot" />Your Discovery</h2>
    <p className="muted">{explain(c, r)}</p>
    <div className="card"><small className="label">STRATEGY</small><p className="small" style={{ margin: '6px 0 0' }}>{strategy(c)}</p></div>
    <h3>Discovery Metrics</h3>
    <div className="metrics">{[['Novelty', r.metrics.novelty, '#b48cff'], ['Diversity', r.metrics.diversity, '#4ea8ff'], ['Energy', r.metrics.energy, '#1db954']].map(([k, v, col]) =>
      <div key={k} className="card"><small>{k.toUpperCase()}</small><b style={{ color: col }}>{v}<span className="small">%</span></b><div className="bar"><i style={{ width: v + '%', background: col }} /></div></div>)}</div>
    <h3>Genre Seeds</h3><div className="chips">{r.seeds.map(s => <span key={s} className="chip">{s}</span>)}</div>
    <h3 className="plain"><span>Recommended Tracks</span><span className="badge">{r.tracks.length} tracks</span></h3>
    {r.tracks.length === 0 && <p className="muted">No matches. Try loosening your filters.</p>}
    <ol className="tracks">{r.tracks.map((t, i) => <li key={t.title} className="card track">
      <div className="art"><span className="n">{i + 1}</span>♪</div>
      <div className="grow"><b>{t.title}</b><div className="muted small">{t.artist}</div>
        <div className="why">{t.why}</div>
        <span className="tag">{t.genre}</span> <span className={'tag ' + t.tag.toLowerCase()}>{t.tag}</span></div>
      <div className="acts">
        <a className="sp" target="_blank" rel="noreferrer" href={spotifySearch(t.title + ' ' + t.artist)}>↗ Spotify</a>
        <div className="row-icons">
          <button className={'icon' + (feedback.liked.includes(t.title) ? ' on' : '')} aria-label={`Like ${t.title}`} onClick={() => act('liked', t.title)}>♥</button>
          <button className={'icon' + (feedback.saved.includes(t.title) ? ' on' : '')} aria-label={`Save ${t.title}`} onClick={() => act('saved', t.title)}>＋</button>
          <button className="icon" aria-label={`Skip ${t.title}`} onClick={() => act('skipped', t.title)}>✕</button></div>
      </div></li>)}</ol>
    <h3 className="plain"><span>Artists to Explore</span></h3>
    <div className="hscroll">{artists.map(a => <a key={a.artist} className="card artist" target="_blank" rel="noreferrer" href={spotifySearch(a.artist)}>
      <div className="avatar">{a.artist[0]}</div><b>{a.artist}</b><span className="tag">{a.genre}</span></a>)}</div>
    <h3 className="plain"><span>Curated for You</span></h3>
    <div className="playlists">{r.seeds.slice(0, 3).map(g => <div key={g} className="card pl">
      <div><b>{PLAYLISTS[g] || `${g} Discoveries`}</b><div className="muted small">Fresh {g} picks for your {(ctx.moods[0] || 'current').toLowerCase()} mood</div></div>
      <a className="sp" target="_blank" rel="noreferrer" href={spotifySearch(g + ' playlist')}>Open in Spotify</a></div>)}</div>
    <div className="two"><button className="btn" onClick={() => nav('/feedback')}>Rate Discovery</button>
      <button className="btn ghost" onClick={() => nav('/context')}>Refine Context</button></div>
  </section>
}

const SUGGESTIONS = ['Something chill for studying', 'High energy workout music', "I'm feeling nostalgic", 'Surprise me with something new', 'Late night driving vibes']
const Speech = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition)

function Conversation() {
  const { ctx, set } = useAura()
  const nav = useNavigate()
  const [msgs, setMsgs] = useState([])
  const [text, setText] = useState('')
  const [listening, setListening] = useState(false)
  const end = useRef(null)
  useEffect(() => { if (msgs.length) end.current?.scrollIntoView({ behavior: 'smooth' }) }, [msgs])
  const send = q => {
    q = q.trim(); if (!q) return
    const p = parseRequest(q)
    if (/surprise|new/i.test(q)) p.exploration = 85
    if (/late night|night/i.test(q)) p.moods.push('Dreamy')
    const next = { ...ctx, moods: p.moods.length ? p.moods.slice(0, 3) : ctx.moods, activity: p.activity ?? ctx.activity, energy: p.energy ?? ctx.energy, exploration: p.exploration ?? ctx.exploration, genres: p.genres.length ? p.genres : ctx.genres }
    set(next)
    const r = recommend(effective(next))
    setMsgs(m => [...m, { from: 'me', text: q }, { from: 'aura', text: explain(next, r), tracks: r.tracks.slice(0, 4) }])
    setText('')
  }
  const mic = () => {
    if (!Speech) return setMsgs(m => [...m, { from: 'aura', text: "Voice input isn't supported in this browser. Try Chrome, or type your request." }])
    const rec = new Speech(); rec.lang = 'en-US'
    rec.onresult = e => send(e.results[0][0].transcript)
    rec.onend = () => setListening(false)
    setListening(true); rec.start()
  }
  return <section className="chat">
    {msgs.length === 0 && <div className="voice-intro"><div className="mic-sm">🎙</div><b>Voice Discovery</b><p className="muted small">Tap the mic and tell Aura what you're in the mood for. Or type below.</p></div>}
    <div className="msgs">{msgs.map((m, i) => <div key={i} className={'msg ' + m.from}>
      {m.from === 'aura' && <small>AURA</small>}<p>{m.text}</p>
      {m.tracks && <ul>{m.tracks.map(t => <li key={t.title}>{t.title} <span className="muted">· {t.artist}</span></li>)}</ul>}
      {m.tracks && <button className="link" onClick={() => nav('/results')}>See full discovery →</button>}
    </div>)}<div ref={end} /></div>
    <button className={'mic' + (listening ? ' live' : '')} aria-label={listening ? 'Listening' : 'Speak your request'} onClick={mic}>🎙</button>
    <form className="composer" onSubmit={e => { e.preventDefault(); send(text) }}>
      <input className="input round" aria-label="Your request" placeholder="Or type your request..." value={text} onChange={e => setText(e.target.value)} />
      <button className="send" aria-label="Send">➤</button>
    </form>
    <div className="hscroll sugg">{SUGGESTIONS.map(s => <button key={s} className="chip" onClick={() => send(s)}>{s}</button>)}</div>
  </section>
}

function Feedback() {
  const { ctx, set, feedback } = useAura()
  const nav = useNavigate()
  const go = patch => { set(patch); nav('/results') }
  return <section className="center-col">
    <div className="gap" /><h2>Discovery Feedback</h2><p className="muted">Help Aura refine your next discovery session.</p>
    <p className="small muted">{feedback.liked.length} liked · {feedback.saved.length} saved · {feedback.skipped.length} skipped</p>
    <button className="option" onClick={() => go({ exploration: Math.max(0, ctx.exploration - 15) })}>More like this</button>
    <button className="option" onClick={() => go({ exploration: Math.min(100, ctx.exploration + 25) })}>More adventurous</button>
    <button className="option" onClick={() => go({ exploration: Math.min(100, ctx.exploration + 15), genres: [] })}>Less similar</button>
    <button className="option" onClick={() => nav('/')}>Change my mood</button>
    <button className="btn" onClick={() => nav('/results')}>Discover again</button>
  </section>
}

const TABS = [['/', 'Home', '⌂'], ['/context', 'Context', '☰'], ['/conversation', 'Discover', '⌕'], ['/results', 'Library', '▥']]

function App() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return <div className="app">
    <header><span className="logo" aria-hidden>
      <svg viewBox="0 0 24 24" width="30" height="30"><circle cx="12" cy="12" r="12" fill="#1db954" /><path d="M6 9.5c4-1.2 8.5-.8 12 1.2M6.7 12.6c3.3-.9 7-.6 9.9 1M7.4 15.5c2.6-.6 5.4-.4 7.7.8" stroke="#000" strokeWidth="1.6" fill="none" strokeLinecap="round" /></svg></span>
      <div className="grow"><h1>Spotify Aura</h1><small>AI-Powered Contextual Music Discovery Companion</small></div>
      <span className="profile" aria-label="Profile">👤</span></header>
    <main><Routes>
      <Route path="/" element={<Home />} /><Route path="/context" element={<Context />} />
      <Route path="/conversation" element={<Conversation />} /><Route path="/results" element={<Results />} />
      <Route path="/feedback" element={<Feedback />} /><Route path="*" element={<Home />} />
    </Routes></main>
    <nav className="tabs">{TABS.map(([to, l, ic]) => <NavLink key={to} to={to} end><span aria-hidden>{ic}</span>{l}</NavLink>)}</nav>
  </div>
}

createRoot(document.getElementById('root')).render(<BrowserRouter><Provider><App /></Provider></BrowserRouter>)
