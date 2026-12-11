
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Code2,
  BrainCircuit,
  Globe,
  Sparkles,
  GraduationCap,
  Menu,
  X,
} from "lucide-react";

import profilePic from "./assets/profile.jpeg";
import "./index.css";

/* EMAIL CONFIGURATION */

const EMAIL = "faisalrahmat786@gmail.com";
const EMAIL_LINK = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`;

/* PROJECT DATA */

const projects = [
  {
    number: "01",
    title: "Nova AI Chatbot",
    category: "Artificial Intelligence",
    description:
      "An AI chatbot application designed to provide interactive conversations with a clean and user-friendly interface.",
    tech: ["Python", "Streamlit", "AI"],
    link: "https://github.com/faisalrahmat2715/Nova-AI-Chatbot",
  },
  {
    number: "02",
    title: "Student Performance Predictor",
    category: "Machine Learning",
    description:
      "A machine learning project that analyzes student data and predicts academic performance.",
    tech: ["Python", "Pandas", "Scikit-learn"],
    link: "https://github.com/faisalrahmat2715/Student_Performance_Predictor",
  },
  {
    number: "03",
    title: "Personal Portfolio",
    category: "Web Development",
    description:
      "A personal portfolio website showcasing my skills, projects, education, and development journey.",
    tech: ["React", "JavaScript", "CSS"],
    link: "https://github.com/faisalrahmat2715",
  },
];

/* SKILLS DATA */

const skillGroups = [
  {
    number: "01",
    title: "Programming",
    category: "CORE DEVELOPMENT",
    icon: <Code2 size={22} />,
    description:
      "Building programming fundamentals and logical problem-solving skills.",
    skills: ["Python", "C", "JavaScript"],
  },
  {
    number: "02",
    title: "AI & Machine Learning",
    category: "INTELLIGENT SYSTEMS",
    icon: <BrainCircuit size={22} />,
    description:
      "Exploring intelligent systems, data analysis, and machine learning concepts.",
    skills: ["ML Fundamentals", "Pandas", "NumPy", "Scikit-learn"],
  },
  {
    number: "03",
    title: "Web Development",
    category: "DIGITAL EXPERIENCES",
    icon: <Globe size={22} />,
    description:
      "Creating modern, responsive, and interactive web experiences.",
    skills: ["HTML", "CSS", "React", "Tailwind CSS"],
  },
  {
    number: "04",
    title: "Tools",
    category: "DEVELOPMENT WORKFLOW",
    icon: <Sparkles size={22} />,
    description:
      "Using development tools to build, manage, and test projects.",
    skills: ["Git", "GitHub", "VS Code", "Streamlit"],
  },
];

/* NAVIGATION DATA */

const navItems = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Education", "#education"],
  ["Contact", "#contact"],
];

/* ANIMATION SETTINGS */

const reveal = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

/* SECTION HEADING */

function SectionHeading({ eyebrow, title, description }) {
  return (
    <motion.div
      className="section-heading"
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </motion.div>
  );
}

/* MAGNETIC BUTTON */

function MagneticButton({ children, className = "", ...props }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();

    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    setPosition({
      x: x * 0.15,
      y: y * 0.15,
    });
  };

  const resetPosition = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.a
      {...props}
      className={`magnetic-button ${className}`}
      animate={{
        x: position.x,
        y: position.y,
      }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 15,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetPosition}
    >
      {children}
    </motion.a>
  );
}

/* CUSTOM CURSOR */

function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const moveCursor = (event) => {
      setPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const target = event.target;

      setIsHovering(
        Boolean(
          target.closest(
            "button, a, .project-showcase-card, .skill-card"
          )
        )
      );
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  return (
    <>
      <motion.div
        className={`custom-cursor-ring ${
          isHovering ? "cursor-hover" : ""
        }`}
        animate={{
          x: position.x - (isHovering ? 25 : 18),
          y: position.y - (isHovering ? 25 : 18),
          width: isHovering ? 50 : 36,
          height: isHovering ? 50 : 36,
        }}
        transition={{
          type: "spring",
          stiffness: 180,
          damping: 20,
        }}
      />

      <div
        className="custom-cursor-dot"
        style={{
          left: position.x,
          top: position.y,
        }}
      />
    </>
  );
}

/* PARTICLE BACKGROUND */

function ParticleBackground() {
  return (
    <div className="particle-background">
      {Array.from({ length: 35 }).map((_, index) => (
        <span
          className="particle"
          key={index}
          style={{
            left: `${(index * 37) % 100}%`,
            top: `${(index * 53) % 100}%`,
            animationDelay: `${(index % 7) * 0.6}s`,
            animationDuration: `${5 + (index % 6)}s`,
          }}
        />
      ))}

      <div className="light-orb orb-purple" />
      <div className="light-orb orb-blue" />
      <div className="light-orb orb-pink" />
    </div>
  );
}

/* 3D TILT CARD */

function TiltCard({ children, className = "" }) {
  const handleMouseMove = (event) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const rotateY = (x / rect.width - 0.5) * 12;
    const rotateX = (0.5 - y / rect.height) * 12;

    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);

    card.style.transform = `
      perspective(1000px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateY(-8px)
    `;
  };

  const handleMouseLeave = (event) => {
    event.currentTarget.style.transform = `
      perspective(1000px)
      rotateX(0deg)
      rotateY(0deg)
      translateY(0px)
    `;
  };

  return (
    <div
      className={`tilt-card ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
}

/* PROJECT / SKILL 3D TILT CARD */

function ProjectTiltCard({
  children,
  className = "",
  delay = 0,
}) {
  const handleMouseMove = (event) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const rotateY = (x / rect.width - 0.5) * 14;
    const rotateX = (0.5 - y / rect.height) * 14;

    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);

    card.style.transform = `
      perspective(1000px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateY(-8px)
    `;
  };

  const handleMouseLeave = (event) => {
    event.currentTarget.style.transform = `
      perspective(1000px)
      rotateX(0deg)
      rotateY(0deg)
      translateY(0px)
    `;
  };

  return (
    <motion.article
      className={`project-showcase-card ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{
        opacity: 0,
        y: 60,
        scale: 0.94,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration: 0.7,
        delay,
        ease: "easeOut",
      }}
    >
      {children}
    </motion.article>
  );
}

/* TYPING ANIMATION */

function TypingText() {
  const roles = [
    "Artificial Intelligence Enthusiast",
    "Machine Learning Explorer",
    "Python Developer",
    "Web Development Learner",
  ];

  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout;

    if (text.length < currentRole.length) {
      timeout = setTimeout(() => {
        setText(currentRole.slice(0, text.length + 1));
      }, 85);
    } else {
      timeout = setTimeout(() => {
        setText("");
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 1500);
    }

    return () => clearTimeout(timeout);
  }, [text, roleIndex]);

  return (
    <div className="typing-container">
      <span className="typing-label">I'M INTERESTED IN</span>
      <div className="typing-text">
        {text}
        <span className="typing-cursor">|</span>
      </div>
    </div>
  );
}

/* SCROLL PROGRESS */

function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;

      const currentProgress =
        scrollable > 0
          ? (window.scrollY / scrollable) * 100
          : 0;

      setProgress(currentProgress);
    };

    updateProgress();

    window.addEventListener("scroll", updateProgress, {
      passive: true,
    });

    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <div className="scroll-progress">
      <div
        className="scroll-progress-bar"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

/* BACK TO TOP */

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      className="floating-back-top"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        })
      }
      aria-label="Back to top"
      title="Back to top"
    >
      ↑
    </button>
  );
}

/* SCROLL REVEAL */

function ScrollReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll(
      "main section:not(.hero)"
    );

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => {
        element.classList.add("section-visible");
      });

      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("section-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    elements.forEach((element) => {
      element.classList.add("section-reveal");
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return null;
}

/* INTERACTIVE SKILLS SECTION */

function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = [
    "All",
    "Programming",
    "AI & Machine Learning",
    "Web Development",
    "Tools",
  ];

  const filteredGroups =
    activeFilter === "All"
      ? skillGroups
      : skillGroups.filter(
          (group) => group.title === activeFilter
        );

  return (
    <section
      className="skills-section section-padding"
      id="skills"
    >
      <div className="section-container">
        <SectionHeading
          eyebrow="02 / MY SKILLS"
          title="My technical arsenal."
          description="Technologies and tools I'm exploring, learning, and using to build meaningful projects."
        />

        <motion.div
          className="skills-intro"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="skills-intro-icon">
            <BrainCircuit size={30} />
          </div>

          <div>
            <span className="eyebrow">
              CONSTANTLY LEARNING
            </span>

            <h3>
              Learning today.
              <span> Building tomorrow.</span>
            </h3>

            <p>
              Exploring different technologies and improving
              my skills through hands-on projects and practice.
            </p>
          </div>

          <div className="skills-intro-decoration">
            <Sparkles size={75} />
          </div>
        </motion.div>

        <div className="skills-filters">
          {filters.map((filter) => (
            <button
              type="button"
              key={filter}
              className={
                activeFilter === filter
                  ? "skill-filter active"
                  : "skill-filter"
              }
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
            >
              {filter === "All" && <Sparkles size={15} />}
              {filter}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="projects-showcase-grid skills-projects-grid"
        >
          {filteredGroups.map((group, index) => (
            <ProjectTiltCard
              key={group.title}
              delay={index * 0.12}
              className="skill-project-card"
            >
              <div className="project-showcase-spotlight" />

              <div className="project-showcase-content">
                <div className="project-showcase-top">
                  <span className="project-showcase-number">
                    {group.number}
                  </span>

                  <div className="project-showcase-icon">
                    {group.icon}
                  </div>
                </div>

                <span className="project-showcase-category">
                  {group.category}
                </span>

                <h3>{group.title}</h3>

                <p className="project-showcase-description">
                  {group.description}
                </p>

                <div className="project-showcase-tech">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>

                <div className="project-showcase-link skill-card-footer">
                  <span>CONTINUOUS LEARNING</span>
                  <ArrowUpRight size={17} />
                </div>
              </div>
            </ProjectTiltCard>
          ))}
        </motion.div>

        <motion.div
          className="skills-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <span className="skills-bottom-line" />

          <p>
            <Sparkles size={16} />
            Always learning. Always evolving.
          </p>

          <span className="skills-bottom-line" />
        </motion.div>
      </div>
    </section>
  );
}

/* MAIN APP */

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  /* ACTIVE NAVIGATION OBSERVER */

  useEffect(() => {
    const sections = document.querySelectorAll(
      "main section[id]"
    );

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-25% 0px -65% 0px",
      }
    );

    sections.forEach((section) =>
      observer.observe(section)
    );

    return () => observer.disconnect();
  }, []);

  /* CLOSE MENU WITH ESCAPE KEY */

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  /* LOCK PAGE SCROLL WHEN MOBILE MENU IS OPEN */

  useEffect(() => {
    if (menuOpen && window.innerWidth <= 768) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const handleNavigation = (sectionId) => {
    setActiveSection(sectionId);
    closeMenu();
  };

  return (
    <div className={`portfolio ${menuOpen ? "menu-is-open" : ""}`}>
      <ScrollProgress />
      <BackToTop />
      <ScrollReveal />
      <ParticleBackground />
      <CustomCursor />

      {/* NAVIGATION */}

      <header className="navbar">
        <a
          className="logo"
          href="#home"
          onClick={() => handleNavigation("home")}
        >
          FAISALRAHMAT<span>.</span>
        </a>

        <nav
          id="primary-navigation"
          className={`nav-links ${menuOpen ? "active" : ""}`}
          aria-label="Main navigation"
        >
          <div className="mobile-menu-heading">
            <span>EXPLORE</span>
            <span className="mobile-menu-line" />
          </div>

          {navItems.map(([label, href], index) => {
            const sectionId = href.replace("#", "");

            return (
              <a
                key={label}
                href={href}
                className={`mobile-nav-button ${
                  activeSection === sectionId ? "active" : ""
                }`}
                onClick={() => handleNavigation(sectionId)}
                style={{ "--menu-index": index }}
              >
                <span className="mobile-nav-number">
                  0{index + 1}
                </span>

                <span className="mobile-nav-label">
                  {label}
                </span>

                <ArrowUpRight
                  className="mobile-nav-arrow"
                  size={18}
                />
              </a>
            );
          })}

          <a
            href={EMAIL_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-contact-button"
            onClick={closeMenu}
          >
            <Mail size={17} />
            Let's Talk
            <ArrowUpRight size={17} />
          </a>

          <div className="mobile-menu-footer">
            <span>FAISAL RAHMAT</span>
            <span>CREATIVE DEVELOPER</span>
          </div>
        </nav>

        <button
          type="button"
          className={`menu-toggle ${menuOpen ? "is-open" : ""}`}
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </header>

      <main>
        {/* HERO SECTION */}

        <section
          className="hero section-container"
          id="home"
        >
          <div className="hero-content">
            <motion.div
              className="availability"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <span className="status-dot" />
              COMPUTER SCIENCE STUDENT
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Building ideas
              <br />
              into <span className="gradient-text">reality.</span>
            </motion.h1>

            <TypingText />

            <motion.p
              className="hero-description"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              I'm Faisal Rahmat, a Computer Science student
              passionate about Artificial Intelligence,
              Machine Learning, and building meaningful
              digital experiences.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <MagneticButton
                href="#projects"
                className="primary-button"
              >
                Explore My Work <ArrowUpRight size={18} />
              </MagneticButton>

              <MagneticButton
                href="#contact"
                className="secondary-button"
              >
                Get in Touch
              </MagneticButton>
            </motion.div>

            <motion.div
              className="social-links"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <a
                href="https://github.com/faisalrahmat2715"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Code2 />
              </a>

              <a
                href="https://www.linkedin.com/in/faisal-rahmat"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Globe />
              </a>

              <a
                href={EMAIL_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Email"
              >
                <Mail />
              </a>
            </motion.div>
          </div>

          {/* PROFILE IMAGE */}

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="profile-glow" />

            <TiltCard className="profile-tilt">
              <div className="profile-frame">
                <img
                  src={profilePic}
                  alt="Faisal Rahmat"
                />
              </div>
            </TiltCard>

            <div className="floating-card floating-card-top">
              <Sparkles size={17} />
              <span>Creative Thinker</span>
            </div>

            <div className="floating-card floating-card-bottom">
              <BrainCircuit size={19} />
              <span>AI Enthusiast</span>
            </div>
          </motion.div>

          <a
            className="scroll-indicator"
            href="#about"
          >
            <ArrowDown size={16} />
            SCROLL TO EXPLORE
          </a>
        </section>

        {/* MARQUEE */}

        <div className="marquee">
          <div className="marquee-track">
            {Array.from({ length: 2 }).map((_, index) => (
              <div
                className="marquee-content"
                key={index}
              >
                <span>ARTIFICIAL INTELLIGENCE</span>
                <i>✳</i>
                <span>MACHINE LEARNING</span>
                <i>✳</i>
                <span>WEB DEVELOPMENT</span>
                <i>✳</i>
                <span>CREATIVE TECHNOLOGY</span>
                <i>✳</i>
              </div>
            ))}
          </div>
        </div>

        {/* ABOUT SECTION */}

        <section
          className="section-container section-padding"
          id="about"
        >
          <SectionHeading
            eyebrow="01 / ABOUT ME"
            title="A little about myself."
            description="Curiosity drives me. Technology inspires me."
          />

          <motion.div
            className="about-grid"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="about-intro">
              <h3>
                Hello, I'm <span>Faisal.</span>
              </h3>

              <p>
                I'm a final-year B.Tech Computer Science
                student with a growing interest in
                Artificial Intelligence and Machine Learning.
              </p>

              <p>
                I enjoy exploring new technologies,
                developing practical projects, and
                continuously improving my programming skills.
                My goal is to turn what I learn into useful
                real-world applications.
              </p>

              <a
                href="https://github.com/faisalrahmat2715"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                Explore my GitHub <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="about-highlight">
              <div className="highlight-icon">
                <BrainCircuit size={28} />
              </div>

              <span className="eyebrow">MY INTEREST</span>

              <h3>Exploring the future of AI.</h3>

              <p>
                Learning, experimenting, and building
                projects that combine intelligent systems
                with thoughtful design.
              </p>
            </div>
          </motion.div>
        </section>

        {/* SKILLS SECTION */}

        <SkillsSection />

        {/* PROJECTS SECTION */}

        <section
          className="section-container section-padding"
          id="projects"
        >
          <SectionHeading
            eyebrow="03 / SELECTED WORK"
            title="Things I've built."
            description="A selection of projects from my development journey."
          />

          <div className="projects-showcase-grid">
            {projects.map((project, index) => (
              <ProjectTiltCard
                key={project.number}
                delay={index * 0.15}
              >
                <div className="project-showcase-spotlight" />

                <div className="project-showcase-content">
                  <div className="project-showcase-top">
                    <span className="project-showcase-number">
                      {project.number}
                    </span>

                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-showcase-icon"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      <ArrowUpRight size={22} />
                    </a>
                  </div>

                  <span className="project-showcase-category">
                    {project.category}
                  </span>

                  <h3>{project.title}</h3>

                  <p className="project-showcase-description">
                    {project.description}
                  </p>

                  <div className="project-showcase-tech">
                    {project.tech.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-showcase-link"
                  >
                    Explore Project
                    <ArrowUpRight size={17} />
                  </a>
                </div>
              </ProjectTiltCard>
            ))}
          </div>
        </section>

        {/* EDUCATION SECTION */}

        <section
          className="education-section section-padding"
          id="education"
        >
          <div className="section-container">
            <SectionHeading
              eyebrow="04 / EDUCATION"
              title="My learning journey."
              description="Building a foundation in computer science and technology."
            />

            <motion.div
              className="education-card"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="education-icon">
                <GraduationCap size={30} />
              </div>

              <div>
                <span className="eyebrow">UNDERGRADUATE</span>

                <h3>Bachelor of Technology</h3>

                <p>Computer Science and Engineering</p>

                <span className="education-status">
                  Final Year Student
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CONTACT SECTION */}

        <section
          className="section-container contact-section section-padding"
          id="contact"
        >
          <motion.div
            className="contact-box"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <span className="eyebrow">05 / GET IN TOUCH</span>

            <h2>
              Have an idea?
              <br />
              <span className="gradient-text">
                Let's connect.
              </span>
            </h2>

            <p>
              I'm always interested in learning, sharing
              ideas, and connecting with people who are
              passionate about technology.
            </p>

            <MagneticButton
              className="primary-button"
              href={EMAIL_LINK}
              target="_blank"
              rel="noopener noreferrer"
            >
              Say Hello <ArrowUpRight size={18} />
            </MagneticButton>

            <div className="contact-details">
              <a
                href={EMAIL_LINK}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Mail size={17} />
                {EMAIL}
              </a>

              <a
                href="https://www.linkedin.com/in/faisal-rahmat"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Globe size={20} />
                LinkedIn
              </a>

              <a
                href="https://github.com/faisalrahmat2715"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Code2 size={17} />
                GitHub
              </a>
            </div>
          </motion.div>
        </section>
      </main>

      {/* FOOTER */}

      <footer className="footer">
        <a className="logo" href="#home">
          FAISALRAHMAT<span>.</span>
        </a>

        <p>Designed & built by Faisal Rahmat.</p>

        <a href="#home" className="back-top">
          Back to top <ArrowUpRight size={15} />
        </a>
      </footer>
    </div>
  );
}

export default App;
