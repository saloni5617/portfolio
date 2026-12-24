
import { useEffect, useState } from "react";

import {
  Mail,
  Menu,
  X,
  Sun,
  Moon,
  Download,
  ExternalLink,
  ArrowUpRight,
  Code2,
  GraduationCap,
  Award,
  Send,
  ArrowUp,
  Sparkles,
  Globe,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";
import "./App.css";

// PROJECTS
const projects = [
  {
    title: "My True Travels",
    category: "React",
    description:
      "An India tourism platform to explore destinations, heritage, beaches and travel experiences.",
    tech: ["React", "Vite", "CSS"],
    icon: "🌍",
    github: "https://github.com/",
    demo: "#",
  },
  {
    title: "Team Productivity Suite",
    category: "MERN",
    description:
      "A team productivity application for managing attendance, tasks, reports and team activities.",
    tech: ["React", "Node.js", "MongoDB"],
    icon: "📊",
    github: "https://github.com/",
    demo: "#",
  },
  {
    title: "Portfolio Website",
    category: "React",
    description:
      "A responsive personal portfolio with theme switching and interactive project sections.",
    tech: ["React", "JavaScript", "CSS"],
    icon: "💻",
    github: "https://github.com/",
    demo: "#",
  },
];

// SKILLS
const skills = [
  { name: "HTML5", category: "Frontend", icon: "🌐" },
  { name: "CSS3", category: "Frontend", icon: "🎨" },
  { name: "JavaScript", category: "Frontend", icon: "⚡" },
  { name: "React.js", category: "Frontend", icon: "⚛️" },
  { name: "Node.js", category: "Backend", icon: "🟢" },
  { name: "Express.js", category: "Backend", icon: "🚀" },
  { name: "MongoDB", category: "Backend", icon: "🍃" },
  { name: "Java", category: "Programming", icon: "☕" },
  { name: "Python", category: "Programming", icon: "🐍" },
  { name: "Git & GitHub", category: "Tools", icon: "🐙" },
  { name: "SQL", category: "Database", icon: "🗄️" },
  { name: "VS Code", category: "Tools", icon: "💻" },
];

// NAVBAR
function Navbar({ theme, setTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    "Home",
    "About",
    "Skills",
    "Projects",
    "Experience",
    "Resume",
    "Contact",
  ];

  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        <span className="logo-icon">S</span>
        Saloni<span className="purple">.</span>
      </a>

      <div className={`nav-links ${menuOpen ? "show" : ""}`}>
        {links.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            onClick={() => setMenuOpen(false)}
          >
            {link}
          </a>
        ))}
      </div>

      <div className="nav-actions">
        <button
          className="icon-btn"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
        </button>

        <a href="#contact" className="nav-hire">
          Let's Talk <ArrowUpRight size={16} />
        </a>

        <button
          className="icon-btn mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </nav>
  );
}

// HOME
function Home() {
  return (
    <section id="home" className="hero section">
      <div className="hero-content">
        <div className="availability">
          <span className="status-dot"></span>
          Welcome to my portfolio
        </div>

        <p className="hello">HELLO, I'M</p>

        <h1>
          Saloni <span className="gradient-text">Kumari</span>
        </h1>

        <h2>
          I'm a <span className="gradient-text">Full Stack Developer</span>
        </h2>

        <p className="hero-description">
          I am a B.Tech student passionate about building beautiful,
          responsive and user-friendly web applications. I enjoy
          learning new technologies and turning ideas into reality.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn primary-btn">
            Explore My Work <ArrowUpRight size={18} />
          </a>

          <a href="#contact" className="btn secondary-btn">
            Contact Me <Mail size={17} />
          </a>
        </div>

        <div className="social-links">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>

          <a href="mailto:your-email@example.com" aria-label="Email">
            <Mail />
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="orbit orbit-one"></div>
        <div className="orbit orbit-two"></div>

        <div className="profile-frame">
          <img src="/profile.jpg" alt="Saloni Kumari" />
        </div>

        <div className="floating-card card-top">
          <Code2 /> <span>Creative Developer</span>
        </div>

        <div className="floating-card card-bottom">
          <Sparkles /> <span>Always Learning</span>
        </div>
      </div>

      <a href="#about" className="scroll-indicator">
        SCROLL TO EXPLORE ↓
      </a>
    </section>
  );
}

// ABOUT
function About() {
  return (
    <section id="about" className="section">
      <div className="section-heading">
        <span className="section-label">GET TO KNOW ME</span>

        <h2>
          About <span className="gradient-text">Me</span>
        </h2>

        <p>A little introduction about my journey.</p>
      </div>

      <div className="about-grid">
        <div className="about-card about-main">
          <div className="about-icon">
            <GraduationCap size={28} />
          </div>

          <h3>My Journey</h3>

          <p>
            I am Saloni Kumari, a B.Tech third-year student interested
            in Full Stack Development. I enjoy creating web applications
            and continuously improving my programming skills.
          </p>

          <p>
            My goal is to become a skilled developer, work on meaningful
            projects and contribute to real-world software solutions.
          </p>
        </div>

        <div className="about-card">
          <div className="about-icon">
            <Code2 size={26} />
          </div>

          <h3>What I Do</h3>

          <p>
            Frontend development, React applications and learning
            backend technologies.
          </p>
        </div>

        <div className="about-card">
          <div className="about-icon">
            <Globe size={26} />
          </div>

          <h3>My Focus</h3>

          <p>
            Building responsive websites, improving problem-solving
            and learning modern technologies.
          </p>
        </div>
      </div>
    </section>
  );
}

// SKILLS
function Skills() {
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    "Frontend",
    "Backend",
    "Programming",
    "Database",
    "Tools",
  ];

  const filtered =
    category === "All"
      ? skills
      : skills.filter((skill) => skill.category === category);

  return (
    <section id="skills" className="section alternate-section">
      <div className="section-heading">
        <span className="section-label">MY EXPERTISE</span>

        <h2>
          Technical <span className="gradient-text">Skills</span>
        </h2>

        <p>Technologies and tools I work with and continue to learn.</p>
      </div>

      <div className="filter-list">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`filter-btn ${category === c ? "active" : ""}`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="skills-grid">
        {filtered.map((skill) => (
          <div className="skill-card" key={skill.name}>
            <span className="skill-emoji">{skill.icon}</span>
            <h3>{skill.name}</h3>
            <p>{skill.category}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// PROJECTS
function Projects() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const categories = ["All", "React", "MERN"];

  const filtered = projects.filter(
    (project) =>
      (filter === "All" || project.category === filter) &&
      (project.title.toLowerCase().includes(search.toLowerCase()) ||
        project.tech.join(" ").toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <section id="projects" className="section">
      <div className="section-heading">
        <span className="section-label">MY RECENT WORK</span>

        <h2>
          Featured <span className="gradient-text">Projects</span>
        </h2>

        <p>Some projects I have worked on.</p>
      </div>

      <div className="project-controls">
        <div className="filter-list">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`filter-btn ${filter === c ? "active" : ""}`}
            >
              {c}
            </button>
          ))}
        </div>

        <input
          className="search-input"
          placeholder="Search projects..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="projects-grid">
        {filtered.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-preview">
              <span>{project.icon}</span>
              <span className="project-category">{project.category}</span>
            </div>

            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="tech-tags">
                {project.tech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>

              <div className="project-actions">
                <button
                  className="text-btn"
                  onClick={() => setSelected(project)}
                >
                  View Details <ArrowUpRight size={16} />
                </button>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <FaGithub />
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Live demo"
                >
                  <ExternalLink />
                </a>
              </div>
            </div>
          </article>
        ))}

        {filtered.length === 0 && (
          <p className="empty-message">No projects found.</p>
        )}
      </div>

      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div
            className="project-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelected(null)}
            >
              <X />
            </button>

            <span className="modal-emoji">{selected.icon}</span>
            <h2>{selected.title}</h2>
            <p>{selected.description}</p>

            <div className="tech-tags">
              {selected.tech.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>

            <a
              className="btn primary-btn"
              href={selected.github}
              target="_blank"
              rel="noreferrer"
            >
              View on GitHub <FaGithub size={17} />
            </a>
          </div>
        </div>
      )}
    </section>
  );
}

// EXPERIENCE AND ACHIEVEMENTS
function Experience() {
  const items = [
    {
      icon: <GraduationCap />,
      title: "B.Tech – Third Year",
      place: "Engineering Education",
      detail:
        "Learning programming, web development and software engineering.",
    },
    {
      icon: <Award />,
      title: "NPTEL – Data Structures and Algorithm Design",
      place: "IIT Kanpur",
      detail:
        "Completed a 12-week course in Data Structures and Algorithm Design.",
    },
    {
      icon: <Award />,
      title: "Infosys Springboard – C Programming",
      place: "Infosys Springboard",
      detail: "Completed C programming learning and certification.",
    },
  ];

  return (
    <section id="experience" className="section alternate-section">
      <div className="section-heading">
        <span className="section-label">MY JOURNEY</span>

        <h2>
          Education & <span className="gradient-text">Achievements</span>
        </h2>

        <p>My learning journey and milestones.</p>
      </div>

      <div className="timeline">
        {items.map((item, i) => (
          <div className="timeline-item" key={item.title}>
            <div className="timeline-icon">{item.icon}</div>

            <div className="timeline-content">
              <span className="timeline-number">0{i + 1}</span>
              <h3>{item.title}</h3>
              <h4>{item.place}</h4>
              <p>{item.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// RESUME
function Resume() {
  return (
    <section id="resume" className="section alternate-section">
      <div className="section-heading">
        <span className="section-label">MY PROFILE</span>

        <h2>
          My <span className="gradient-text">Resume</span>
        </h2>

        <p>Explore my academic background and professional profile.</p>
      </div>

      <div className="resume-card">
        <div className="resume-icon">
          <Download size={35} />
        </div>

        <h3>Saloni Kumari - Resume</h3>

        <p>
          Interested in Full Stack Development, React.js and building
          real-world web applications.
        </p>

        <div className="resume-buttons">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="btn secondary-btn"
          >
            <ExternalLink size={17} /> View Resume
          </a>

          <a
            href="/resume.pdf"
            download="Saloni_Kumari_Resume.pdf"
            className="btn primary-btn"
          >
            <Download size={17} /> Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}

// CONTACT
function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.subject.trim() ||
      !form.message.trim()
    ) {
      setError("Please fill in all fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;

    const mailto = `mailto:your-email@example.com?subject=${encodeURIComponent(
      form.subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;

    setError(
      "Your email application is opening. Please send the message there."
    );
  };

  return (
    <section id="contact" className="section">
      <div className="section-heading">
        <span className="section-label">LET'S CONNECT</span>

        <h2>
          Get In <span className="gradient-text">Touch</span>
        </h2>

        <p>Have an opportunity or an interesting idea? Let's talk.</p>
      </div>

      <div className="contact-grid">
        <div className="contact-info">
          <h3>Let's work together!</h3>

          <p>
            I'm interested in learning, collaborating and exploring
            new opportunities in web development.
          </p>

          <a href="mailto:your-email@example.com" className="contact-link">
            <Mail /> your-email@example.com
          </a>

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="contact-link"
          >
            <FaGithub /> GitHub Profile
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="contact-link"
          >
            <FaLinkedin /> LinkedIn Profile
          </a>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <input
              placeholder="Your Name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />

            <input
              type="email"
              placeholder="Your Email"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
            />
          </div>

          <input
            placeholder="Subject"
            value={form.subject}
            onChange={(e) =>
              setForm({ ...form, subject: e.target.value })
            }
          />

          <textarea
            rows="6"
            placeholder="Your Message"
            value={form.message}
            onChange={(e) =>
              setForm({ ...form, message: e.target.value })
            }
          />

          {error && <p className="form-message">{error}</p>}

          <button className="btn primary-btn" type="submit">
            Send Message <Send size={17} />
          </button>
        </form>
      </div>
    </section>
  );
}

// FOOTER
function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="logo">
        <span className="logo-icon">S</span> Saloni
        <span className="purple">.</span>
      </a>

      <p>Designed & built with ❤️ by Saloni Kumari</p>

      <p>© {new Date().getFullYear()} All rights reserved.</p>
    </footer>
  );
}

// MAIN APP
export default function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("portfolio-theme") || "dark"
  );

  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 400);

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="app">
      <Navbar theme={theme} setTheme={setTheme} />

      <main>
        <Home />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Resume />
        <Contact />
      </main>

      <Footer />

      {showTop && (
        <button
          className="back-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
        >
          <ArrowUp />
        </button>
      )}
    </div>
  );
}
