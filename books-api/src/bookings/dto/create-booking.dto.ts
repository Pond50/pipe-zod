import {
  IsIn,
  IsInt,
  IsString,
  Length,
  Max,
  Min,
  Validate,
  ValidatorConstraint,
  type ValidatorConstraintInterface,
} from 'class-validator';
import {
  BOOKING_ROOMS,
  isValidDateString,
  type BookingRoom,
} from '../bookings.data.js';

@ValidatorConstraint({ name: 'isYyyyMmDd', async: false })
class IsYyyyMmDdConstraint implements ValidatorConstraintInterface {
  validate(value: unknown): boolean {
    return typeof value === 'string' && isValidDateString(value);
  }

  defaultMessage(): string {
    return 'date must be a valid date in YYYY-MM-DD format';
  }
}

export class CreateBookingDto {
  @IsString()
  @IsIn(BOOKING_ROOMS)
  room!: BookingRoom;

  @IsString()
  @Length(1, 80)
  bookedBy!: string;

  @IsString()
  @Validate(IsYyyyMmDdConstraint)
  date!: string;

  @IsInt()
  @Min(8)
  @Max(18)
  startHour!: number;

  @IsInt()
  @Min(1)
  @Max(4)
  hours!: number;
}
