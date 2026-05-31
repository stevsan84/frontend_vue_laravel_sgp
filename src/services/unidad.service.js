import Api from "./api.service"

export default{
    funListar: function(){ //funcion anonima
        return Api().get(`/unidad`); //alt 96 `
    },

    funGuardar: (datos) => { //funcion flecha
        return Api().post(`/unidad`,datos);
    },
    
    mostrar(id){ //funcion simple
        return Api().get(`/unidad/${id}`);
    },

    funModificar: (id, datos) => {
        return Api().put(`/unidad/${id}`,datos);
    },

    funEliminar: (id) => {
        return Api().delete(`/unidad/${id}`);
    },

    funListarTiposUnidades: function(){ //funcion anonima
        return Api().get(`/tipo-unidad`); //alt 96 `
    },

}