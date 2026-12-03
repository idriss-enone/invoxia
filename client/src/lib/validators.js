const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NAME_REGEX = /^[\p{L}\s'-]+$/u;

export function validateEmail(email) {
  const clean = email.trim();
  if (!clean) return "L'adresse e-mail est requise.";
  if (!EMAIL_REGEX.test(clean)) return "Veuillez saisir une adresse e-mail valide.";
  return undefined;
}

export function validateName(name) {
  const clean = name.trim();
  if (!clean) return "Le nom complet est requis.";
  if (clean.length < 2) return "Le nom doit contenir au moins 2 caractères.";
  if (clean.length > 100) return "Le nom ne doit pas dépasser 100 caractères.";
  if (!NAME_REGEX.test(clean)) {
    return "Le nom ne peut contenir que des lettres, espaces, tirets ou apostrophes.";
  }
  return undefined;
}

export function validatePassword(password, { checkLength = false } = {}) {
  if (!password) return "Le mot de passe est requis.";
  if (checkLength) {
    if (password.length < 8) {
      return "Le mot de passe doit contenir au moins 8 caractères.";
    }
    if (password.length > 72) {
      return "Le mot de passe ne doit pas dépasser 72 caractères.";
    }
  }
  return undefined;
}
