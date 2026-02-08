const app = require('./src/app');
const sequelize = require('./src/config/database');

const PORT = process.env.PORT || 3000;
// En este archivo configuro la conexión a la base de datos utilizando Sequelize, y luego inicio el servidor Express.
(async () => {
  try {
    await sequelize.authenticate();
    console.log('Conexión a la base de datos establecida exitosamente.');

    await sequelize.sync(); //Aqui creo las tablas si no existen

    app.listen(PORT, () => {
      console.log(`Server corriendo en puerto: ${PORT}`);
    });
  } catch (error) {
    console.error('Error al iniciar el servidor:', error);
  }
})();
