require('dotenv').config();

const express = require('express');

const userRoutes = require('./routes/user.routes');
const authRoutes = require('./routes/auth.routes');

const app = express();

app.use(express.json());


app.use('/users', userRoutes);
app.use('/auth', authRoutes);

module.exports = app;

// En este archivo configuro la aplicación Express, importo las rutas de usuarios y autenticación