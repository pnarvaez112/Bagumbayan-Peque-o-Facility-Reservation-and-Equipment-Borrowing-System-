import pg from "pg";
import "dotenv/config";

export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: false,
  max: 3,
});

pool.on('connect', (client) => {
  client.query('SET search_path TO brgy, public');
});