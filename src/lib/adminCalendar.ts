export interface PaidCalendarBooking {
  start_date: string | null;
  end_date: string | null;
  amount_paid: number | string;
  status: string;
}

/** Upcoming paid work includes jobs already underway, but excludes finished and cancelled work. */
export function isUpcomingPaidWork(booking: PaidCalendarBooking, today: string): boolean {
  if (!booking.start_date || Number(booking.amount_paid) <= 0) return false;
  if (booking.status === "cancelled" || booking.status === "completed") return false;
  return (booking.end_date || booking.start_date) >= today;
}

/** Local-date keys for every day a booking is scheduled, inclusive of its start and end. */
export function paidBookingDateKeys(booking: Pick<PaidCalendarBooking, "start_date" | "end_date">): string[] {
  if (!booking.start_date) return [];
  const endDate = booking.end_date || booking.start_date;
  if (endDate < booking.start_date) return [];

  const current = new Date(`${booking.start_date}T12:00:00`);
  const end = new Date(`${endDate}T12:00:00`);
  if (Number.isNaN(current.getTime()) || Number.isNaN(end.getTime())) return [];

  const dates: string[] = [];
  while (current <= end) {
    const year = current.getFullYear();
    const month = String(current.getMonth() + 1).padStart(2, "0");
    const day = String(current.getDate()).padStart(2, "0");
    dates.push(`${year}-${month}-${day}`);
    current.setDate(current.getDate() + 1);
  }
  return dates;
}
