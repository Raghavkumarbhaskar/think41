const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const pool = require('../db');

function buildInsertQuery(table, row) {
  const keys = Object.keys(row);
  const values = Object.values(row);
  const columns = keys.map(k => k.trim());
  const placeholders = keys.map((_, i) => `$${i + 1}`);
  return {
    text: `INSERT INTO ${table} (${columns.join(',')}) VALUES (${placeholders.join(',')})`,
    values: values.map(v => (v === '' ? null : v))
  };
}

exports.uploadCSV = (req, res) => {
  const table = req.body.table;
  const filePath = path.join(__dirname, '..', req.file.path);
  const rows = [];

  fs.createReadStream(filePath)
    .pipe(csv())
    .on('data', data => rows.push(data))
    .on('end', async () => {
      try {
        for (let row of rows) {
          const query = buildInsertQuery(table, row);
          if (query) await pool.query(query.text, query.values);
        }
        fs.unlinkSync(filePath);
        res.send(`✅ Data successfully uploaded into "${table}" table.`);
      } catch (err) {
        console.error(err);
        res.status(500).send('❌ Error inserting CSV data into the database.');
      }
    });
};
