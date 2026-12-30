import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '../../../components/common/PageHeader';
import { Button } from '../../../components/ui/Button';
import { EventCard } from '../components/EventCard';
import { volunteerService } from '../volunteerService';
import { ROUTES } from '../../../routes/routePaths';

export const VolunteerEventsPage: React.FC = () => {
  const navigate = useNavigate();
  const events = volunteerService.getEvents();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Volunteer Events"
        subtitle="Discover upcoming vaccination drives, sanctuary care days, and outreach programs hosted by verified organizations."
        actions={
          <Button variant="outline" onClick={() => navigate(ROUTES.MY_VOLUNTEER_ACTIVITIES)}>
            My Volunteer Activities
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
};
