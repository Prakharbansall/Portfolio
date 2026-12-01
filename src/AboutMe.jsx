import { about } from "./data/site";
import SectionHeading from "./components/SectionHeading";

export default function AboutMe() {
  return (
    <section id="about" className="py-16 sm:py-24">
      <div id="about-me" className="sr-only">About</div>
      <div className="section-shell">
        <SectionHeading eyebrow="About" title="A builder with a search-aware mindset" />
        <div className="card w-full p-6 sm:p-10 space-y-5 text-slate-300 text-base sm:text-lg leading-relaxed">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
