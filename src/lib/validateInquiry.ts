import type { BookingInquiryInput, ValidationResult } from '@/types/lodge';

const PHONE_OR_EMAIL_REGEX = /^(\+?\d[\d\s-]{7,14}\d|[^\s@]+@[^\s@]+\.[^\s@]+)$/;

export function validateInquiry(input: BookingInquiryInput): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.guestName || !input.guestName.trim()) {
    errors.guestName = 'Guest name is required.';
  }

  const contact = input.contact?.trim() ?? '';
  if (!contact || !PHONE_OR_EMAIL_REGEX.test(contact)) {
    errors.contact = 'Please enter a valid phone number or email address.';
  }

  if (!input.checkIn) {
    errors.checkIn = 'Check-in date is required.';
  }

  if (!input.checkOut) {
    errors.checkOut = 'Check-out date is required.';
  }

  if (input.checkIn && input.checkOut) {
    const checkInDate = new Date(input.checkIn);
    const checkOutDate = new Date(input.checkOut);
    if (Number.isNaN(checkInDate.getTime()) || Number.isNaN(checkOutDate.getTime())) {
      errors.checkOut = 'Please provide valid check-in and check-out dates.';
    } else if (checkOutDate <= checkInDate) {
      errors.checkOut = 'Check-out date must be after check-in date.';
    }
  }

  if (!Number.isFinite(input.guests) || input.guests < 1 || input.guests > 10) {
    errors.guests = 'Number of guests must be between 1 and 10.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
