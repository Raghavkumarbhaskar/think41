const { Pool } = require('pg');

const pool = new Pool({
  user: 'your_pg_username',
  host: 'localhost',
  database: 'csvdb',
  password: 'Raghav@123',
  port: 5432,
});

module.exports = pool;
