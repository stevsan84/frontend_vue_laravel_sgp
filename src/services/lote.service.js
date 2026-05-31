import Api from "./api.service"

export default{
    funListar: function(page=1, limit=5, q=''){ //funcion anonima
        return Api().get(`/lote?page=${page}&limit=${limit}&q=${q}`); //alt 96 `
    },

    funGuardar: (datos) => { //funcion flecha
        return Api().post(`/lote`,datos);
    },
    
    mostrar(id){ //funcion simple
        return Api().get(`/lote/${id}`);
    },

    funModificar: (id, datos) => {
        return Api().put(`/lote/${id}`,datos);
    },

    funEliminar: (id) => {
        return Api().delete(`/lote/${id}`);
    },

}