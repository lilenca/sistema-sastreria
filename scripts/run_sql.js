const fs = require('fs');
const { Client } = require('pg');

async function run() {
  const sqlFile = process.argv[2];
  if (!sqlFile) {
    console.error('Uso: node run_sql.js <archivo_sql>');
    process.exit(1);
  }
  const dbUrl = process.env.PG_CONNECTION || process.argv[3];
  if (!dbUrl) {
    console.error('Proporcione la variable de entorno PG_CONNECTION con la cadena de conexión Postgres.');
    process.exit(1);
  }
  const sql = fs.readFileSync(sqlFile, 'utf8');
  const client = new Client({ connectionString: dbUrl });
  try {
    await client.connect();
    console.log('Conectado a Postgres. Ejecutando SQL...');
    await client.query(sql);
    console.log('SQL ejecutado correctamente.');
  } catch (err) {
    console.error('Error ejecutando SQL:', err.message || err);
    process.exit(1);
  } finally {
    await client.end();
  }
}

run();
