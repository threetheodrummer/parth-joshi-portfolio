import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import DitherVeil from './components/DitherVeil/DitherVeil';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
];

export default function App() {
  return (
    <main>
      <nav className="nav shell">
        <a className="wordmark" href="#" aria-label="Parth Joshi home">PJ<span>.</span></a>
        <div className="nav-links">
          {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
        </div>
        <a className="availability" href="#contact"><span /> Available for opportunities</a>
      </nav>

      <section className="hero shell">
        <p className="eyebrow"><span className="eyebrow-line" /> A little about the person behind the screen</p>
        <h1>Curious by nature.<br /><em>Driven to build.</em></h1>
        <div className="hero-visual" aria-label="Interactive portrait of Parth Joshi"><DitherVeil src="/parth-portrait.jpeg" pattern="floyd" pixelSize={2} inkColor="#120f17" paperColor="#f4f1ea" revealRadius={200} softness={0.6} linger={1} fit="contain" rimColor="#a78bfa" palette="duotone" levels={2} contrast={1.15} brightness={0} rim={0} reverse={false} wander={false} clickBurst /></div>\n        <div className="hero-bottom">
          <p className="intro">I'm Parth Joshi — a cybersecurity enthusiast, builder, and lifelong learner interested in how technology works, how it can be secured, and what I can create with it.</p>
          <a className="round-link" href="#about" aria-label="Scroll to about section"><ArrowDownRight /></a>
        </div>
        <div className="hero-index"><span>PORTFOLIO / 2026</span><span>BASED IN INDIA · OPEN TO THE WORLD</span></div>
      </section>

      <section className="about section shell" id="about">
        <p className="section-kicker">01 / THE PERSON</p>
        <div>
          <h2>More than a title.<br /><span>A work in progress.</span></h2>
          <p className="section-copy">I believe in consistency over shortcuts. I'm building my foundation through hands-on learning, practical experiments, collaboration, and the willingness to keep asking better questions.</p>
        </div>
      </section>

      <section className="work section shell" id="work">
        <p className="section-kicker">02 / SELECTED WORK</p>
        <div className="section-heading"><h2>Things I've been<br /><span>building.</span></h2><p>Projects will be added as we shape the story and select what deserves the spotlight.</p></div>
        <div className="work-card"><span className="work-number">01</span><div><h3>Pipeline Guardian</h3><p>Exploring security automation and safer CI/CD workflows.</p></div><span className="work-tag">CYBERSECURITY</span></div>
        <div className="work-card"><span className="work-number">02</span><div><h3>CloudChain</h3><p>A collaborative academic project — details and outcomes coming soon.</p></div><span className="work-tag">PROJECT</span></div>
      </section>

      <section className="journey section shell" id="journey">
        <p className="section-kicker">03 / THE JOURNEY</p>
        <h2>Learning in public.<br /><span>Growing with intent.</span></h2>
        <p className="section-copy">Cybersecurity, technology, photography, and event operations have each taught me something about observation, preparation, and execution. This space will document the journey honestly.</p>
      </section>

      <section className="contact section shell" id="contact">
        <p className="section-kicker">04 / SAY HELLO</p>
        <h2>Have something<br /><em>in mind?</em></h2>
        <a className="contact-link" href="mailto:hello@parthjoshi.com">Let's talk <ArrowUpRight /></a>
      </section>

      <footer className="footer shell">
        <span>© {new Date().getFullYear()} PARTH JOSHI</span>
        <span>MADE WITH CURIOSITY.</span>
        <div className="socials"><a href="https://github.com/threetheodrummer" aria-label="GitHub"><Github /></a><a href="https://www.linkedin.com/" aria-label="LinkedIn"><Linkedin /></a><a href="mailto:hello@parthjoshi.com" aria-label="Email"><Mail /></a></div>
      </footer>
    </main>
  );
}
