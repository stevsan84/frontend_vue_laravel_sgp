import Api from "./api.service"

export default {

    funListarIdentificacion: function () { //funcion anonima
        return Api().get(`/identicacion-tipo`); //alt 96 `
    },

    funListarNacionalidad: function () { //funcion anonima
        return Api().get(`/nacionalidad`); //alt 96 `
    },

    funListarProvincia: function () { //funcion anonima
        return Api().get(`/provincia`); //alt 96 `
    },

    funListarCanton: function (provincia_id) { //funcion anonima
        return Api().get(`/canton/${provincia_id}`); //alt 96 `
    },

    funListarParroquia: function (canton_id) { //funcion anonima
        return Api().get(`/parroquia/${canton_id}`); //alt 96 `
    },

    funListarEtnicoGrupo: function () { //funcion anonima
        return Api().get(`/etnico-grupo`); //alt 96 `
    },

    /*funListarUnidad: function () { //funcion anonima
        return Api().get(`/unidades`); //alt 96 `
    },*/

    funListarEspecialidad: function () { //funcion anonima
        return Api().get(`/especialidad`); //alt 96 `
    },

    funListarFormacionProfesional: function () { //funcion anonima
        return Api().get(`/formacion`); //alt 96 `
    },

    funListarPortafolio: function () { //funcion anonima
        return Api().get(`/portafolio`); //alt 96 `
    },

    funListarArea: function () { //funcion anonima
        return Api().get(`/area`); //alt 96 `
    },

    funListarSeguro: function () { //funcion anonima
        return Api().get(`/seguro`); //alt 96 `
    },

    funListarIndigenaP: function () { //funcion anonima
        return Api().get(`/indigena-pueblo`); //alt 96 `
    },

    funListarIndigenaN: function () { //funcion anonima
        return Api().get(`/indigena-nacionalidad`); //alt 96 `
    },

    funListarPais: function () { //funcion anonima
        return Api().get(`/pais`); //alt 96 `
    },

    funListarEducacionN: function () { //funcion anonima
        return Api().get(`/educacion-nivel`); //alt 96 `
    },

    funListarEducacionE: function () { //funcion anonima
        return Api().get(`/educacion-nivel-estado`); //alt 96 `
    },

    /*funListarBono: function () { //funcion anonima
        return Api().get(`/bono`); //alt 96 `
    },*/

    funListarParentesco: function () { //funcion anonima
        return Api().get(`/parentesco`); //alt 96 `
    },

    funListarCies: function (page = 1, limit = 5, q = '') { //funcion anonima
        return Api().get(`/cie?page=${page}&limit=${limit}&q=${q}`); //alt 96 `
    },

}