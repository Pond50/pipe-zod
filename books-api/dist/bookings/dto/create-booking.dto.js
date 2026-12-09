var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsIn, IsInt, IsString, Length, Max, Min, Validate, ValidatorConstraint, } from 'class-validator';
import { BOOKING_ROOMS, isValidDateString, } from '../bookings.data.js';
let IsYyyyMmDdConstraint = class IsYyyyMmDdConstraint {
    validate(value) {
        return typeof value === 'string' && isValidDateString(value);
    }
    defaultMessage() {
        return 'date must be a valid date in YYYY-MM-DD format';
    }
};
IsYyyyMmDdConstraint = __decorate([
    ValidatorConstraint({ name: 'isYyyyMmDd', async: false })
], IsYyyyMmDdConstraint);
export class CreateBookingDto {
    room;
    bookedBy;
    date;
    startHour;
    hours;
}
__decorate([
    IsString(),
    IsIn(BOOKING_ROOMS),
    __metadata("design:type", String)
], CreateBookingDto.prototype, "room", void 0);
__decorate([
    IsString(),
    Length(1, 80),
    __metadata("design:type", String)
], CreateBookingDto.prototype, "bookedBy", void 0);
__decorate([
    IsString(),
    Validate(IsYyyyMmDdConstraint),
    __metadata("design:type", String)
], CreateBookingDto.prototype, "date", void 0);
__decorate([
    IsInt(),
    Min(8),
    Max(18),
    __metadata("design:type", Number)
], CreateBookingDto.prototype, "startHour", void 0);
__decorate([
    IsInt(),
    Min(1),
    Max(4),
    __metadata("design:type", Number)
], CreateBookingDto.prototype, "hours", void 0);
//# sourceMappingURL=create-booking.dto.js.map