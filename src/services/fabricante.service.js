import Api from "./api.service"

export default{
    funListar: function(search=''){ //funcion anonima
        return Api().get(`/fabricante?search=${search}`); //alt 96 `
    },

    funGuardar: (datos) => { //funcion flecha
        return Api().post(`/fabricante`,datos);
    },
    
    mostrar(id){ //funcion simple
        return Api().get(`/fabricante/${id}`);
    },

    funModificar: (id, datos) => {
        return Api().put(`/fabricante/${id}`,datos);
    },

    funEliminar: (id) => {
        return Api().delete(`/fabricante/${id}`);
    },

}