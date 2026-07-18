const projects = [
  {
    number: "01",
    title: "Nebula Notes",
    description: "让碎片想法形成星系",
    category: "PRODUCT / WEB",
    year: "2026",
    tone: "lime",
  },
  {
    number: "02",
    title: "Frame AI",
    description: "面向创作者的智能画布",
    category: "AI / INTERFACE",
    year: "2026",
    tone: "violet",
  },
  {
    number: "03",
    title: "Pocket Lab",
    description: "装进口袋的创意实验室",
    category: "EXPERIMENT",
    year: "2025",
    tone: "blue",
  },
];

export default function Home() {
  return (
    <main>
      <div className="ambient-grid" aria-hidden="true" />
      <div className="ambient-glow" aria-hidden="true" />

      <div className="shell">
        <nav className="nav" aria-label="主导航">
          <a className="brand" href="#top" aria-label="MO 首页">
            <strong>MO</strong>
            <span>Creative Developer</span>
          </a>
          <div className="nav-links">
            <a className="active" href="#top">首页</a>
            <a href="#projects">项目</a>
            <a href="#about">关于</a>
          </div>
          <div className="availability">
            <i />
            AVAILABLE FOR SELECT PROJECTS
          </div>
        </nav>

        <header className="hero" id="top">
          <div className="hero-copy">
            <p className="eyebrow">DESIGN × CODE × CURIOSITY</p>
            <h1>
              把想法，
              <br />
              <span>做成可被看见的</span>
              <br className="mobile-break" /> 作品。
            </h1>
          </div>

          <aside className="intro" id="about">
            <p className="intro-index">MO / 2026</p>
            <p>
              用设计与代码构建有性格的数字体验。这里收录实验、产品，
              以及那些正在持续生长的想法。
            </p>
            <a className="scroll-link" href="#projects">
              <span>↓</span> SCROLL TO EXPLORE
            </a>
          </aside>
        </header>

        <section className="projects" id="projects" aria-labelledby="projects-title">
          <div className="section-heading">
            <div>
              <p className="section-kicker">ARCHIVE / 001</p>
              <h2 id="projects-title">Selected Projects</h2>
            </div>
            <span>[ 03 / BUILDING ]</span>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article className={`project-card ${project.tone}`} key={project.title}>
                <div className="card-orbit" aria-hidden="true" />
                <div className="card-meta">
                  <span className="project-number">{project.number}</span>
                  <span>{project.category}</span>
                  <span>{project.year}</span>
                </div>
                <div className="card-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
                <span className="card-arrow" aria-hidden="true">↗</span>
                <span className="coming-soon">CASE STUDY / SOON</span>
              </article>
            ))}
          </div>
        </section>

        <section className="manifesto" aria-label="创作理念">
          <p>NOT JUST FUNCTIONAL.</p>
          <p className="outline-text">MAKE IT FEEL ALIVE.</p>
        </section>

        <footer>
          <span>© 2026 MO — SHANGHAI / CHINA</span>
          <span className="signal" aria-label="Site online">
            <i /><i /><i />
          </span>
          <span>BUILDING THINGS THAT FEEL ALIVE</span>
        </footer>
      </div>
    </main>
  );
}
