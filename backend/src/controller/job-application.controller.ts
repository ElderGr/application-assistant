import { Body, Controller, Get, Post } from '@nestjs/common';
import {
  CreateJobApplicationUsecase,
  ListAllApplicationUsecase,
} from '../usecase/jobApplication';
import { JobApplication } from 'src/entities/JobApplication';

type CreateJobApplicationControllerInput = Omit<JobApplication, 'id'>;

@Controller('job-application')
export class JobApplicationController {
  constructor(
    private readonly createJobApplicationUsecase: CreateJobApplicationUsecase,
    private readonly listALlApplicationUsecase: ListAllApplicationUsecase,
  ) {}

  @Get()
  getApplications(): Promise<JobApplication[]> {
    return this.listALlApplicationUsecase.execute();
  }

  @Post()
  createApplication(
    @Body() body: CreateJobApplicationControllerInput,
  ): Promise<JobApplication> {
    return this.createJobApplicationUsecase.execute(body);
  }
}
