import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight, ArrowRight, Github, Linkedin, Mail, Menu, X,
  Code2, PenLine, Sparkles, ExternalLink, MapPin, Download
} from "lucide-react";
import "./styles.css";

// PERSONALISE THIS FILE FIRST: replace the example links and contact details.
const profile = {
  name: "Pooja Shinde",
  email: "poojashindeps213@gmail.com",
  location: "India · Open to remote and On-site opportunities",
  github: "https://github.com/thepoojashinde",
  linkedin: "https://www.linkedin.com/in/the-pooja-shinde/",
  substack: "https://substack.com/@thedumpstersdiary",
  resume: "/resume.pdf", // Add your PDF to the public folder and name it resume.pdf
};

const projects = [
  {
    number: "01",
    name: "SkillBridge",
    type: "FULL-STACK · MERN",
    description: "An online course learning platform with student, instructor and admin workflows for authentication, course management, enrollment and learner progress.",
    details: "Built REST APIs with Node.js, Express and MongoDB for authentication, course management, enrollment and learner progress. Implemented JWT authentication and role-specific middleware. Integrated Razorpay using server-side order creation and HMAC-SHA256 payment-signature verification. Designed related data models for courses, sections, subsections and learner progress, including duplicate-completion checks.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "Razorpay"],
    demo: "https://marvelous-naiad-b70118.netlify.app/",
    github: "https://github.com/thepoojashinde/SkillBridge",
    recognition: "Finalist · ISTE Hackathon, Version Beta Conclave 2023–24",
    visual: "skillbridge"
  },
  {
    number: "02",
    name: "PetrolOps",
    type: "FULL-STACK · REAL-TIME SYSTEM",
    description: "A petrol pump management system for fuel inventory, sales, tanker deliveries, worker records and pump-machine management, with admin-specific data isolation.",
    details: "Designed worker and sales data relationships to support worker-wise fuel-sales tracking, machine assignments and fuel-wise reporting. Built REST APIs with JWT authentication and server-side validation. Used MongoDB transactions and conditional stock updates to maintain inventory consistency during concurrent sales. Integrated Socket.io for real-time notifications of sales, tanker deliveries and worker-machine activities.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Mongoose", "Socket.io", "Tailwind CSS", "JWT"],
    demo: "https://petrolops.vercel.app/",
    github: "https://github.com/thepoojashinde/PetrolOps",
    visual: "petrolops"
  },
  {
    number: "03",
    name: "Medical Image Denoising",
    type: "RESEARCH · DEEP LEARNING",
    description: "A low-dose CT image-denoising pipeline using Haar wavelet decomposition and a 4-channel U-Net, evaluated against DnCNN and ResUNet.",
    details: "Developed a Haar DWT-based 4-channel U-Net pipeline using the LIDC-IDRI dataset with synthetically generated Gaussian noise. Built preprocessing and reconstruction pipelines for DICOM CT scans, including intensity normalization, resizing and decomposition into LL, LH, HL and HH subbands. Implemented and evaluated the pipeline using TensorFlow/Keras and compared DWT-U-Net with DnCNN and ResUNet across different noise levels.",
    stack: ["Python", "TensorFlow/Keras", "DWT (Haar)", "U-Net", "DICOM", "LIDC-IDRI"],
    demo: "https://medical-image-denoising-v2-dmibhdhsmfrywz3enp6rnf.streamlit.app/",
    github: "https://github.com/thepoojashinde/medical-image-denoising-v2",
    metrics: ["36.65 dB PSNR", "0.939 SSIM", "0.878 FSIM"],
    visual: "research"
  }
];

const writing = [
  {
    category: "PERSONAL ESSAY",
    title: "2 suitcases",
    description: "A reflection on change, departures and letting go, beginning with the thought that life may be an act of letting go.",
    label: "Read on Substack",
    href: "https://substack.com/@thedumpstersdiary/p-227941871",
    image: "/images/two-suitcases.jpg",
    imageAlt: "Article cover image for 2 suitcases"
  },
  {
    category: "PERSONAL REFLECTION",
    title: "What do you want to be when you grow up?",
    description: "A playful inventory of childhood dreams, unexpected careers and the freedom to imagine becoming many different things.",
    label: "Read on Substack",
    href: "https://substack.com/@thedumpstersdiary/p-220735758",
    image: "/images/grow-up.webp",
    imageAlt: "Article cover image for What do you want to be when you grow up?"
  },
  {
    category: "OBSERVATIONS",
    title: "The quiet commentary in my head",
    description: "On the inner narrator that notices sunrises, birds, small encounters and the tension between observing life and being present in it.",
    label: "Read on Substack",
    href: "https://substack.com/@thedumpstersdiary/p-202661806",
    image: "/images/quiet-commentary.webp",
    imageAlt: "Article cover image for The quiet commentary in my head"
  },
  {
    category: "NOSTALGIA & REFLECTION",
    title: "Times when life felt slower",
    description: "A nostalgic note about handwritten letters, old routines, childhood rituals and the comfort of a world that moved more slowly.",
    label: "Read on Substack",
    href: "https://substack.com/@thedumpstersdiary/p-201997383",
    image: "/images/life-slower.jpg",
    imageAlt: "Article cover image for Times when life felt slower"
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    ["About", "#about"], ["Development", "#development"],
    ["Writing", "#writing"], ["Experience", "#experience"], ["Contact", "#contact"]
  ];

  return (
    <div className="site-shell">
      <div className="announcement"><span className="status-dot" /> OPEN TO OPPORTUNITIES <span className="announcement-divider">/</span> DEVELOPER · WRITER · CURIOUS HUMAN</div>
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={closeMenu}>pooja<span>.</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navLinks.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={14} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> A LITTLE ABOUT WHAT I DO</div>
            <h1>Building things.<br /><em>Writing stories.</em><br />Exploring everything<br className="desktop-break" /> in between.</h1>
            <p className="hero-description">I'm Pooja — a computer science student, developer and writer who enjoys turning ideas into experiences, both digital and written.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#development">Explore my work <ArrowUpRight size={16} /></a>
              <a className="text-link" href="#about">A little more about me <ArrowRight size={15} /></a>
            </div>
            <div className="hero-meta"><MapPin size={14} /> {profile.location}</div>
          </div>
          <div className="hero-art hero-portrait-wrap" aria-label="Portrait of Pooja Shinde">
            <div className="portrait-backdrop" />
            <img className="hero-portrait" src="/images/pooja-portrait.webp" alt="Pooja Shinde at an art exhibition" />
            <div className="portrait-note"><span>HELLO, I'M POOJA</span><strong>developer<br />& writer</strong></div>
            <div className="art-caption">A CREATIVE MIND WITH A TECHNICAL SIDE ↗</div>
          </div>
          <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /><span>01 — 05</span></div>
        </section>

        <section className="intro-band">
          <div className="section-wrap intro-inner">
            <span className="eyebrow light">THE SHORT VERSION</span>
            <p>I like the logic of <em>building</em> and the feeling of <em>finding the right words.</em> I’m happiest somewhere between the two.</p>
            <div className="intro-mark">PS<span>✳</span></div>
          </div>
        </section>

        <section className="section-wrap about-section section-pad" id="about">
          <div className="section-label"><span>01</span> / ABOUT</div>
          <div className="about-grid">
            <div className="about-visual-column">
              <h2>Curious by nature.<br /><em>Creative by choice.</em></h2>
              <figure className="about-portrait-frame">
                <img src="/images/pooja-portrait.webp" alt="Pooja Shinde at an art exhibition" />
                <figcaption>POOJA SHINDE · A LITTLE OUTSIDE THE CODE EDITOR</figcaption>
              </figure>
            </div>
            <div className="about-copy">
              <p className="large-copy">I'm a final-year Computer Science Engineering student at MANIT Bhopal, interested in creating useful digital products and communicating ideas clearly.</p>
              <p>On the development side, I work with JavaScript and the MERN stack to build web applications. On the writing side, I enjoy personal essays, storytelling and creating content that feels thoughtful and human.</p>
              <p>I'm currently looking for opportunities where I can learn, contribute and grow — in software development, content and communication, or somewhere those worlds meet.</p>
              <div className="skill-groups">
                <div><span className="mini-label">DEVELOPMENT</span><p>JavaScript · React · Node.js · Express · MongoDB · SQL · Git</p></div>
                <div><span className="mini-label">WRITING & CREATIVE</span><p>Content writing · Storytelling · Blog writing · Research · Editing</p></div>
              </div>
            </div>
          </div>
        </section>

        <section className="development-section section-pad" id="development">
          <div className="section-wrap">
            <div className="section-label"><span>02</span> / DEVELOPMENT</div>
            <div className="section-heading-row">
              <h2>Things I've <em>built.</em></h2>
              <p>A selection of projects where ideas<br />turned into working applications.</p>
            </div>
            <div className="project-list">
              {projects.map((project) => (
                <article className="project-card project-card-clickable" key={project.number} role="button" tabIndex={0}
                  aria-label={`View details for ${project.name}`}
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setSelectedProject(project); } }}>
                  <div className={`project-visual ${project.visual}`}>
                    <div className="visual-window">
                      <div className="window-bar"><i /><i /><i /><span>{project.name.toLowerCase().replaceAll(" ", "")}.app</span></div>
                      {project.visual === "skillbridge" && <div className="mock-learning"><div className="mock-side"><b>skillbridge.</b><i /><i /><i /><i /></div><div className="mock-main"><small>YOUR LEARNING SPACE</small><strong>Learn something<br /><em>new today.</em></strong><div className="mock-course-row"><i /><i /><i /></div></div></div>}
                      {project.visual === "petrolops" && <div className="mock-dashboard"><small>OVERVIEW / TODAY</small><strong>Operations dashboard</strong><div className="metric-row"><i /><i /><i /></div><div className="chart"><b /><b /><b /><b /><b /><b /><b /><b /></div></div>}
                      {project.visual === "research" && <div className="mock-research"><div className="scan scan-one" /><div className="scan scan-two" /><div className="scan scan-three" /><span>IMAGE PROCESSING / RESEARCH</span></div>}
                    </div>
                    <span className="visual-index">{project.number} / SELECTED WORK</span>
                  </div>
                  <div className="project-info">
                    <div className="project-type">{project.type}</div>
                    <h3>{project.name} <span className="project-open-icon"><ArrowUpRight size={18} /></span></h3>
                    <p>{project.description}</p>
                    <div className="tag-list">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
                    <div className="project-links">
                      <span className="project-details-hint">View project details <ArrowUpRight size={14} /></span>
                      <a href={project.demo} target="_blank" rel="noreferrer" onClick={(event) => event.stopPropagation()}>Live demo <ExternalLink size={14} /></a>
                      <a href={project.github} target="_blank" rel="noreferrer" onClick={(event) => event.stopPropagation()}>Source code <Github size={14} /></a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            {selectedProject && (
              <div className="project-modal-backdrop" role="presentation" onClick={() => setSelectedProject(null)}>
                <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" onClick={(event) => event.stopPropagation()}>
                  <button className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close project details"><X size={20} /></button>
                  <div className="project-type">{selectedProject.type}</div>
                  <h2 id="project-modal-title">{selectedProject.name}</h2>
                  <p className="modal-summary">{selectedProject.description}</p>
                  <div className="modal-detail-label">WHAT I WORKED ON</div>
                  <p className="modal-details">{selectedProject.details}</p>
                  {selectedProject.recognition && <p className="modal-recognition">{selectedProject.recognition}</p>}
                  {selectedProject.metrics && <div className="modal-metrics">{selectedProject.metrics.map(metric => <span key={metric}>{metric}</span>)}</div>}
                  <div className="tag-list modal-tags">{selectedProject.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
                  <div className="modal-actions">
                    <a className="button button-dark" href={selectedProject.demo} target="_blank" rel="noreferrer">Open live project <ExternalLink size={15} /></a>
                    <a className="button button-outline" href={selectedProject.github} target="_blank" rel="noreferrer">View source code <Github size={15} /></a>
                  </div>
                </section>
              </div>
            )}
          </div>
        </section>

        <section className="writing-section section-pad" id="writing">
          <div className="section-wrap">
            <div className="section-label"><span>03</span> / WRITING</div>
            <div className="writing-head">
              <div><h2>Words, thoughts<br />& <em>little observations.</em></h2></div>
              <div className="writing-aside"><PenLine size={20} /><p>I like writing about the things we notice, the things we remember, and the ideas worth spending a little more time with.</p>{profile.substack ? <a href={profile.substack} target="_blank" rel="noreferrer">Find me on Substack <ArrowUpRight size={14} /></a> : <span className="edit-hint">Add your Substack link in src/main.jsx</span>}</div>
            </div>
            <div className="writing-grid">
              {writing.map((item, index) => (
                <article className="writing-card" key={item.title}>
                  <a className={`writing-art art-${index + 1}`} href={item.href} target="_blank" rel="noreferrer" aria-label={`Read ${item.title} on Substack`}>
                    <img src={item.image} alt={item.imageAlt} loading="lazy" />
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <i>↗</i>
                  </a>
                  <div className="writing-category">{item.category}</div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="writing-foot"><span>{item.label}</span>{item.href ? <a href={item.href} target="_blank" rel="noreferrer">Read piece <ArrowUpRight size={14} /></a> : <span className="edit-hint">Add your published link</span>}</div>
                </article>
              ))}
            </div>
            <div className="writing-note"><Sparkles size={16} /> A few pieces from my Substack publication, The Dumpster’s Diary. Open any cover to read the full piece.</div>
          </div>
        </section>

        <section className="experience-section section-pad" id="experience">
          <div className="section-wrap">
            <div className="section-label"><span>04</span> / EXPERIENCE</div>
            <h2>A few chapters<br /><em>so far.</em></h2>
            <div className="timeline">
              <div className="timeline-item"><span className="timeline-date">COLLEGE · MANIT BHOPAL</span><div><h3>ISTE SC MANIT</h3><p className="timeline-role">Quizzer Head · Former Executive, Quizzer & Content Writer</p><p>Contributed to student-society activities, quiz initiatives and content-related work. Add specific events, writing examples and measurable contributions here.</p></div></div>
              <div className="timeline-item"><span className="timeline-date">RESEARCH EXPERIENCE</span><div><h3>Medical Image Denoising</h3><p className="timeline-role">Research Intern · IIITDM Jabalpur</p><p>Worked on medical image denoising, exploring image-processing methods and deep-learning approaches under faculty guidance.</p></div></div>
              <div className="timeline-item"><span className="timeline-date">EDUCATION</span><div><h3>MANIT Bhopal</h3><p className="timeline-role">B.Tech · Computer Science & Engineering</p><p>Building a foundation in computer science while exploring the intersection of technology, communication and creativity.</p></div></div>
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="section-wrap contact-inner">
            <div className="section-label light"><span>05</span> / CONTACT</div>
            <div className="contact-content">
              <div><span className="eyebrow light">HAVE SOMETHING IN MIND?</span><h2>Let's make<br /><em>something good.</em></h2></div>
              <div className="contact-right"><p>I'm open to full-time internships, freelance projects, collaborations and conversations. If you think we'd make a good team, I'd love to hear from you.</p><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={19} /></a></div>
            </div>
            <div className="social-row">
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={13} /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={13} /></a>
              {profile.substack && <a href={profile.substack} target="_blank" rel="noreferrer"><PenLine size={16} /> Substack <ArrowUpRight size={13} /></a>}
              <a href={`mailto:${profile.email}`}><Mail size={16} /> Email <ArrowUpRight size={13} /></a>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer"><div className="section-wrap footer-inner"><a className="wordmark" href="#home">pooja<span>.</span></a><span>MADE WITH CURIOSITY & A LITTLE TOO MUCH COFFEE.</span><a href="#home">BACK TO TOP ↑</a><span>© {new Date().getFullYear()} POOJA SHINDE</span></div></footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App /></React.StrictMode>);
