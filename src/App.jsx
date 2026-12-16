import React from "react";

const skills = {
  "Programming Languages": ["C", "C++", "Java", "Python", "SQL"],
  "Frontend": ["HTML5", "CSS3", "JavaScript", "React.js"],
  "Backend": ["FastAPI", "Node.js", "Spring Boot"],
  "Databases": ["MySQL", "MongoDB", "SQLite"],
  "AI & Data Science": ["Machine Learning", "Data Analysis", "NumPy", "Pandas"],
  "Tools & Concepts": ["Git", "GitHub", "GitHub Actions", "VS Code", "OOP", "DSA"]
};

const projects = [
  {
    name: "Fasal Raksha",
    category: "Crop Damage Reporting & Insurance Assistance",
    description:
      "A mobile-friendly platform that helps farmers report crop damage with photo evidence and GPS location. Includes incident tracking, role-based access and a compensation estimator.",
    tech: ["React", "FastAPI", "SQLite", "YOLO"],
    link: "https://github.com/subha-0724/Fasal-Raksha",
    status: "In Development"
  },
  {
    name: "Employee Management System",
    category: "Full Stack Application",
    description:
      "Developing an employee management application with employee records, attendance, leave and payroll management, authentication and role-based access control.",
    tech: ["Java", "Spring Boot", "React", "MySQL", "Hibernate"],
    link: "",
    status: "In Development"
  },
  {
    name: "AI-Powered Metadata Tagging",
    category: "Transcript Intelligence",
    description:
      "A web application that processes uploaded transcripts and generates summaries, keywords, topics and metadata using AI integration, with database storage and retrieval.",
    tech: ["HTML", "CSS", "JavaScript", "Python", "FastAPI", "SQLite"],
    link: "https://github.com/subha-0724/ai-metadata-tagging",
    status: "Completed"
  },
  {
    name: "Ghost Data Still Exists",
    category: "AI-Powered Deletion Audit Agent",
    description:
      "Built a Python-based agent to audit deletion workflows and identify residual data. Achieved 100% status accuracy across 32 reference cases.",
    tech: ["Python", "HackerRank Orchestrate"],
    link: "https://github.com/subha-0724/Ghost-Data-Still-Exits",
    status: "Completed"
  },
  {
    name: "WildGuard AI",
    category: "Wildlife Monitoring Platform",
    description:
      "A wildlife monitoring and conflict reporting prototype featuring public and forest officer dashboards, risk mapping, alerts, animal information and an AI video analysis interface.",
    tech: ["React", "TypeScript", "Python", "FastAPI", "SQLite"],
    link: "https://github.com/subha-0724/wildguard-ai",
    status: "Prototype"
  }
];

const experience = [
  {
    role: "Full Stack Developer Intern",
    company: "OneYes InfoTech Solutions",
    date: "December 2026 – Present",
    description:
      "Working on an Employee Management System using Java, Spring Boot, React.js and MySQL."
  },
  {
    role: "Project Management Intern Trainee",
    company: "Excelerate",
    date: "September – November 2026",
    description:
      "Gained practical exposure to project management concepts and structured project workflows."
  },
  {
    role: "In-Plant Trainee – Applied Data Science",
    company: "Inspire Softech Solutions",
    date: "November – December 2025",
    description:
      "Explored data science concepts and practical applications using Python."
  }
];

const certifications = [
  "AWS Certified AI Practitioner",
  "AWS Certified Developer – Associate",
  "AWS Certified Solutions Architect – Associate",
  "Infosys – Introduction to Data Science",
  "Infosys – Introduction to NLP",
  "IBM – Introduction to HTML, CSS and JavaScript",
  "NPTEL – Cloud Computing",
  "NPTEL – Internet of Things",
  "MongoDB Basics for Students",
  "UX Design Foundation"
];

function SectionTitle({ number, title, subtitle }) {
  return (
    <div className="section-heading">
      <span className="section-number">{number} /</span>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

function App() {
  return (
    <div className="portfolio">
      <header className="navbar">
        <a className="logo" href="#home">SB<span>.</span></a>

        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="nav-button" href="#contact">Let's Talk ↗</a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="availability">
              <span className="availability-dot"></span>
              COMPUTER SCIENCE STUDENT
            </span>

            <p className="hero-intro">Hello, I'm</p>
            <h1>SUBHA <span>B.</span></h1>

            <h2>
              Aspiring Software Engineer
            </h2>

            <p className="hero-description">
              Software Developer <span>•</span> AI Enthusiast
            </p>

            <p className="hero-text">
              Building innovative software solutions through full-stack
              development and artificial intelligence.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="primary-button">
                Explore My Work ↗
              </a>
              <a href="#contact" className="secondary-button">
                Get In Touch
              </a>
            </div>

            <div className="social-links">
              <a href="https://github.com/subha-0724" target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a href="https://www.linkedin.com/in/subha-b-6596b7353/" target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className="hero-image-wrapper">
            <div className="image-decoration"></div>
            <img
              src="/images/profile.jpg"
              alt="Subha B."
              className="profile-image"
            />
            <div className="image-caption">
              <span>01 — INTRODUCTION</span>
              <span>CHENNAI, INDIA</span>
            </div>
          </div>

          <div className="hero-index">PORTFOLIO — 2026</div>
        </section>

        <section className="about section" id="about">
          <SectionTitle
            number="01"
            title="About Me"
            subtitle="A little introduction"
          />

          <div className="about-content">
            <div className="about-main">
              <h3>
                Turning ideas into <span>meaningful solutions.</span>
              </h3>
              <p>
                I am a Computer Science and Engineering student at Velammal
                Engineering College, passionate about building real-world
                applications and solving problems through technology.
              </p>
              <p>
                My interests include full-stack development and artificial
                intelligence. I enjoy developing user-focused applications,
                exploring emerging technologies, and continuously improving
                my technical skills.
              </p>
              <p>
                My goal is to become a Full Stack Developer and contribute
                to building scalable, efficient, and impactful software
                solutions.
              </p>
            </div>

            <div className="about-facts">
              <div className="fact">
                <span className="fact-number">03+</span>
                <span>Internship Experiences</span>
              </div>
              <div className="fact">
                <span className="fact-number">05</span>
                <span>Projects</span>
              </div>
              <div className="fact">
                <span className="fact-number">08.27</span>
                <span>GPA / 10</span>
              </div>
            </div>
          </div>
        </section>

        <section className="skills section" id="skills">
          <SectionTitle
            number="02"
            title="Technical Skills"
            subtitle="Technologies and tools I work with"
          />

          <div className="skills-grid">
            {Object.entries(skills).map(([category, items]) => (
              <div className="skill-card" key={category}>
                <h3>{category}</h3>
                <div className="skill-tags">
                  {items.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="projects section" id="projects">
          <SectionTitle
            number="03"
            title="Selected Projects"
            subtitle="Things I've built and worked on"
          />

          <div className="projects-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.name}>
                <div className="project-top">
                  <span className="project-index">
                    0{index + 1} / PROJECT
                  </span>
                  <span className="project-status">{project.status}</span>
                </div>

                <h3>{project.name}</h3>
                <p className="project-category">{project.category}</p>
                <p className="project-description">{project.description}</p>

                <div className="project-tech">
                  {project.tech.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>

                {project.link ? (
                  <a
                    className="project-link"
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View on GitHub ↗
                  </a>
                ) : (
                  <span className="project-link unavailable">
                    Repository not available yet
                  </span>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="experience section" id="experience">
          <SectionTitle
            number="04"
            title="Experience"
            subtitle="My professional journey so far"
          />

          <div className="timeline">
            {experience.map((item) => (
              <div className="timeline-item" key={item.company}>
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <span className="timeline-date">{item.date}</span>
                  <h3>{item.role}</h3>
                  <h4>{item.company}</h4>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="education section" id="education">
          <SectionTitle
            number="05"
            title="Education"
            subtitle="Academic background"
          />

          <div className="education-card">
            <div>
              <span className="education-date">2024 – 2028</span>
              <h3>B.E. Computer Science and Engineering</h3>
              <p>Velammal Engineering College, Chennai</p>
            </div>
            <div className="education-gpa">
              <span>GPA</span>
              <strong>8.27</strong>
              <small>Out of 10 · Up to 4th semester</small>
            </div>
          </div>
        </section>

        <section className="certifications section" id="certifications">
          <SectionTitle
            number="06"
            title="Certifications"
            subtitle="Courses and professional credentials"
          />

          <div className="cert-grid">
            {certifications.map((cert, index) => (
              <div className="cert-item" key={cert}>
                <span>0{index + 1}</span>
                <p>{cert}</p>
                <span className="cert-arrow">↗</span>
              </div>
            ))}
          </div>
        </section>

        <section className="contact section" id="contact">
          <SectionTitle
            number="07"
            title="Get In Touch"
            subtitle="Let's connect and build something meaningful"
          />

          <div className="contact-content">
            <div>
              <h3>
                Have an opportunity or an idea?
                <span> Let's talk.</span>
              </h3>
              <p>
                I am currently interested in internship opportunities
                in Full Stack Development and Web Development.
              </p>
              <a className="primary-button" href="mailto:subhabharathi24@gmail.com">
                Send Me an Email ↗
              </a>
            </div>

            <div className="contact-details">
              <a href="mailto:subhabharathi24@gmail.com">
                <span>Email</span>
                subhabharathi24@gmail.com
              </a>
              <a href="tel:+919962138815">
                <span>Phone</span>
                +91 99621 38815
              </a>
              <a href="https://github.com/subha-0724" target="_blank" rel="noreferrer">
                <span>GitHub</span>
                github.com/subha-0724 ↗
              </a>
              <a href="https://www.linkedin.com/in/subha-b-6596b7353/" target="_blank" rel="noreferrer">
                <span>LinkedIn</span>
                Connect with me ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="logo" href="#home">SB<span>.</span></a>
        <p>Designed & built by Subha B. © 2026</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;