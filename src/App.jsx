import profilePic from './assets/profile.jpeg'


import './App.css'
import './index.css'

// Your contact details
const LINKEDIN_URL = 'https://www.linkedin.com/in/faisal-rahmat'
const EMAIL = 'faisalrahmat786@gmail.com'
const EMAIL_URL = `mailto:${EMAIL}`

const projects = [
  {
    title: 'Student Performance Predictor',
    description:
      'A machine learning project that predicts student performance using academic data.',
    tech: ['Python', 'Pandas', 'Scikit-learn', 'Streamlit'],
    github:
      'https://github.com/faisalrahmat2715/Student_Performance_Predictor',
  },
  {
    title: 'Nova AI Chatbot',
    description:
      'An intent-based chatbot built with Python to understand and respond to user messages.',
    tech: ['Python', 'NLP', 'Machine Learning'],
    github:
      'https://github.com/faisalrahmat2715/Nova-AI-Chatbot',
  },
  {
    title: 'Developer Portfolio',
    description:
      'A personal portfolio website showcasing my projects, skills, and education.',
    tech: ['React', 'JavaScript', 'Tailwind CSS'],
    github: 'https://github.com/faisalrahmat2715',
  },
]

const skillGroups = [
  {
    title: 'Programming',
    skills: ['Python', 'C', 'JavaScript'],
  },
  {
    title: 'AI & Machine Learning',
    skills: [
      'Machine Learning Fundamentals',
      'Pandas',
      'NumPy',
      'Scikit-learn',
    ],
  },
  {
    title: 'Web Development',
    skills: ['HTML', 'CSS', 'React', 'Tailwind CSS'],
  },
  {
    title: 'Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Streamlit'],
  },
]

function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#050816] text-white">

      {/* NAVBAR */}
      <nav className="glass-navbar fixed top-0 z-50 flex w-full items-center justify-between px-6 py-5 md:px-16">
        <a href="#home" className="text-2xl font-bold text-cyan-300">
          Faisal<span className="text-white">.</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <a href="#about" className="hover:text-cyan-300">About</a>
          <a href="#skills" className="hover:text-cyan-300">Skills</a>
          <a href="#projects" className="hover:text-cyan-300">Projects</a>
          <a href="#education" className="hover:text-cyan-300">Education</a>
          <a href="#contact" className="hover:text-cyan-300">Contact</a>
        </div>

        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="glass-button"
        >
          LinkedIn
        </a>
      </nav>

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative flex min-h-screen flex-col items-center justify-center gap-12 px-6 pt-28 md:flex-row md:px-20"
      >
        <div className="max-w-2xl">
          <p className="mb-4 text-lg text-cyan-300">
            Hello, I'm
          </p>

          <h1 className="glass-heading text-5xl font-bold md:text-7xl">
            Faisal Rahmat
          </h1>

          <h2 className="mt-5 text-2xl font-semibold text-gray-200 md:text-3xl">
            AI & Software Developer
          </h2>

          <p className="mt-6 max-w-xl leading-8 text-gray-400">
            B.Tech Computer Science student passionate about Artificial
            Intelligence, Machine Learning, and building useful software
            applications. Currently developing my skills through
            hands-on projects.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="glass-button">
              View Projects
            </a>

            <a href="#contact" className="glass-button">
              Contact Me
            </a>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-button"
            >
              LinkedIn Profile
            </a>
          </div>
        </div>

        {/* PROFILE IMAGE */}
        <div className="hero-image-container">
          <div className="profile-frame overflow-hidden rounded-full border-2 border-cyan-300">
            <img
              src="/src/assets/profile.jpeg"
              alt="Faisal Rahmat"
              className="h-72 w-72 object-cover md:h-96 md:w-96"
            />
          </div>
        </div>

        <div className="glass-orb glass-cyan absolute -left-20 top-40 -z-10" />
        <div className="glass-orb glass-purple absolute -right-20 bottom-20 -z-10" />
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="px-6 py-24 md:px-20">
        <h2 className="glass-heading mb-10 text-center text-4xl font-bold">
          About Me
        </h2>

        <div className="liquid-glass mx-auto max-w-4xl rounded-3xl p-8 md:p-12">
          <p className="text-lg leading-9 text-gray-300">
            I am a final-year B.Tech Computer Science student interested
            in Artificial Intelligence, Machine Learning, and Software
            Development. I enjoy learning new technologies and applying
            my knowledge to practical projects. My goal is to continue
            improving my technical skills and build meaningful solutions.
          </p>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="px-6 py-24 md:px-20">
        <h2 className="glass-heading mb-12 text-center text-4xl font-bold">
          Technical Skills
        </h2>

        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="liquid-glass rounded-2xl p-7"
            >
              <h3 className="mb-5 text-xl font-semibold text-cyan-300">
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="px-6 py-24 md:px-20">
        <h2 className="glass-heading mb-12 text-center text-4xl font-bold">
          My Projects
        </h2>

        <div className="mx-auto grid max-w-6xl gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.title}
              className="project-card liquid-glass rounded-2xl p-7"
            >
              <h3 className="mb-4 text-xl font-bold text-cyan-300">
                {project.title}
              </h3>

              <p className="mb-6 leading-7 text-gray-400">
                {project.description}
              </p>

              <div className="mb-6 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-white/10 px-3 py-1 text-xs text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-cyan-300 hover:text-white"
              >
                View on GitHub →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* EDUCATION SECTION */}
      <section id="education" className="px-6 py-24 md:px-20">
        <h2 className="glass-heading mb-10 text-center text-4xl font-bold">
          Education
        </h2>

        <div className="liquid-glass mx-auto max-w-3xl rounded-2xl p-8">
          <h3 className="text-2xl font-semibold text-cyan-300">
            B.Tech – Computer Science and Engineering
          </h3>

          <p className="mt-3 text-gray-300">
            Final Year Student
          </p>

          <p className="mt-2 text-gray-400">
            Interested in Artificial Intelligence and Software Development.
          </p>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="px-6 py-24 text-center md:px-20">
        <h2 className="glass-heading mb-6 text-4xl font-bold">
          Let's Connect
        </h2>

        <p className="mb-10 text-gray-400">
          Feel free to connect with me for opportunities,
          collaborations, or professional discussions.
        </p>

        <div className="flex flex-wrap justify-center gap-5">
          {/* EMAIL BUTTON */}
          <a
            href={EMAIL_URL}
            className="glass-button"
          >
            Email Me
          </a>

          {/* LINKEDIN BUTTON */}
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-button"
          >
            LinkedIn
          </a>

          {/* GITHUB BUTTON */}
          <a
            href="https://github.com/faisalrahmat2715"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-button"
          >
            GitHub
          </a>
        </div>

        <p className="mt-8 text-gray-400">
          {EMAIL}
        </p>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Faisal Rahmat. All rights reserved.
      </footer>
    </div>
  )
}

export default App
