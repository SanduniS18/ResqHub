import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, MailCheck } from 'lucide-react';
import { AuthLayout } from '../../../layouts/AuthLayout';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { FormField } from '../../../components/forms/FormField';
import { authService } from '../authService';
import { isValidEmail } from '../../../utils/validators';
import { ROUTES } from '../../../routes/routePaths';

export const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setError('Please enter a valid registered email address.');
      return;
    }
    setError('');
    setIsLoading(true);
    await authService.requestPasswordReset(email);
    setIsLoading(false);
    setSent(true);
  };

  return (
    <AuthLayout>
      {sent ? (
        <div className="space-y-5 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E9F5EF] text-[#176B52]">
            <MailCheck className="h-8 w-8" />
          </div>
          <h2 className="text-2xl font-bold text-[#26352E]">Check Your Email</h2>
          <p className="text-sm leading-relaxed text-[#6B7770]">
            Password reset instructions have been sent if an account exists for{' '}
            <span className="font-medium text-[#26352E]">{email}</span>.
          </p>
          <div className="pt-2 space-y-2.5">
            <Link to={ROUTES.LOGIN} className="block">
              <Button fullWidth size="lg">
                Back to Login
              </Button>
            </Link>
            <Button variant="ghost" fullWidth size="sm" onClick={() => setSent(false)}>
              Try a different email
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-[#26352E]">
              Forgot Your Password?
            </h2>
            <p className="mt-1.5 text-sm text-[#6B7770]">
              Enter your registered email address and we will send instructions to reset your
              password.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <FormField label="Email Address" htmlFor="reset-email" required error={error}>
              <Input
                id="reset-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your registered email"
                leftIcon={<Mail className="h-4 w-4" />}
                hasError={Boolean(error)}
              />
            </FormField>
            <Button type="submit" fullWidth size="lg" isLoading={isLoading}>
              Send Reset Link
            </Button>
          </form>

          <Link
            to={ROUTES.LOGIN}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#176B52] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Login
          </Link>
        </div>
      )}
    </AuthLayout>
  );
};
