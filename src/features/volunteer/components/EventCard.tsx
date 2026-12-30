import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BadgeCheck, Calendar, MapPin, Users } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import type { VolunteerEvent } from '../../../types/volunteer.types';
import { formatDate } from '../../../utils/formatDate';
import { getEventDetailsPath } from '../../../routes/routePaths';

export const EventCard: React.FC<{ event: VolunteerEvent }> = ({ event }) => {
  const navigate = useNavigate();
  const isFull = event.registeredCount >= event.capacity;

  return (
    <Card padding="none" hover className="overflow-hidden flex flex-col">
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EEF3F0]">
        <img
          src={event.imageUrl}
          alt={event.title}
          className="h-full w-full object-cover"
        />
        <div className="absolute left-3 top-3">
          <Badge variant="green">{event.category}</Badge>
        </div>
        <div className="absolute right-3 top-3">
          <Badge variant={isFull ? 'amber' : 'blue'}>
            {isFull ? 'Waitlist Open' : 'Spots Available'}
          </Badge>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#176B52]">
          <BadgeCheck className="h-3.5 w-3.5 text-[#238B68]" />
          {event.organizationName}
        </span>
        <h3 className="mt-1.5 text-base font-semibold text-[#26352E]">{event.title}</h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-[#6B7770]">{event.description}</p>

        <div className="mt-4 space-y-1.5 text-xs text-[#6B7770]">
          <p className="flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5 text-[#238B68]" />
            {formatDate(event.date)} • {event.startTime} – {event.endTime}
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-[#238B68]" />
            {event.location}
          </p>
          <p className="flex items-center gap-2">
            <Users className="h-3.5 w-3.5 text-[#238B68]" />
            {event.registeredCount} / {event.capacity} volunteers confirmed
            {event.waitlistCount > 0 ? ` (${event.waitlistCount} waitlisted)` : ''}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-[#E2E9E4]">
          <Button
            size="sm"
            fullWidth
            variant={isFull ? 'outline' : 'primary'}
            onClick={() => navigate(getEventDetailsPath(event.id))}
          >
            {isFull ? 'View & Join Waitlist' : 'View Event & Register'}
          </Button>
        </div>
      </div>
    </Card>
  );
};
