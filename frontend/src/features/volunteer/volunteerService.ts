import volunteerImg from '../../assets/images/volunteer-sanctuary.jpg';
import dogPuppyImg from '../../assets/images/dog-puppy.jpg';
import catTabbyImg from '../../assets/images/cat-tabby.jpg';
import type { VolunteerEvent, VolunteerRegistration } from '../../types/volunteer.types';

let eventsStore: VolunteerEvent[] = [
  {
    id: 'evt-001',
    title: 'University Campus Vaccination & Awareness Drive',
    description:
      'Join the Human Society – University of Kelaniya to assist veterinary teams with organizing queues, logging animal records, and sharing responsible pet ownership guidance.',
    organizationId: 'org-001',
    organizationName: 'Human Society – UOK',
    organizationVerified: true,
    category: 'Vaccination Drive',
    date: '2027-01-10',
    startTime: '08:30 AM',
    endTime: '02:00 PM',
    district: 'Gampaha',
    location: 'University of Kelaniya, Dalugama Grounds',
    capacity: 25,
    registeredCount: 19,
    waitlistCount: 0,
    status: 'Upcoming',
    imageUrl: volunteerImg,
    requirements: ['Wear comfortable closed shoes', 'Carry a reusable water bottle', 'Follow coordinator safety instructions'],
  },
  {
    id: 'evt-002',
    title: 'Baw Baw Sanctuary Weekend Care Day',
    description:
      'Hands-on shelter support day helping clean resting enclosures, prepare nutritious meals, socialize shy rescued dogs, and organize donated medical supplies.',
    organizationId: 'org-002',
    organizationName: 'Baw Baw Sanctuary',
    organizationVerified: true,
    category: 'Shelter Care',
    date: '2027-01-18',
    startTime: '09:00 AM',
    endTime: '03:30 PM',
    district: 'Kurunegala',
    location: 'Yatikadura, Walaspitiya Watta, Kurunegala',
    capacity: 15,
    registeredCount: 15,
    waitlistCount: 3,
    status: 'Upcoming',
    imageUrl: dogPuppyImg,
    requirements: ['Comfortable outdoor attire', 'Minimum age 18', 'No fear of large friendly dogs'],
  },
  {
    id: 'evt-003',
    title: 'Urban Stray Feeding & Health Check Outreach',
    description:
      'Evening community feeding outreach around Colombo 07 and Borella helping document dogs needing vaccination or future shelter placement.',
    organizationId: 'org-001',
    organizationName: 'Human Society – UOK',
    organizationVerified: true,
    category: 'Feeding Program',
    date: '2027-01-25',
    startTime: '04:30 PM',
    endTime: '07:00 PM',
    district: 'Colombo',
    location: 'Viharamahadevi Park East Gate, Colombo',
    capacity: 20,
    registeredCount: 12,
    waitlistCount: 0,
    status: 'Upcoming',
    imageUrl: catTabbyImg,
    requirements: ['Reflective vest recommended', 'Arrive 15 minutes early for briefing'],
  },
];

let registrationsStore: VolunteerRegistration[] = [
  {
    id: 'vreg-001',
    eventId: 'evt-001',
    eventTitle: 'University Campus Vaccination & Awareness Drive',
    organizationName: 'Human Society – UOK',
    eventDate: '2027-01-10',
    location: 'University of Kelaniya, Dalugama Grounds',
    imageUrl: volunteerImg,
    volunteerId: 'usr-001',
    volunteerName: 'Sanduni Sathsarani',
    volunteerEmail: 'sanduni@resqhub.lk',
    volunteerPhone: '+94 77 412 8890',
    status: 'Confirmed',
    registeredAt: '2026-12-18T14:00:00Z',
  },
  {
    id: 'vreg-002',
    eventId: 'evt-002',
    eventTitle: 'Baw Baw Sanctuary Weekend Care Day',
    organizationName: 'Baw Baw Sanctuary',
    eventDate: '2027-01-18',
    location: 'Yatikadura, Walaspitiya Watta, Kurunegala',
    imageUrl: dogPuppyImg,
    volunteerId: 'usr-001',
    volunteerName: 'Sanduni Sathsarani',
    volunteerEmail: 'sanduni@resqhub.lk',
    volunteerPhone: '+94 77 412 8890',
    status: 'Waitlisted',
    waitlistPosition: 2,
    registeredAt: '2026-12-20T09:30:00Z',
  },
];

export const volunteerService = {
  getEvents(): VolunteerEvent[] {
    return [...eventsStore];
  },

  getEventById(id: string): VolunteerEvent | undefined {
    return eventsStore.find((e) => e.id === id);
  },

  createEvent(event: Omit<VolunteerEvent, 'id' | 'registeredCount' | 'waitlistCount'>): VolunteerEvent {
    const next: VolunteerEvent = {
      ...event,
      id: `evt-${Date.now()}`,
      registeredCount: 0,
      waitlistCount: 0,
    };
    eventsStore = [next, ...eventsStore];
    return next;
  },

  getMyRegistrations(): VolunteerRegistration[] {
    return [...registrationsStore];
  },

  // BR-15: Prevent duplicate registration and place overflow registrations on the waitlist without overbooking
  isUserRegistered(eventId: string, email: string): VolunteerRegistration | undefined {
    const normalized = email.trim().toLowerCase();
    return registrationsStore.find(
      (r) =>
        r.eventId === eventId &&
        r.volunteerEmail.trim().toLowerCase() === normalized &&
        r.status !== 'Cancelled',
    );
  },

  registerForEvent(
    eventId: string,
    info: { volunteerId: string; volunteerName: string; volunteerEmail: string; volunteerPhone: string; availabilityNote?: string },
  ): VolunteerRegistration | undefined {
    const event = eventsStore.find((e) => e.id === eventId);
    if (!event) return undefined;

    const existing = this.isUserRegistered(eventId, info.volunteerEmail);
    if (existing) return existing;

    const isFull = event.registeredCount >= event.capacity;
    const status = isFull ? 'Waitlisted' : 'Confirmed';
    const waitlistPosition = isFull ? event.waitlistCount + 1 : undefined;

    eventsStore = eventsStore.map((e) =>
      e.id === eventId
        ? {
            ...e,
            registeredCount: isFull ? e.registeredCount : e.registeredCount + 1,
            waitlistCount: isFull ? e.waitlistCount + 1 : e.waitlistCount,
          }
        : e,
    );

    const record: VolunteerRegistration = {
      id: `vreg-${Date.now()}`,
      eventId: event.id,
      eventTitle: event.title,
      organizationName: event.organizationName,
      eventDate: event.date,
      location: event.location,
      imageUrl: event.imageUrl,
      ...info,
      status,
      waitlistPosition,
      registeredAt: new Date().toISOString(),
    };
    registrationsStore = [record, ...registrationsStore];
    return record;
  },
};
