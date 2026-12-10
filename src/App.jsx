
import profilePic from './assets/profile.jpeg'
import './App.css'
import './index.css'

const projects = [
  
  {
    title: 'Student Performance Predictor',
    category: 'Machine Learning',
    description:
      'A machine learning application that predicts student academic performance using input data.',
    tech: 'Python • Pandas • Scikit-learn • Streamlit',
    number: '01',
    github: 'https://github.com/faisalrahmat2715/Student_Performance_Predictor',
  },
  {
    title: 'Nova AI Chatbot',
    category: 'Artificial Intelligence',
    description:
      'An intent recognition chatbot that understands user messages and responds to common queries.',
    tech: 'Python • NLP • Intent Recognition',
    number: '02',
    github: 'https://github.com/faisalrahmat2715/Nova-AI-Chatbot',
  },
  {
    title: 'Developer Portfolio',
    category: 'Web Development',
    description:
      'A modern responsive portfolio showcasing development skills, projects and achievements.',
    tech: 'React • Tailwind CSS • JavaScript',
    number: '03',
    github: 'https://github.com/faisalrahmat2715',
  },
]


const skillGroups = [
  {
    title: 'Programming',
    skills: 'Python, JavaScript, C',
  },
  {
    title: 'AI & Machine Learning',
    skills: 'ML Fundamentals, NLP, Scikit-learn',
  },
  {
    title: 'Web Development',
    skills: 'HTML, CSS, React, Tailwind CSS',
  },
]

function App() {
  return (
    <main className="min-h-screen px-6 md:px-16">

      {/* Background Orbs */}
      <div className="glass-orb glass-cyan"></div>
      <div className="glass-orb glass-purple"></div>

      {/* Navbar */}
      <nav className="glass-navbar flex justify-between items-center px-8 py-4 mt-5 sticky top-5 z-50">
        <a href="#" className="text-2xl font-bold">
          FR<span className="text-cyan-400">.</span>
        </a>

        <div className="hidden md:flex gap-8 text-sm text-slate-300">
          <a href="#about" className="hover:text-cyan-300 transition">About</a>
          <a href="#skills" className="hover:text-cyan-300 transition">Skills</a>
          <a href="#projects" className="hover:text-cyan-300 transition">Projects</a>
          <a href="#contact" className="hover:text-cyan-300 transition">Contact</a>
        </div>

        <a href="#contact" className="glass-button text-sm">
          Let's Connect ↗
        </a>
      </nav>

      {/* Hero Section */}
      <section className="min-h-[75vh] flex flex-col justify-center py-20">

        <div className="liquid-glass inline-flex items-center gap-3 px-5 py-3 mb-10 w-fit">
          <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
          <span className="text-sm text-slate-300">
            Exploring AI • Machine Learning • Web Development
          </span>
        </div>

        <p className="text-cyan-400 tracking-[0.3em] text-sm mb-6">
          HELLO, WORLD! I'M
        </p>

        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
          <span className="gradient-text">Faisal Rahmat</span>
          <span className="text-cyan-400 glow-text">.</span>
        </h1>

        {/* Profile Picture */}
        <div className="liquid-glass profile-frame p-3 rounded-full w-64 h-64 mt-8">
          <img
            src={profilePic}
            alt="Faisal Rahmat"
            className="w-full h-full rounded-full object-cover"
          />
        </div>

        <h2 className="text-2xl md:text-4xl text-slate-400 mt-5">
          AI & Software Developer
        </h2>

        <p className="max-w-2xl text-slate-400 leading-8 mt-7">
          I build intelligent applications and modern web experiences.
          Passionate about Artificial Intelligence, Machine Learning
          and Software Development.
        </p>

        <div className="flex flex-wrap gap-4 mt-9">
          <a href="#projects" className="glass-button">
            Explore Projects →
          </a>

          <a href="#contact" className="glass-button">
            Contact Me
          </a>
        </div>

        <p className="text-slate-500 text-sm mt-12">
          COMPUTER SCIENCE • AI/ML • WEB DEVELOPMENT
        </p>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 border-t border-slate-800">
        <p className="text-cyan-400 text-sm tracking-widest">
          01 / ABOUT
        </p>

        <h2 className="text-4xl font-bold mt-4">
          About Me
        </h2>

        <p className="liquid-glass p-7 max-w-3xl leading-8 text-slate-300 mt-6">
          I am a Computer Science engineering student interested in
          building practical solutions using Artificial Intelligence,
          Machine Learning and Web Development. I enjoy learning new
          technologies and turning ideas into working projects.
        </p>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 border-t border-slate-800">
        <p className="text-cyan-400 text-sm tracking-widest">
          02 / EXPERTISE
        </p>

        <h2 className="text-4xl font-bold mt-4">
          Technical Skills
        </h2>

        <div className="grid md:grid-cols-3 gap-5 mt-10">
          {skillGroups.map((item) => (
            <div
              key={item.title}
              className="liquid-glass project-card p-7"
            >
              <h3 className="text-xl font-semibold text-cyan-300">
                {item.title}
              </h3>

              <p className="text-slate-400 mt-4 leading-7">
                {item.skills}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 border-t border-slate-800">
        <p className="text-cyan-400 text-sm tracking-widest">
          03 / MY WORK
        </p>

        <h2 className="text-4xl font-bold mt-4">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {projects.map((project) => (
            <article
              key={project.number}
              className="liquid-glass project-card p-7"
            >
              <p className="text-cyan-400 text-sm">
                {project.number}
              </p>

              <p className="text-xs text-slate-500 mt-5">
                {project.category}
              </p>

              <h3 className="text-xl font-bold mt-3">
                {project.title}
              </h3>

              <p className="text-slate-400 leading-7 mt-4">
                {project.description}
              </p>

              <p className="text-cyan-300 text-xs mt-6 leading-6">
                {project.tech}
                
              </p>
              <a
  href={project.github}
  target="_blank"
  rel="noreferrer"
  className="glass-button inline-flex mt-6 text-sm"
>
  View on GitHub ↗
</a>
            </article>
          ))}
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 border-t border-slate-800">
        <p className="text-cyan-400 text-sm tracking-widest">
          04 / EDUCATION
        </p>

        <h2 className="text-4xl font-bold mt-4">
          Education
        </h2>

        <div className="liquid-glass project-card p-7 mt-8 max-w-3xl">
          <h3 className="text-xl font-semibold">
            Bachelor of Technology – Computer Science
          </h3>

          <p className="text-slate-400 mt-3">
            Final Year • Graduation details to be updated
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 border-t border-slate-800">
        <p className="text-cyan-400 text-sm tracking-widest">
          05 / CONTACT
        </p>

        <h2 className="text-4xl font-bold mt-4">
          Let's Connect
        </h2>

        <p className="text-slate-400 mt-5">
          Interested in technology, AI and exciting opportunities?
          Feel free to connect.
        </p>

        <div className="flex flex-wrap gap-5 mt-8">
          <a
            href="https://github.com/faisalrahmat2715"
            target="_blank"
            rel="noreferrer"
            className="glass-button"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            className="glass-button"
          >
            LinkedIn ↗
          </a>

          <a
            href="mailto:your-email@example.com"
            className="glass-button"
          >
            Email ↗
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 text-center text-slate-500 text-sm">
        © {new Date().getFullYear()} Faisal Rahmat. Built with React.
      </footer>

    </main>
  )
}

export default App
