import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '../../../components/common/PageHeader';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { EmptyState } from '../../../components/common/EmptyState';
import { ApplicationStatus } from '../components/ApplicationStatus';
import { adoptionService } from '../adoptionService';
import { useAuth } from '../../../hooks/useAuth';
import { formatDate } from '../../../utils/formatDate';
import { ROUTES } from '../../../routes/routePaths';

export const MyApplicationsPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const applications = isAuthenticated ? adoptionService.getMyApplications(user?.id) : [];

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Adoption Applications"
        subtitle="Track the status of your adoption requests reviewed by verified organizations."
        actions={
          <Button variant="outline" onClick={() => navigate(ROUTES.ADOPTION_LIST)}>
            Explore More Animals
          </Button>
        }
      />

      {!isAuthenticated ? (
        <EmptyState
          title="Sign in to view your adoption applications"
          description="For privacy and security, public users can only access their own adoption applications."
          actionLabel="Sign In"
          onAction={() => navigate(ROUTES.LOGIN)}
        />
      ) : applications.length === 0 ? (
        <EmptyState
          title="Your adoption applications will appear here."
          description="Browse available animals and submit an application when you find the right companion."
          actionLabel="Explore Animals"
          onAction={() => navigate(ROUTES.ADOPTION_LIST)}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {applications.map((app) => (
            <Card key={app.id} className="flex flex-col gap-4">
              <div className="flex gap-4">
                <img
                  src={app.animalImageUrl}
                  alt={app.animalName}
                  className="h-24 w-24 rounded-xl object-cover shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold text-[#26352E]">{app.animalName}</h3>
                    <ApplicationStatus status={app.status} />
                  </div>
                  <p className="text-xs text-[#6B7770]">
                    {app.animalSpecies} • {app.organizationName}
                  </p>
                  <p className="mt-1 text-xs text-[#738078]">
                    Submitted on {formatDate(app.submittedAt)}
                  </p>
                </div>
              </div>
              {app.reviewNote && (
                <div className="rounded-xl border border-[#E2E9E4] bg-[#F7F9F7] px-3.5 py-2.5 text-xs text-[#495750]">
                  <strong className="text-[#26352E]">Organization Note:</strong> {app.reviewNote}
                </div>
              )}
              {app.status === 'Rejected' && (
                <p className="text-xs text-[#6B7770]">
                  You are welcome to continue browsing other animals available for adoption.
                </p>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
