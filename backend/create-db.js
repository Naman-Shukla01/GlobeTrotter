import pkg from 'pg';
const { Client } = pkg;

import dotenv from 'dotenv';
dotenv.config();

const client = new Client({
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  database: 'postgres',
});

async function createDatabase() {
  try {
    await client.connect();
    console.log('Connected to PostgreSQL server.');
    
    // Check if database exists
    const res = await client.query('SELECT datname FROM pg_database WHERE datname = \'globetrotter_db\'');
    if (res.rowCount === 0) {
      await client.query('CREATE DATABASE globetrotter_db');
      console.log('Database globetrotter_db created successfully.');
    } else {
      console.log('Database globetrotter_db already exists.');
    }
  } catch (err) {
    console.error('Error creating database:', err);
  } finally {
    await client.end();
  }
}

createDatabase();
