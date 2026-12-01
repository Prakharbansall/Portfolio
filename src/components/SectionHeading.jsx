export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <header className="max-w-2xl mb-10 sm:mb-12">
      {eyebrow ? (
        <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-cyan-300/80 mb-3">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-white tracking-tight">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed">
          {description}
        </p>
      ) : null}
    </header>
  );
}
