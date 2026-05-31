import Api from "./api.service"

export default {
    funListar: function () { //funcion anonima
        return Api().get(`/user`); //alt 96 `
    },

    funGuardar: (datos) => { //funcion flecha
        return Api().post(`/user`, datos);
    },

    mostrar(id) { //funcion simple
        return Api().get(`/user/${id}`);
    },

    funModificar: (id, datos) => {
        return Api().put(`/user/${id}`, datos);
    },

    funEliminar: (id) => {
        return Api().delete(`/user/${id}`);
    },

    funBuscar: function (search = '') { //funcion anonima
        return Api().get(`/user-buscar?search=${search}`); //alt 96 `
    },

}