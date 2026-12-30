import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, BadgeCheck, Calendar, CheckCircle2, Clock, MapPin, Users } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { EmptyState } from '../../../components/common/EmptyState';
import { EventRegistrationForm } from '../components/EventRegistrationForm';
import { volunteerService } from '../volunteerService';
import { useAuth } from '../../../hooks/useAuth';
import { formatDate } from '../../../utils/formatDate';
import { ROUTES } from '../../../routes/routePaths';
import type { VolunteerRegistration } from '../../../types/volunteer.types';

export const EventDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [registration, setRegistration] = useState<VolunteerRegistration | null>(null);

  const event = id ? volunteerService.getEventById(id) : undefined;
  const existingRegistration =
    event && user?.email
      ? volunteerService.isUserRegistered(event.id, user.email)
      : undefined;
  const activeRegistration = registration || existingRegistration;

  if (!event) {
    return (
      <EmptyState
        title="Event not found"
        description="This volunteer event could not be found."
        actionLabel="Browse Events"
        onAction={() => navigate(ROUTES.VOLUNTEER_EVENTS)}
      />
    );
  }

  const isFull = event.registeredCount >= event.capacity;

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#176B52] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Volunteer Events
      </button>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <Card padding="none" className="overflow-hidden">
            <img
              src={event.imageUrl}
              alt={event.title}
              className="aspect-[16/9] w-full object-cover"
            />
            <div className="space-y-4 p-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="green">{event.category}</Badge>
                <Badge variant={isFull ? 'amber' : 'blue'}>
                  {isFull ? 'Capacity Full — Waitlist Open' : 'Registration Open'}
                </Badge>
              </div>
              <h1 className="text-2xl font-bold text-[#26352E]">{event.title}</h1>
              <p className="inline-flex items-center gap-1.5 text-sm font-medium text-[#176B52]">
                <BadgeCheck className="h-4 w-4 text-[#238B68]" />
                {event.organizationName}
              </p>
              <p className="text-sm leading-relaxed text-[#495750]">{event.description}</p>

              <div className="grid grid-cols-1 gap-3 border-t border-[#E2E9E4] pt-4 text-sm text-[#495750] sm:grid-cols-2">
                <span className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-[#176B52]" />
                  {formatDate(event.date)}
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#176B52]" />
                  {event.startTime} – {event.endTime}
                </span>
                <span className="flex items-center gap-2 sm:col-span-2">
                  <MapPin className="h-4 w-4 shrink-0 text-[#176B52]" />
                  {event.location}
                </span>
                <span className="flex items-center gap-2 sm:col-span-2">
                  <Users className="h-4 w-4 text-[#176B52]" />
                  {event.registeredCount} of {event.capacity} spots filled
                  {event.waitlistCount > 0 ? ` • ${event.waitlistCount} on waitlist` : ''}
                </span>
              </div>

              {event.requirements && event.requirements.length > 0 && (
                <div className="border-t border-[#E2E9E4] pt-4">
                  <h2 className="text-sm font-semibold text-[#26352E]">Volunteer Guidelines</h2>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-[#6B7770]">
                    {event.requirements.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </Card>
        </div>

        <div className="lg:col-span-5">
          <Card className="sticky top-24">
            {activeRegistration ? (
              <div className="space-y-4 py-4 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E9F5EF] text-[#176B52]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h2 className="text-xl font-bold text-[#26352E]">
                  {activeRegistration.status === 'Confirmed'
                    ? 'Registration Confirmed!'
                    : 'Added to Waitlist'}
                </h2>
                <p className="text-sm text-[#6B7770]">
                  {activeRegistration.status === 'Confirmed'
                    ? `You are registered for ${event.title}. See you there!`
                    : `This event has reached full capacity. You are #${activeRegistration.waitlistPosition} on the waitlist and will be notified if a spot opens.`}
                </p>
                <Button fullWidth onClick={() => navigate(ROUTES.MY_VOLUNTEER_ACTIVITIES)}>
                  View My Volunteer Activities
                </Button>
              </div>
            ) : (
              <>
                <h2 className="text-lg font-semibold text-[#26352E]">
                  {isFull ? 'Join Event Waitlist' : 'Register for This Event'}
                </h2>
                <p className="mt-1 mb-4 text-xs text-[#6B7770]">
                  {isFull
                    ? 'Because capacity is full, new requests are automatically placed on the waitlist (BR-15).'
                    : 'Confirm your spot to help coordinate volunteer staffing.'}
                </p>
                <EventRegistrationForm
                  isFull={isFull}
                  onSubmit={(data) => {
                    const created = volunteerService.registerForEvent(event.id, {
                      volunteerId: user?.id || 'usr-001',
                      ...data,
                    });
                    if (created) setRegistration(created);
                  }}
                />
              </>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};
