import { Module } from '@nestjs/common';
import { JobApplicationModule } from './job-application.module';
@Module({
  imports: [JobApplicationModule],
})
export class AppModule {}
