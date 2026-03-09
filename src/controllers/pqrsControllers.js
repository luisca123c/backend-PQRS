import {GetPqrs, GetPqrsById, CreatePqrs, UpdatePqrsById, DeletePqrsById} from '../models/pqrsModels.js';

export const getAllPqrs = async (req, res) => {
    try {
        const PQRS = await GetPqrs();
        res.status(PQRS.status).json(PQRS.message);
    }
    catch (error) {
        res.status(500).json({
             message: 'Error al obtener las PQRS', 
             error: error.message});
    }
};

export const getPqrsById = async (req, res) => {
    try {
        const { id } = req.params;
        const PQRS = await GetPqrsById(id);
        res.status(PQRS.status).json(PQRS.message);
    }
    catch (error) {
        res.status(500).json({
             message: 'Error al obtener la PQRS', 
             error: error.message});
    }
};

export const createPqrs = async (req, res) => { 
    try {
        const { title, description } = req.body;
        const PQRS = await CreatePqrs(title, description);
        res.status(PQRS.status).json(PQRS.message);
    }
    catch (error) {
        res.status(500).json({
             message: 'Error al crear la PQRS', 
             error: error.message});
    }
};

export const updatePqrsById = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description } = req.body;
        const PQRS = await UpdatePqrsById(id, title, description);
        res.status(PQRS.status).json(PQRS.message);
    }
    catch (error) {
        res.status(500).json({
             message: 'Error al actualizar la PQRS', 
             error: error.message});
    }
};

export const deletePqrsById = async (req, res) => {
    try {
        const { id } = req.params;
        const PQRS = await DeletePqrsById(id);
        res.status(PQRS.status).json(PQRS.message);
    }
    catch (error) {
        res.status(500).json({
             message: 'Error al eliminar la PQRS', 
             error: error.message});
    }
};

