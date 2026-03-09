// importamos las funciones del controlador para manejar las rutas de PQRS
import { getAllPqrs, getPqrsById, createPqrs, updatePqrsById, deletePqrsById } from '../controllers/pqrsControllers.js';

// importamos express y creamos un router para definir las rutas de la API
import express from 'express';
const router = express.Router();

// definimos las rutas para manejar las solicitudes relacionadas con las PQRS, utilizando las funciones del controlador correspondientes para cada ruta
router.get('/pqrs', getAllPqrs);

router.get('/pqrs/:id', getPqrsById);

router.post('/pqrs', createPqrs);

router.put('/pqrs/:id', updatePqrsById);

router.delete('/pqrs/:id', deletePqrsById);

// exportamos el router para que pueda ser utilizado en otras partes de la aplicación
export default router;