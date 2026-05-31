import Api from "./api.service"

export default{
    funListar: function(){ //funcion anonima
        return Api().get(`/preparacion`); //alt 96 `
    },

    funGuardar: (datos) => { //funcion flecha
        return Api().post(`/preparacion`,datos);
    },
    
    mostrar(id){ //funcion simple
        return Api().get(`/preparacion/${id}`);
    },

    funModificar: (id, datos) => {
        return Api().put(`/preparacion/${id}`,datos);
    },

    funEliminar: (id) => {
        return Api().delete(`/preparacion/${id}`);
    },

    funGuardarEmergencia: (datos) => { //funcion flecha
        return Api().post(`/preparacion/emergencia`,datos);
    },

    funAgendaEmergencia: function(){ //funcion anonima
        return Api().get(`/preparacion/emergencia/paciente`); //alt 96 `
    },

    

}