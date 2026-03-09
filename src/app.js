// importamos express y las rutas de pqrs
import express from 'express';
import pqrsRoutes from './routes/pqrs.Routes.js';

// creamos una instancia de express y configuramos el puerto para el servidor
const app = express();
const port = 3000;

// configuramos el middleware para parsear el cuerpo de las solicitudes y las rutas para manejar las solicitudes relacionadas con las PQRS
app.use(express.urlencoded());
app.use('/api', pqrsRoutes);

// iniciamos el servidor y mostramos un mensaje en la consola indicando que el servidor está escuchando en la dirección especificada
app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});