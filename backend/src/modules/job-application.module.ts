import { Module } from '@nestjs/common';
import { JobApplicationController } from '../controller/job-application.controller';
import { CreateJobApplicationUsecase } from '../usecase/jobApplication/create-job-application.usecase';
import { JobApplicationRepository } from 'src/repository/job-application.repository';
import { ListAllApplicationUsecase } from 'src/usecase/jobApplication';

@Module({
  imports: [],
  controllers: [JobApplicationController],
  providers: [
    CreateJobApplicationUsecase,
    ListAllApplicationUsecase,
    JobApplicationRepository,
  ],
})
export class JobApplicationModule {}
