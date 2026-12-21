export function ContactRow({ icon: Icon, label, value, href }) {
  return (
    <div className="flex items-start gap-3 text-sm">
      <div
        aria-hidden="true"
        className="h-8 w-8 rounded-xl bg-surface-2 text-ink-muted flex items-center justify-center shrink-0"
      >
        <Icon size={14} />
      </div>

      <div className="min-w-0 flex-1 pt-1.5">
        {value ? (
          href ? (
            <a
              href={href}
              aria-label={label ? `${label} : ${value}` : value}
              className="inline-block text-ink hover:text-accent-strong hover:underline break-all transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
            >
              {value}
            </a>
          ) : (
            <span className="block text-ink break-words">{value}</span>
          )
        ) : (
          <span className="text-ink-muted/60" aria-label="Non renseigné">
            —
          </span>
        )}
      </div>
    </div>
  );
}