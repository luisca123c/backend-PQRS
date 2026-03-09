import { getAllPqrs, getPqrsById, createPqrs, updatePqrsById, deletePqrsById } from '../controllers/pqrsController.js';

import express from 'express';
const app = express();
const port = 3000;

app.get('/pqrs', getAllPqrs);

app.get('/pqrs/:id', getPqrsById);

app.post('/pqrs', createPqrs);

app.put('/pqrs/:id', updatePqrsById);

app.delete('/pqrs/:id', deletePqrsById);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

module.exports = app;