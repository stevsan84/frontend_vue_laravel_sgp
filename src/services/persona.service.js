import Api from "./api.service"

export default{
    funListar: function(){ //funcion anonima
        return Api().get(`/persona`); //alt 96 `
    },

    funGuardar: (datos) => { //funcion flecha
        return Api().post(`/persona`,datos);
    },
    
    mostrar(id){ //funcion simple
        return Api().get(`/persona/${id}`);
    },

    funModificar: (id, datos) => {
        return Api().put(`/persona/${id}`,datos);
    },

    funEliminar: (id) => {
        return Api().delete(`/persona/${id}`);
    },

    asignarUserPersona(id,datos){
        return Api().post('/persona/'+id+'/adduser',datos);
    },

    obtenerPersonaPortafolio(portafolio_id){
        return Api().get(`/persona/${portafolio_id}`);
    },

}