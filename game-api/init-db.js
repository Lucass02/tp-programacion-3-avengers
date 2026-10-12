const fs = require('fs');
const sqlite3 = require('sqlite3');

if (!fs.existsSync('database')) {
  fs.mkdirSync('database', { recursive: true });
}

const db = new sqlite3.Database('database/game-api.sqlite');
const sql =
  fs.readFileSync('scripts/init-schema.sql', 'utf8') + '\n' +
  fs.readFileSync('scripts/seed-common-data.sql', 'utf8') + '\n' +
  fs.readFileSync('scripts/themes/avengers-doomsday/seed-theme-data.sql', 'utf8');

db.exec('BEGIN TRANSACTION;\n' + sql + '\nCOMMIT;', (err) => {
  if (err) {
    console.error('Error al inicializar la base de datos:', err);
    process.exit(1);
  }
  console.log('Base de datos inicializada con exito en database/game-api.sqlite');
  db.close();
});
