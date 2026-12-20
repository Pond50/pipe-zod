import { z } from 'zod';
import { BOOKING_ROOMS, isValidDateString } from '../bookings.data.js';

export const BookingRoomSchema = z.enum(BOOKING_ROOMS);

const BookingFieldsSchema = z.object({
  room: BookingRoomSchema,
  bookedBy: z.string().trim().min(1).max(80),
  date: z.string().refine(isValidDateString, {
    message: 'date ต้องเป็นวันที่จริงในรูปแบบ YYYY-MM-DD',
  }),
  startHour: z.number().int().min(8).max(18),
  hours: z.number().int().min(1).max(4),
});

export const CreateBookingSchema = BookingFieldsSchema;
export const UpdateBookingSchema = BookingFieldsSchema.partial().strict().refine(
  (booking) => Object.keys(booking).length > 0,
  { message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล' },
);

export const QueryBookingsSchema = z.object({
  room: BookingRoomSchema.optional(),
  date: z.string().refine(isValidDateString, {
    message: 'date ต้องเป็นวันที่จริงในรูปแบบ YYYY-MM-DD',
  }).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export const SearchBookingsSchema = z.object({
  q: z.string().trim().min(1, 'ต้องระบุคำค้น q ใน Query String'),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export type CreateBookingDto = z.infer<typeof CreateBookingSchema>;
export type UpdateBookingDto = z.infer<typeof UpdateBookingSchema>;
export type QueryBookingsDto = z.infer<typeof QueryBookingsSchema>;
export type SearchBookingsDto = z.infer<typeof SearchBookingsSchema>;
