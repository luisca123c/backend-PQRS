// importamos las funciones del modelo para manejar las operaciones de la base de datos relacionadas con las PQRS
import {GetPqrs, GetPqrsById, CreatePqrs, UpdatePqrsById, DeletePqrsById} from '../models/pqrsModels.js';

// funcion para obtener todas las PQRS, que llama a la función GetPqrs del modelo y devuelve la respuesta al cliente
export const getAllPqrs = async (req, res) => {
    // utilizamos un bloque try-catch para manejar cualquier error que pueda ocurrir durante la ejecución de la función. Si la función GetPqrs se ejecuta correctamente, se devuelve la respuesta con el estado y el mensaje correspondiente. Si ocurre un error, se devuelve una respuesta con un mensaje de error y el detalle del error.
    try {
        // llamamos a la función GetPqrs del modelo para obtener todas las PQRS
        const PQRS = await GetPqrs();
        // devolvemos la respuesta al cliente con el estado y el mensaje correspondiente
        res.status(PQRS.status).json(PQRS);
    }
    catch (error) {
        // si ocurre un error, devolvemos una respuesta con un mensaje de error y el detalle del error
        res.status(500).json({
             message: 'Error al obtener las PQRS', 
             error: error.message});
    }
};
// funcion para obtener una PQRS por su id, que llama a la función GetPqrsById del modelo y devuelve la respuesta al cliente
export const getPqrsById = async (req, res) => {
    try {
        // obtenemos el id de la PQRS a través de los parámetros de la solicitud 
        const { id } = req.params;
        const PQRS = await GetPqrsById(id);
        res.status(PQRS.status).json(PQRS);
    }
    catch (error) {
        res.status(500).json({
             message: 'Error al obtener la PQRS', 
             error: error.message});
    }
};
// funcion para crear una nueva PQRS, que llama a la función CreatePqrs del modelo y devuelve la respuesta al cliente
export const createPqrs = async (req, res) => { 
    try {
        // obtenemos los datos de la nueva PQRS a través del cuerpo de la solicitud
        const { title, description } = req.body;
        const PQRS = await CreatePqrs(title, description);
        res.status(PQRS.status).json(PQRS);
    }
    catch (error) {
        res.status(500).json({
             message: 'Error al crear la PQRS', 
             error: error.message});
    }
};
// funcion para actualizar una PQRS por su id, que llama a la función UpdatePqrsById del modelo y devuelve la respuesta al cliente
export const updatePqrsById = async (req, res) => {
    try {
        // obtenemos el id de la PQRS a actualizar a través de los parámetros de la solicitud y los nuevos datos a través del cuerpo de la solicitud
        const { id } = req.params;
        const { title, description } = req.body;
        const PQRS = await UpdatePqrsById(id, title, description);
        res.status(PQRS.status).json(PQRS);
    }
    catch (error) {
        res.status(500).json({
             message: 'Error al actualizar la PQRS', 
             error: error.message});
    }
};
// funcion para eliminar una PQRS por su id, que llama a la función DeletePqrsById del modelo y devuelve la respuesta al cliente
export const deletePqrsById = async (req, res) => {
    try {
        const { id } = req.params;
        const PQRS = await DeletePqrsById(id);
        res.status(PQRS.status).json(PQRS);
    }
    catch (error) {
        res.status(500).json({
             message: 'Error al eliminar la PQRS', 
             error: error.message});
    }
};

