export const GetPqrs = async () => {
    return {
        status : 200,
        message : "PQRS obtenidas correctamente",
    }
};
export const GetPqrsById = async (id) => {
    return {
        status : 200,
        message : `PQRS con id ${id} obtenida correctamente`,
    }
}
export const CreatePqrs = async (title,description) => {
    return {
        status : 201,
        message : `PQRS creada correctamente con los datos: 
        titulo: ${title}, descripcion: ${description}`,
    }
};
export const UpdatePqrsById = async (id, title, description) => {
    return {
        status : 200,
        message : `PQRS con id ${id} actualizada correctamente con los datos:
        titulo: ${title}, descripcion: ${description}`,
    }
};
export const DeletePqrsById = async (id) => {
    return {
        status : 200,
        message : `PQRS con id ${id} eliminada correctamente`,
    }
};