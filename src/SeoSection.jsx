import { seo } from "./data/site";
import SectionHeading from "./components/SectionHeading";

export default function SeoSection() {
  return (
    <section id="seo" className="py-16 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="SEO & Digital Marketing"
          title="Make the work discoverable"
          description={seo.intro}
        />

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <div className="card p-6 sm:p-7">
            <h3 className="text-white font-semibold mb-4">Skills</h3>
            <ul className="flex flex-wrap gap-2">
              {seo.skills.map((skill) => (
                <li
                  key={skill}
                  className="text-sm text-slate-200 bg-white/5 border border-white/10 rounded-full px-3 py-1.5"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-6 sm:p-7">
            <h3 className="text-white font-semibold mb-4">Tools</h3>
            <ul className="flex flex-wrap gap-2">
              {seo.tools.map((tool) => (
                <li
                  key={tool}
                  className="text-sm text-slate-200 bg-white/5 border border-white/10 rounded-full px-3 py-1.5"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {seo.projects?.length ? (
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {seo.projects.map((project) => (
              <article key={project.title} className="project-card overflow-hidden border-cyan-400/20">
                <div className="seo-project-preview">
                  <img src={project.image} alt={`${project.title} website preview`} width="1200" height="630" loading="lazy" />
                </div>
                <div className="project-body">
                  <p className="project-subtitle">SEO Project</p>
                  <h3>{project.title}</h3>
                  <p className="project-overview">{project.description}</p>
                  {project.work?.length ? (
                    <ul className="tech-tags" aria-label="SEO work completed">
                      {project.work.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  ) : null}
                  <div className="project-links">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${project.title} website`}
                    >
                      Visit Website
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : null}

      </div>
    </section>
  );
}
