import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import jalali from 'dayjs-jalali';

dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(jalali);

@Injectable()
export class DateTimeService {
  private readonly appTimezone: string;

  constructor(private readonly configService: ConfigService) {
    this.appTimezone =
      this.configService.get<string>('APP_TIMEZONE') || 'UTC';

    // Set default timezone globally for dayjs.tz()
    dayjs.tz.setDefault(this.appTimezone);
  }

  /**
   * Get current UTC time as JavaScript Date
   */
  nowUtc(): Date {
    return dayjs.utc().toDate();
  }

  /**
   * Get current UTC time as ISO string
   */
  nowUtcISO(): string {
    return dayjs.utc().toISOString();
  }

  /**
   * Convert date to application timezone
   */
  toAppTimezone(
    date: Date | string,
    format = 'YYYY-MM-DD HH:mm:ss',
  ): string {
    return dayjs(date).tz(this.appTimezone).format(format);
  }

  /**
   * Format a date in custom or application timezone
   */
  format(
    date: Date | string,
    format = 'YYYY-MM-DD HH:mm:ss',
    tz?: string,
  ): string {
    const timezoneToUse = tz || this.appTimezone;
    return dayjs(date).tz(timezoneToUse).format(format);
  }

  /**
   * Convert a date to Jalali calendar using j* tokens
   */
  toJalali(
    date: Date | string,
    format = 'jYYYY-jMM-jDD HH:mm:ss',
    tz?: string,
  ): string {
    const timezoneToUse = tz || this.appTimezone;

    return dayjs(date)
      .tz(timezoneToUse)
      .format(format);
  }

  /**
   * Get current Jalali date/time
   */
  nowJalali(format = 'jYYYY-jMM-jDD HH:mm:ss'): string {
    return dayjs()
      .tz(this.appTimezone)
      .format(format);
  }

  /**
   * Return application timezone
   */
  getAppTimezone(): string {
    return this.appTimezone;
  }
}
