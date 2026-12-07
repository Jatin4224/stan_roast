import { useCallback, useEffect, useRef, useState } from 'react'

const SOUND = '/media/teri-mae-ki.mp3'
const ZIP_ROAST = '/downloads/youtube-roast-factcheck.zip'
const ZIP_REEL = '/downloads/roast-reel-maker.zip'

/* Plays "Teri Mae Ki" on every click anywhere on the page (can be muted). */
function useClickSound() {
  const [on, setOn] = useState(() => {
    try { return localStorage.getItem('roast-sound') !== 'off' } catch { return true }
  })
  const onRef = useRef(on)
  const play = useCallback(() => {
    try {
      const a = new Audio(SOUND)
      a.volume = 0.9
      a.play().catch(() => {})
    } catch { /* audio not available */ }
  }, [])

  useEffect(() => {
    onRef.current = on
    try { localStorage.setItem('roast-sound', on ? 'on' : 'off') } catch { /* ignore */ }
  }, [on])

  useEffect(() => {
    const handler = (e) => {
      if (e.target.closest && e.target.closest('[data-sound-toggle]')) return
      if (onRef.current) play()
    }
    document.addEventListener('click', handler)
    return () => document.removeEventListener('click', handler)
  }, [play])

  const toggle = () => {
    const next = !on
    setOn(next)
    if (next) play()
  }
  return { on, toggle }
}

function Logo() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
      <circle cx="18" cy="18" r="16" fill="#ff2d55" stroke="#ffe600" strokeWidth="3" />
      <path d="M18 8v12" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <circle cx="18" cy="26" r="2.4" fill="#fff" />
    </svg>
  )
}

function Header({ sound }) {
  return (
    <header className="nav">
      <div className="wrap nav-row">
        <a href="#top" className="brand"><Logo /><span>ROAST MODE</span></a>
        <nav aria-label="Main" className="nav-links">
          <a href="#demo">See it</a>
          <a href="#reel">The reel</a>
          <a href="#how">How it works</a>
          <button type="button" className="sound-btn" data-sound-toggle aria-pressed={sound.on} onClick={sound.toggle}>
            Sound: {sound.on ? 'ON' : 'OFF'}
          </button>
          <a href="#get" className="nav-cta">Get the skills</a>
        </nav>
      </div>
    </header>
  )
}

function Clouds() {
  return (
    <svg aria-hidden="true" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMax slice" className="sky">
      <defs>
        <radialGradient id="cl" cx="50%" cy="35%" r="65%"><stop offset="0" stopColor="#ffffff" /><stop offset=".7" stopColor="#f4f8ff" /><stop offset="1" stopColor="#d9e6f7" /></radialGradient>
        <linearGradient id="h1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8cc46a" /><stop offset="1" stopColor="#5e9a48" /></linearGradient>
        <linearGradient id="h2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a9d47f" /><stop offset="1" stopColor="#7db35e" /></linearGradient>
      </defs>
      <g fill="url(#cl)" opacity=".95">
        <ellipse cx="180" cy="150" rx="120" ry="52" /><ellipse cx="250" cy="118" rx="80" ry="62" /><ellipse cx="120" cy="128" rx="62" ry="44" /><ellipse cx="320" cy="150" rx="70" ry="40" />
        <ellipse cx="1180" cy="110" rx="150" ry="58" /><ellipse cx="1260" cy="74" rx="96" ry="72" /><ellipse cx="1110" cy="86" rx="72" ry="52" /><ellipse cx="1350" cy="118" rx="80" ry="44" />
        <ellipse cx="720" cy="60" rx="110" ry="34" /><ellipse cx="780" cy="40" rx="62" ry="40" />
      </g>
      <path d="M0 640 Q240 560 520 610 T1040 600 T1440 580 L1440 800 L0 800Z" fill="url(#h2)" />
      <path d="M0 700 Q300 640 640 690 T1440 670 L1440 800 L0 800Z" fill="url(#h1)" />
    </svg>
  )
}

function Hero() {
  return (
    <section id="top" className="hero">
      <Clouds />
      <div className="wrap hero-row">
        <div className="hero-copy">
          <p className="tag tilt">Free Claude skills for YouTube</p>
          <h1>TERI MAE KI…<span>FACT CHECK!</span></h1>
          <p className="lead">YouTuber says something sus? Video pauses, Stan drops in, real facts get typed.</p>
          <div className="btn-row">
            <a href="#get" className="btn btn-yellow">Download the skills, free</a>
            <a href="#demo" className="btn btn-ghost">Watch it roast</a>
          </div>
          <p className="fine">Runs in Claude in Chrome. Nothing to install.</p>
        </div>
        <div className="hero-media">
          <div className="player">
            <video
              src="/media/roast-clickbait.mp4"
              poster="/media/poster-clickbait.jpg"
              autoPlay muted loop playsInline controls
              aria-label="Screen recording: Roast Mode pauses a YouTube video titled We analysed 100+ companies, plays the meme intro, and the character types: there is zero company analysis in this video. Clickbait title."
            />
          </div>
          <p className="pill-note">Real recording. Tap the video for sound.</p>
          <div className="sticker wob">TERI MAE KI!</div>
        </div>
      </div>
    </section>
  )
}

function Ticker() {
  const t = 'CLICKBAIT CAUGHT ✶ OLD STATS EXPOSED ✶ "GUARANTEED" PROMISES ✶ SALES FUNNELS SPOTTED ✶ '
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track"><span>{t}{t}</span><span>{t}{t}</span></div>
    </div>
  )
}

const STEPS = [
  { img: '/media/still-intro.jpg', alt: 'The video pauses and the Teri Mae Ki meme clip pops up while the character slides in', n: '1 · PAUSE', text: 'Sus claim. Video stops.', color: 'red' },
  { img: '/media/poster-clickbait.jpg', alt: "Speech bubble: Analysed 100+ companies?! There's zero company analysis in this video. Clickbait title!", n: '2 · ROAST', text: 'Stan types the real fact.', color: 'red' },
  { img: '/media/poster-true.jpg', alt: 'Speech bubble: OK, this one is true. AI does hallucinate. Always double-check facts.', n: '3 · FAIR', text: 'True claims get credit.', color: 'green' },
]

const CLIPS = [
  { src: '/media/roast-old-stat.mp4', poster: '/media/poster-old-stat.jpg', badge: 'OLD STAT', color: 'red', text: '"15 lakh vs 2.5 lakh" is a 6-year-old estimate.', label: 'Recording: 15 lakh vs 2.5 lakh gets flagged as an old stat.' },
  { src: '/media/roast-true.mp4', poster: '/media/poster-true.jpg', badge: 'TRUE', color: 'green', text: '"AI hallucinates"? Correct. Stan agrees.', label: 'Recording: AI hallucinates gets marked true.' },
]

function Demo() {
  return (
    <section id="demo" className="sec dark">
      <div className="wrap">
        <p className="tag tilt outline">Real roast</p>
        <h2>SEE STAN <span className="yellow">IN ACTION</span></h2>
        <p className="sub light">Recorded live on a real YouTube video.</p>
        <div className="steps">
          {STEPS.map((s) => (
            <div className="step" key={s.n}>
              <img src={s.img} alt={s.alt} loading="lazy" />
              <div className="step-body">
                <p className={`step-n ${s.color}`}>{s.n}</p>
                <p>{s.text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="clips">
          {CLIPS.map((c) => (
            <figure className={`clip shadow-${c.color}`} key={c.src}>
              <video src={c.src} poster={c.poster} muted loop playsInline controls preload="none" aria-label={c.label} />
              <figcaption>
                <span className={`badge ${c.color}`}>{c.badge}</span>
                <p>{c.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function How() {
  return (
    <section id="how" className="sec cream dots-dark">
      <div className="wrap">
        <h2>3 STEPS.</h2>
        <p className="sub">No extension. Just one command.</p>
        <div className="how">
          <div className="how-card"><p className="num red">01</p><h3>Download the skills</h3><p>Grab both ZIPs below.</p></div>
          <div className="how-card yellow-card tilt-1"><p className="num">02</p><h3>Add them to Claude</h3><p>Customize › Skills › Upload a skill.</p></div>
          <div className="how-card"><p className="num red">03</p><h3>Type the command</h3><p>On any YouTube video, type <code>/youtube-roast-factcheck</code> in the Claude side panel.</p></div>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="get" className="sec dark border-top">
      <div className="wrap">
        <h2>TWO SKILLS. <span className="yellow">ONE STAN.</span></h2>
        <p className="sub light">Free. Runs on your own Claude.</p>
        <div className="skills">
          <div className="skill">
            <p className="chip red-bg">Skill 1 · the roast</p>
            <h3>/youtube-roast-factcheck</h3>
            <p>Checks every claim on the web and pauses the video to roast it.</p>
            <a href={ZIP_ROAST} download className="btn btn-yellow small">Download ZIP</a>
          </div>
          <div className="skill">
            <p className="chip dark-bg">Skill 2 · the reel</p>
            <h3>/roast-reel-maker</h3>
            <p>Cuts the roast moments into a vertical reel for Reels and Shorts.</p>
            <a href={ZIP_REEL} download className="btn btn-yellow small">Download ZIP</a>
          </div>
        </div>
      </div>
    </section>
  )
}

function ReelShowcase() {
  return (
    <section id="reel" className="sec cream dots-dark">
      <div className="wrap reel-row">
        <div className="phone">
          <video
            src="/media/sample-reel.mp4"
            poster="/media/sample-reel-poster.jpg"
            muted loop playsInline controls preload="none"
            aria-label="Sample vertical reel made by roast-reel-maker: a Roast Time title card, then the original video on top while the cartoon roaster types each fact-check below, starting with 70/30 rule, again?"
          />
        </div>
        <div className="reel-copy">
          <p className="tag tilt">Made by /roast-reel-maker</p>
          <h2>THE REEL IT <span className="red-text">MAKES</span></h2>
          <p className="sub">One command after a roast. Out comes a vertical reel, ready for Reels and Shorts.</p>
          <ul className="reel-points">
            <li><span className="dot" aria-hidden="true" />Only the roast moments, cut and joined</li>
            <li><span className="dot" aria-hidden="true" />Original clip on top, roast bubble below</li>
            <li><span className="dot" aria-hidden="true" />1080×1920 MP4 with sound</li>
          </ul>
          <a href={ZIP_REEL} download className="btn btn-yellow">Get the reel skill</a>
        </div>
      </div>
    </section>
  )
}

function Cta() {
  return (
    <section className="cta">
      <div className="wrap narrow">
        <p className="cta-sticker wob">TERI MAE KI!</p>
        <h2>STOP GETTING SCAMMED BY THUMBNAILS.</h2>
        <p className="sub center">Let Stan watch YouTube with you.</p>
        <div className="btn-row center">
          <a href={ZIP_ROAST} download className="btn btn-red">Get the roast skill</a>
          <a href={ZIP_REEL} download className="btn btn-white">Get the reel skill</a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-row">
        <p><span className="bungee white">ROAST MODE</span>, made with Claude. Not affiliated with YouTube or Anthropic.</p>
      </div>
    </footer>
  )
}

export default function App() {
  const sound = useClickSound()
  return (
    <div className="page">
      <Header sound={sound} />
      <main>
        <Hero />
        <Ticker />
        <Demo />
        <How />
        <Skills />
        <ReelShowcase />
        <Cta />
      </main>
      <Footer />
    </div>
  )
}
