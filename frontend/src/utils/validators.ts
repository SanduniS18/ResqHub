export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s\-()]/g, '');
  return /^(\+94|0)?[0-9]{9,10}$/.test(cleaned);
}

export type PasswordStrength = {
  score: number;
  label: 'Too weak' | 'Weak' | 'Fair' | 'Strong';
  colorClass: string;
  requirements: { label: string; met: boolean }[];
};

export function evaluatePasswordStrength(password: string): PasswordStrength {
  const requirements = [
    { label: 'At least 8 characters', met: password.length >= 8 },
    { label: 'Contains uppercase letter', met: /[A-Z]/.test(password) },
    { label: 'Contains lowercase letter', met: /[a-z]/.test(password) },
    { label: 'Contains a number', met: /[0-9]/.test(password) },
    { label: 'Contains a special character', met: /[^A-Za-z0-9]/.test(password) },
  ];

  const score = requirements.filter((r) => r.met).length;

  if (score <= 1) {
    return { score, label: 'Too weak', colorClass: 'bg-[#DC4545]', requirements };
  }
  if (score === 2) {
    return { score, label: 'Weak', colorClass: 'bg-[#D99A27]', requirements };
  }
  if (score === 3 || score === 4) {
    return { score, label: 'Fair', colorClass: 'bg-[#238B68]', requirements };
  }
  return { score, label: 'Strong', colorClass: 'bg-[#176B52]', requirements };
}
