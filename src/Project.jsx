import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { projects } from "./data/site";
import SectionHeading from "./components/SectionHeading";

export default function ProjectCard() {
  return (
    <section id="projects" className="py-16 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work"
          description="Live sites and source repos from the original portfolio - links unchanged."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="card overflow-hidden group transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="relative h-44 sm:h-52 bg-gradient-to-br from-slate-800 via-slate-900 to-cyan-950 overflow-hidden">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    width={800}
                    height={450}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full flex flex-col justify-end p-5">
                    <p className="text-xs uppercase tracking-[0.2em] text-cyan-200/70">Live Project</p>
                    <p className="font-display text-2xl text-white mt-2">{project.title}</p>
                    <p className="text-sm text-slate-400 mt-1">{project.subtitle}</p>
                  </div>
                )}
              </div>

              <div className="p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                    <p className="text-sm text-cyan-200/80 mt-0.5">{project.subtitle}</p>
                  </div>
                  <div className="flex gap-3 text-lg text-slate-400">
                    {project.sourceLink ? (
                      <a
                        href={project.sourceLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} source code on GitHub`}
                        className="hover:text-white"
                      >
                        <FaGithub />
                      </a>
                    ) : null}
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live site`}
                      className="hover:text-white"
                    >
                      <FaExternalLinkAlt />
                    </a>
                  </div>
                </div>

                <p className="mt-4 text-sm sm:text-[0.95rem] text-slate-400 leading-relaxed">
                  {project.overview}
                </p>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="text-xs text-cyan-100/90 bg-white/5 border border-white/10 rounded-full px-2.5 py-1"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
