import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PawPrint } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { ROUTES } from '../../../routes/routePaths';

export const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E9F5EF] text-[#176B52]">
        <PawPrint className="h-8 w-8" />
      </div>
      <p className="mt-5 text-sm font-semibold uppercase tracking-wider text-[#238B68]">404 Error</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#26352E]">Page Not Found</h1>
      <p className="mt-2 max-w-md text-sm text-[#6B7770]">
        The page you are looking for does not exist or may have been moved. Let&apos;s get you back
        to ResQHub.
      </p>
      <div className="mt-6 flex items-center gap-3">
        <Button onClick={() => navigate(ROUTES.HOME)}>Return Home</Button>
        <Button variant="outline" onClick={() => navigate(ROUTES.DASHBOARD)}>
          Open Dashboard
        </Button>
      </div>
    </div>
  );
};
