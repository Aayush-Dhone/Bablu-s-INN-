export interface Room {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  capacity: number;
  tariffPerNight: number;
  amenities: string[];
  imageLabel: string;
}

export interface Amenity {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface BookingInquiryInput {
  guestName: string;
  contact: string;
  roomSlug: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  notes?: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}
