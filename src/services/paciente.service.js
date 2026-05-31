import Api from "./api.service"

export default{
    funListar: function(page=1, limit=5, q=''){ //funcion anonima
        return Api().get(`/paciente?page=${page}&limit=${limit}&q=${q}`); //alt 96 `
    },

    funGuardar: (datos) => { //funcion flecha
        return Api().post(`/paciente`,datos);
    },
    
    mostrar(id){ //funcion simple
        return Api().get(`/paciente/${id}`);
    },

    funModificar: (id, datos) => {
        return Api().put(`/paciente/${id}`,datos);
    },

    funEliminar: (id) => {
        return Api().delete(`/paciente/${id}`);
    },
}