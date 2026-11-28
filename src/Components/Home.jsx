
function Home() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <p className="welcome">
          WELCOME TO MY PORTFOLIO
        </p>

        <h1>
          Hi, I'm <span>Anurag Rajput</span>
        </h1>

        <h2>Aspiring MERN Stack Developer</h2>

        <p className="hero-description">
          I am passionate about web development
          and learning modern technologies.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn primary">
            View Projects
          </a>

          <a href="/resume.pdf" download className="btn secondary">
            Download Resume
          </a>
        </div>

      </div>

      <div className="profile">
        <img src="/images/profile.jpg" alt="Anurag Rajput" />
      </div>

    </section>
  );
}

export default Home;
