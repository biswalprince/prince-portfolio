function App() {
  return (
    <main>
      {/* Navbar */}
      <nav>
        <h2>Prince.</h2>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-status">
  <span className="status-dot"></span>
  Open to internships & interesting projects
</div>

<p className="eyebrow">COMPUTER SCIENCE UNDERGRADUATE</p>
        <h1>
          Building things with
          <span> code & curiosity.</span>
        </h1>

        <p className="hero-text">
          I'm Prince Kumar Biswal, a CSE student interested in
          backend development, cloud infrastructure and AI engineering.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View Projects
          </a>

          <a
  href="https://github.com/biswalprince"
  target="_blank"
  rel="noreferrer"
  className="secondary-btn"
>
  GitHub
</a>

<a
  href="/Prince_Kumar_Biswal_Resume.pdf"
  target="_blank"
  rel="noreferrer"
  className="secondary-btn"
>
  Resume
</a>
        </div>
      </section>

      {/* About */}
      <section id="about">
        <p className="section-label">A LITTLE ABOUT ME</p>

        <h2>About Me</h2>

        <p>
          I enjoy building practical software and learning how systems
          work behind the scenes.
        </p>
      </section>

      {/* Projects */}
      <section id="projects">
        <p className="section-label">WHAT I'VE BUILT</p>

        <h2>Projects</h2>

        <div className="projects-grid">

          {/* CivicGrid AI */}
          <article className="project-card featured">
            <div className="project-top">
              <span className="project-number">01</span>
              <span className="project-status">LIVE</span>
            </div>

            <h3>CivicGrid AI</h3>

            <p>
              AI-powered decision-support platform that turns citizen
              infrastructure requests into evidence-based investment
              priorities.
            </p>

            <div className="tech-stack">
              <span>Django</span>
              <span>DRF</span>
              <span>Gemini</span>
              <span>React</span>
              <span>Docker</span>
            </div>

            <div className="project-links">
              <a
                href="https://github.com/biswalprince/civicgrid-ai"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>

              <a
                href="https://civicgrid-ai-frontend.onrender.com"
                target="_blank"
                rel="noreferrer"
              >
                Live Demo
              </a>
            </div>
          </article>

          {/* Can My PC Run It? */}
          <article className="project-card">
            <div className="project-top">
              <span className="project-number">02</span>
            </div>

            <h3>Can My PC Run It?</h3>

            <p>
              Estimates FPS ranges for four games using GPU benchmarks.
              For GTA 6, it projects performance from similar games
              and flags the uncertainty.
            </p>

            <div className="tech-stack">
              <span>Next.js</span>
              <span>React</span>
              <span>TypeScript</span>
              <span>Tailwind CSS</span>
            </div>

            <div className="project-links">
              <a
                href="https://github.com/biswalprince/can-my-pc-run-gta6"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
          </article>

          {/* CUDA */}
          <article className="project-card">
            <div className="project-top">
              <span className="project-number">03</span>
              <span className="project-status learning">
                LEARNING
              </span>
            </div>

            <h3>CUDA / GPU Learning</h3>

            <p>
              Hands-on exploration of GPU programming, parallel
              computing, CUDA kernels, GPU memory and performance
              optimization.
            </p>

            <div className="tech-stack">
              <span>CUDA</span>
              <span>C/C++</span>
              <span>NVIDIA</span>
              <span>GPU</span>
            </div>

            <div className="project-links">
              <a
                href="https://github.com/biswalprince"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
          </article>

          <article className="project-card">
            <div className="project-top">
              <span className="project-number">04</span>
              <span className="project-status">LIVE</span>
            </div>

            <h3>Draft Club</h3>
            <p>
              Draft a starting XI from 17 seasons of European football.
              Compete in rooms for 2–8 managers, build a squad solo,
              or face up to five computer-controlled clubs in a tournament.
            </p>

            <div className="tech-stack">
              <span>Multiplayer</span>
              <span>Solo Draft</span>
              <span>Bot Tournaments</span>
              <span>Ratings Quiz</span>
            </div>

            <div className="project-links">
              <a href="https://clubhouse-rose.vercel.app/" target="_blank" rel="noreferrer">
                Play Game
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* Skills */}
      <section id="skills">
        <p className="section-label">TOOLS I WORK WITH</p>

        <h2>Skills</h2>

        <div className="skills-grid">

          <div className="skill-group">
            <h3>Languages</h3>

            <div className="skill-list">
              <span>Python</span>
              <span>Java</span>
              <span>C</span>
              <span>JavaScript</span>
              <span>SQL</span>
            </div>
          </div>

          <div className="skill-group">
            <h3>Backend</h3>

            <div className="skill-list">
              <span>Django</span>
              <span>DRF</span>
              <span>REST APIs</span>
              <span>Django ORM</span>
            </div>
          </div>

          <div className="skill-group">
            <h3>Frontend</h3>

            <div className="skill-list">
              <span>React</span>
              <span>Vite</span>
              <span>HTML</span>
              <span>CSS</span>
            </div>
          </div>

          <div className="skill-group">
            <h3>DevOps & Cloud</h3>

            <div className="skill-list">
              <span>Docker</span>
              <span>Git</span>
              <span>GitHub</span>
              <span>Linux</span>
              <span>Render</span>
            </div>
          </div>

          <div className="skill-group">
            <h3>AI & Data</h3>

            <div className="skill-list">
              <span>Gemini API</span>
              <span>Redis</span>
              <span>SQLite</span>
            </div>
          </div>

          <div className="skill-group">
            <h3>Currently Learning</h3>

            <div className="skill-list">
              <span>CUDA</span>
              <span>Cloud Infrastructure</span>
              <span>Kubernetes</span>
            </div>
          </div>

        </div>
      </section>

      {/* Education */}
      <section id="education">
        <p className="section-label">MY BACKGROUND</p>

        <h2>Education</h2>

        <div className="education-card">
          <div>
            <p className="education-year">2024 — 2028</p>

            <h3>ITER, SOA University</h3>

            <p>
              B.Tech in Computer Science & Engineering
            </p>

            <p>
              Bhubaneswar, Odisha
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact">
        <p className="section-label">GET IN TOUCH</p>

        <h2>Let's Connect</h2>

        <p>
          I'm always interested in learning, building and working on
          interesting technical projects.
        </p>

        <div className="contact-links">

          <a href="mailto:biswalprince1@gmail.com">
            Email
          </a>

          <a
            href="https://github.com/biswalprince"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/prince-biswal-960042296"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>

        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 Prince Kumar Biswal</p>

        <p>Built with React & curiosity.</p>
      </footer>
    </main>
  );
}

export default App;