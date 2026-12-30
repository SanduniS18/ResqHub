import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { FormField } from '../../../components/forms/FormField';
import { ErrorMessage } from '../../../components/common/ErrorMessage';
import { useAuth } from '../../../hooks/useAuth';
import { isValidEmail } from '../../../utils/validators';
import { ROUTES } from '../../../routes/routePaths';

export const LoginForm: React.FC = () => {
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectFrom = (location.state as { from?: string } | null)?.from;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string; form?: string }>({});

  const validate = () => {
    const next: { email?: string; password?: string } = {};
    if (!email.trim()) next.email = 'Email address is required.';
    else if (!isValidEmail(email)) next.email = 'Please enter a valid email address.';
    if (!password) next.password = 'Password is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      const user = await login({ email, password, rememberMe });
      if (redirectFrom) {
        navigate(redirectFrom, { replace: true });
      } else if (user.role === 'ADMIN') {
        navigate(ROUTES.ADMIN_DASHBOARD, { replace: true });
      } else if (user.role === 'ORGANIZATION') {
        navigate(ROUTES.ORG_DASHBOARD, { replace: true });
      } else {
        navigate(ROUTES.DASHBOARD, { replace: true });
      }
    } catch {
      setErrors({ form: 'Invalid email or password. Please try again.' });
    }
  };

  const fillDemo = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('ResQHub@2026');
    setErrors({});
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-[#26352E]">Welcome Back</h2>
        <p className="mt-1.5 text-sm text-[#6B7770]">Sign in to continue making a difference.</p>
      </div>

      {errors.form && <ErrorMessage compact message={errors.form} />}

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <FormField label="Email Address" htmlFor="login-email" required error={errors.email}>
          <Input
            id="login-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            leftIcon={<Mail className="h-4 w-4" />}
            hasError={Boolean(errors.email)}
            isValid={Boolean(email && isValidEmail(email) && !errors.email)}
            autoComplete="email"
          />
        </FormField>

        <FormField label="Password" htmlFor="login-password" required error={errors.password}>
          <Input
            id="login-password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            leftIcon={<Lock className="h-4 w-4" />}
            hasError={Boolean(errors.password)}
            autoComplete="current-password"
            rightElement={
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="text-[#6B7770] hover:text-[#176B52]"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            }
          />
        </FormField>

        <div className="flex items-center justify-between gap-2 pt-0.5">
          <label className="inline-flex items-center gap-2 text-sm text-[#495750] cursor-pointer">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 rounded border-[#E2E9E4] text-[#176B52] accent-[#176B52]"
            />
            Remember Me
          </label>
          <Link
            to={ROUTES.FORGOT_PASSWORD}
            className="text-sm font-medium text-[#176B52] hover:underline"
          >
            Forgot Password?
          </Link>
        </div>

        <Button type="submit" fullWidth size="lg" isLoading={isLoading}>
          Sign In
        </Button>
      </form>

      {/* Quick Demo Sign-in Switcher */}
      <div className="rounded-2xl border border-[#E2E9E4] bg-[#F7F9F7] p-3.5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7770]">
          Quick Demo Accounts
        </p>
        <div className="mt-2 grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => fillDemo('sanduni@resqhub.lk')}
            className="rounded-lg border border-[#E2E9E4] bg-white px-2 py-1.5 text-xs font-medium text-[#26352E] hover:border-[#176B52] hover:text-[#176B52]"
          >
            Public User
          </button>
          <button
            type="button"
            onClick={() => fillDemo('contact@humansocietyuok.lk')}
            className="rounded-lg border border-[#E2E9E4] bg-white px-2 py-1.5 text-xs font-medium text-[#26352E] hover:border-[#176B52] hover:text-[#176B52]"
          >
            Organization
          </button>
          <button
            type="button"
            onClick={() => fillDemo('admin@resqhub.lk')}
            className="rounded-lg border border-[#E2E9E4] bg-white px-2 py-1.5 text-xs font-medium text-[#26352E] hover:border-[#176B52] hover:text-[#176B52]"
          >
            Admin
          </button>
        </div>
      </div>

      <div className="space-y-2 text-center text-sm text-[#6B7770]">
        <p>
          Don&apos;t have an account?{' '}
          <Link to={ROUTES.REGISTER} className="font-semibold text-[#176B52] hover:underline">
            Create an account
          </Link>
        </p>
        <p className="text-xs">
          Representing an animal welfare group?{' '}
          <Link
            to={ROUTES.ORGANIZATION_REGISTER}
            className="font-semibold text-[#238B68] hover:underline"
          >
            Register Your Organization
          </Link>
        </p>
      </div>
    </div>
  );
};
