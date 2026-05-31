import Api from "./api.service"

export default {

    funListarEventoTipo: function (id) { //funcion anonima
        return Api().get(`/evento-tipo/${id}`); //alt 96 `
    },

    funListarAntecedente: function () { //funcion anonima
        return Api().get(`/antecedente`); //alt 96 `
    },

    funObtenerSignosVitale: function (id) { //funcion anonima
        return Api().get(`/signos-vitale/${id}`); //alt 96 `
    },

    funObtenerSignosVitaleM: function (id) { //funcion anonima
        return Api().get(`/signos-vitale/medico/${id}`); //alt 96 `
    },

    funObtenerAntropometricaMedida: function (id) { //funcion anonima
        return Api().get(`/antropometrica-medida/${id}`); //alt 96 `
    },

    funObtenerAntropometricaMedidaM: function (id) { //funcion anonima
        return Api().get(`/antropometrica-medida/medico/${id}`); //alt 96 `
    },

    funobtenerMedicionCapilar: function (id) { //funcion anonima
        return Api().get(`/capilar-medicion/${id}`); //alt 96 `
    },

    funobtenerMedicionCapilarM: function (id) { //funcion anonima
        return Api().get(`/capilar-medicion/medico/${id}`); //alt 96 `
    },

     funobtenerValoracionNeurologica: function (id) { //funcion anonima
        return Api().get(`/neurologica-valoracion/${id}`); //alt 96 `
    },

    funListarExamenFisico: function () { //funcion anonima
        return Api().get(`/examen-fisico`); //alt 96 `
    },

    funObtenerAdmision: function (id) { //funcion anonima
        return Api().get(`/admision-paciente/${id}`); //alt 96 `
    },

    funGuardarInicioAtencion: (datos) => { //funcion flecha
            return Api().post(`/formulario008-inicio-atencion`,datos);
    },

    funActualizarInicioAtencion: (id,datos) => { //funcion flecha
            return Api().put(`/formulario008-inicio-atencion/${id}`,datos);
    },
    
    funGuardarEvento: (datos) => { //funcion flecha
            return Api().post(`/formulario008-evento`,datos);
    },

    funActualizarEvento: (id,datos) => { //funcion flecha
            return Api().put(`/formulario008-evento/${id}`,datos);
    },

    funObtenerInicioAtencion: function (id) { //funcion anonima
        return Api().get(`/formulario008-inicio-atencion/${id}`); //alt 96 `
    },

    funObtenerEvento: function (id) { //funcion anonima
        return Api().get(`/formulario008-evento/${id}`); //alt 96 `
    },

    funGuardarAntecedente: (datos) => { //funcion flecha
            return Api().post(`/formulario008-antecedente`,datos);
    },

    funActualizarAntecedente: (id,datos) => { //funcion flecha
            return Api().put(`/formulario008-antecedente/${id}`,datos);
    },

    funObtenerAntecedente: function (id) { //funcion anonima
        return Api().get(`/formulario008-antecedente/${id}`); //alt 96 `
    },

    funGuardarEvolucion: (datos) => { //funcion flecha
            return Api().post(`/evolucion`,datos);
    },

    funActualizarEvolucion: (id,datos) => { //funcion flecha
            return Api().put(`/evolucion/${id}`,datos);
    },

    funObtenerEvolucion: function (id) { //funcion anonima
        return Api().get(`/evolucion/${id}`); //alt 96 `
    },

    funGuardarSignosVitales: (datos) => { //funcion flecha
            return Api().post(`/signos-vitale`,datos);
    },

    funActualizarSignosVitales: (id,datos) => { //funcion flecha
            return Api().put(`/signos-vitale/${id}`,datos);
    },

    funReporte: (id) => { //funcion flecha
        return Api().get(`/form008/${id}/pdf`, {responseType: 'blob'});
    },

    funGuardarExamenFisico: (datos) => { //funcion flecha
            return Api().post(`/formulario008-examen`,datos);
    },

    funActualizarExamenFisico: (id,datos) => { //funcion flecha
            return Api().put(`/formulario008-examen/${id}`,datos);
    },

    funObtenerExamenFisico: function (id) { //funcion anonima
        return Api().get(`/formulario008-examen/${id}`); //alt 96 `
    },

    funGuardarExamenFisicoTrauma: (datos) => { //funcion flecha
            return Api().post(`/formulario008-examen-trauma`,datos);
    },

    funActualizarExamenFisicoTrauma: (id,datos) => { //funcion flecha
            return Api().put(`/formulario008-examen-trauma/${id}`,datos);
    },

    funObtenerExamenFisicoTrauma: function (id) { //funcion anonima
        return Api().get(`/formulario008-examen-trauma/${id}`); //alt 96 `
    },

    funGuardarEmbarazo: (datos) => { //funcion flecha
            return Api().post(`/formulario008-embarazo`,datos);
    },

    funActualizarEmbarazo: (id,datos) => { //funcion flecha
            return Api().put(`/formulario008-embarazo/${id}`,datos);
    },

    funObtenerEmbarazo: function (id) { //funcion anonima
        return Api().get(`/formulario008-embarazo/${id}`); //alt 96 `
    },

    funListarExamenComplementario: function () { //funcion anonima
        return Api().get(`/examen-complementario`); //alt 96 `
    },
    funGuardarExamenComplementario: (datos) => { //funcion flecha
            return Api().post(`/formulario008-examen-comp`,datos);
    },

    funActualizarExamenComplementario: (id,datos) => { //funcion flecha
            return Api().put(`/formulario008-examen-comp/${id}`,datos);
    },

    funObtenerExamenComplementario: function (id) { //funcion anonima
        return Api().get(`/formulario008-examen-comp/${id}`); //alt 96 `
    },

    funGuardarDiagnostico: (datos) => { //funcion flecha
            return Api().post(`/formulario008-diagnostico`,datos);
    },

    funActualizarDiagnostico: (id,datos) => { //funcion flecha
            return Api().put(`/formulario008-diagnostico/${id}`,datos);
    },

    funObtenerDiagnostico: function (id) { //funcion anonima
        return Api().get(`/formulario008-diagnostico/${id}`); //alt 96 `
    },
}