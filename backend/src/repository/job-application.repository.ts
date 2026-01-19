import { JobApplication } from 'src/entities/JobApplication';
import { pgPool } from '../database/pg.client';

export class JobApplicationRepository {
  async create(position: Omit<JobApplication, 'id'>): Promise<JobApplication> {
    const query = `
      INSERT INTO positions (
        link,
        "positionTitle",
        description,
        "companyName"
      )
      VALUES ($1, $2, $3, $4)
      RETURNING *;
    `;
    const values = [
      position.link,
      position.positionTitle,
      position.description,
      position.companyName,
    ];

    const { rows } = await pgPool.query<JobApplication>(query, values);

    return rows[0];
  }

  async findAll(): Promise<JobApplication[]> {
    const query = `
      SELECT
        id,
        link,
        "positionTitle",
        description,
        "companyName"
      FROM positions
      ORDER BY id;
    `;

    const { rows } = await pgPool.query<JobApplication>(query);

    return rows;
  }
}
