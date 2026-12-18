import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, ArrowRight, Sparkles } from "lucide-react";
import { useLogin } from "@/hooks/useLogin";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { AuthLayout } from "@/components/auth/AuthLayout";
import AILogo from "@/components/layout/AILogo";
import AuthInput from "@/components/auth/AuthInput";
import PasswordInput from "@/components/auth/PasswordInput";
import Checkbox from "@/components/ui/Checkbox";
import Button from "@/components/auth/Button";
import AlertBanner from "@/components/ui/AlertBanner";
import Spinner from "@/components/ui/Spinner";

export default function LoginPage() {
  const reduce = useReducedMotion();
  const {
    form,
    errors,
    submitError,
    isSubmitting,
    handleChange,
    handleSubmit,
    fillDemoAccount,
  } = useLogin();

  return (
    <AuthLayout
      headline={
        <>
          La facturation,
          <br />
          <em style={{ fontStyle: "italic" }}>en pilote automatique.</em>
        </>
      }
      subhead="Créez des factures soignées, suivez chaque paiement et laissez l'IA gérer vos reçus, relances et résumés de revenus."
    >
      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduce ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="mb-12">
          <Link
            to="/"
            aria-label="Retour à l'accueil Invoxia"
            className="inline-block rounded-xl"
          >
            <AILogo />
          </Link>
        </div>

        <h1 className="font-display text-[34px] font-semibold tracking-tight text-ink leading-[1.05]">
          Bon retour
        </h1>
        <p className="text-ink-muted mt-2 text-[15px]">
          Connectez-vous pour gérer vos factures et vos clients.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-9 space-y-4">
          <AlertBanner type="danger" message={submitError} />

          <AuthInput
            id="email"
            label="Adresse e-mail"
            name="email"
            type="email"
            icon={Mail}
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            required
            placeholder="nom@exemple.com"
            value={form.email}
            onChange={handleChange}
            error={errors.email}
          />

          <PasswordInput
            id="password"
            label="Mot de passe"
            name="password"
            autoComplete="current-password"
            placeholder="••••••••"
            required
            value={form.password}
            onChange={handleChange}
            error={errors.password}
          />

          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm">
            <Checkbox
              id="remember"
              name="remember"
              label="Se souvenir de moi"
              checked={form.remember}
              onChange={handleChange}
            />
            <button
              type="button"
              className="inline-block py-1 text-xs text-accent-strong font-semibold hover:underline cursor-pointer"
            >
              Mot de passe oublié ?
            </button>
          </div>

          <Button
            type="submit"
            fullWidth
            loading={isSubmitting}
            className="group"
          >
            {isSubmitting ? (
              <>
                <Spinner size="sm" tone="light" />
                Connexion en cours…
              </>
            ) : (
              <>
                Se connecter
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </>
            )}
          </Button>

          {import.meta.env.VITE_USE_MOCK === "true" && (
            <>
              <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-border" />
                <span className="text-[11px] uppercase tracking-wider text-ink-muted font-semibold">
                  ou
                </span>
                <div className="h-px flex-1 bg-border" />
              </div>
              <button
                type="button"
                onClick={fillDemoAccount}
                className="w-full h-11 px-5 rounded-2xl text-sm font-semibold inline-flex items-center justify-center gap-2 border border-dashed border-accent/40 bg-accent-soft/40 text-accent-strong hover:bg-accent-soft transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
              >
                <Sparkles size={16} aria-hidden="true" />
                Utiliser le compte de démonstration
              </button>
            </>
          )}
        </form>

        <p className="mt-8 text-center text-sm text-ink-muted">
          Pas encore de compte ?{" "}
          <Link
            to="/register"
            className="font-semibold text-accent-strong hover:underline"
          >
            Créer un compte
          </Link>
        </p>
      </motion.div>
    </AuthLayout>
  );
}
