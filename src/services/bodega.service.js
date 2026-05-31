import Api from "./api.service"

export default{
    funListar: function(){ //funcion anonima
        return Api().get(`/bodega`); //alt 96 `
    },

    funGuardar: (datos) => { //funcion flecha
        return Api().post(`/bodega`,datos);
    },
    
    mostrar(id){ //funcion simple
        return Api().get(`/bodega/${id}`);
    },

    funModificar: (id, datos) => {
        return Api().put(`/bodega/${id}`,datos);
    },

    funEliminar: (id) => {
        return Api().delete(`/bodega/${id}`);
    },

    funListarAlmacenamiento: function(){ //funcion anonima
        return Api().get(`/almacenamiento-tipo`); //alt 96 `
    },

    funListarGrupos: function(){ //funcion anonima
        return Api().get(`/grupo-bodega`); //alt 96 `
    },

    funListarTipos: function(){ //funcion anonima
        return Api().get(`/bodega-tipo`); //alt 96 `
    },

    funGuardarAsociacion: (datos) => { //funcion flecha
        return Api().post(`/bodega-asociacion`,datos);
    },

    funListarTransaccionesPermitidas: function (user_id, bodega_id) { //funcion anonima
            return Api().get(`/transacciones-permitidas`, {
                params: {
                    user_id: user_id,
                    bodega_id: bodega_id
                }
            }); //alt 96 `
        },
    
    funListarUsuariosTransacciones: (id) => {
        return Api().get(`/bodega/${id}/usuarios-transacciones`);
    },
}