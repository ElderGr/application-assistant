import { Injectable } from '@nestjs/common';
import { JobApplication } from 'src/entities/JobApplication';
import { JobApplicationRepository } from 'src/repository/job-application.repository';

@Injectable()
export class ListAllApplicationUsecase {
  constructor(private _repository: JobApplicationRepository) {}
  execute(): Promise<JobApplication[]> {
    return this._repository.findAll();
  }
}
