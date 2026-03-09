// funcion que simula la obtención de todas las PQRS, que devuelve un objeto con el estado y un mensaje indicando que las PQRS fueron obtenidas correctamente
export const GetPqrs = async () => {
    return {
        status : 200,
        message : "PQRS obtenidas correctamente",
    }
};
// funcion que simula la obtención de una PQRS por su id, que devuelve un objeto con el estado y un mensaje indicando que la PQRS fue obtenida correctamente
export const GetPqrsById = async (id) => {
    return {
        status : 200,
        message : `PQRS con id ${id} obtenida correctamente`,
    }
}
// funcion que simula la creación de una nueva PQRS, que devuelve un objeto con el estado y un mensaje indicando que la PQRS fue creada correctamente con los datos proporcionados
export const CreatePqrs = async (title,description) => {
    return {
        status : 201,
        message : `PQRS creada correctamente con los datos: 
        titulo: ${title}, descripcion: ${description}`,
    }
};
// funcion que simula la actualización de una PQRS por su id, que devuelve un objeto con el estado y un mensaje indicando que la PQRS fue actualizada correctamente con los nuevos datos proporcionados
export const UpdatePqrsById = async (id, title, description) => {
    return {
        status : 200,
        message : `PQRS con id ${id} actualizada correctamente con los datos:
        titulo: ${title}, descripcion: ${description}`,
    }
};
// funcion que simula la eliminación de una PQRS por su id, que devuelve un objeto con el estado y un mensaje indicando que la PQRS fue eliminada correctamente
export const DeletePqrsById = async (id) => {
    return {
        status : 200,
        message : `PQRS con id ${id} eliminada correctamente`,
    }
};