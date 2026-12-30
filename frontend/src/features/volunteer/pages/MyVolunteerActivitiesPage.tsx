import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, MapPin } from 'lucide-react';
import { PageHeader } from '../../../components/common/PageHeader';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { EmptyState } from '../../../components/common/EmptyState';
import { volunteerService } from '../volunteerService';
import { formatDate } from '../../../utils/formatDate';
import { ROUTES } from '../../../routes/routePaths';

export const MyVolunteerActivitiesPage: React.FC = () => {
  const navigate = useNavigate();
  const registrations = volunteerService.getMyRegistrations();

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Volunteer Activities"
        subtitle="View your confirmed event registrations and waitlist positions."
        actions={
          <Button variant="outline" onClick={() => navigate(ROUTES.VOLUNTEER_EVENTS)}>
            Browse Volunteer Events
          </Button>
        }
      />

      {registrations.length === 0 ? (
        <EmptyState
          title="No volunteer registrations yet"
          description="Explore upcoming vaccination drives and sanctuary care events near you."
          actionLabel="Find Events"
          onAction={() => navigate(ROUTES.VOLUNTEER_EVENTS)}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {registrations.map((reg) => (
            <Card key={reg.id} className="flex flex-col gap-4 sm:flex-row">
              <img
                src={reg.imageUrl}
                alt={reg.eventTitle}
                className="h-28 w-full rounded-xl object-cover sm:w-32 shrink-0"
              />
              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant={reg.status === 'Confirmed' ? 'green' : 'amber'} dot>
                    {reg.status}
                    {reg.waitlistPosition ? ` (#${reg.waitlistPosition})` : ''}
                  </Badge>
                </div>
                <h3 className="text-base font-semibold text-[#26352E]">{reg.eventTitle}</h3>
                <p className="text-xs font-medium text-[#176B52]">{reg.organizationName}</p>
                <div className="space-y-1 text-xs text-[#6B7770]">
                  <p className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#238B68]" />
                    {formatDate(reg.eventDate)}
                  </p>
                  <p className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#238B68]" />
                    {reg.location}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
