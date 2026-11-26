export default function SkipLink({
  targetId = "main-content",
  label = "Aller au contenu principal",
}) {
  const handleClick = (e) => {
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      target.focus();
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <a
      href={`#${targetId}`}
      onClick={handleClick}
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-surface focus:text-ink focus:font-semibold focus:text-sm focus:shadow-hover border border-border"
    >
      {label}
    </a>
  );
}
