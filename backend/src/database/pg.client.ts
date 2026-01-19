import { Pool } from 'pg';

export const pgPool = new Pool({
  host: 'localhost',
  port: 5432,
  user: 'postgres',
  password: 'postgres',
  database: 'application_assistant_db',
});
