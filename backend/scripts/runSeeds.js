const fs = require('fs');
const path = require('path');
const db = require('../src/db');

async function run() {
  const seedsDir = path.join(__dirname, '..', 'seeds');
  const files = fs.readdirSync(seedsDir).filter((f) => f.endsWith('.sql')).sort();

  for (const file of files) {
    const fullPath = path.join(seedsDir, file);
    const sql = fs.readFileSync(fullPath, 'utf8');
    console.log(`Running seed ${file}...`);
    await db.query(sql);
  }

  console.log('Seeding completed');
  await db.pool.end();
}

run().catch((err) => {
  console.error('Seed error', err);
  process.exit(1);
});
