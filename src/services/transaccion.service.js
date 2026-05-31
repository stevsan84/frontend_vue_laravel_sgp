import Api from "./api.service"

export default {
    funListar: function () { //funcion anonima
        return Api().get(`/transaccion`); //alt 96 `
    },

    funGuardar: (datos) => { //funcion flecha
        return Api().post(`/transaccion`, datos);
    },

    mostrar(id) { //funcion simple
        return Api().get(`/transaccion/${id}`);
    },

    funModificar: (id, datos) => {
        return Api().put(`/transaccion/${id}`, datos);
    },

    funEliminar: (id) => {
        return Api().delete(`/transaccion/${id}`);
    },

    funListarTiposTransacciones: function () { //funcion anonima
        return Api().get(`/tipo-transaccion`); //alt 96 `
    },

    funBuscar: function (search = '') { //funcion anonima
        return Api().get(`/transaccion-buscar?search=${search}`); //alt 96 `
    },

}