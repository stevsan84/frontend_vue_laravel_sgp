import Api from "./api.service"

export default {
    funListar: function (page = 1, limit = 5, q = '') { //funcion anonima
        return Api().get(`/producto?page=${page}&limit=${limit}&q=${q}`); //alt 96 `
    },

    funGuardar: (datos) => { //funcion flecha
        return Api().post(`/producto`, datos);
    },

    mostrar(id) { //funcion simple
        return Api().get(`/producto/${id}`);
    },

    funModificar: (id, datos) => {
        return Api().put(`/producto/${id}`, datos);
    },

    funEliminar: (id) => {
        return Api().delete(`/producto/${id}`);
    },

    funListarAlmacenamiento: function () { //funcion anonima
        return Api().get(`/almacenamiento-tipo`); //alt 96 `
    },

    funListarFarmaceuticaG: function () { //funcion anonima
        return Api().get(`/farmaceutica-general`); //alt 96 `
    },

    funListarFarmaceuticaE: function (farmaceuticaG_id) { //funcion anonima
        return Api().get(`/farmaceutica-especifica/${farmaceuticaG_id}`); //alt 96 `
    },

    funListarEmpaques: function () { //funcion anonima
        return Api().get(`/presentacion-empaque`); //alt 96 `
    },

    funListarPresentacionUnidad: function () { //funcion anonima
        return Api().get(`/presentacion-unidad`); //alt 96 `
    },

}