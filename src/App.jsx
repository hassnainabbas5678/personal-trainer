import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import Lenis from 'lenis';
import { ArrowDownRight, ArrowUpRight, Check, ChevronDown, Menu, Minus, Plus, X } from 'lucide-react';

const photos = {
  hero: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1500&q=88',
  coach: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=85',
  result: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1300&q=85',
};

const programs = [
  { no: '01', title: 'Private coaching', meta: 'IN PERSON / 1:1', copy: 'A hands-on training practice for people who want every set, progression, and recovery decision considered.', details: ['Movement assessment', 'Personal training sessions', 'Weekly recovery review'] },
  { no: '02', title: 'Online performance', meta: 'REMOTE / ACCOUNTABLE', copy: 'A precise remote system for ambitious people who need structure that travels with their actual life.', details: ['Custom training blocks', 'Video form feedback', 'Weekly coach check-ins'] },
  { no: '03', title: 'Body recomposition', meta: '12-WEEK FOCUS', copy: 'Build strength, create visible shape, and make nutrition feel like part of your performance—not punishment.', details: ['Strength-led programming', 'Nutrition guardrails', 'Progress tracking'] },
];

const stories = [
  { quote: 'I stopped chasing workouts and started building a body I could rely on.', name: 'Nadia K.', detail: '12 weeks · strength & recomposition' },
  { quote: 'The plan was demanding, but never random. That changed everything.', name: 'Daniel R.', detail: 'Online performance coaching' },
  { quote: 'I trained harder before. I had never trained with this much intent.', name: 'Leila S.', detail: 'Private coaching' },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 90, damping: 25, restDelta: 0.001 });

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    let frame;
    const loop = (time) => { lenis.raf(time); frame = requestAnimationFrame(loop); };
    frame = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(frame); lenis.destroy(); };
  }, []);

  return <div className="site-shell">
    <motion.div className="reading-line" style={{ scaleX }} />
    <Header open={menuOpen} setOpen={setMenuOpen} />
    <main>
      <Hero />
      <Manifesto />
      <Programs />
      <Method />
      <Results />
      <Stories />
      <Apply />
    </main>
  </div>;
}

function Header({ open, setOpen }) {
  const links = [['Method', '#method'], ['Programs', '#programs'], ['Results', '#results'], ['Apply', '#apply']];
  return <header className="topbar">
    <a className="wordmark" href="#top" aria-label="Forge Lab home"><span>FORGE</span><i>LAB</i></a>
    <p className="topbar-note">Personal training<br />with intent</p>
    <nav className="desktop-nav" aria-label="Main navigation">{links.map(([label, href], i) => <a key={href} href={href}><em>0{i + 1}</em>{label}</a>)}</nav>
    <a className="header-apply" href="#apply">Begin <ArrowDownRight size={16} /></a>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
    <AnimatePresence>{open && <motion.nav className="mobile-nav" initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: .45, ease: [0.76, 0, 0.24, 1] }}>
      {links.map(([label, href], i) => <a onClick={() => setOpen(false)} key={href} href={href}><em>0{i + 1}</em>{label}</a>)}
    </motion.nav>}</AnimatePresence>
  </header>;
}

function Hero() {
  const [level, setLevel] = useState(1);
  return <section id="top" className="hero">
    <div className="hero-side-label">EST. 2017 — PERFORMANCE PRACTICE</div>
    <div className="hero-copy reveal-in">
      <p className="kicker">PRIVATE COACHING / ONLINE TRAINING</p>
      <h1>MAKE<br /><span>THE WORK</span><br />COUNT.</h1>
      <p className="hero-intro">Strength coaching for people who are done collecting advice and ready to train with a clear, durable plan.</p>
      <a className="ink-button" href="#apply">Apply for coaching <ArrowDownRight /></a>
    </div>
    <div className="hero-image-wrap">
      <img src={photos.hero} alt="Athlete lifting a barbell in a training studio" className="hero-image" />
      <div className="image-index"><span>01</span><span>06</span></div>
      <div className="hero-meter" aria-label="Choose your training intensity">
        <p>YOUR NEXT REP</p>
        <div className="meter-controls">{[1, 2, 3, 4, 5].map(n => <button key={n} onClick={() => setLevel(n)} aria-label={`Set level ${n}`} className={n <= level ? 'active' : ''}>{String(n).padStart(2, '0')}</button>)}</div>
        <span>{['START', 'BUILD', 'COMMIT', 'PUSH', 'PERFORM'][level - 1]}</span>
      </div>
    </div>
    <div className="hero-bottom"><span>SCROLL TO ENTER</span><ArrowDownRight size={19} /><p>Not a gym plan. A training<br />practice built around you.</p></div>
  </section>;
}

function Manifesto() {
  return <section className="manifesto"><div className="section-mark">/ 01</div><p className="kicker">THE FORGE STANDARD</p><h2>YOUR BODY<br />IS NOT A <i>PROJECT.</i><br />IT'S YOUR <span>PRACTICE.</span></h2><div className="manifesto-foot"><p>No hacks. No theatrics. Just a smarter relationship with effort, built one honest training block at a time.</p><a href="#method" className="text-link">How we work <ArrowUpRight /></a></div></section>;
}

function Programs() {
  const [active, setActive] = useState(0);
  return <section id="programs" className="programs section-pad"><div className="section-head"><p className="kicker">WAYS TO TRAIN</p><p>Designed around your starting point,<br />not someone else's timeline.</p></div><div className="program-list">
    {programs.map((program, i) => <article key={program.no} className={`program-row ${active === i ? 'is-active' : ''}`}>
      <button onClick={() => setActive(active === i ? -1 : i)} aria-expanded={active === i}><span className="program-no">{program.no}</span><span className="program-title">{program.title}</span><span className="program-meta">{program.meta}</span>{active === i ? <Minus /> : <Plus />}</button>
      <AnimatePresence>{active === i && <motion.div className="program-detail" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}><p>{program.copy}</p><ul>{program.details.map(item => <li key={item}><Check size={15} />{item}</li>)}</ul><a href="#apply">Explore this path <ArrowDownRight size={18} /></a></motion.div>}</AnimatePresence>
    </article>)}
  </div></section>;
}

function Method() {
  return <section id="method" className="method"><div className="method-image"><img src={photos.coach} alt="Personal trainer in a professional gym" /><p>COACHING IS<br />A CONVERSATION<br />WITH ACTION.</p></div><div className="method-copy"><p className="kicker">THE METHOD / 02</p><h2>TRAINING THAT<br />MEETS YOU <i>WHERE<br />LIFE IS.</i></h2><div className="method-notes"><div><span>01</span><p>Assess</p><small>Movement, schedule, history, capacity.</small></div><div><span>02</span><p>Build</p><small>Progressions that make the next rep possible.</small></div><div><span>03</span><p>Adapt</p><small>Feedback that keeps the work working.</small></div></div></div></section>;
}

function Results() {
  const drag = useRef(null); const [split, setSplit] = useState(52);
  const move = (e) => { if (!drag.current) return; const r = drag.current.getBoundingClientRect(); setSplit(Math.max(8, Math.min(92, ((e.clientX - r.left) / r.width) * 100))); };
  return <section id="results" className="results section-pad"><div className="section-head"><p className="kicker">REAL WORK, REAL CHANGE</p><p>Results look different on everyone.<br />The confidence rarely does.</p></div><div className="results-grid"><div className="result-copy"><span className="section-mark">/ 03</span><h2>MEASURE THE<br /><i>RIGHT</i> THINGS.</h2><p>We use the scale when it helps. We also look at strength, energy, movement, habits, and the way you show up when the plan gets hard.</p><dl><div><dt>12</dt><dd>WEEKS OF INTENT</dd></div><div><dt>1:1</dt><dd>COACHING RELATIONSHIP</dd></div></dl></div><div className="compare" ref={drag} onPointerMove={move} onPointerUp={() => drag.current?.releasePointerCapture?.()}>
      <img src={photos.result} alt="Client performing a strength training exercise" /><div className="compare-tint" style={{ width: `${split}%` }}><img src={photos.hero} alt="" /></div><span className="compare-label left">START</span><span className="compare-label right">BUILD</span><button className="compare-handle" style={{ left: `${split}%` }} onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); }} aria-label="Drag to compare"><span /><span /></button>
    </div></div></section>;
}

function Stories() {
  const [current, setCurrent] = useState(0); const story = stories[current];
  return <section className="stories"><p className="kicker">IN THEIR WORDS</p><div className="quote-mark">“</div><AnimatePresence mode="wait"><motion.figure key={current} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }}><blockquote>{story.quote}</blockquote><figcaption><b>{story.name}</b><span>{story.detail}</span></figcaption></motion.figure></AnimatePresence><div className="story-nav">{stories.map((_, i) => <button key={i} onClick={() => setCurrent(i)} className={i === current ? 'active' : ''}>0{i + 1}</button>)}</div></section>;
}

function Apply() {
  const [sent, setSent] = useState(false);
  return <footer id="apply" className="apply"><div><p className="kicker">THE FIRST CONVERSATION</p><h2>READY FOR<br /><span>BETTER WORK?</span></h2><p className="apply-copy">Tell us a little about your goal. We’ll reply with the right next step—not a generic sales pitch.</p><a href="mailto:coach@forgelab.fit" className="contact-email">coach@forgelab.fit <ArrowUpRight /></a></div><form onSubmit={(e) => { e.preventDefault(); setSent(true); }} aria-label="Coaching application">{sent ? <div className="form-success"><Check size={34} /><h3>Received.</h3><p>We’ll be in touch shortly.</p></div> : <><label>Name<input required name="name" autoComplete="name" /></label><label>Email<input required name="email" type="email" autoComplete="email" /></label><label>What are you working toward?<textarea required name="goal" rows="4" /></label><button className="form-submit">Send application <ArrowDownRight /></button></>}</form><div className="footerline"><span>FORGE LAB © 2026</span><span>STRENGTH / MOVEMENT / DISCIPLINE</span><a href="#top">BACK TO TOP ↑</a></div></footer>;
}

export default App;
