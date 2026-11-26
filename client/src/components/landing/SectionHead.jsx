export default function SectionHead({ id, eyebrow, title, sub }) {
  return (
    <div className="text-center max-w-2xl mx-auto">
      <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-[#0d9488] mb-3">
        {eyebrow}
      </span>
      <h2
        id={id}
        className="font-display text-[clamp(28px,4vw,42px)] font-semibold tracking-tight text-gray-900"
      >
        {title}
      </h2>
      {sub && <p className="text-[#5a6f6a] mt-3 text-lg">{sub}</p>}
    </div>
  );
}
