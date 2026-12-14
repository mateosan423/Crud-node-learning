// Crea una API key para un cliente: node --env-file=.env crear-key.js <cliente>
const crypto = require('crypto');
const { Pool } = require('pg');

async function main() {
  const cliente = process.argv[2];
  if (!cliente) throw new Error('Uso: node --env-file=.env crear-key.js <cliente>');

  const key = 'crud_' + crypto.randomBytes(32).toString('hex');
  const hash = crypto.createHash('sha256').update(key).digest('hex');

  // En la base de datos solo se guarda el hash, nunca la clave
  const pool = new Pool();
  await pool.query('INSERT INTO api_keys (cliente, hash) VALUES ($1, $2)', [cliente, hash]);
  await pool.end();

  console.log('API key (cópiala, no se vuelve a mostrar):', key);
}

main();
