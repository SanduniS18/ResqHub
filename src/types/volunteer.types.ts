export type VolunteerEventStatus = 'Upcoming' | 'Ongoing' | 'Completed' | 'Cancelled';

export type VolunteerRegistrationStatus = 'Confirmed' | 'Waitlisted' | 'Cancelled' | 'Attended';

export interface VolunteerEvent {
  id: string;
  title: string;
  description: string;
  organizationId: string;
  organizationName: string;
  organizationVerified: boolean;
  category: 'Vaccination Drive' | 'Shelter Care' | 'Awareness Campaign' | 'Rescue Support' | 'Feeding Program';
  date: string;
  startTime: string;
  endTime: string;
  district: string;
  location: string;
  capacity: number;
  registeredCount: number;
  waitlistCount: number;
  status: VolunteerEventStatus;
  imageUrl: string;
  requirements?: string[];
}

export interface VolunteerRegistration {
  id: string;
  eventId: string;
  eventTitle: string;
  organizationName: string;
  eventDate: string;
  location: string;
  imageUrl: string;
  volunteerId: string;
  volunteerName: string;
  volunteerEmail: string;
  volunteerPhone: string;
  availabilityNote?: string;
  status: VolunteerRegistrationStatus;
  waitlistPosition?: number;
  registeredAt: string;
}
