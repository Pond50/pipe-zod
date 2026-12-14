import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';
import type { ZodError, ZodSchema } from 'zod';

export function createZodBadRequestException(error: ZodError) {
  const errors = error.issues.map((issue) => ({
    field: issue.path.length > 0 ? issue.path.join('.') : 'body',
    message: issue.message,
  }));

  return new BadRequestException({
    statusCode: 400,
    message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
    errors,
  });
}

@Injectable()
export class ZodValidationPipe implements PipeTransform {
  constructor(private readonly schema: ZodSchema) {}
  transform(value: unknown) {
    const result = this.schema.safeParse(value);
    if (!result.success) {
      throw createZodBadRequestException(result.error);
    }
    // คืนค่าที่ผ่านการแปลงชนิด (coerce) และตัดเขตข้อมูลส่วนเกินแล้ว
    return result.data;
  }
}
