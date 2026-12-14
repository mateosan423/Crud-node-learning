const crypto = require('crypto');
const express = require('express');
const { Pool } = require('pg');

const app = express();
const pool = new Pool(); // lee las variables PG* del .env

// API KEY: toda petición debe traer la cabecera "x-api-key" con una clave activa
app.use(async (req, res, next) => {
  const key = req.get('x-api-key') ?? '';
  const hash = crypto.createHash('sha256').update(key).digest('hex');
  const { rows } = await pool.query(
    'SELECT cliente FROM api_keys WHERE hash = $1 AND activa',
    [hash]
  );
  if (!rows[0]) return res.status(401).json({ error: 'API key inválida o ausente' });
  req.cliente = rows[0].cliente; // quién hace la petición
  next();
});

app.use(express.json());

// CREATE
app.post('/usuarios', async (req, res) => {
  const { nombre, email } = req.body ?? {};
  if (!nombre || !email) {
    return res.status(400).json({ error: 'nombre y email son obligatorios' });
  }
  const { rows } = await pool.query(
    'INSERT INTO usuarios (nombre, email) VALUES ($1, $2) RETURNING *',
    [nombre, email]
  );
  res.status(201).json(rows[0]);
});

// READ (todos)
app.get('/usuarios', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM usuarios ORDER BY id');
  res.json(rows);
});

// READ (uno)
app.get('/usuarios/:id', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM usuarios WHERE id = $1', [req.params.id]);
  if (!rows[0]) return res.status(404).json({ error: 'Usuario no encontrado' });
  res.json(rows[0]);
});

// UPDATE
app.put('/usuarios/:id', async (req, res) => {
  const { nombre, email } = req.body ?? {};
  if (!nombre || !email) {
    return res.status(400).json({ error: 'nombre y email son obligatorios' });
  }
  const { rows } = await pool.query(
    'UPDATE usuarios SET nombre = $1, email = $2 WHERE id = $3 RETURNING *',
    [nombre, email, req.params.id]
  );
  if (!rows[0]) return res.status(404).json({ error: 'Usuario no encontrado' });
  res.json(rows[0]);
});

// DELETE
app.delete('/usuarios/:id', async (req, res) => {
  const { rowCount } = await pool.query('DELETE FROM usuarios WHERE id = $1', [req.params.id]);
  if (!rowCount) return res.status(404).json({ error: 'Usuario no encontrado' });
  res.status(204).end();
});

// Errores
app.use((err, req, res, next) => {
  if (err.code === '23505') return res.status(409).json({ error: 'Ese email ya existe' });
  if (err.code === '22P02') return res.status(400).json({ error: 'El id debe ser un número' });
  console.error(err);
  res.status(500).json({ error: 'Error interno' });
});

app.listen(3000, () => console.log('Servidor en http://localhost:3000'));