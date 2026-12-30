import React, { useState } from 'react';
import { Plus, Calendar, MapPin, Users } from 'lucide-react';
import { PageHeader } from '../../../components/common/PageHeader';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { Modal } from '../../../components/ui/Modal';
import { Input } from '../../../components/ui/Input';
import { Select } from '../../../components/ui/Select';
import { Textarea } from '../../../components/ui/Textarea';
import { FormField } from '../../../components/forms/FormField';
import { volunteerService } from '../../volunteer/volunteerService';
import { SRI_LANKA_DISTRICTS, VOLUNTEER_CATEGORIES } from '../../../utils/constants';
import { formatDate } from '../../../utils/formatDate';
import type { VolunteerEvent } from '../../../types/volunteer.types';
import volunteerImg from '../../../assets/images/volunteer-sanctuary.jpg';

export const VolunteerManagementPage: React.FC = () => {
  const [events, setEvents] = useState<VolunteerEvent[]>(() => volunteerService.getEvents());
  const [open, setOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<VolunteerEvent['category']>('Vaccination Drive');
  const [date, setDate] = useState('2027-02-05');
  const [district, setDistrict] = useState('Gampaha');
  const [location, setLocation] = useState('');
  const [capacity, setCapacity] = useState(20);
  const [description, setDescription] = useState('');

  const handleCreate = () => {
    if (!title.trim() || !location.trim() || !description.trim()) return;
    volunteerService.createEvent({
      title: title.trim(),
      category,
      date,
      startTime: '09:00 AM',
      endTime: '02:00 PM',
      district,
      location: location.trim(),
      capacity,
      description: description.trim(),
      organizationId: 'org-001',
      organizationName: 'Human Society – UOK',
      organizationVerified: true,
      status: 'Upcoming',
      imageUrl: volunteerImg,
    });
    setEvents(volunteerService.getEvents());
    setOpen(false);
    setTitle('');
    setLocation('');
    setDescription('');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Volunteer Events Management"
        subtitle="Create and manage volunteer activities with automatic capacity and waitlist tracking."
        actions={
          <Button leftIcon={<Plus className="h-4 w-4" />} onClick={() => setOpen(true)}>
            Create Event
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {events.map((evt) => (
          <Card key={evt.id} padding="none" className="overflow-hidden flex flex-col">
            <img src={evt.imageUrl} alt={evt.title} className="aspect-[16/9] w-full object-cover" />
            <div className="p-5 space-y-2.5 flex-1">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="green">{evt.category}</Badge>
                <Badge variant="blue">{evt.status}</Badge>
              </div>
              <h3 className="text-base font-semibold text-[#26352E]">{evt.title}</h3>
              <div className="space-y-1 text-xs text-[#6B7770]">
                <p className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[#238B68]" /> {formatDate(evt.date)}
                </p>
                <p className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#238B68]" /> {evt.location}
                </p>
                <p className="flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-[#238B68]" />
                  {evt.registeredCount} / {evt.capacity} confirmed
                  {evt.waitlistCount > 0 ? ` • ${evt.waitlistCount} waitlisted` : ''}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Create Volunteer Event"
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreate}>Publish Event</Button>
          </>
        }
      >
        <div className="space-y-4">
          <FormField label="Event Title" required>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Weekend Shelter Care Drive" />
          </FormField>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField label="Category">
              <Select
                value={category}
                onChange={(e) => setCategory(e.target.value as VolunteerEvent['category'])}
                options={VOLUNTEER_CATEGORIES.map((c) => ({ label: c, value: c }))}
              />
            </FormField>
            <FormField label="Event Date">
              <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </FormField>
            <FormField label="District">
              <Select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                options={SRI_LANKA_DISTRICTS.map((d) => ({ label: d, value: d }))}
              />
            </FormField>
            <FormField label="Volunteer Capacity">
              <Input
                type="number"
                min={1}
                value={capacity}
                onChange={(e) => setCapacity(Math.max(1, Number(e.target.value) || 1))}
              />
            </FormField>
          </div>
          <FormField label="Location / Venue" required>
            <Input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Full address or venue" />
          </FormField>
          <FormField label="Description" required>
            <Textarea value={description} onChange={(e) => setDescription(e.target.value)} />
          </FormField>
        </div>
      </Modal>
    </div>
  );
};
