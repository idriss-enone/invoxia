import { Skeleton } from "@/components/ui/Skeleton";

export default function Loader({
  count = 1,
  label = "Chargement...",
  className,
  ...props
}) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <Skeleton key={i} aria-hidden="true" className={className} {...props} />
      ))}
      <span role="status" aria-live="polite" className="sr-only">
        {label}
      </span>
    </>
  );
}
