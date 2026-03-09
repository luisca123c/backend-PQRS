import { getAllPqrs, getPqrsById, createPqrs, updatePqrsById, deletePqrsById } from '../controllers/pqrsControllers.js';

import express from 'express';
// express.Router() se utiliza para crear un nuevo enrutador de Express, que es una forma modular de manejar rutas 
// en una aplicación Express. Permite organizar las rutas de manera más estructurada y reutilizable. 
// En este caso, se está creando un enrutador para manejar las rutas relacionadas con las PQRS (Preguntas, Quejas, Reclamos y Sugerencias).
const router = express.Router();

router.get('/pqrs', getAllPqrs);
// /:id es un parámetro de ruta que se utiliza para capturar el valor del id de la PQRS que se desea obtener. Este valor se puede acceder en el controlador a través de req.params.id.
router.get('/pqrs/:id', getPqrsById);

router.post('/pqrs', createPqrs);

router.put('/pqrs/:id', updatePqrsById);

router.delete('/pqrs/:id', deletePqrsById);

export default router;