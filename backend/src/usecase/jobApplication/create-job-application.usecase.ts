import { Injectable } from '@nestjs/common';
import { JobApplication } from 'src/entities/JobApplication';
import { JobApplicationRepository } from 'src/repository/job-application.repository';

type CreateJobApplicationUsecaseInput = Omit<JobApplication, 'id'>;

@Injectable()
export class CreateJobApplicationUsecase {
  private _repository: JobApplicationRepository;
  constructor() {
    this._repository = new JobApplicationRepository();
  }
  execute(body: CreateJobApplicationUsecaseInput): Promise<JobApplication> {
    return this._repository.create(body);
  }
}
