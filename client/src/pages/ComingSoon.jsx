export default function ComingSoon({ title }) {
  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-[var(--ink)]">
        {title}
      </h1>
      <p className="mt-2 text-[var(--ink-muted)]">Cette section arrive bientôt.</p>
    </div>
  );
}