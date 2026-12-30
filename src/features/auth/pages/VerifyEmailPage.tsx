import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Clock, MailCheck, RefreshCw } from 'lucide-react';
import { AuthLayout } from '../../../layouts/AuthLayout';
import { Button } from '../../../components/ui/Button';
import { authService } from '../authService';
import { ROUTES } from '../../../routes/routePaths';

export const VerifyEmailPage: React.FC = () => {
  const location = useLocation();
  const state = (location.state as {
    email?: string;
    isOrganization?: boolean;
    organizationName?: string;
  } | null) || {};

  const [resent, setResent] = useState(false);
  const [resending, setResending] = useState(false);

  const handleResend = async () => {
    setResending(true);
    await authService.resendVerificationEmail(state.email || 'user@resqhub.lk');
    setResending(false);
    setResent(true);
  };

  return (
    <AuthLayout>
      <div className="space-y-5 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E9F5EF] text-[#176B52]">
          <MailCheck className="h-8 w-8" />
        </div>

        <h2 className="text-3xl font-bold tracking-tight text-[#26352E]">
          You&apos;re Almost There!
        </h2>
        <p className="text-sm leading-relaxed text-[#6B7770]">
          Please check your email
          {state.email ? (
            <>
              {' '}
              (<span className="font-medium text-[#26352E]">{state.email}</span>)
            </>
          ) : null}{' '}
          and follow the verification instructions to continue.
        </p>

        {state.isOrganization && (
          <div className="flex items-start gap-3 rounded-2xl border border-[#F3DFB4] bg-[#FDF5E6] p-4 text-left text-sm text-[#9A6810]">
            <Clock className="mt-0.5 h-5 w-5 shrink-0" />
            <div>
              <p className="font-semibold">Pending Administrator Verification</p>
              <p className="mt-1 text-xs leading-relaxed">
                Your organization verification request
                {state.organizationName ? ` for ${state.organizationName}` : ''} has been
                submitted. You will receive an update after administrator review.
              </p>
            </div>
          </div>
        )}

        {resent && (
          <p className="rounded-xl bg-[#E9F5EF] px-4 py-2 text-xs font-medium text-[#176B52]">
            A new verification email has been sent.
          </p>
        )}

        <div className="space-y-2.5 pt-2">
          <Button
            variant="outline"
            fullWidth
            leftIcon={<RefreshCw className="h-4 w-4" />}
            isLoading={resending}
            onClick={handleResend}
          >
            Resend Verification Email
          </Button>
          <Link to={ROUTES.LOGIN} className="block">
            <Button fullWidth>Back to Login</Button>
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
};
