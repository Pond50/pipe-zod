export const BOOKING_ROOMS = ['R301', 'R302', 'R401', 'R402'] as const;
export type BookingRoom = (typeof BOOKING_ROOMS)[number];

export type Booking = {
  id: number;
  room: BookingRoom;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
};

/** Check that a string matches YYYY-MM-DD and represents a valid calendar date. */
export function isValidDateString(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

export const bookings: Booking[] = [
  { id: 1, room: 'R301', bookedBy: 'Nattapong Chaiyawat', date: '2026-12-08', startHour: 9, hours: 2 },
  { id: 2, room: 'R302', bookedBy: 'Suda Rattanakorn', date: '2026-12-08', startHour: 10, hours: 3 },
  { id: 3, room: 'R401', bookedBy: 'Kittipong Srisai', date: '2026-12-08', startHour: 13, hours: 2 },
  { id: 4, room: 'R402', bookedBy: 'Pimchanok Wongsa', date: '2026-12-09', startHour: 8, hours: 4 },
  { id: 5, room: 'R301', bookedBy: 'Anucha Promma', date: '2026-12-09', startHour: 14, hours: 2 },
  { id: 6, room: 'R302', bookedBy: 'Sirin Jaingam', date: '2026-12-10', startHour: 11, hours: 1 },
  { id: 7, room: 'R401', bookedBy: 'Thanakrit Wongruang', date: '2026-12-10', startHour: 15, hours: 3 },
  { id: 8, room: 'R402', bookedBy: 'Paweena Sukcharoen', date: '2026-12-11', startHour: 9, hours: 2 },
  { id: 9, room: 'R301', bookedBy: 'Nattapong Chaiyawat', date: '2026-12-11', startHour: 16, hours: 2 },
  { id: 10, room: 'R401', bookedBy: 'Suda Rattanakorn', date: '2026-12-12', startHour: 18, hours: 1 },
];
