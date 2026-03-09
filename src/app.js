import express from 'express';
import pqrsRoutes from './routes/pqrsRoutes.js';

const app = express();
const port = 3000;
// app.use es un método de Express que se utiliza para montar middleware en la aplicación. En este caso, se está utilizando para montar el middleware express.json(), que se encarga de analizar el cuerpo de las solicitudes entrantes como JSON. Esto permite que la aplicación pueda manejar solicitudes con datos en formato JSON, lo cual es común en las API RESTful. Además, se monta el enrutador pqrsRoutes en la ruta '/api', lo que significa que todas las rutas definidas en pqrsRoutes estarán disponibles bajo el prefijo '/api'. Por ejemplo, si pqrsRoutes define una ruta GET para '/pqrs', esta estará disponible en '/api/pqrs'.
app.use(express.json());
app.use('/api', pqrsRoutes);

app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});