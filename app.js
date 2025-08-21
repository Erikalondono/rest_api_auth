require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');

const app = express();
app.use(bodyParser.json());

const mongoUri = process.env.MONGODB_URI;
if (!mongoUri) {
  console.error('ERROR: No se encontró MONGODB_URI en .env');
  process.exit(1);
}
mongoose.connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true }, (err) => {
  if (err) console.error('Error conectando a la BD:', err.message);
  else console.log('Si hay conexión a la BD');
});

app.get('/', (req, res) => res.send('prueba 1 respuesta del servidor'));

const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log(`Servidor escuchando en ${PORT}`));
