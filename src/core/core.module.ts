import { Global, Module } from '@nestjs/common';
import { DateTimeService } from './date-time/date-time.service';
import { ConfigModule } from '@nestjs/config';

@Global()
@Module({
  imports: [ConfigModule],
  providers: [DateTimeService],
  exports: [DateTimeService],
})
export class CoreModule {}
