import { ArrowDown, ArrowDownRight, ArrowUpRight, Mail, ExternalLink } from 'lucide-react';
import Silk from './components/Silk/Silk';
import FoldText from './components/FoldText/FoldText';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Education', href: '#journey' },
  { label: 'Contact', href: '#contact' },
];

const projects = [
  {
    number: '01', name: 'KERNOX', type: 'GROUP PROJECT', stack: 'eBPF · C · Python · MITRE ATT&CK', github: 'https://github.com/threetheodrummer?tab=repositories',
    description: 'Kernel-level endpoint telemetry and detection. Captures syscall, process creation, file access and network socket events, then normalizes telemetry and maps suspicious behaviour to MITRE ATT&CK techniques.',
    outcome: 'Includes baseline profiling and severity scoring, with detection coverage validated against simulated attack scenarios in an isolated lab.'
  },
  {
    number: '02', name: 'CloudChain', type: 'SOLO PROJECT', stack: 'AWS · Python · Boto3 · CIS Benchmarks', github: 'https://github.com/threetheodrummer/CloudChain',
    description: 'An AWS Cloud Security Posture Management tool that scans for high-impact misconfigurations across S3, IAM, security groups, CloudTrail, EBS encryption and root-account usage.',
    outcome: 'Benchmarks findings against the CIS AWS Foundations Benchmark and produces severity classifications with resource-specific remediation guidance.'
  },
  {
    number: '03', name: 'Open-Source SOC Pipeline with LLM Alert Triage', type: 'TEAM RESEARCH PROJECT', stack: 'Python · Ollama · Llama 3.1 8B · Mistral 7B', github: 'https://github.com/threetheodrummer?tab=repositories',
    description: 'A research project exploring prompt-injection resistance in automated SOC alert triage. Owned local LLM inference and adversarial evaluation for a four-person team.',
    outcome: 'Evaluated raw versus sanitized alerts across two local models, measuring attack-success rate, precision, recall and added latency. Research paper in progress.'
  },
  {
    number: '04', name: 'Compliance Readiness Audit Tool', type: 'SOLO PROJECT', stack: 'Python · ISO/IEC 27001 · NIST CSF', github: 'https://github.com/threetheodrummer/Compliance-Readiness-Audit-',
    description: 'An assessment engine that maps questionnaire responses to ISO/IEC 27001 Annex A and NIST CSF controls.',
    outcome: 'Generates scored gap analysis with risk-ranked remediation guidance; developed from design through a deployment-ready solution during internship at Hamsa Hitech.'
  },
];

const skills = [
  ['Programming & scripting', 'Python, C, Bash, SQL, Boto3'],
  ['Security operations & detection', 'Threat detection, threat hunting, detection engineering, MITRE ATT&CK, Sigma, Splunk, Elastic, Wazuh, Sysmon, alert triage, log analysis, incident response'],
  ['Endpoint & Linux security', 'Linux (Ubuntu, Kali), eBPF, syscall tracing, endpoint telemetry'],
  ['Cloud security', 'AWS CSPM, CIS AWS Foundations Benchmark, IAM, S3, EC2, VPC, CloudTrail'],
  ['AI / LLM security', 'Prompt injection, adversarial evaluation, Ollama'],
  ['Network security', 'TCP/IP, DNS, Wireshark, Nmap, Burp Suite'],
  ['GRC & compliance', 'ISO/IEC 27001, NIST CSF, NIST 800-53, CIS Controls, risk assessment'],
];

const experience = [
  { role: 'Intern', company: 'Hamsa Hitech', date: 'JUN 2026 — JUL 2026', detail: 'Designed, developed and delivered a Compliance Readiness Audit Tool, mapping questionnaire responses to ISO/IEC 27001 Annex A and NIST CSF controls to generate scored gap analyses and risk-ranked remediation guidance.' },
  { role: 'UI/UX Design Intern', company: 'CodeByte Solutions', date: 'JUN 2025 — JUL 2025', detail: 'Designed web pages for client projects and developed a working understanding of UI/UX principles and user-centred design practice.' },
  { role: 'Intern', company: 'CodeByte Solutions', date: 'JUN 2024 — JUL 2024', detail: 'Mapped and organized information and data of hospitals in Switzerland into structured, accurate records.' },
];

export default function App() {
  return (
    <main className="portfolio-pages">
      <nav className="nav shell page-nav">
        <a className="wordmark" href="#" aria-label="Parth Joshi home">PJ<span>.</span></a>
        <div className="nav-links">{links.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</div>
        <a className="availability" href="#contact"><span /> Open to opportunities</a>
      </nav>

      <section className="landing-hero page-section" id="home">
        <div className="landing-silk" aria-hidden="true">
          <Silk color="#f43f5e" sheenColor="#ffffff" speed={5} scale={1} rotation={0} sheen={0.5} depth={0.5} glow={0.3} noiseIntensity={1.5} mouseInteraction clickRipple intro />
        </div>
        <div className="landing-overlay" />
        <div className="landing-content">
          <p className="landing-eyebrow">PERSONAL PORTFOLIO <span>·</span> 2026</p>
          <h1 className="landing-name"><FoldText text="PARTH JOSHI" foldStyle="paper" splitBy="char" hinge="top" trigger="scroll" foldAngle={92} duration={0.65} stagger={0.045} staggerFrom="start" ease="power3.out" loopDelay={1.4} hoverRefold={true} refoldRadius={140} refoldAngle={45} perspective={700} creaseShading={0.55} fontSize="clamp(3rem, 10vw, 7rem)" fontWeight={800} /></h1>
          <p className="landing-subtitle">CYBERSECURITY · ENGINEERING · CURIOSITY</p>
        </div>
        <a className="scroll-cue" href="#about" aria-label="Scroll down to explore">
          <span>SCROLL TO EXPLORE</span><ArrowDown size={20} strokeWidth={1.5} />
        </a>
        <div className="landing-index"><span>BASED IN PUNE, INDIA</span><span>SCROLL TO DISCOVER</span></div>
      </section>

      <section className="about section shell page-section" id="about">
        <div className="section-silk" aria-hidden="true"><Silk color="#963e3e" sheenColor="#ffffff" speed={5} scale={1} rotation={0} sheen={0.5} depth={0.5} glow={0.3} noiseIntensity={1.5} mouseInteraction clickRipple intro /></div>
        <p className="section-kicker">01 / THE PERSON</p>
        <div className="page-main about-main">
          <div className="about-content">
            <h2>More than a title.<br /><span>A work in progress.</span></h2>
            <p className="section-copy">I'm pursuing a B.Tech in Computer Science & Engineering (Cybersecurity) at Symbiosis Skills & Professional University. I learn by building, testing ideas in practical environments and understanding why systems behave the way they do. I value consistency over shortcuts, curiosity over assumptions, and work that solves a real problem.</p>
            <div className="quick-facts"><span>2027 GRADUATING CLASS</span><span>CGPA 8.0 / 10</span><span>NO ACTIVE BACKLOGS</span></div>
          </div>
        </div>
      </section>

      <section className="work section shell page-section" id="work">
        <div className="section-silk" aria-hidden="true"><Silk color="#963e3e" sheenColor="#ffffff" speed={5} scale={1} rotation={0} sheen={0.5} depth={0.5} glow={0.3} noiseIntensity={1.5} mouseInteraction clickRipple intro /></div>
        <p className="section-kicker">02 / SELECTED WORK</p>
        <div className="page-main work-main">
          <div className="section-heading"><h2>Ideas turned<br /><span>into systems.</span></h2><p>Projects across endpoint visibility, cloud posture, AI security and compliance.</p></div>
          {projects.map(project => <article className="work-card project-card" key={project.number}>
            <span className="work-number">{project.number}</span>
            <div><p className="project-type">{project.type}</p><h3>{project.name}</h3><p>{project.description}</p><p className="project-outcome">{project.outcome}</p><span className="project-stack">{project.stack}</span></div>
            <a className="work-tag project-link" href={project.github} target="_blank" rel="noreferrer" aria-label={`View ${project.name} on GitHub`}>VIEW DETAILS <ArrowUpRight size={14} /></a>
          </article>)}
        </div>
      </section>

      <section className="experience section shell page-section" id="experience">
        <div className="section-silk" aria-hidden="true"><Silk color="#963e3e" sheenColor="#ffffff" speed={5} scale={1} rotation={0} sheen={0.5} depth={0.5} glow={0.3} noiseIntensity={1.5} mouseInteraction clickRipple intro /></div>
        <p className="section-kicker">03 / EXPERIENCE</p>
        <div className="page-main"><h2>Learning by<br /><span>doing the work.</span></h2>
          {experience.map(item => <article className="timeline-item" key={item.company + item.date}><p className="timeline-date">{item.date}</p><h3>{item.role} <span>· {item.company}</span></h3><p>{item.detail}</p></article>)}
        </div>
      </section>

      <section className="skills section shell page-section" id="skills">
        <div className="section-silk" aria-hidden="true"><Silk color="#963e3e" sheenColor="#ffffff" speed={5} scale={1} rotation={0} sheen={0.5} depth={0.5} glow={0.3} noiseIntensity={1.5} mouseInteraction clickRipple intro /></div>
        <p className="section-kicker">04 / TOOLKIT</p>
        <div className="page-main"><h2>Curiosity meets<br /><span>hands-on practice.</span></h2>
          <div className="skill-list">{skills.map(([name, values]) => <div className="skill-row" key={name}><h3>{name}</h3><p>{values}</p></div>)}</div>
        </div>
      </section>

      <section className="certifications section shell page-section" id="certifications">
        <div className="section-silk" aria-hidden="true"><Silk color="#963e3e" sheenColor="#ffffff" speed={5} scale={1} rotation={0} sheen={0.5} depth={0.5} glow={0.3} noiseIntensity={1.5} mouseInteraction clickRipple intro /></div>
        <p className="section-kicker">06 / CERTIFICATIONS</p>
        <div className="page-main certifications-main">
          <h2>Credentials that<br /><span>back the curiosity.</span></h2>
          <p className="certifications-intro">A growing collection of certifications, learning milestones and industry-led programmes.</p>
          <div className="certification-grid">
            <article className="certification-card"><span className="certification-index">01</span><div><p className="certification-provider">CISCO</p><h3>Cisco Certified Network Associate</h3><p>Networking foundations and infrastructure.</p></div></article>
            <article className="certification-card"><span className="certification-index">02</span><div><p className="certification-provider">PALO ALTO</p><h3>Cloud Security Fundamentals</h3><p>Cloud security concepts and fundamentals.</p></div></article>
            <article className="certification-card"><span className="certification-index">03</span><div><p className="certification-provider">TRYHACKME</p><h3>Pre Security</h3><p>Foundational cybersecurity and security concepts.</p></div></article>
            <article className="certification-card"><span className="certification-index">04</span><div><p className="certification-provider">BE10X</p><h3>AI Tools Workshop</h3><p>Practical exposure to AI tools and workflows.</p></div></article>
            <article className="certification-card"><span className="certification-index">05</span><div><p className="certification-provider">TATA</p><h3>Cybersecurity Analyst Job Simulation</h3><p>Job simulation focused on cybersecurity analyst work.</p></div></article>
            <article className="certification-card"><span className="certification-index">06</span><div><p className="certification-provider">MASTERCARD</p><h3>Cybersecurity Job Simulation</h3><p>Job simulation exploring practical cybersecurity tasks.</p></div></article>
          </div>
        </div>
      </section>

      <section className="education section shell page-section" id="journey">
        <div className="section-silk" aria-hidden="true"><Silk color="#963e3e" sheenColor="#ffffff" speed={5} scale={1} rotation={0} sheen={0.5} depth={0.5} glow={0.3} noiseIntensity={1.5} mouseInteraction clickRipple intro /></div>
        <p className="section-kicker">05 / EDUCATION</p>
        <div className="page-main"><h2>Building the<br /><span>foundations.</span></h2><h3>B.Tech, Computer Science & Engineering (Cybersecurity)</h3><p className="section-copy">Symbiosis Skills & Professional University, Pune · 2023–2027 (Expected)</p><p className="section-copy">Coursework: Operating Systems, Cloud Computing, Network Security, Cryptography, Ethical Hacking, Risk & Compliance.</p></div>
      </section>

      <section className="contact section shell page-section" id="contact">
        <div className="section-silk" aria-hidden="true"><Silk color="#963e3e" sheenColor="#ffffff" speed={5} scale={1} rotation={0} sheen={0.5} depth={0.5} glow={0.3} noiseIntensity={1.5} mouseInteraction clickRipple intro /></div>
        <p className="section-kicker">06 / SAY HELLO</p>
        <div className="page-main"><h2>Have something<br /><em>in mind?</em></h2><p className="section-copy">Interested in cybersecurity, collaboration, internships or building something useful? I'd be glad to connect.</p>
          <a className="contact-link" href="mailto:joshiparth0103@gmail.com">Let's talk <ArrowUpRight /></a>
          <div className="contact-details"><a href="mailto:joshiparth0103@gmail.com">joshiparth0103@gmail.com</a><a href="https://www.linkedin.com/in/parth-joshi-8819b9286/" target="_blank" rel="noreferrer">LinkedIn <ExternalLink /></a><a href="https://github.com/threetheodrummer" target="_blank" rel="noreferrer">GitHub <ExternalLink /></a></div>
          <footer className="footer"><span>© {new Date().getFullYear()} PARTH JOSHI</span><span>MADE WITH CURIOSITY.</span></footer>
        </div>
      </section>

    </main>
  );
}
