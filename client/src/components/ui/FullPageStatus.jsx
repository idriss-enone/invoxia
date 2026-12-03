import Spinner from "./Spinner";

const FullPageStatus = ({ label = "Vérification de votre session..." }) => {
  return (
    <div className="grid min-h-dvh place-items-center bg-[var(--bg)] text-[var(--ink-muted)]">
      <Spinner size="lg" label={label} />
    </div>
  );
};

export default FullPageStatus;
