import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { projects } from "./data/site";
import SectionHeading from "./components/SectionHeading";

export default function ProjectCard() {
  return (
    <section id="projects" className="section-block">
      <div className="section-shell">
        <SectionHeading eyebrow="Development" title="Selected projects" description="A selection of development projects with live websites and source repositories." />
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <div className="project-preview">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.title} project preview`}
                    width="1200"
                    height="675"
                    loading="lazy"
                    decoding="async"
                    className="project-preview-image"
                  />
                ) : (
                  <div className="code-preview"><span>Development</span><strong>{project.title}</strong></div>
                )}
              </div>
              <div className="project-body">
                {project.subtitle ? <p className="project-subtitle">{project.subtitle}</p> : null}
                <h3>{project.title}</h3>
                <p className="project-overview">{project.overview}</p>
                {project.technologies?.length ? (
                  <ul className="tech-tags" aria-label="Technology stack">
                    {project.technologies.map((tech) => <li key={tech}>{tech}</li>)}
                  </ul>
                ) : null}
                <div className="project-links">
                  {project.sourceLink ? <a href={project.sourceLink} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} GitHub repository`}><FaGithub aria-hidden="true" /> GitHub</a> : null}
                  {project.liveLink ? <a href={project.liveLink} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.title} live website`}>{project.category === "SEO" ? "Visit Website" : "Live Site"} <FaExternalLinkAlt aria-hidden="true" /></a> : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
