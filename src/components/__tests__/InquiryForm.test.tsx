import { describe, expect, it } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { InquiryForm } from '../InquiryForm';

describe('InquiryForm', () => {
  it('pre-selects room from initialRoomSlug and falls back on unknown slug', () => {
    const { unmount } = render(<InquiryForm initialRoomSlug="double-bed" />);
    const select = screen.getByLabelText(/Room Type/i) as HTMLSelectElement;
    expect(select.value).toBe('double-bed');
    unmount();

    render(<InquiryForm initialRoomSlug="unknown-slug" />);
    const fallbackSelect = screen.getByLabelText(/Room Type/i) as HTMLSelectElement;
    expect(fallbackSelect.value).toBe('single-bed');
  });

  it('shows validation error when check-out is before or equal to check-in', () => {
    render(<InquiryForm />);
    fireEvent.change(screen.getByLabelText(/Full Name/i), {
      target: { value: 'Rohan Kulkarni' },
    });
    fireEvent.change(screen.getByLabelText(/Phone Number or Email/i), {
      target: { value: '9876543210' },
    });
    fireEvent.change(screen.getByLabelText(/Check-in Date/i), {
      target: { value: '2027-01-10' },
    });
    fireEvent.change(screen.getByLabelText(/Check-out Date/i), {
      target: { value: '2027-01-08' },
    });

    fireEvent.click(screen.getByRole('button', { name: /Submit Booking Inquiry/i }));
    expect(
      screen.getByText(/Check-out date must be after check-in date/i)
    ).toBeDefined();
  });
});
