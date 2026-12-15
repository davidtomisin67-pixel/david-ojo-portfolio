import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, Layers3, Sparkles, MonitorSmartphone, Database, Globe2, ExternalLink,
  Download, BriefcaseBusiness, GraduationCap, Send, ChevronUp
} from 'lucide-react';
import './styles.css';

const skills = [
  { name: 'HTML', detail: 'Semantic structure', icon: Code2 },
  { name: 'CSS', detail: 'Responsive interfaces', icon: Layers3 },
  { name: 'JavaScript', detail: 'Interactive experiences', icon: Sparkles },
  { name: 'SQL', detail: 'Relational data', icon: Database },
  { name: 'Git & GitHub', detail: 'Version control', icon: Github },
  { name: 'Vercel', detail: 'Web deployment', icon: Globe2 },
];

const projects = [
  {
    number: '01',
    name: 'VisionStock',
    type: 'Stock-media website',
    description: 'A stock-media platform concept focused on helping people discover and explore visual content through a clean, engaging interface.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    accent: 'violet',
    url: 'https://visionstock.vercel.app',
    label: 'Explore project'
  },
  {
    number: '02',
    name: 'AttendPro',
    type: 'Attendance management',
    description: 'An attendance management application concept for organizing people, recording attendance and presenting useful records in one place.',
    stack: ['HTML', 'CSS', 'JavaScript', 'SQL'],
    accent: 'blue',
    url: 'https://github.com/davidtomisin67-pixel',
    label: 'View GitHub'
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '', website: '' });
  const [formStatus, setFormStatus] = useState({ type: '', message: '' });
  const [sending, setSending] = useState(false);
  const email = 'davidtomisin67@gmail.com';

  const closeMenu = () => setMenuOpen(false);
  const updateForm = (event) => setFormData(current => ({ ...current, [event.target.name]: event.target.value }));
  const submitContact = async (event) => {
    event.preventDefault();
    if (formData.website) return;
    setSending(true);
    setFormStatus({ type: '', message: '' });
    try {
      const response = await fetch('https://formspree.io/f/xzeggjgk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: formData.name, email: formData.email, subject: formData.subject, message: formData.message })
      });
      if (!response.ok) throw new Error('Message could not be sent. Please try again.');
      setFormStatus({ type: 'success', message: 'Your message has been sent. Thanks for reaching out!' });
      setFormData({ name: '', email: '', subject: '', message: '', website: '' });
    } catch {
      setFormStatus({ type: 'error', message: 'Something went wrong. Please try again or email me directly.' });
    } finally { setSending(false); }
  };
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const nav = [
    ['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'],
    ['Behind the build', '#behind'], ['Experience', '#experience']
  ];

  return (
    <>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="ambient ambient-three" />
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu}>DAVID<span>.</span></a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {nav.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
        </nav>
        <button className="menu-toggle glass" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X size={20}/> : <Menu size={20}/>}
        </button>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot"/> SOFTWARE DEVELOPER <span className="eyebrow-line"/></div>
            <h1>Meet your next<br/><span className="gradient-text">creative developer.</span></h1>
            <p className="hero-intro">Hello, I'm David. I enjoy turning ideas into thoughtful digital experiences through creativity, curiosity and code.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="button button-quiet" href="/David-Ojo-CV.pdf" download>Download CV <Download size={16}/></a>
            </div>
            <div className="hero-meta">
              <span><span className="tiny-dot"/> Based in Nigeria</span>
              <span>Computer Science · Elizade University</span>
            </div>
          </div>
          <div className="hero-art" aria-label="Decorative liquid glass artwork">
            <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
            <div className="glass-orb">
              <div className="orb-shine"/>
              <div className="orb-core"><span>D</span><i>✦</i></div>
            </div>
            <div className="float-chip chip-top"><Sparkles size={15}/> Ideas into interfaces</div>
            <div className="float-chip chip-bottom"><Code2 size={15}/> Design · Develop · Refine</div>
            <div className="art-caption">CREATIVE THINKING<br/><b>MEETS CLEAN CODE</b></div>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
        </section>

        <section className="section-wrap section" id="about">
          <div className="section-kicker">01 / A LITTLE ABOUT ME</div>
          <div className="about-grid">
            <div><h2>Curious by nature.<br/><span className="muted-gradient">Developer by choice.</span></h2></div>
            <div className="about-copy">
              <p className="lead">I'm a Computer Science student at Elizade University with hands-on experience in front-end web development.</p>
              <p>I enjoy learning how digital products work, bringing interfaces to life and improving the small details that make an experience feel clear and intuitive. I'm continuing to grow my skills while building practical projects.</p>
              <a className="text-link" href="https://github.com/davidtomisin67-pixel" target="_blank" rel="noreferrer">More about my work <ArrowUpRight size={16}/></a>
            </div>
          </div>
          <div className="stat-row">
            <div className="glass stat-card"><span className="stat-icon"><GraduationCap/></span><b>Computer Science</b><small>B.Sc. · 2024–2028</small></div>
            <div className="glass stat-card"><span className="stat-icon"><BriefcaseBusiness/></span><b>SIWES Experience</b><small>Kinplus Technologies · 2026</small></div>
            <div className="glass stat-card"><span className="stat-icon"><MonitorSmartphone/></span><b>Web Development</b><small>Front-end focused</small></div>
          </div>
        </section>

        <section className="section-wrap section" id="skills">
          <div className="section-heading">
            <div><div className="section-kicker">02 / WHAT I WORK WITH</div><h2>Tools of my trade<span className="blue-period">.</span></h2></div>
            <p>A growing toolkit for building useful, accessible and engaging web experiences.</p>
          </div>
          <div className="skill-grid">
            {skills.map(({name, detail, icon: Icon}, i) => <div className="glass skill-card" key={name}>
              <div className="skill-top"><span className="skill-icon"><Icon size={21}/></span><span className="skill-number">0{i+1}</span></div>
              <h3>{name}</h3><p>{detail}</p>
            </div>)}
          </div>
          <p className="honest-note">My toolkit is always evolving. I aim to keep learning and apply each technology where it makes sense.</p>
        </section>

        <section className="section-wrap section" id="projects">
          <div className="section-heading">
            <div><div className="section-kicker">03 / SELECTED WORK</div><h2>Things I've built<span className="blue-period">.</span></h2></div>
            <p>A selection of practical projects that reflect my learning and interest in solving everyday problems.</p>
          </div>
          <div className="project-grid">
            {projects.map(project => <article className={`glass project-card ${project.accent}`} key={project.name}>
              <div className="project-visual">
                <div className="visual-window">
                  <div className="window-bar"><i/><i/><i/><span>{project.name.toLowerCase()}.app</span></div>
                  <div className="window-content">
                    <div className="mock-line long"/><div className="mock-line medium"/>
                    <div className="mock-panels"><i/><i/><i/></div>
                    <div className="mock-line short"/>
                  </div>
                </div>
                <span className="project-index">{project.number}</span>
              </div>
              <div className="project-info">
                <div className="project-type">{project.type}</div><h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="tag-row">{project.stack.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
                <a className="project-link" href={project.url} target="_blank" rel="noreferrer">{project.label} <ArrowUpRight size={16}/></a>
              </div>
            </article>)}
          </div>
          <div className="github-callout glass"><div><span className="section-kicker">MORE EXPERIMENTS & CODE</span><h3>There's more on GitHub.</h3><p>Explore my repositories and follow what I'm learning next.</p></div><a className="button button-secondary" href="https://github.com/davidtomisin67-pixel" target="_blank" rel="noreferrer"><Github size={17}/> Visit GitHub <ExternalLink size={14}/></a></div>
        </section>

        <section className="section-wrap section behind-section" id="behind">
          <div className="section-kicker">04 / THE PROCESS</div>
          <div className="behind-intro"><h2>Behind the<br/><span className="gradient-text">build.</span></h2><p>This portfolio is a small reflection of how I like to work: start with a clear idea, choose the right tools, then refine the details until everything feels connected.</p></div>
          <div className="behind-grid">
            <div className="glass behind-card"><span className="behind-icon"><Sparkles/></span><h3>The idea</h3><p>Create a personal space that feels welcoming, tells my story and makes it easy to explore my work.</p></div>
            <div className="glass behind-card"><span className="behind-icon"><Layers3/></span><h3>The design</h3><p>A liquid-glass inspired visual language with layered transparency, soft light, gradients and clear typography.</p></div>
            <div className="glass behind-card"><span className="behind-icon"><Code2/></span><h3>The development</h3><p>Reusable React components, responsive layouts and lightweight interactions, with accessibility and readability in mind.</p></div>
          </div>
          <div className="stack-panel glass">
            <div className="stack-heading"><div><div className="section-kicker">THE TOOLKIT</div><h3>Built with these technologies</h3></div><span className="stack-spark">✳</span></div>
            <div className="stack-list">
              {['React','Vite','JavaScript','CSS','Lucide Icons','Git & GitHub','Vercel'].map((item,i)=><span className="stack-pill" key={item}><i>{String(i+1).padStart(2,'0')}</i>{item}</span>)}
            </div>
            <p className="stack-footnote">This portfolio uses React and Vite, with custom CSS for the liquid-glass visual design. GitHub and Vercel are part of the intended version-control and deployment workflow.</p>
          </div>
        </section>

        <section className="section-wrap section" id="experience">
          <div className="section-kicker">05 / EXPERIENCE & EDUCATION</div>
          <h2>Where I'm learning<br/><span className="muted-gradient">and growing.</span></h2>
          <div className="timeline">
            <div className="timeline-item"><span className="timeline-dot"/><div className="timeline-date">AUG — OCT 2026</div><div className="glass timeline-card"><span className="timeline-label">INDUSTRIAL EXPERIENCE</span><h3>SIWES Intern · Front-End Web Development</h3><h4>Kinplus Technologies · Ado Ekiti</h4><p>Developed front-end web pages using HTML, CSS and JavaScript, and worked on VisionStock, a stock-media website.</p></div></div>
            <div className="timeline-item"><span className="timeline-dot"/><div className="timeline-date">2024 — 2028</div><div className="glass timeline-card"><span className="timeline-label">EDUCATION</span><h3>B.Sc. Computer Science</h3><h4>Elizade University · Ilara-Mokin, Ondo State</h4><p>Building a foundation in computing, programming and problem-solving.</p></div></div>
            <div className="timeline-item"><span className="timeline-dot"/><div className="timeline-date">AUG 2024</div><div className="glass timeline-card"><span className="timeline-label">CERTIFICATION</span><h3>UI/UX for Beginners</h3><h4>Great Learning Academy</h4><p>Certificate of completion.</p></div></div>
          </div>
        </section>

        <section className="section-wrap contact-section" id="contact">
          <div className="contact-card glass">
            <div className="section-kicker">06 / LET'S CONNECT</div>
            <h2>Have an idea?<br/><span className="gradient-text">Let's make it real.</span></h2>
            <p>I'm always glad to connect, learn about interesting ideas and hear about opportunities to grow.</p>
            <form className="contact-form" onSubmit={submitContact}>
              <div className="contact-form-grid">
                <label>Your name<input name="name" value={formData.name} onChange={updateForm} placeholder="Jane Smith" required maxLength={80} /></label>
                <label>Your email<input name="email" type="email" value={formData.email} onChange={updateForm} placeholder="jane@example.com" required maxLength={120} /></label>
              </div>
              <label>Subject<input name="subject" value={formData.subject} onChange={updateForm} placeholder="What would you like to discuss?" required maxLength={120} /></label>
              <label>Message<textarea name="message" value={formData.message} onChange={updateForm} placeholder="Write your message here..." rows="5" required maxLength={4000} /></label>
              <label className="contact-honeypot" aria-hidden="true">Leave this field empty<input name="website" value={formData.website} onChange={updateForm} tabIndex="-1" autoComplete="off" /></label>
              <button className="button button-primary contact-submit" type="submit" disabled={sending}>{sending ? 'Sending...' : 'Send message'} <Send size={16}/></button>
              {formStatus.message && <p className={`form-feedback ${formStatus.type}`} role="status">{formStatus.message}</p>}
            </form>
            <div className="contact-actions">
              <a className="button button-secondary" href={`mailto:${email}`}><Mail size={17}/> Email me directly <ArrowUpRight size={16}/></a>
              <button className="button button-quiet" onClick={copyEmail}><span>{copied ? 'Email copied!' : 'Copy email'}</span><Send size={16}/></button>
            </div>
            <div className="social-row">
              <a href="https://github.com/davidtomisin67-pixel" target="_blank" rel="noreferrer"><Github size={18}/> GitHub <ArrowUpRight size={14}/></a>
              <a href="https://www.linkedin.com/in/david-ojo-b306763b7" target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn <ArrowUpRight size={14}/></a>
              <a href="mailto:davidtomisin67@gmail.com"><Mail size={18}/> Email <ArrowUpRight size={14}/></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap"><a className="brand" href="#home">DAVID<span>.</span></a><span>Designed with curiosity. Built with code.</span><a href="#home" className="back-top">Back to top <ChevronUp size={15}/></a></footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
