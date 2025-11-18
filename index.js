import express from 'express';
const app = express();

import dotenv from 'dotenv/config';

const PORT = process.env.PORT || 3001;

app.use((req, res, next) => {
  //res.json({ mensaje: 'Middleware 1' });
  console.log(req.method);
  next();
});

app.get('/', (req, res) => {
  res.send('Ruta principal GET');
});
import noEncontrado from './src/middlewares/not-found.js';

app.listen(PORT, () => console.log(`http://localhost:${PORT}`));
