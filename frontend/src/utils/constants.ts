export const SRI_LANKA_DISTRICTS = [
  'Ampara',
  'Anuradhapura',
  'Badulla',
  'Batticaloa',
  'Colombo',
  'Galle',
  'Gampaha',
  'Hambantota',
  'Jaffna',
  'Kalutara',
  'Kandy',
  'Kegalle',
  'Kilinochchi',
  'Kurunegala',
  'Mannar',
  'Matale',
  'Matara',
  'Monaragala',
  'Mullaitivu',
  'Nuwara Eliya',
  'Polonnaruwa',
  'Puttalam',
  'Ratnapura',
  'Trincomalee',
  'Vavuniya',
] as const;

export const RESCUE_ANIMAL_TYPES = ['Dog', 'Cat', 'Bird', 'Other', 'Unknown'] as const;

export const OBSERVED_CONDITIONS = [
  'Injured',
  'Appears unwell',
  'Abandoned',
  'Stray',
  'Trapped',
  'Other / Not sure',
] as const;

export const RESCUE_STATUS_FLOW = [
  'Reported',
  'Assigned',
  'Under Treatment',
  'Recovered',
  'Available for Adoption',
  'Adopted / Closed',
] as const;

export const ANIMAL_SPECIES_OPTIONS = ['Dog', 'Cat', 'Bird', 'Rabbit', 'Other'] as const;

export const VOLUNTEER_CATEGORIES = [
  'Vaccination Drive',
  'Shelter Care',
  'Awareness Campaign',
  'Rescue Support',
  'Feeding Program',
] as const;

export const CAMPAIGN_CATEGORIES = [
  'Medical Treatment',
  'Vaccination & Sterilization',
  'Shelter Food & Supplies',
  'Emergency Rescue',
] as const;

export const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
export const MAX_IMAGE_SIZE_MB = 5;
export const MAX_DOCUMENT_SIZE_MB = 10;
export const ACCEPTED_DOC_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];

export const APP_CONTACT = {
  email: 'support@resqhub.lk',
  phone: '+94 11 290 3903',
  address: 'Department of Industrial Management, University of Kelaniya, Sri Lanka',
  hours: 'Mon – Sun, 8:00 AM – 8:00 PM (SLST)',
};
