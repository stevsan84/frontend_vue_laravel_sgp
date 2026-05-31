import Api from "./api.service"

export default{
    funListar: function(datos){ //funcion anonima
        return Api().get(`/cita`,{ params: datos }); //alt 96 `
    },

    funGuardar: (datos) => { //funcion flecha
        return Api().post(`/cita`,datos);
    },
    
    mostrar(id){ //funcion simple
        return Api().get(`/cita/${id}`);
    },

    funModificar: (id, datos) => {
        return Api().put(`/cita/${id}`,datos);
    },

    funEliminar: (id) => {
        return Api().delete(`/cita/${id}`);
    },

    funListarCitaTipo: function(){ //funcion anonima
           return Api().get(`/cita-tipo`); //alt 96 `
    },

    funListarCitaSubtipo: function(citaTipo_id){ //funcion anonima
            return Api().get(`/cita-subtipo/${citaTipo_id}`); //alt 96 `
    },

     funListarHorario: function(datos){ //funcion anonima
            return Api().get(`/cita/horario`,{ params: datos }); //alt 96 `
    },

    funListarTriageM: function(){ //funcion anonima
            return Api().get(`/manchester-triage`); //alt 96 `
    },

}