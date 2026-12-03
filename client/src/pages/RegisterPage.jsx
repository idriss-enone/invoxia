import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, User, ArrowRight } from "lucide-react";
import { useRegister } from "@/hooks/useRegister";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { AuthLayout } from "@/components/auth/AuthLayout";
import AILogo from "@/components/layout/AILogo";
import Input from "@/components/ui/Input";
import PasswordInput from "@/components/ui/PasswordInput";
import Button from "@/components/ui/Button";
import AlertBanner from "@/components/ui/AlertBanner";

export default function RegisterPage() {
  const reduce = useReducedMotion();
  const {
    form,
    errors,
    submitError,
    isSubmitting,
    handleChange,
    handleSubmit,
  } = useRegister();

  return (
    <AuthLayout
      headline={
        <>
          Soyez payé plus vite,
          <br />
          <em style={{ fontStyle: "italic" }}>avec moins d'efforts.</em>
        </>
      }
      subhead="De belles factures, un suivi client et une IA qui lit vos reçus, rédige vos relances et résume votre chiffre d'affaires."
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

        <h1 className="font-display text-[34px] font-semibold tracking-tight text-[var(--ink)] leading-[1.05]">
          Créer un compte
        </h1>
        <p className="text-[var(--ink-muted)] mt-2 text-[15px]">
          Démarrage gratuit. Aucune carte bancaire requise.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-9 space-y-4">
          <AlertBanner type="danger" message={submitError} />

          <Input
            id="name"
            label="Nom complet"
            name="name"
            type="text"
            icon={User}
            autoComplete="name"
            autoCapitalize="words"
            required
            placeholder="Jean Dupont"
            value={form.name}
            onChange={handleChange}
            error={errors.name}
          />

          <Input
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
            autoComplete="new-password"
            placeholder="••••••••"
            helperText="Au moins 8 caractères"
            required
            minLength={8}
            value={form.password}
            onChange={handleChange}
            error={errors.password}
          />


          <Button
            type="submit"
            size="lg"
            fullWidth
            loading={isSubmitting}
            className="group"
          >
            {isSubmitting ? (
              "Création du compte…"
            ) : (
              <>
                Créer mon compte
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </>
            )}
          </Button>
        </form>

        <p className="mt-8 text-center text-sm text-[var(--ink-muted)]">
          Vous avez déjà un compte ?{" "}
          <Link
            to="/login"
            className="font-semibold text-[var(--accent-strong)] hover:underline"
          >
            Se connecter
          </Link>
        </p>

       <p className="text-[11px] text-[var(--ink-muted)] text-center mt-6 leading-relaxed">
          En créant un compte, vous acceptez nos{" "}
          <Link
            to="/terms"
            className="underline hover:text-[var(--ink)] transition-colors"
          >
            conditions d'utilisation
          </Link>
          .
          <br />
          Nous ne partageons jamais vos données de facture avec des tiers.
        </p>
      </motion.div>
    </AuthLayout>
  );
}
