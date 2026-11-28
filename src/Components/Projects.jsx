
function Projects() {

  const projects = [
    {
      name: "Bulb Toggle",
      description: "A simple JavaScript project.",
      tech: "HTML, CSS, JavaScript"
    },
    {
      name: "Portfolio Website",
      description: "My personal developer portfolio.",
      tech: "React.js, CSS"
    },
    {
      name: "MERN Project",
      description: "Full stack project coming soon.",
      tech: "MongoDB, Express, React, Node.js"
    }
  ];

  return (
    <section className="section" id="projects">

      <h2 className="section-title">My Projects</h2>

      <div className="projects-container">

        {projects.map((project, index) => (
          <div className="project-card" key={index}>

            <h3>{project.name}</h3>

            <p>{project.description}</p>

            <span>{project.tech}</span>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Projects;
