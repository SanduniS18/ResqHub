import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { Badge, getApplicationStatusBadgeVariant } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import type { AdoptionApplication } from '../../../types/adoption.types';
import type { VolunteerRegistration } from '../../../types/volunteer.types';
import { formatDate } from '../../../utils/formatDate';
import { ROUTES } from '../../../routes/routePaths';

export interface RecentActivitiesProps {
  applications: AdoptionApplication[];
  volunteerRegistrations: VolunteerRegistration[];
}

export const RecentActivities: React.FC<RecentActivitiesProps> = ({
  applications,
  volunteerRegistrations,
}) => {
  const navigate = useNavigate();

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {/* My Adoption Applications */}
      <Card>
        <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#E2E9E4]">
          <h3 className="text-base font-semibold text-[#26352E]">My Adoption Applications</h3>
          <Link
            to={ROUTES.MY_APPLICATIONS}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#176B52] hover:underline"
          >
            View All <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-4 space-y-3">
          {applications.slice(0, 2).map((app) => (
            <div
              key={app.id}
              className="flex flex-col gap-3 rounded-xl border border-[#E2E9E4] bg-[#F7F9F7]/60 p-3.5 sm:flex-row sm:items-center"
            >
              <img
                src={app.animalImageUrl}
                alt={app.animalName}
                className="h-16 w-full rounded-xl object-cover sm:w-20 shrink-0"
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-[#26352E]">
                    {app.animalName} <span className="font-normal text-[#6B7770]">({app.animalSpecies})</span>
                  </p>
                  <Badge variant={getApplicationStatusBadgeVariant(app.status)}>
                    {app.status}
                  </Badge>
                </div>
                <p className="mt-0.5 text-xs text-[#6B7770]">{app.organizationName}</p>
                <p className="mt-0.5 text-[11px] text-[#738078]">
                  Applied {formatDate(app.submittedAt)}
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate(ROUTES.MY_APPLICATIONS)}
              >
                View
              </Button>
            </div>
          ))}
        </div>
      </Card>

      {/* My Volunteer Activities */}
      <Card>
        <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#E2E9E4]">
          <h3 className="text-base font-semibold text-[#26352E]">My Volunteer Activities</h3>
          <Link
            to={ROUTES.VOLUNTEER_EVENTS}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#176B52] hover:underline"
          >
            Browse Events <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-4 space-y-3">
          {volunteerRegistrations.slice(0, 2).map((reg) => (
            <div
              key={reg.id}
              className="flex flex-col gap-3 rounded-xl border border-[#E2E9E4] bg-[#F7F9F7]/60 p-3.5 sm:flex-row sm:items-center"
            >
              <img
                src={reg.imageUrl}
                alt={reg.eventTitle}
                className="h-16 w-full rounded-xl object-cover sm:w-20 shrink-0"
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="truncate text-sm font-semibold text-[#26352E]">{reg.eventTitle}</p>
                  <Badge variant={reg.status === 'Confirmed' ? 'green' : 'amber'}>
                    {reg.status}
                  </Badge>
                </div>
                <p className="mt-0.5 text-xs text-[#6B7770]">{reg.organizationName}</p>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-[11px] text-[#738078]">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3 w-3 text-[#238B68]" />
                    {formatDate(reg.eventDate)}
                  </span>
                  <span className="inline-flex items-center gap-1 truncate">
                    <MapPin className="h-3 w-3 text-[#238B68]" />
                    {reg.location}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
