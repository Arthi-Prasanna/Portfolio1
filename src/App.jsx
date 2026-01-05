import React, { useState } from 'react';
import './App.css';
import { motion } from 'framer-motion';
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code2,
  Database,
  Layout,
  Settings,
  Users,
  MessageSquare,
  ChevronRight,
  ArrowUpRight,
  CheckCircle2
} from 'lucide-react';
import logo from './assets/logo.jpg';

const App = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  };

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="layout">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            <img src={logo} alt="Venturemond Logo" className="logo-img" />
            venturemond
          </div>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact" className="nav-cta">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="hero-section">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-content"
        >
          <div className="hero-badge">Available for new ventures</div>
          <h1 className="hero-title">
            Founder & <span className="highlight">Product Builder</span>
          </h1>
          <p className="hero-subtitle">
            I build and ship high-impact digital products. Focused on execution,
            scalability, and creating seamless user experiences that drive growth.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View Projects <ChevronRight size={18} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Let's Talk
            </a>
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <motion.div
          className="section-header"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <span className="section-tag">About Me</span>
          <h2 className="section-title">Driven by execution</h2>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-text"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <p>
              I'm a builder at heart. My approach is simple: identify problems,
              architect solutions, and execute relentlessly. I believe in shipping
              early and iterating based on real-world feedback.
            </p>
            <p>
              With experience in early-stage SaaS and venture building, I understand
              the balance between speed-to-market and technical excellence.
              I don't just write code; I build businesses.
            </p>
          </motion.div>
          <motion.div
            className="about-highlights"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.div variants={fadeInUp} className="highlight-item">
              <CheckCircle2 className="highlight-icon" />
              <div>
                <h4>Problem-Solving Mindset</h4>
                <p>Turning complex challenges into elegant, scalable solutions.</p>
              </div>
            </motion.div>
            <motion.div variants={fadeInUp} className="highlight-item">
              <CheckCircle2 className="highlight-icon" />
              <div>
                <h4>Execution Over Ideas</h4>
                <p>Turning vision into reality through disciplined shipping cycles.</p>
              </div>
            </motion.div>
            <motion.div variants={fadeInUp} className="highlight-item">
              <CheckCircle2 className="highlight-icon" />
              <div>
                <h4>Continuous Learning</h4>
                <p>Constantly evolving with the latest tech and market trends.</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills-section">
        <motion.div
          className="section-header"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <span className="section-tag">Expertise</span>
          <h2 className="section-title">Technical Foundation</h2>
        </motion.div>

        <div className="skills-grid">
          <SkillCard
            title="Frontend"
            icon={<Layout size={24} />}
            skills={['React', 'Next.js', 'TypeScript', 'Tailwind', 'Framer Motion']}
          />
          <SkillCard
            title="Backend"
            icon={<Code2 size={24} />}
            skills={['Node.js', 'Python', 'Go', 'GraphQL', 'REST APIs']}
          />
          <SkillCard
            title="Databases"
            icon={<Database size={24} />}
            skills={['PostgreSQL', 'MongoDB', 'Redis', 'Supabase', 'Edge DB']}
          />
          <SkillCard
            title="Tools & Platforms"
            icon={<Settings size={24} />}
            skills={['Vercel', 'AWS', 'Docker', 'Git', 'CI/CD Pipelines']}
          />
          <SkillCard
            title="Leadership"
            icon={<Users size={24} />}
            skills={['Product Strategy', 'Team Lead', 'MVP Scoping', 'Growth']}
          />
          <SkillCard
            title="Communication"
            icon={<MessageSquare size={24} />}
            skills={['Public Speaking', 'Technical Writing', 'Stakeholder Mgmt']}
          />
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects-section">
        <motion.div
          className="section-header"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <span className="section-tag">Case Studies</span>
          <h2 className="section-title">Latest Ventures</h2>
        </motion.div>

        <div className="projects-grid">
          <ProjectCard
            name="VentureFlow"
            desc="An all-in-one operating system for venture studios to manage deal flow and portfolio companies."
            tags={['Next.js', 'PostgreSQL', 'Prisma']}
            github="#"
            demo="#"
          />
          <ProjectCard
            name="SaaS Metrics Lite"
            desc="Lightweight dashboard for early-stage founders to track MRR, Churn, and LTV with zero setup."
            tags={['React', 'Node.js', 'Stripe API']}
            github="#"
            demo="#"
          />
          <ProjectCard
            name="Nexus Lab"
            desc="AI-powered research assistant for product teams to synthesize user interviews and feedback."
            tags={['Python', 'OpenAI', 'Next.js']}
            github="#"
            demo="#"
          />
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="experience-section">
        <motion.div
          className="section-header"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <span className="section-tag">Timeline</span>
          <h2 className="section-title">Professional Journey</h2>
        </motion.div>

        <div className="experience-list">
          <ExperienceItem
            company="Founder Hub"
            role="Co-Founder & CTO"
            period="2023 - Present"
            bullets={[
              "Led technical strategy and product development for a founder-focused community platform.",
              "Scaled infrastructure to support 10k+ active users within the first 6 months.",
              "Managed a distributed team of 5 engineers and 2 product designers."
            ]}
          />
          <ExperienceItem
            company="Launch Studio"
            role="Senior Product Engineer"
            period="2021 - 2023"
            bullets={[
              "Spearheaded the development of 4 MVPs from concept to launch for studio portfolio companies.",
              "Implemented core design systems that reduced UI development time by 40%.",
              "Optimized cloud spend by 30% through architecture refactoring."
            ]}
          />
          <ExperienceItem
            company="TechFlow Inc."
            role="Software Engineering Intern"
            period="2020 - 2021"
            bullets={[
              "Developed key features for the main dashboard using React and GraphQL.",
              "Collaborated with the UX team to improve accessibility and user flow.",
              "Maintained test coverage and resolved critical bugs in production."
            ]}
          />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="contact-container">
          <motion.div
            className="contact-info"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <span className="section-tag">Get in Touch</span>
            <h2 className="section-title">Let's build something <br /> remarkable together.</h2>
            <p className="contact-desc">
              Whether you have a venture idea, a project to build, or just want to
              chat about product strategy, I'm always open to new connections.
            </p>
            <div className="contact-links">
              <a href="mailto:hello@venturemond.com" className="contact-link">
                <Mail size={20} /> hello@venturemond.com
              </a>
              <a href="https://linkedin.com" className="contact-link">
                <Linkedin size={20} /> LinkedIn
              </a>
              <a href="https://github.com" className="contact-link">
                <Github size={20} /> GitHub
              </a>
            </div>
          </motion.div>

          <motion.form
            className="contact-form"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">How can I help you?</label>
              <textarea
                id="message"
                name="message"
                rows="4"
                placeholder="Tell me about your project..."
                value={formData.message}
                onChange={handleInputChange}
                required
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary btn-full">
              Send Message
            </button>
          </motion.form>
        </div>
      </section>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Venturemond. Built with focus.</p>
      </footer>
    </div>
  );
};

const SkillCard = ({ title, icon, skills }) => (
  <motion.div
    className="skill-card"
    whileHover={{ y: -5 }}
    transition={{ duration: 0.2 }}
  >
    <div className="skill-icon">{icon}</div>
    <h3>{title}</h3>
    <div className="skill-tags">
      {skills.map((skill, i) => (
        <span key={i} className="skill-tag-item">{skill}</span>
      ))}
    </div>
  </motion.div>
);

const ProjectCard = ({ name, desc, tags, github, demo }) => (
  <motion.div
    className="project-card"
    initial={{ opacity: 0, scale: 0.98 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    whileHover={{ y: -8 }}
  >
    <div className="project-content">
      <h3 className="project-name">{name}</h3>
      <p className="project-desc">{desc}</p>
      <div className="project-tags">
        {tags.map((tag, i) => (
          <span key={i} className="project-tag-pill">{tag}</span>
        ))}
      </div>
      <div className="project-links">
        {github && (
          <a href={github} className="project-link-btn">
            <Github size={18} /> Code
          </a>
        )}
        {demo && (
          <a href={demo} className="project-link-btn primary">
            <ExternalLink size={18} /> Live Demo
          </a>
        )}
      </div>
    </div>
  </motion.div>
);

const ExperienceItem = ({ company, role, period, bullets }) => (
  <motion.div
    className="experience-item"
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
  >
    <div className="exp-header">
      <div className="exp-info">
        <h3>{company}</h3>
        <p className="exp-role">{role}</p>
      </div>
      <span className="exp-period">{period}</span>
    </div>
    <ul className="exp-bullets">
      {bullets.map((bullet, i) => (
        <li key={i}>{bullet}</li>
      ))}
    </ul>
  </motion.div>
);

export default App;
