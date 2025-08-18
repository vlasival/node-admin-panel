import * as dotenv from 'dotenv';
dotenv.config();

import { Sequelize } from 'sequelize';

// Create Sequelize instance using connection string
// Supports: postgres, mysql, mariadb, sqlite, mssql
export const sequelize = new Sequelize(process.env.DATABASE_URL || '', {
  logging: false,
});

export async function assertDbConnection() {
  await sequelize.authenticate();
  console.log('✅ DB connection established');
}