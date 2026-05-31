<template>
    <Card>
        <template #title>Cita Médica</template>
        <template #subtitle>Reservar Cita Médica</template>
        <template #content>
            <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
            <Card>
                <template #subtitle>Datos del Paciente</template>
                <template #content>
                    <div class="flex gap-4 mt-2 mb-2">
                        <Button label="Buscar Paciente" icon="pi pi-search" @click="visible = true" />
                    </div>
                    <span>Apellidos y Nombres: {{ paciente.apellido_primero }} {{ paciente.apellido_segundo }} {{
                        paciente.nombre_primero }} {{ paciente.nombre_segundo }}</span><br>
                    <span>{{ paciente.identificacion_tipo?.nombre }}: {{ paciente.identificacion_code }}</span><br>
                    <span>Sexo: {{ paciente.sexo }}</span><br>
                    <span>Fecha de Nacimiento: <template v-if="paciente.id">{{ fechaFormateada }}</template></span>
                    <br>
                    <span>Edad: {{ edad }}</span>
                    <Message v-if="errors.paciente_id" severity="error" size="small" variant="simple">{{
                        errors.paciente_id }}</Message>
                </template>
            </Card>

            <Dialog v-model:visible="visible" modal header="Pacientes" :style="{ width: '80vw' }"
                :breakpoints="{ '960px': '75vw', '640px': '90vw' }">
                <span class="text-surface-500 dark:text-surface-400 block mb-8">Datos de los paciente.</span>
                <DataTable ref="dt" :value="pacientes" responsiveLayout="stack" breakpoint="960px" stripedRows lazy
                    :loading="loading" :totalRecords="totalRecords" @page="onPage($event)" dataKey="id"
                    :paginator="true" :rows="5"
                    paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                    :rowsPerPageOptions="[5, 10, 25]"
                    currentPageReportTemplate="Mostrando {first} al {last} de {totalRecords} pacientes">
                    <template #header>
                        <div class="flex flex-wrap gap-2 items-center justify-between">
                            <h4 class="m-0">Buscar Paciente</h4>
                            <IconField>
                                <InputIcon>
                                    <i class="pi pi-search" />
                                </InputIcon>
                                <InputText v-model="buscar" @input="toUpperCase()" placeholder="Buscar..."
                                    @keyup.enter="obtenerPacientes()" />
                            </IconField>
                        </div>
                    </template>
                    <Column field="id" header="Id"></Column>
                    <Column header="Identificación">
                        <template #body="slotProps">
                            {{ slotProps.data.identificacion_tipo?.nombre }}
                        </template>
                    </Column>
                    <Column field="identificacion_code" header="Número"></Column>
                    <Column header="Apellidos y Nombres">
                        <template #body="slotProps">
                            {{ slotProps.data.apellido_primero }} {{ slotProps.data.apellido_segundo }} {{
                                slotProps.data.nombre_primero }} {{ slotProps.data.nombre_segundo }}
                        </template>
                    </Column>
                    <Column field="sexo" header="Sexo"></Column>
                    <Column field="fecha_nacimiento" header="Fecha_Nacimiento"></Column>
                    <Column :exportable="false" style="min-width: 12rem" header="Acción">
                        <template #body="slotProps">
                            <Button icon="pi pi-plus" outlined rounded class="mr-2"
                                @click="mostrarPaciente(slotProps.data)" />
                        </template>
                    </Column>
                </DataTable>
            </Dialog>

            <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 mb-6">
                <div class="flex flex-col gap-2 sm:col-span-2 lg:col-span-2">
                    <label for="portafolio" class="font-semibold">Seleccione la Especialidad <b
                            style="color: red;">*</b></label>
                    <Select v-model="selectedPortafolio" :options="portafolios" optionLabel="nombre"
                        @change="obtenerPersonaPortafolio(selectedPortafolio)" optionValue="id"
                        placeholder="Seleccione especialidad" class="w-full" />
                    <!--class="w-full md:w-56"-->
                    <Message v-if="errors.portafolio_servicio_id" severity="error" size="small" variant="simple">{{
                        errors.portafolio_servicio_id }}</Message>
                </div>
                <div class="flex flex-col gap-2 sm:col-span-2 lg:col-span-2">
                    <label for="identificacion" class="font-semibold">Seleccione el Médico <b
                            style="color: red;">*</b></label>
                    <Select v-model="selectedPersona" :options="personas" @change="seleccionarPersona()"
                        optionLabel="nombreCompleto" optionValue="id" placeholder="Seleccione médioo" class="w-full" />
                    <!--class="w-full md:w-56"-->
                    <Message v-if="errors.persona_id" severity="error" size="small" variant="simple">{{
                        errors.persona_id }}</Message>
                </div>
            </div>

            <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div class="flex flex-col gap-2">
                    <label for="fecha" class="font-semibold">Fecha para la cita <b style="color: red;">*</b></label>
                    <InputText id="fecha" type="date" v-model="cita.fecha" @change="obtenerHorario()"
                        class="flex-auto" />
                    <!--@input="obtenerHorario()"-->
                    <!--<Calendar v-model="cita.fecha_inicio" :minDate="hoy" :disabledDays="[0, 6]" :locale="es" dateFormat="dd-mm-yy" showIcon @update:modelValue="obtenerHorario" :key="localeKey" />-->
                    <Message v-if="errors.fecha" severity="error" size="small" variant="simple">
                        {{
                            errors.fecha }}</Message>
                </div>

                <div class="flex flex-col gap-2">
                    <label for="citaTipos" class="font-semibold">Seleccione el Tipo <b style="color: red;">*</b></label>
                    <Select v-model="selectedCitaTipo" :options="citaTipos" optionLabel="nombre"
                        @change="obtenerCitaSubtipo(selectedCitaTipo)" optionValue="id" placeholder="Seleccione tipo"
                        class="w-full" />
                    <!--class="w-full md:w-56"-->
                    <Message v-if="errors.cita_tipo_id" severity="error" size="small" variant="simple">{{
                        errors.cita_tipo_id }}</Message>
                </div>

                <div class="flex flex-col gap-2">
                    <label for="cita_subtipo_id" class="font-semibold">Seleccione el SubTipo <b
                            style="color: red;">*</b></label>
                    <Select v-model="selectedCitaSubtipo" :options="citaSubtipos" optionLabel="nombre" optionValue="id"
                        placeholder="Seleccione subtipo" class="w-full" />
                    <!--class="w-full md:w-56"-->
                    <Message v-if="errors.cita_subtipo_id" severity="error" size="small" variant="simple">{{
                        errors.cita_subtipo_id }}</Message>
                </div>

                <div v-if="isConsultaSelected" class="flex flex-col gap-2">
                    <label for="atencion_tipo_id" class="font-semibold">Seleccione el Tipo Atención <b
                            style="color: red;">*</b></label>
                    <Select v-model="selectedAtencionTipo" :options="citaAtencionTipos" optionLabel="nombre"
                        optionValue="id" placeholder="Seleccione subtipo" class="w-full" />
                    <Message v-if="errorsA.selectedAtencionTipo" severity="error" size="small" variant="simple">{{
                        errorsA.selectedAtencionTipo }}</Message>
                </div>
            </div>
            <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div class="flex flex-col gap-2">
                    <label for="horario" class="font-semibold">Seleccione el Horario <b
                            style="color: red;">*</b></label>
                    <Message v-if="errors.hora" severity="error" size="small" variant="simple">{{
                        errors.hora }}</Message>
                </div>

                <div class="flex flex-col gap-2">
                    <div :class="[
                        'rounded transition-all duration-200 text-center',
                        checked ? 'bg-red-100 text-red-600 font-bold border border-red-400' : 'bg-white text-gray-800 border border-gray-300'
                    ]" class="w-32 h-8 text-sm p-1">
                        <ToggleButton v-model="checked" onLabel="Turno Extra" offLabel="Turno Extra"
                            class="w-full h-full text-sm" @click="selecionTurnoE()" :disabled="isDisabled"
                            v-tooltip="tooltipMessage" />
                        <!--:disabled="!horariosA || horariosA.length === 0 || !horariosM || horariosM.length === 0"-->
                    </div>
                </div>
            </div>

            <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div class="flex flex-col gap-2">
                    <label for="horario" class="font-semibold">Horario en la mañana</label>
                    <div class="flex items-center gap-2 col-span-6" v-for="hor in horariosM">
                        <RadioButton :id="`horario${hor.id}`" v-model="cita.hora" name="horario" :value="hor.hora" />
                        <label :for="`horario${hor.id}`">{{ hor.hora }}</label>
                    </div>
                </div>

                <div class="flex flex-col gap-2">
                    <label for="horario" class="font-semibold">Horario en la tarde</label>
                    <div class="flex items-center gap-2 col-span-6" v-for="hor in horariosA">
                        <RadioButton :id="`horario${hor.id}`" v-model="cita.hora" name="horario" :value="hor.hora" />
                        <label :for="`horario${hor.id}`">{{ hor.hora }}</label>
                    </div>
                </div>
            </div>

            <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div class="flex flex-col gap-2 sm:col-span-4 lg:col-span-4">
                    <label for="comentario" class="w-24 font-semibold">Comentario</label>
                    <Textarea id="comentario" v-model="cita.comentario" class="w-full" rows="2" autoResize
                        placeholder="Comentario" />
                </div>

            </div>

        </template>
        <template #footer>
            <div class="flex gap-4 mt-1">
                <Button label="Cancelar" severity="secondary" outlined />
                <Button label="Guardar" @click="guardarCita()" />
            </div>
        </template>
    </Card>

</template>

<script setup>
import { onMounted } from 'vue';
import { ref, computed, watch } from 'vue';
import generalService from '../../../../services/general.service';
import personaService from '../../../../services/persona.service';
import citaService from '../../../../services/cita.service';
import Swal from 'sweetalert2';
//import dayjs from 'https://esm.sh/dayjs';
//import dayjs from 'https://cdn.skypack.dev/dayjs';
import dayjs from 'dayjs';
import 'dayjs/locale/es'; // idioma español
import { useToast } from "primevue/usetoast";
import Toast from 'primevue/toast';
import pacienteService from '../../../../services/paciente.service';

dayjs.locale('es'); // establecer español como idioma por defecto

const toast = useToast();
const errors = ref({});
const errorsA = ref({});
const portafolios = ref([]);
const selectedPortafolio = ref(null);
const personas = ref([]);
const selectedPersona = ref(null);
const citaTipos = ref([]);
const selectedCitaTipo = ref(null);
const citaSubtipos = ref([]);
const selectedCitaSubtipo = ref(null);
const citaAtencionTipos = ref([]);
const selectedAtencionTipo = ref(null);
const cita = ref({});
const horariosM = ref([]);
const horariosA = ref([]);
const visible = ref(false);
const buscar = ref("");
const loading = ref(false);
const totalRecords = ref(0);
const lazyParams = ref({});
const dt = ref();
const pacientes = ref([]);
const paciente = ref({});
const checked = ref(false);


//const localeKey = ref(Date.now());
//const hoy = new Date();
//const hoy = dayjs().startOf('day'); // fecha actual sin hora


/*const es = {
    firstDayOfWeek: 1,
    dayNames: ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"],
    dayNamesShort: ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"],
    dayNamesMin: ["D", "L", "M", "X", "J", "V", "S"],
    monthNames: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
    monthNamesShort: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
    today: 'Hoy',
    clear: 'Limpiar',
    dateFormat: 'dd/mm/yy',
    weekHeader: 'Sm'
};*/

onMounted(() => {
    obtenerPortafolio();
    obtenerCitaTipo();
    obtenerAtencionTipo();
    obtenerPacientes();
    //obtenerHorario();
});


const fechaFormateada = computed(() =>
    dayjs(paciente.value.fecha_nacimiento).format('DD [de] MMMM [de] YYYY')
);

const edad = computed(() => {
    if (!paciente.value.fecha_nacimiento) return '';

    const nacimiento = new Date(paciente.value.fecha_nacimiento);
    const hoy = new Date();

    let años = hoy.getFullYear() - nacimiento.getFullYear();
    let meses = hoy.getMonth() - nacimiento.getMonth();
    let dias = hoy.getDate() - nacimiento.getDate();

    if (dias < 0) {
        // Restar un mes si los días aún no se han cumplido
        meses--;
        // Obtener los días del mes anterior
        const mesAnterior = new Date(hoy.getFullYear(), hoy.getMonth(), 0).getDate();
        dias += mesAnterior;
    }

    if (meses < 0) {
        años--;
        meses += 12;
    }

    return `${años} años, ${meses} meses y ${dias} días`;
});

const isDisabled = computed(() => {
    if (horariosA.value?.length || horariosM.value?.length) {
        checked.value = false;
        return true;
    } else {

        return false;
    }
})

const tooltipMessage = computed(() => {
    if (isDisabled.value) {
        return 'Si hay turnos disponible no se puede habilitar Turno Extra'
    }
    return ''  // sin tooltip cuando está habilitado
})

const mostrarError = (mens) => {
    toast.add({ severity: 'error', summary: 'Error Message', detail: mens, life: 3000 });
};

const mostrarWarn = (mens) => {
    toast.add({ severity: 'warn', summary: 'Warn Message', detail: mens, life: 3000 });
};

const onPage = (event) => {
    lazyParams.value = event;
    //console.log(lazyParams);
    obtenerPacientes();
}

const obtenerPacientes = async () => {
    //cargando.value = true;
    //alert (buscar.value);
    loading.value = true;
    const respuesta = await pacienteService.funListar(lazyParams.value.page + 1, lazyParams.value.rows, buscar.value);
    pacientes.value = respuesta.data.data;
    totalRecords.value = respuesta.data.total;
    loading.value = false;
    //cargando.value = false;
}

const idConsulta = computed(() => {
    const item = citaTipos.value.find(e => e.nombre.toLowerCase() === 'consulta');
    return item ? item.id : null;
});

const isConsultaSelected = computed(() => selectedCitaTipo.value === idConsulta.value);

watch(selectedCitaTipo, (newVal) => {
    if (newVal !== idConsulta.value) {
        selectedAtencionTipo.value = null;
    }
});

const obtenerPortafolio = async () => {
    //cargando.value = true;
    const { data } = await generalService.funListarPortafolio();
    portafolios.value = data;
    //cargando.value = false;
}

const obtenerAtencionTipo = async () => {
    citaAtencionTipos.value = [
        { nombre: 'Primera', id: 'primera' },
        { nombre: 'Subsecuente', id: 'subsecuente' }
    ];
}

const obtenerCitaTipo = async () => {
    //cargando.value = true;
    const { data } = await citaService.funListarCitaTipo();
    citaTipos.value = data;
    //cargando.value = false;


}

const obtenerCitaSubtipo = async (id) => {
    //cargando.value = true;
    const { data } = await citaService.funListarCitaSubtipo(id);
    citaSubtipos.value = data;
    //cargando.value = false;
    selectedCitaSubtipo.value = null;
    errorsA.value = {};

}

const obtenerPersonaPortafolio = async (id) => {
    //cargando.value = true;
    const { data } = await personaService.obtenerPersonaPortafolio(id);
    personas.value = data;
    //cargando.value = false;

    // Mapeamos para agregar 'nombreCompleto'
    const personasMapeadas = data.map(p => ({
        ...p,
        nombreCompleto: `${p.nombre_primero} ${p.nombre_segundo} ${p.apellido_primero} ${p.apellido_segundo}` // Aquí puedes concatenar más campos si quieres
    }));

    // Agregamos opción inicial
    personas.value = [
        //{ id: null, nombreCompleto: 'Seleccione...' },
        ...personasMapeadas
    ];

    selectedPersona.value = null;
    cita.value.fecha = null;
    cita.value.hora = null;
    horariosM.value = [];
    horariosA.value = [];
}

const seleccionarPersona = () => {
    cita.value.fecha = null;
    cita.value.hora = null;
    horariosM.value = [];
    horariosA.value = [];
}

const obtenerHorario = async () => {
    const hoy = dayjs().startOf('day'); // fecha actual sin hora
    const seleccionada = dayjs(cita.value.fecha);
    const fechaInvalida = ref();
    fechaInvalida.value = seleccionada.isBefore(hoy);
    const diaSemana = seleccionada.day() // 0 = domingo, 6 = sábado
    //console.log(fechaInvalida.value);
    //return fechaInvalida;

    if (fechaInvalida.value == false) {
        if (!(diaSemana === 0 || diaSemana === 6)) {
            const { data } = await citaService.funListarHorario({ fecha: cita.value.fecha, persona_id: selectedPersona.value });
            horariosM.value = data.available_schedulesM;
            horariosA.value = data.available_schedulesA;
            cita.value.hora = null;
            //cita.value.fecha_inicio = null;
        } else {
            mostrarWarn('No se puede seleccionar sábados y domingos.');
            cita.value.fecha = null;
            cita.value.hora = null;
            horariosM.value = [];
            horariosA.value = [];
        }
    } else {
        //alert("Fecha Invalidad");
        mostrarWarn('La fecha es inválida.');
        cita.value.fecha = null;
        cita.value.hora = null;
        horariosM.value = [];
        horariosA.value = [];
    }


}

const guardarCita = async () => {

    try {
        //alert(selectedAtencionTipo.value.id);
        if (validar()) {
            if (validarHora()) {
                cita.value.portafolio_servicio_id = selectedPortafolio.value;
                cita.value.persona_id = selectedPersona.value;
                cita.value.paciente_id = paciente.value.id;
                cita.value.cita_tipo_id = selectedCitaTipo.value;
                cita.value.cita_subtipo_id = selectedCitaSubtipo.value;
                cita.value.atencion_tipo = selectedAtencionTipo.value;
                cita.value.turno_extra = checked.value;

                //console.log(cita.value);

                const { data } = await citaService.funGuardar(cita.value);
                visible.value = false;
                limpiarCampos();
                //obtenerPacientes();
                Swal.fire({
                    title: "Cita Registrada!",
                    text: "ok para continuar!",
                    icon: "success"
                });
            } else {
                mostrarError('Faltan llenar campos');
                errors.value.hora = '["El campo hora es obligatorio."]';
            }

        } else {
            mostrarError('Faltan llenar campos');
            errorsA.value.selectedAtencionTipo = '["El campo atencion tipo id es obligatorio."]';
        }
    } catch (error) {
        mostrarError('Faltan llenar campos');
        errors.value = error.response?.data?.errors;
    }


}

function validar() {
    //alert(selectedAtencionTipo.value);
    if (isConsultaSelected.value) {
        if (selectedAtencionTipo.value) {
            return true;
        } else {
            return false;
        }
    }
    return true;
}

function validarHora() {
    //alert(selectedAtencionTipo.value);
    if (!checked.value) {
        if (cita.value?.hora) {
            return true;
        } else {
            return false;
        }
    }
    return true;
}

const limpiarCampos = () => {
    paciente.value = {};
    cita.value = {};
    errors.value = {};
    errorsA.value = {};
    cita.value.fecha = null;
    cita.value.hora = null;
    horariosM.value = [];
    horariosA.value = [];
    selectedPersona.value = null;
    selectedPortafolio.value = null;
    selectedCitaTipo.value = null;
    selectedCitaSubtipo.value = null;
    selectedAtencionTipo.value = null;
    checked.value = false;
}

const selecionTurnoE = () => {
    //alert (checked.value);
    if (checked.value) {
        cita.value.hora = null;
        horariosM.value = [];
        horariosA.value = [];
    }

}

const toUpperCase = () => {
    buscar.value = buscar.value.toUpperCase();
}

const mostrarPaciente = (pac) => {
    paciente.value = pac;
    visible.value = false;
}

</script>