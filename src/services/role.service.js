import Api from "./api.service"

export default{
    funListar: function(){ //funcion anonima
        return Api().get(`/role`); //alt 96 `
    },

    funGuardar: (datos) => { //funcion flecha
        return Api().post(`/role`,datos);
    },
    
    mostrar(id){ //funcion simple
        return Api().get(`/role/${id}`);
    },

    funModificar: (id, datos) => {
        return Api().put(`/role/${id}`,datos);
    },

    funEliminar: (id) => {
        return Api().delete(`/role/${id}`);
    }

}