import { DataSource } from 'typeorm';
import { join } from 'path';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'dpg-d0meb1be5dus738etvsg-a.oregon-postgres.render.com',
  port: 5432,
  username: 'db_volks_project_user',
  password: 'BFIGQf2MT5FT5hxxafLhm5b31XNqK0SJ',
  database: 'db_volks_project',
  synchronize: false, // IMPORTANTE: deixar false para usar migrations
  logging: true,
  entities: [join(__dirname, '../models/entities/*.{ts,js}')],
  migrations: [join(__dirname, '../migrations/*.{ts,js}')],
  migrationsTableName: 'typeorm_migrations',
  ssl: {
    rejectUnauthorized: false // Para conexões externas como Render
  }
});