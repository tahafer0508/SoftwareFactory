const fs = require('fs');
const path = require('path');
const db = require('../src/db');

async function run() {
  const migrationsDir = path.join(__dirname, '..', 'migrations');
  const files = fs.readdirSync(migrationsDir).filter((f) => f.endsWith('.sql')).sort();

  for (const file of files) {
    const fullPath = path.join(migrationsDir, file);
    const sql = fs.readFileSync(fullPath, 'utf8');
    console.log(`Running migration ${file}...`);
    await db.query(sql);
  }

  console.log('Migrations completed');
  await db.pool.end();
}

run().catch((err) => {
  console.error('Migration error', err);
  process.exit(1);
});
