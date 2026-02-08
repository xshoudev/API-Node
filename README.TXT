¡Hola! Buenas tardes, Carlos.
Este es mi prueba tecnica de una API Node + Express + MySQL (Sequelize como ORM) + JWT

Comentarte que estas son las dependencias que usé
        
        "bcryptjs": "^3.0.3",
        "dotenv": "^17.2.4",
        "express": "^5.2.1",
        "joi": "^18.0.2",
        "jsonwebtoken": "^9.0.3",
        "mysql2": "^3.16.3",
        "sequelize": "^6.37.7"

Intenté comentar todo lo esencial dentro del codigo

- Llevé la configuración de la base de datos en config/database
- Dividí los dos controladores de usuario y autenticación en controllers/
- Usé Middlewares para el control de capas y comunicar datos
- Creé el modelo de users
- Creé routes para los endpoints de /auth y /users
- Creé validaciones para usar JOI en esos puntos claves que me pediste

El servidor esta montado en express, con JWT y te dejé en la carpeta /imgs
Pruebas desde mi POSTMAN de la creación de usuarios, token expirado, login, registro, validaciones como
Email ya registrado, contraseña incorrecta/credenciales incorrectas, etc, etc. 

Te dejo la plantilla de la base de datos por si quieres importarla (aunque el ORM ya lo hace)

¡Si tienes alguna duda me puedes contactar por correo y con gusto te respondo! 

