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
              <article key={project.title} className="card p-6 sm:p-8 border-cyan-400/20">
                <p className="text-xs uppercase tracking-widest text-cyan-300 mb-2">SEO Project</p>
                <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
                <p className="text-cyan-200/80 mt-1">{project.subtitle}</p>
                <p className="text-slate-400 mt-3 leading-relaxed">{project.description}</p>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex justify-center mt-5 px-5 py-3 rounded-full bg-cyan-400 text-slate-950 font-semibold hover:bg-cyan-300 transition-colors"
                >
                  Visit Website
                </a>
              </article>
            ))}
          </div>
        ) : null}

        <div className="grid sm:grid-cols-2 gap-6">
          {seo.stats.map((stat) => (
            <article key={stat.id} className="card p-6 border-amber-400/20">
              <p className="text-xs uppercase tracking-widest text-amber-300">Verified</p>
              <p className="font-display text-3xl text-white mt-2">{stat.value}</p>
              <p className="text-slate-300 mt-1">{stat.label}</p>
              <p className="text-sm text-slate-500 mt-3">
                Suggested claim : {stat.claimed}. {stat.todo}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
