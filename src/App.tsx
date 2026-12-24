const experience = [
  {
    company: "Play Travel Co., Ltd",
    role: "Front-End Developer & UI/UX Designer",
    period: "Mar 2024 — Jan 2027",
    details: [
      "Developed and maintained four React-based business websites, translating client requirements into responsive interfaces.",
      "Built reusable components and standardized page templates to improve consistency and maintainability.",
      "Implemented authentication interfaces, management workflows, search, filtering, pagination, and image uploads.",
      "Improved rendering and resource delivery with WebP conversion, image compression, and lazy loading; used Katalon Studio for automated UI testing.",
    ],
  },
  {
    company: "DYD Technology JSC",
    role: "Full-Stack Developer Intern",
    period: "Aug 2023 — Oct 2023",
    details: [
      "Built reusable React components and responsive interfaces using React Hooks.",
      "Implemented Node.js CRUD logic, integrated REST APIs and MySQL, and handled form validation and asynchronous data.",
      "Troubleshot UI and API issues while collaborating through code reviews and Agile/Scrum activities.",
    ],
  },
];

const projects = [
  {
    index: "01",
    category: "Graduation project · Team of 4",
    title: "AI-Integrated Recruitment Platform",
    period: "Feb 2024 — Sep 2024",
    description:
      "A multi-role recruitment platform with AI-powered CV analysis, job matching, candidate recommendations, and analytics.",
    contributions: [
      "Designed a modular React and TypeScript frontend with reusable components and custom hooks.",
      "Connected REST APIs with Redux Toolkit and TanStack Query, including caching and query invalidation.",
      "Integrated OpenAI API workflows for CV analysis, matching, and content moderation; built ECharts dashboards and automated UI tests.",
    ],
    result:
      "Lighthouse Performance 89/100 · SEO 92/100 · Thesis defense 8.84/10",
    stack: [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "TanStack Query",
      "Node.js",
      "MySQL",
    ],
  },
  {
    index: "02",
    category: "Personal project",
    title: "Inventory & Order Management System",
    period: "In progress",
    description:
      "A full-stack system for product, inventory, customer, and order management using a modular monolith architecture.",
    contributions: [
      "Built a responsive React and TypeScript SPA with management dashboards and client/server state handling.",
      "Developed GraphQL APIs with Java, Spring Boot, and Spring Data JPA.",
      "Implemented persistence, Flyway migrations, transactional inventory operations, and Docker Compose setup.",
    ],
    stack: [
      "React",
      "TypeScript",
      "TanStack Query",
      "Java",
      "Spring Boot",
      "GraphQL",
      "MySQL",
    ],
  },
  {
    index: "03",
    category: "University project · Team of 4",
    title: "University Map Application",
    period: "Mar 2023 — Jun 2023",
    description:
      "A cross-platform campus map app for campus information, events, GPS positioning, and route navigation.",
    contributions: [
      "Translated Figma designs and design tokens into reusable React Native UI components.",
      "Integrated Google Maps, GPS navigation, QR scanning, REST APIs, and Redux Toolkit.",
      "Built and packaged an Android APK for installation and testing.",
    ],
    stack: ["React Native", "Expo", "Redux Toolkit", "Google Maps", "Figma"],
  },
];

const skills = [
  {
    title: "Frontend",
    items: [
      "React.js",
      "TypeScript",
      "Redux Toolkit",
      "TanStack Query",
      "Responsive UI",
      "Performance optimization",
    ],
  },
  {
    title: "Backend & data",
    items: [
      "Java",
      "Spring Boot",
      "Node.js",
      "REST APIs",
      "GraphQL",
      "MySQL",
      "Firebase",
    ],
  },
  {
    title: "Workflow & tools",
    items: [
      "Git & GitHub",
      "Docker",
      "Figma",
      "Katalon",
      "Selenium WebDriver",
      "ECharts",
    ],
  },
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" focusable="false">
      <path
        d="M3 10h13m-5-5 5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="container header-inner">
          <a
            className="brand"
            href="#top"
            aria-label="Khuu Vi Luong, back to top"
          >
            VL<span>.</span>
          </a>
          <nav aria-label="Main navigation">
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a className="nav-contact" href="#contact">
              Contact <ArrowIcon />
            </a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="container hero-grid">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-line" /> FRONTEND-FOCUSED FULL-STACK
                DEVELOPER
              </p>
              <h1 id="hero-title">
                Building web experiences that are{" "}
                <em>clear, fast, and useful.</em>
              </h1>
              <p className="hero-intro">
                I’m Khuu Vi Luong, a developer with three years of professional
                experience in React and TypeScript. I turn complex requirements
                into maintainable interfaces and practical products.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  Explore my work <ArrowIcon />
                </a>
                <a
                  className="button button-secondary"
                  href="/Khuu-Vi-Luong-CV.pdf"
                  download
                >
                  Download CV <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
            <div className="hero-aside" aria-label="Professional focus">
              <div className="hero-orbit" aria-hidden="true">
                <span>VL</span>
              </div>
              <div className="focus-card">
                <span className="focus-label">FOCUS</span>
                <strong>
                  Thoughtful frontend.
                  <br />
                  Reliable full stack.
                </strong>
                <span className="focus-meta">React · TypeScript · Java</span>
              </div>
            </div>
          </div>
          <div className="container hero-bottom">
            <span>Based in Ho Chi Minh City, Vietnam</span>
            <a href="#experience">
              Scroll to explore <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        <section
          className="section experience-section"
          id="experience"
          aria-labelledby="experience-title"
        >
          <div className="container section-grid">
            <div className="section-intro">
              <p className="section-kicker">01 / EXPERIENCE</p>
              <h2 id="experience-title">
                Where I’ve
                <br />
                <em>made an impact.</em>
              </h2>
              <p>
                From client-facing product work to full-stack delivery, I build
                interfaces that are usable and maintainable.
              </p>
            </div>
            <div className="experience-list">
              {experience.map((job) => (
                <article className="experience-item" key={job.company}>
                  <div className="item-top">
                    <span className="period">{job.period}</span>
                    <span className="item-marker" aria-hidden="true" />
                  </div>
                  <h3>{job.role}</h3>
                  <p className="item-subtitle">{job.company}</p>
                  <ul>
                    {job.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="section projects-section"
          id="projects"
          aria-labelledby="projects-title"
        >
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="section-kicker">02 / SELECTED WORK</p>
                <h2 id="projects-title">
                  Projects with <em>purpose.</em>
                </h2>
              </div>
              <p>
                Selected work across product design, AI integration, business
                systems, and mobile development.
              </p>
            </div>
            <div className="project-list">
              {projects.map((project) => (
                <article className="project-card" key={project.index}>
                  <div className="project-number">
                    {project.index}
                    <span aria-hidden="true">/</span>
                  </div>
                  <div className="project-body">
                    <div className="project-meta">
                      <span>{project.category}</span>
                      <span>{project.period}</span>
                    </div>
                    <h3>{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    <ul className="project-contributions">
                      {project.contributions.map((contribution) => (
                        <li key={contribution}>{contribution}</li>
                      ))}
                    </ul>
                    {"result" in project && project.result && (
                      <p className="project-result">
                        <strong>Result</strong> {project.result}
                      </p>
                    )}
                    <div className="tags" aria-label="Technologies used">
                      {project.stack.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="section skills-section"
          id="skills"
          aria-labelledby="skills-title"
        >
          <div className="container section-grid">
            <div className="section-intro">
              <p className="section-kicker">03 / CAPABILITIES</p>
              <h2 id="skills-title">
                Tools for
                <br />
                <em>getting it done.</em>
              </h2>
              <p>
                I work across the frontend and backend, with a particular focus
                on intuitive interfaces and clean application structure.
              </p>
            </div>
            <div className="skill-groups">
              {skills.map((group) => (
                <div className="skill-group" key={group.title}>
                  <h3>{group.title}</h3>
                  <div className="skill-items">
                    {group.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          className="section education-section"
          id="education"
          aria-labelledby="education-title"
        >
          <div className="container section-grid">
            <div className="section-intro">
              <p className="section-kicker">04 / FOUNDATION</p>
              <h2 id="education-title">
                Always
                <br />
                <em>learning.</em>
              </h2>
            </div>
            <div className="education-list">
              <article>
                <span className="period">Sep 2020 — Apr 2025</span>
                <h3>Bachelor’s in Computer Science and Engineering</h3>
                <p>Ho Chi Minh City University of Technology</p>
                <p>
                  Graduation project: AI-powered recruitment platform; thesis
                  defense score 8.84/10.
                </p>
              </article>
              <article>
                <span className="period">Jan 2024 — May 2024</span>
                <h3>Software Development With Scrum</h3>
                <p>Axon Active Training</p>
                <p>
                  Practiced Developer and Scrum Master roles, sprint planning,
                  team coordination, and Jira-based project tracking.
                </p>
              </article>
              <div className="languages">
                <strong>Languages</strong>
                <span>
                  Chinese (Mandarin and Cantonese): fluent · English: technical
                  reading and basic spoken communication
                </span>
              </div>
            </div>
          </div>
        </section>

        <section
          className="contact-section"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="container contact-inner">
            <p className="section-kicker">05 / GET IN TOUCH</p>
            <h2 id="contact-title">
              Let’s build something <em>useful.</em>
            </h2>
            <p>
              Interested in discussing a frontend or full-stack opportunity? I’d
              be glad to connect.
            </p>
            <a className="contact-email" href="mailto:viluong6457@gmail.com">
              viluong6457@gmail.com <ArrowIcon />
            </a>
            <div className="contact-links">
              <a
                href="https://github.com/viluong6457"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub <span aria-hidden="true">↗</span>
              </a>
              <a href="tel:+84901213082">
                +84 901 213 082 <span aria-hidden="true">↗</span>
              </a>
              <a href="/Khuu-Vi-Luong-CV.pdf" download>
                Download CV <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} Khuu Vi Luong</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}

export default App;
