import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  ArrowUp,
  Check,
  ChevronDown,
  Dumbbell,
  Flame,
  HeartPulse,
  Mail,
  Menu,
  MoveRight,
  Play,
  ShieldCheck,
  Sparkles,
  Star,
  X,
  Zap,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const trainerImage =
  'https://images.unsplash.com/photo-1571019613914-85f342c6a11e?auto=format&fit=crop&w=1200&q=85';

const transformations = [
  {
    name: 'Maya',
    result: '-18 lb / stronger lifts',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Arman',
    result: '+24% power output',
    image: 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Sofia',
    result: '12-week recomposition',
    image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'Noah',
    result: 'Marathon-ready engine',
    image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=900&q=85',
  },
];

const services = [
  {
    icon: Dumbbell,
    title: 'Strength Architecture',
    copy: 'Progressive resistance blocks, movement audits, and measurable load targets built around your body.',
  },
  {
    icon: Flame,
    title: 'Body Recomposition',
    copy: 'Nutrition guardrails, metabolic conditioning, and weekly check-ins without crash-diet theatrics.',
  },
  {
    icon: HeartPulse,
    title: 'Performance Conditioning',
    copy: 'Hybrid endurance, mobility, recovery, and sport-specific energy systems for durable output.',
  },
];

const plans = [
  {
    name: 'Foundation',
    price: '$240',
    note: 'per month',
    features: ['Custom 4-week plan', 'Form review library', 'Weekly habit targets', 'Private dashboard'],
  },
  {
    name: 'Elite',
    price: '$520',
    note: 'per month',
    featured: true,
    features: ['2 live sessions weekly', 'Macro coaching', 'Recovery tracking', 'Priority messaging'],
  },
  {
    name: 'Athlete',
    price: '$880',
    note: 'per month',
    features: ['4 private sessions weekly', 'Mobility protocol', 'Performance testing', 'Concierge scheduling'],
  },
];

const faqs = [
  ['How fast will I see results?', 'Most clients feel better in two weeks and see visible changes by week six. The program is aggressive, but it is built to be sustainable.'],
  ['Do I need a gym membership?', 'No. Your plan can be built for a commercial gym, private studio, home equipment, or travel weeks.'],
  ['Is nutrition included?', 'Yes. Every plan includes practical nutrition structure, protein targets, meal timing, and weekly adjustments.'],
  ['Can beginners join?', 'Absolutely. The first block focuses on movement quality, confidence, and clean progression before intensity climbs.'],
];

const testimonials = [
  {
    quote: 'I stopped guessing. Every session had intent, the app kept me accountable, and my body finally matched the work I was putting in.',
    author: 'Nadia K.',
    role: 'Founder, 34',
  },
  {
    quote: 'The programming felt premium from day one. Sharp coaching, hard sessions, and recovery that actually kept me progressing.',
    author: 'Daniel R.',
    role: 'Product Lead, 41',
  },
  {
    quote: 'I came for fat loss and stayed for strength. The level of detail made training feel personal again.',
    author: 'Leila S.',
    role: 'Designer, 29',
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cursorHover, setCursorHover] = useState(false);
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const cursorX = useSpring(mouseX, { stiffness: 520, damping: 38 });
  const cursorY = useSpring(mouseY, { stiffness: 520, damping: 38 });

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    const onScroll = () => setScrolled(window.scrollY > 30);
    const onMove = (event) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
    };
    window.addEventListener('scroll', onScroll);
    window.addEventListener('mousemove', onMove);
    onScroll();

    gsap.utils.toArray('.reveal').forEach((element) => {
      gsap.fromTo(
        element,
        { y: 54, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 82%' },
        },
      );
    });

    gsap.to('.parallax-orbit', {
      yPercent: 26,
      ease: 'none',
      scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true },
    });

    return () => {
      lenis.destroy();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMove);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [mouseX, mouseY]);

  return (
    <div
      className="min-h-screen overflow-hidden bg-[#0A0A0A] text-white selection:bg-lime selection:text-black"
      onMouseOver={(event) => setCursorHover(Boolean(event.target.closest('[data-cursor]')))}
    >
      <ScrollProgress />
      <motion.div
        className={`pointer-events-none fixed left-0 top-0 z-[80] hidden h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border mix-blend-difference md:block ${
          cursorHover ? 'border-lime scale-150' : 'border-white/60'
        }`}
        style={{ x: cursorX, y: cursorY }}
      />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[81] hidden h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime md:block"
        style={{ x: cursorX, y: cursorY }}
      />
      <BackgroundField />
      <Navbar scrolled={scrolled} open={menuOpen} setOpen={setMenuOpen} />
      <main>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Testimonials />
        <Pricing />
        <BmiCalculator />
        <FAQ />
        <Contact />
      </main>
      <BackToTop />
    </div>
  );
}

function Navbar({ scrolled, open, setOpen }) {
  const links = ['About', 'Services', 'Results', 'Plans', 'Contact'];
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <nav
        className={`mx-auto flex w-[min(1120px,calc(100%-32px))] items-center justify-between rounded-full border px-4 transition-all duration-500 md:px-6 ${
          scrolled
            ? 'border-white/10 bg-black/55 py-2 shadow-[0_18px_80px_rgba(184,255,79,0.08)] backdrop-blur-2xl'
            : 'border-white/5 bg-white/[0.03] py-3 backdrop-blur-md'
        }`}
      >
        <a href="#hero" className="flex items-center gap-3" data-cursor>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-lime text-black">
            <Zap size={18} fill="currentColor" />
          </span>
          <span className="font-display text-lg uppercase tracking-[0.16em]">Forge Lab</span>
        </a>
        <div className="hidden items-center gap-8 text-sm text-white/68 md:flex">
          {links.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="nav-link" data-cursor>
              {link}
            </a>
          ))}
        </div>
        <a href="#contact" className="hidden md:block" data-cursor>
          <MagneticButton small>Book Audit</MagneticButton>
        </a>
        <button
          className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="mx-auto mt-3 grid w-[calc(100%-32px)] gap-1 rounded-[28px] border border-white/10 bg-black/85 p-3 backdrop-blur-xl md:hidden"
          >
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-white/74"
              >
                {link}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section id="hero" className="relative min-h-screen overflow-hidden px-4 pb-20 pt-32 md:pt-40">
      <div className="parallax-orbit absolute right-[-14rem] top-24 h-[32rem] w-[32rem] rounded-full border border-lime/15" />
      <div className="mx-auto grid w-[min(1120px,100%)] items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div initial="hidden" animate="show" variants={stagger} className="relative z-10">
          <motion.div variants={fadeUp} className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs uppercase tracking-[0.24em] text-white/70">
            <Sparkles size={15} className="text-lime" />
            Precision coaching for serious bodies
          </motion.div>
          <motion.h1 variants={fadeUp} className="hero-title display-heading font-display text-[clamp(4rem,13vw,11rem)] uppercase">
            Built to
            <span className="block text-lime">Perform</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-8 max-w-xl text-lg leading-8 text-white/68 md:text-xl">
            Premium personal training for executives, creators, and athletes who want visible strength, lean structure, and a body that keeps up with ambition.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a href="#contact" data-cursor>
              <MagneticButton>Start Transformation</MagneticButton>
            </a>
            <button className="group flex items-center gap-3 text-left text-sm uppercase tracking-[0.2em] text-white/72" data-cursor>
              <span className="grid h-13 w-13 place-items-center rounded-full border border-white/15 bg-white/[0.04] transition group-hover:border-lime/70 group-hover:text-lime">
                <Play size={16} fill="currentColor" />
              </span>
              Watch Method
            </button>
          </motion.div>
          <motion.div variants={fadeUp} className="mt-12 grid grid-cols-3 gap-3 sm:max-w-xl">
            <Stat value={92} suffix="%" label="Client adherence" />
            <Stat value={14} suffix="k" label="Hours coached" />
            <Stat value={8} suffix="yr" label="Elite systems" />
          </motion.div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
          className="relative"
        >
          <div className="absolute -inset-6 rounded-[42px] bg-[radial-gradient(circle_at_50%_0%,rgba(184,255,79,0.28),transparent_58%)] blur-2xl" />
          <div className="relative overflow-hidden rounded-[34px] border border-white/10 bg-white/[0.04] p-3 shadow-2xl shadow-lime/10">
            <img src={trainerImage} alt="Personal trainer coaching in a premium gym" className="h-[34rem] w-full rounded-[26px] object-cover object-center grayscale-[18%]" />
            <div className="absolute bottom-7 left-7 right-7 flex items-center justify-between rounded-3xl border border-white/10 bg-black/48 p-4 backdrop-blur-xl">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-lime">Next intake</p>
                <p className="mt-1 font-display text-3xl uppercase">6 spots</p>
              </div>
              <ShieldCheck className="text-lime" />
            </div>
          </div>
        </motion.div>
      </div>
      <Marquee />
    </section>
  );
}

function About() {
  const items = [
    ['2017', 'Started coaching physique athletes with a data-led strength model.'],
    ['2020', 'Built a remote performance system used by founders and hybrid athletes.'],
    ['2024', 'Crossed 600+ transformations with retention-first programming.'],
  ];
  return (
    <Section id="about" eyebrow="About the coach" title="A private training studio disguised as a performance lab.">
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="reveal rounded-[30px] border border-white/10 bg-white/[0.045] p-7 backdrop-blur-xl md:p-9">
          <p className="text-xl leading-9 text-white/72">
            Forge Lab is led by Adrian Vale, a strength coach known for clean programming, exacting form work, and transformations that look athletic, not depleted.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {['NASM CPT', 'Precision Nutrition', 'Mobility Specialist', '600+ Clients'].map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-black/28 p-4 text-sm text-white/70">
                <Check className="mb-3 text-lime" size={18} />
                {item}
              </div>
            ))}
          </div>
        </div>
        <div className="reveal space-y-5">
          {items.map(([year, copy]) => (
            <div key={year} className="group grid grid-cols-[5rem_1fr] gap-5 rounded-[28px] border border-white/10 bg-white/[0.035] p-5 transition hover:border-lime/40 hover:bg-lime/[0.04]">
              <span className="font-display text-3xl text-lime">{year}</span>
              <p className="text-lg leading-8 text-white/70">{copy}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Services() {
  return (
    <Section id="services" eyebrow="Services" title="Training systems with enough edge to change you.">
      <div className="grid gap-5 md:grid-cols-3">
        {services.map((service, index) => (
          <TiltCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </Section>
  );
}

function Gallery() {
  return (
    <Section id="results" eyebrow="Client transformations" title="Proof that disciplined design beats random intensity.">
      <div className="grid gap-4 md:grid-cols-4">
        {transformations.map((item, index) => (
          <motion.article
            key={item.name}
            className={`reveal group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] ${
              index % 2 ? 'md:mt-12' : ''
            }`}
            whileHover={{ y: -8 }}
          >
            <img src={item.image} alt={`${item.name} client transformation`} className="h-96 w-full object-cover transition duration-700 group-hover:scale-110" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/50 to-transparent p-5 pt-24">
              <p className="font-display text-3xl uppercase">{item.name}</p>
              <p className="text-sm text-lime">{item.result}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}

function Testimonials() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setIndex((current) => (current + 1) % testimonials.length), 4200);
    return () => clearInterval(timer);
  }, []);
  return (
    <Section id="testimonials" eyebrow="Testimonials" title="The work feels personal because it is.">
      <div className="reveal relative overflow-hidden rounded-[34px] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),rgba(184,255,79,0.05))] p-8 md:p-12">
        <div className="mb-8 flex gap-2 text-lime">
          {[...Array(5)].map((_, star) => (
            <Star key={star} size={18} fill="currentColor" />
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.45 }}
          >
            <p className="display-heading max-w-4xl font-display text-[clamp(2.1rem,5.4vw,5rem)] uppercase">"{testimonials[index].quote}"</p>
            <div className="mt-8 text-white/70">
              <p className="text-lg text-white">{testimonials[index].author}</p>
              <p>{testimonials[index].role}</p>
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="mt-8 flex gap-2">
          {testimonials.map((item, dot) => (
            <button
              key={item.author}
              onClick={() => setIndex(dot)}
              aria-label={`Show testimonial ${dot + 1}`}
              className={`h-2 rounded-full transition-all ${dot === index ? 'w-10 bg-lime' : 'w-2 bg-white/25'}`}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}

function Pricing() {
  return (
    <Section id="plans" eyebrow="Programs" title="Choose the level of pressure your next chapter needs.">
      <div className="grid gap-5 lg:grid-cols-3">
        {plans.map((plan) => (
          <article
            key={plan.name}
            className={`reveal rounded-[30px] border p-7 transition duration-300 hover:-translate-y-2 ${
              plan.featured
                ? 'border-lime/55 bg-lime text-black shadow-[0_0_80px_rgba(184,255,79,0.18)]'
                : 'border-white/10 bg-white/[0.04]'
            }`}
          >
            <p className="font-display text-4xl uppercase">{plan.name}</p>
            <div className="mt-7 flex items-end gap-2">
              <span className="font-display text-7xl uppercase">{plan.price}</span>
              <span className={`pb-3 text-sm ${plan.featured ? 'text-black/60' : 'text-white/50'}`}>{plan.note}</span>
            </div>
            <div className="mt-8 space-y-4">
              {plan.features.map((feature) => (
                <p key={feature} className="flex items-center gap-3 text-sm">
                  <Check size={17} />
                  {feature}
                </p>
              ))}
            </div>
            <button className={`ripple mt-8 w-full rounded-full px-6 py-4 text-sm font-bold uppercase tracking-[0.18em] ${plan.featured ? 'bg-black text-white' : 'bg-white text-black'}`}>
              Apply Now
            </button>
          </article>
        ))}
      </div>
    </Section>
  );
}

function BmiCalculator() {
  const [height, setHeight] = useState(178);
  const [weight, setWeight] = useState(78);
  const bmi = useMemo(() => (weight / (height / 100) ** 2).toFixed(1), [height, weight]);
  const category = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Athletic range' : bmi < 30 ? 'Build phase' : 'Needs review';
  return (
    <Section id="bmi" eyebrow="BMI calculator" title="Start with a number. Then build a better story around it.">
      <div className="reveal grid overflow-hidden rounded-[34px] border border-white/10 bg-white/[0.045] md:grid-cols-[0.9fr_1.1fr]">
        <div className="bg-lime p-8 text-black md:p-10">
          <p className="font-display text-[clamp(5rem,12vw,9rem)] uppercase leading-none">{bmi}</p>
          <p className="mt-3 text-sm font-bold uppercase tracking-[0.2em]">{category}</p>
          <p className="mt-8 max-w-sm text-black/68">BMI is only a starting signal. Your program also accounts for strength, waist ratio, sleep, stress, and training history.</p>
        </div>
        <div className="space-y-8 p-8 md:p-10">
          <Slider label="Height" value={height} setValue={setHeight} min={140} max={215} suffix="cm" />
          <Slider label="Weight" value={weight} setValue={setWeight} min={42} max={150} suffix="kg" />
        </div>
      </div>
    </Section>
  );
}

function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <Section id="faq" eyebrow="FAQ" title="Straight answers before the first rep.">
      <div className="reveal divide-y divide-white/10 rounded-[30px] border border-white/10 bg-white/[0.04]">
        {faqs.map(([question, answer], index) => (
          <div key={question}>
            <button className="flex w-full items-center justify-between gap-5 p-6 text-left md:p-7" onClick={() => setOpen(open === index ? -1 : index)}>
              <span className="text-lg text-white">{question}</span>
              <ChevronDown className={`shrink-0 transition ${open === index ? 'rotate-180 text-lime' : 'text-white/40'}`} />
            </button>
            <AnimatePresence>
              {open === index && (
                <motion.p
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden px-6 pb-6 leading-8 text-white/65 md:px-7"
                >
                  {answer}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <footer id="contact" className="relative px-4 py-24">
      <div className="mx-auto grid w-[min(1120px,100%)] gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="reveal">
          <p className="mb-5 text-xs uppercase tracking-[0.28em] text-lime">Contact</p>
          <h2 className="display-heading font-display text-[clamp(3rem,8vw,7.25rem)] uppercase">Earn the body you keep.</h2>
          <p className="mt-7 max-w-md text-lg leading-8 text-white/65">Tell us where you are, what you want, and what has not worked yet. We will map the first 30 days.</p>
          <div className="mt-10 flex items-center gap-3 text-white/70">
            <Mail className="text-lime" />
            coach@forgelab.fit
          </div>
        </div>
        <form
          onSubmit={(event) => event.preventDefault()}
          className="reveal rounded-[34px] border border-white/10 bg-white/[0.045] p-6 backdrop-blur-xl md:p-8"
        >
          <FloatingInput label="Name" />
          <FloatingInput label="Email" type="email" />
          <FloatingInput label="Primary goal" />
          <label className="group relative mt-6 block">
            <textarea rows="5" className="peer w-full resize-none rounded-3xl border border-white/10 bg-black/35 px-5 pb-4 pt-7 text-white outline-none transition focus:border-lime" placeholder=" " />
            <span className="pointer-events-none absolute left-5 top-4 text-sm text-white/44 transition peer-focus:top-2 peer-focus:text-xs peer-focus:text-lime peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs">
              Training history
            </span>
          </label>
          <button className="ripple mt-6 flex w-full items-center justify-center gap-3 rounded-full bg-lime px-7 py-5 text-sm font-black uppercase tracking-[0.22em] text-black" data-cursor>
            Request Private Audit
            <MoveRight size={18} />
          </button>
        </form>
      </div>
      <div className="mx-auto mt-20 flex w-[min(1120px,100%)] flex-col justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/44 md:flex-row">
        <p>Forge Lab Personal Training</p>
        <p>Built for strength, presence, and measurable progress.</p>
      </div>
    </footer>
  );
}

function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="relative px-4 py-20 md:py-28">
      <div className="mx-auto w-[min(1120px,100%)]">
        <div className="reveal mb-12 max-w-4xl">
          <p className="mb-5 text-xs uppercase tracking-[0.28em] text-lime">{eyebrow}</p>
          <h2 className="display-heading font-display text-[clamp(2.65rem,6.4vw,6.4rem)] uppercase">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}

function Stat({ value, suffix, label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, value, { duration: 1.8, ease: 'easeOut' });
    return controls.stop;
  }, [count, inView, value]);

  useEffect(() => rounded.on('change', setDisplay), [rounded]);

  return (
    <div ref={ref} className="rounded-3xl border border-white/10 bg-white/[0.045] p-4 backdrop-blur-md">
      <p className="font-display text-4xl uppercase text-lime">{display}{suffix}</p>
      <p className="mt-2 text-xs uppercase tracking-[0.15em] text-white/48">{label}</p>
    </div>
  );
}

function TiltCard({ icon: Icon, title, copy, index }) {
  return (
    <motion.article
      className="reveal group min-h-80 rounded-[30px] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl transition hover:border-lime/45"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.12 }}
      whileHover={{ rotateX: 4, rotateY: -5, scale: 1.025 }}
    >
      <div className="grid h-14 w-14 place-items-center rounded-2xl bg-lime text-black shadow-[0_0_45px_rgba(184,255,79,0.35)]">
        <Icon />
      </div>
      <h3 className="display-heading mt-12 font-display text-4xl uppercase">{title}</h3>
      <p className="mt-5 leading-8 text-white/62">{copy}</p>
    </motion.article>
  );
}

function MagneticButton({ children, small = false }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const handleMove = (event) => {
    const rect = ref.current.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * 0.22);
    y.set((event.clientY - rect.top - rect.height / 2) * 0.22);
  };
  return (
    <motion.span
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={`ripple inline-flex items-center justify-center gap-3 rounded-full bg-lime font-black uppercase tracking-[0.18em] text-black shadow-[0_0_60px_rgba(184,255,79,0.22)] ${
        small ? 'px-5 py-3 text-xs' : 'px-7 py-5 text-sm'
      }`}
    >
      {children}
      <MoveRight size={18} />
    </motion.span>
  );
}

function Slider({ label, value, setValue, min, max, suffix }) {
  return (
    <label className="block">
      <div className="mb-4 flex items-end justify-between">
        <span className="text-sm uppercase tracking-[0.2em] text-white/55">{label}</span>
        <span className="font-display text-4xl uppercase">{value}{suffix}</span>
      </div>
      <input className="range" type="range" min={min} max={max} value={value} onChange={(event) => setValue(Number(event.target.value))} />
    </label>
  );
}

function FloatingInput({ label, type = 'text' }) {
  return (
    <label className="group relative mt-6 block first:mt-0">
      <input type={type} className="peer h-16 w-full rounded-full border border-white/10 bg-black/35 px-5 pt-4 text-white outline-none transition focus:border-lime" placeholder=" " />
      <span className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-sm text-white/44 transition peer-focus:top-4 peer-focus:text-xs peer-focus:text-lime peer-[:not(:placeholder-shown)]:top-4 peer-[:not(:placeholder-shown)]:text-xs">
        {label}
      </span>
    </label>
  );
}

function Marquee() {
  return (
    <div className="mx-auto mt-20 flex w-[min(1120px,100%)] overflow-hidden border-y border-white/10 py-5 text-sm uppercase tracking-[0.3em] text-white/38">
      <div className="marquee flex min-w-full shrink-0 gap-8">
        {['Strength', 'Mobility', 'Nutrition', 'Recovery', 'Discipline', 'Output'].map((item) => (
          <span key={item} className="flex items-center gap-8">
            {item}
            <span className="h-2 w-2 rounded-full bg-lime" />
          </span>
        ))}
      </div>
      <div className="marquee flex min-w-full shrink-0 gap-8" aria-hidden="true">
        {['Strength', 'Mobility', 'Nutrition', 'Recovery', 'Discipline', 'Output'].map((item) => (
          <span key={item} className="flex items-center gap-8">
            {item}
            <span className="h-2 w-2 rounded-full bg-lime" />
          </span>
        ))}
      </div>
    </div>
  );
}

function BackgroundField() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(184,255,79,0.09),transparent_28%,rgba(255,255,255,0.04)_52%,transparent_74%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.09)_1px,transparent_1px)] [background-size:34px_34px] opacity-[0.08]" />
      {[...Array(22)].map((_, index) => (
        <span
          key={index}
          className="particle absolute h-1 w-1 rounded-full bg-lime/55"
          style={{ left: `${(index * 37) % 100}%`, top: `${(index * 53) % 100}%`, animationDelay: `${index * 0.32}s` }}
        />
      ))}
    </div>
  );
}

function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max ? window.scrollY / max : 0);
    };
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return <div className="fixed left-0 top-0 z-[90] h-1 bg-lime transition-[width]" style={{ width: `${progress * 100}%` }} />;
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`fixed bottom-6 right-6 z-50 grid h-12 w-12 place-items-center rounded-full border border-white/10 bg-lime text-black shadow-[0_0_45px_rgba(184,255,79,0.3)] transition ${
        show ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
      aria-label="Back to top"
    >
      <ArrowUp size={18} />
    </button>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 34 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

export default App;
