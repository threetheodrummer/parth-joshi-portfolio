import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, ExternalLink } from 'lucide-react';
import DitherVeil from './components/DitherVeil/DitherVeil';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

const projects = [
  {
    number: '01', name: 'KERNOX', type: 'GROUP PROJECT', stack: 'eBPF · C · Python · MITRE ATT&CK',
    description: 'Kernel-level endpoint telemetry and detection. Captures syscall, process creation, file access and network socket events, then normalizes telemetry and maps suspicious behaviour to MITRE ATT&CK techniques.',
    outcome: 'Includes baseline profiling and severity scoring, with detection coverage validated against simulated attack scenarios in an isolated lab.'
  },
  {
    number: '02', name: 'CloudChain', type: 'SOLO PROJECT', stack: 'AWS · Python · Boto3 · CIS Benchmarks',
    description: 'An AWS Cloud Security Posture Management tool that scans for high-impact misconfigurations across S3, IAM, security groups, CloudTrail, EBS encryption and root-account usage.',
    outcome: 'Benchmarks findings against the CIS AWS Foundations Benchmark and produces severity classifications with resource-specific remediation guidance.'
  },
  {
    number: '03', name: 'Open-Source SOC Pipeline with LLM Alert Triage', type: 'TEAM RESEARCH PROJECT', stack: 'Python · Ollama · Llama 3.1 8B · Mistral 7B',
    description: 'A research project exploring prompt-injection resistance in automated SOC alert triage. Owned local LLM inference and adversarial evaluation for a four-person team.',
    outcome: 'Evaluated raw versus sanitized alerts across two local models, measuring attack-success rate, precision, recall and added latency. Research paper in progress.'
  },
  {
    number: '04', name: 'Compliance Readiness Audit Tool', type: 'SOLO PROJECT', stack: 'Python · ISO/IEC 27001 · NIST CSF',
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
    <main>
      <nav className="nav shell">
        <a className="wordmark" href="#" aria-label="Parth Joshi home">PJ<span>.</span></a>
        <div className="nav-links">{links.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</div>
        <a className="availability" href="#contact"><span /> Open to opportunities</a>
      </nav>

      <section className="hero shell">
        <p className="eyebrow"><span className="eyebrow-line" /> A little about the person behind the screen</p>
        <h1>Curious by nature.<br /><em>Driven to build.</em></h1>
        <div className="hero-visual" aria-label="Interactive portrait of Parth Joshi">
          <DitherVeil src="/parth-portrait.jpeg" pattern="floyd" pixelSize={2} inkColor="#120f17" paperColor="#f4f1ea" revealRadius={200} softness={0.6} linger={1} fit="contain" rimColor="#a78bfa" palette="duotone" levels={2} contrast={1.15} brightness={0} rim={0} reverse={false} wander={false} clickBurst />
        </div>
        <div className="hero-bottom">
          <p className="intro">I'm Parth Joshi — a cybersecurity-focused computer science student exploring detection engineering, SOC operations, cloud security and the ways thoughtful engineering can make technology safer.</p>
          <a className="round-link" href="#about" aria-label="Scroll to about section"><ArrowDownRight /></a>
        </div>
        <div className="hero-index"><span>PORTFOLIO / 2026</span><span>PUNE, INDIA · OPEN TO THE WORLD</span></div>
      </section>

      <section className="about section shell" id="about">
        <p className="section-kicker">01 / THE PERSON</p>
        <div>
          <h2>More than a title.<br /><span>A work in progress.</span></h2>
          <p className="section-copy">I'm pursuing a B.Tech in Computer Science & Engineering (Cybersecurity) at Symbiosis Skills & Professional University. I learn by building, testing ideas in practical environments and understanding why systems behave the way they do. I value consistency over shortcuts, curiosity over assumptions, and work that solves a real problem.</p>
          <div className="quick-facts"><span>2027 GRADUATING CLASS</span><span>CGPA 8.0 / 10</span><span>NO ACTIVE BACKLOGS</span></div>
        </div>
      </section>

      <section className="work section shell" id="work">
        <p className="section-kicker">02 / SELECTED WORK</p>
        <div className="section-heading"><h2>Ideas turned<br /><span>into systems.</span></h2><p>Projects across endpoint visibility, cloud posture, AI security and compliance.</p></div>
        {projects.map(project => <article className="work-card project-card" key={project.number}>
          <span className="work-number">{project.number}</span>
          <div><p className="project-type">{project.type}</p><h3>{project.name}</h3><p>{project.description}</p><p className="project-outcome">{project.outcome}</p><span className="project-stack">{project.stack}</span></div>
          <span className="work-tag">VIEW DETAILS</span>
        </article>)}
      </section>

      <section className="experience section shell" id="experience">
        <p className="section-kicker">03 / EXPERIENCE</p>
        <div><h2>Learning by<br /><span>doing the work.</span></h2>
          {experience.map(item => <article className="timeline-item" key={item.company + item.date}><p className="timeline-date">{item.date}</p><h3>{item.role} <span>· {item.company}</span></h3><p>{item.detail}</p></article>)}
        </div>
      </section>

      <section className="skills section shell" id="skills">
        <p className="section-kicker">04 / TOOLKIT</p>
        <div><h2>Curiosity meets<br /><span>hands-on practice.</span></h2>
          <div className="skill-list">{skills.map(([name, values]) => <div className="skill-row" key={name}><h3>{name}</h3><p>{values}</p></div>)}</div>
          <p className="section-copy certs"><strong>Certifications & learning</strong><br />CCNA — Cisco · Cloud Security Fundamentals — Palo Alto Networks (June 2026) · TryHackMe SOC Level 1, SIEM analysis and incident response · Hack The Box enumeration, exploitation and privilege-escalation labs.</p>
        </div>
      </section>

      <section className="education section shell" id="journey">
        <p className="section-kicker">05 / EDUCATION</p>
        <div><h2>Building the<br /><span>foundations.</span></h2><h3>B.Tech, Computer Science & Engineering (Cybersecurity)</h3><p className="section-copy">Symbiosis Skills & Professional University, Pune · 2023–2027 (Expected)</p><p className="section-copy">Coursework: Operating Systems, Cloud Computing, Network Security, Cryptography, Ethical Hacking, Risk & Compliance.</p></div>
      </section>

      <section className="contact section shell" id="contact">
        <p className="section-kicker">06 / SAY HELLO</p>
        <div><h2>Have something<br /><em>in mind?</em></h2><p className="section-copy">Interested in cybersecurity, collaboration, internships or building something useful? I'd be glad to connect.</p>
          <a className="contact-link" href="mailto:joshiparth0103@gmail.com">Let's talk <ArrowUpRight /></a>
          <div className="contact-details"><a href="mailto:joshiparth0103@gmail.com">joshiparth0103@gmail.com</a><a href="https://www.linkedin.com/in/parth-joshi-8819b9286/" target="_blank" rel="noreferrer">LinkedIn <ExternalLink /></a><a href="https://github.com/threetheodrummer" target="_blank" rel="noreferrer">GitHub <ExternalLink /></a></div>
        </div>
      </section>

      <footer className="footer shell"><span>© {new Date().getFullYear()} PARTH JOSHI</span><span>MADE WITH CURIOSITY.</span><div className="socials"><a href="https://github.com/threetheodrummer" aria-label="GitHub"><Github /></a><a href="https://www.linkedin.com/in/parth-joshi-8819b9286/" aria-label="LinkedIn"><Linkedin /></a><a href="mailto:joshiparth0103@gmail.com" aria-label="Email"><Mail /></a></div></footer>
    </main>
  );
}
