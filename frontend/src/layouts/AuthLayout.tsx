import React from 'react';
import { Outlet } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { Logo } from '../components/common/Logo';
import { ROUTES } from '../routes/routePaths';

export interface AuthLayoutProps {
  heading?: string;
  subheading?: string;
  benefits?: string[];
  children?: React.ReactNode;
  wideForm?: boolean;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({
  heading = 'Every Life Deserves a Chance.',
  subheading = 'Connect with animal rescuers, support rescue efforts and help animals find loving homes.',
  benefits = [
    'Report Animals in Need',
    'Track Rescue Progress',
    'Support Animal Adoption',
  ],
  children,
  wideForm = false,
}) => {
  return (
    <div className="grid min-h-screen grid-cols-1 bg-white lg:grid-cols-2">
      {/* Left Side – Brand and Visual Section */}
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-[#176B52] p-10 text-white lg:flex xl:p-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(35,139,104,0.55),transparent_55%)]" />
        <div className="relative z-10">
          <Logo variant="light" to={ROUTES.HOME} />
        </div>

        <div className="relative z-10 my-8 space-y-6">
          <div className="overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
            <img
              src="/images/resqhub-hero.png"
              alt="Rescued dog and cat resting peacefully together"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl font-bold tracking-tight xl:text-4xl">{heading}</h1>
            <p className="max-w-md text-sm leading-relaxed text-[#E9F5EF]/90 xl:text-base">
              {subheading}
            </p>
          </div>

          <ul className="space-y-2.5 pt-1">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-2.5 text-sm font-medium text-[#E9F5EF]">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#86D9B7]" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative z-10 text-xs text-[#CBE8DA]/80">
          ResQHub • Centralized Animal Welfare Management System — Sri Lanka
        </p>
      </aside>

      {/* Right Side – Auth Form */}
      <main className="flex flex-col items-center justify-center bg-white px-5 py-10 sm:px-10 lg:px-14">
        <div className="mb-8 flex w-full max-w-md items-center justify-between lg:hidden">
          <Logo to={ROUTES.HOME} />
        </div>
        <div className={`w-full ${wideForm ? 'max-w-2xl' : 'max-w-[420px]'}`}>
          {children ?? <Outlet />}
        </div>
      </main>
    </div>
  );
};
