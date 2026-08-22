import pkg from 'pg';
const { Client } = pkg;

const client = new Client({
  user: 'postgres',
  password: '', // assuming no password, or user must change .env
  host: 'localhost',
  port: 5432,
  database: 'postgres', // connect to default db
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
