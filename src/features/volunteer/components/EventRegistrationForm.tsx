import React, { useState } from 'react';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Textarea } from '../../../components/ui/Textarea';
import { FormField } from '../../../components/forms/FormField';
import { useAuth } from '../../../hooks/useAuth';

export interface EventRegistrationFormProps {
  isFull: boolean;
  onSubmit: (data: {
    volunteerName: string;
    volunteerEmail: string;
    volunteerPhone: string;
    availabilityNote?: string;
  }) => void;
}

export const EventRegistrationForm: React.FC<EventRegistrationFormProps> = ({
  isFull,
  onSubmit,
}) => {
  const { user } = useAuth();
  const [volunteerName, setVolunteerName] = useState(user?.fullName || '');
  const [volunteerEmail, setVolunteerEmail] = useState(user?.email || '');
  const [volunteerPhone, setVolunteerPhone] = useState(user?.phoneNumber || '');
  const [availabilityNote, setAvailabilityNote] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!volunteerName.trim() || !volunteerEmail.trim() || !volunteerPhone.trim()) return;
    onSubmit({ volunteerName, volunteerEmail, volunteerPhone, availabilityNote });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5">
      <FormField label="Full Name" required>
        <Input
          value={volunteerName}
          onChange={(e) => setVolunteerName(e.target.value)}
          required
        />
      </FormField>
      <FormField label="Email Address" required>
        <Input
          type="email"
          value={volunteerEmail}
          onChange={(e) => setVolunteerEmail(e.target.value)}
          required
        />
      </FormField>
      <FormField label="Contact Number" required>
        <Input
          value={volunteerPhone}
          onChange={(e) => setVolunteerPhone(e.target.value)}
          required
        />
      </FormField>
      <FormField label="Availability / Notes (optional)">
        <Textarea
          value={availabilityNote}
          onChange={(e) => setAvailabilityNote(e.target.value)}
          placeholder="Any relevant skills or preferred shift notes..."
          className="min-h-[76px]"
        />
      </FormField>
      <Button type="submit" fullWidth size="lg">
        {isFull ? 'Join Waitlist' : 'Confirm Registration'}
      </Button>
    </form>
  );
};
