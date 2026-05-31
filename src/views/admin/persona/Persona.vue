<template>
    <div class="card">
        <Toast />
        <ProgressSpinner style="width: 50px; height: 50px" strokeWidth="8" fill="transparent" animationDuration=".5s"
            aria-label="Custom ProgressSpinner" v-if="cargando" />
        <h6>Personas</h6>

        <Button label="Nuevo" @click="funNuevoUser()" />

        <DataTable :value="personas" responsiveLayout="stack" breakpoint="960px" stripedRows class="w-full">
            <Column field="id" header="Id"></Column>
            <Column field="identificacion_code" header="Cédula"></Column>
            <Column header="Nombres">
                <template #body="slotProps">
                    {{ slotProps.data.nombre_primero }} {{ slotProps.data.nombre_segundo }}
                </template>
            </Column>
            <Column header="Apellidos">
                <template #body="slotProps">
                    {{ slotProps.data.apellido_primero }} {{ slotProps.data.apellido_segundo }}
                </template>
            </Column>
            <Column header="Usuario">
                <template #body="slotProps">
                    <div v-if="slotProps.data.user">
                        <strong>Correo: {{ slotProps.data.user?.email }}</strong><br>
                        <small>Creado en: {{ formatDateTime(slotProps.data.user?.created_at) }}</small>
                        <!--<small>Creado en: {{ new Date(slotProps.data.user?.created_at).toLocaleString('es-EC') }}</small>-->
                    </div>
                    <div v-else>
                        SIN CUENTA DE USUARIO
                        <Button icon="pi pi-plus" severity="info" outlined rounded class="mr-2"
                            @click="openDialogUsuario(slotProps.data)" />
                    </div>
                </template>
            </Column>
            <Column :exportable="false" style="min-width: 12rem" header="Acción">
                <template #body="slotProps">
                    <Button icon="pi pi-pencil" outlined rounded class="mr-2" @click="editarPersona(slotProps.data)" />
                    <Button icon="pi pi-lock" outlined rounded severity="danger"
                        @click="confirmarEliminacionUser(slotProps.data)" />
                </template>
            </Column>
        </DataTable>

        <Dialog v-model:visible="visible" modal header="Registro de Persona" :style="{ width: '80vw' }" :breakpoints="{ '960px': '75vw', '640px': '90vw' }">

            <span class="text-surface-500 dark:text-surface-400 block mb-6">Completa los datos de la persona.</span>
            <Tabs value="0">
                <TabList>
                    <Tab value="0">Datos Personales</Tab>
                    <Tab value="1">Datos Sistemas</Tab>
                </TabList>
                <TabPanels>
                    <TabPanel value="0">
                        <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                            <div class="flex flex-col gap-2">
                                <label for="identificacion" class="font-semibold">Tipo de Identificación <b
                                        style="color: red;">*</b></label>
                                <Select v-model="selectedIdentificacion" :options="identificaciones"
                                    optionLabel="nombre" optionValue="id" placeholder="Seleccione identificación"
                                    class="w-full" />
                                <!--class="w-full md:w-56"-->
                                <Message v-if="errors.identificacion_tipo_id" severity="error" size="small"
                                    variant="simple">{{
                                        errors.identificacion_tipo_id }}</Message>
                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="identificacion_code" class="font-semibold">Número de Identificación <b
                                        style="color: red;">*</b></label>
                                <InputText id="identificacion_code" type="text" v-model="persona.identificacion_code"
                                    class="w-full" placeholder="Número de Identificación" />
                                <Message v-if="errors.identificacion_code" severity="error" size="small"
                                    variant="simple">{{
                                        errors.identificacion_code }}</Message>
                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="apellido" class="font-semibold">Primer Apellido <b
                                        style="color: red;">*</b></label>
                                <InputText id="apellido" type="text" v-model="persona.apellido_primero"
                                    class="w-full" placeholder="Primer Apellido"/>
                                <Message v-if="errors.apellido_primero" severity="error" size="small" variant="simple">
                                    {{
                                        errors.apellido_primero }}</Message>
                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="apellido" class="font-semibold">Segundo Apellido</label>
                                <InputText id="apellido" type="text" v-model="persona.apellido_segundo"
                                    class="w-full" placeholder="Segundo Apellido"/>

                            </div>

                        </div>

                        <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

                            <div class="flex flex-col gap-2">
                                <label for="nombre" class="font-semibold">Primer Nombre <b
                                        style="color: red;">*</b></label>
                                <InputText id="nombre" type="text" v-model="persona.nombre_primero" class="w-full" placeholder="Primer Nombre" />
                                <Message v-if="errors.nombre_primero" severity="error" size="small" variant="simple">{{
                                    errors.nombre_primero }}
                                </Message>
                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="nombre" class="font-semibold">Segundo Nombre</label>
                                <InputText id="nombre" type="text" v-model="persona.nombre_segundo" class="w-full" placeholder="Segundo Nombre" />

                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="nacionalidad" class="font-semibold">Nacionalidad <b
                                        style="color: red;">*</b></label>
                                <Select v-model="selectedNacionalidad" :options="nacionalidades" optionLabel="nombre"
                                    optionValue="id" placeholder="Seleccione nacionalidad" class="w-full" />
                                <Message v-if="errors.nacionalidad_id" severity="error" size="small" variant="simple">{{
                                    errors.nacionalidad_id }}</Message>
                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="provincia" class="font-semibold">Provincia <b
                                        style="color: red;">*</b></label>
                                <Select v-model="selectedProvincia" :options="provincias"
                                    @change="cargarCantones(selectedProvincia)" optionLabel="nombre" optionValue="id"
                                    placeholder="Seleccione provincia" class="w-full" />
                                <Message v-if="errors.provincia_id" severity="error" size="small" variant="simple">{{
                                    errors.provincia_id }}</Message>
                            </div>


                        </div>
                        <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

                            <div class="flex flex-col gap-2">
                                <label for="canton" class="font-semibold">Cantón <b style="color: red;">*</b></label>
                                <Select v-model="selectedCanton" :options="cantones"
                                    @change="cargarParroquias(selectedCanton)" optionLabel="nombre" optionValue="id"
                                    placeholder="Seleccione cantón" class="w-full" />
                                <Message v-if="errors.canton_id" severity="error" size="small" variant="simple">{{
                                    errors.canton_id }}</Message>
                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="parroquia" class="font-semibold">Parroquia <b
                                        style="color: red;">*</b></label>
                                <Select v-model="selectedParroquia" :options="parroquias" optionLabel="nombre"
                                    optionValue="id" placeholder="Seleccione parroquia" class="w-full" />
                                <Message v-if="errors.parroquia_id" severity="error" size="small" variant="simple">{{
                                    errors.parroquia_id }}</Message>
                            </div>
                            <div class="flex flex-col gap-2 sm:col-span-2 lg:col-span-2">
                                <label for="direccion" class="font-semibold">Dirección <b
                                        style="color: red;">*</b></label>
                                <InputText id="direccion" type="text" v-model="persona.direccion" class="flex-auto" placeholder="Dirección"/>
                                <Message v-if="errors.direccion" severity="error" size="small" variant="simple">{{
                                    errors.direccion }}</Message>
                            </div>


                        </div>

                        <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

                            <div class="flex flex-col gap-2">
                                <label for="registro_profesional" class="font-semibold">Registro Profesional</label>
                                <InputText id="registro_profesional" type="text" v-model="persona.registro_profesional"
                                    class="w-full" placeholder="Registro Profesional"/>
                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="telefono" class="font-semibold">Teléfono</label>
                                <InputText id="telefono" type="text" v-model="persona.telefono" class="w-full" placeholder="Teléfono"/>
                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="fecha_nacimiento" class="font-semibold">Fecha Nacimiento <b
                                        style="color: red;">*</b></label>
                                <InputText id="fecha_nacimiento" type="date" v-model="persona.fecha_nacimiento"
                                    class="flex-auto" />
                                <Message v-if="errors.fecha_nacimiento" severity="error" size="small" variant="simple">
                                    {{
                                        errors.fecha_nacimiento }}</Message>
                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="sexo" class="font-semibold">Sexo <b style="color: red;">*</b></label>
                                <Select v-model="selectedSexo" :options="sexos" optionLabel="nombre" optionValue="id"
                                    placeholder="Seleccione sexo" class="w-full" />
                                <Message v-if="errors.sexo" severity="error" size="small" variant="simple">{{
                                    errors.sexo }}
                                </Message>
                            </div>
                        </div>

                        <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                            <div class="flex flex-col gap-2">
                                <label for="etnico" class="font-semibold">Grupo Étnico <b
                                        style="color: red;">*</b></label>
                                <Select v-model="selectedEtnico" :options="etnicos" optionLabel="nombre"
                                    optionValue="id" placeholder="Seleccione Grupo étnico" class="w-full" />
                                <Message v-if="errors.etnico_grupo_id" severity="error" size="small" variant="simple">{{
                                    errors.etnico_grupo_id }}</Message>
                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="email" class="w-24 font-semibold">Email</label>
                                <InputText id="email" type="email" v-model="persona.email" class="w-full" placeholder="Email"/>
                            </div>
                        </div>
                    </TabPanel>
                    <TabPanel value="1">
                        <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

                            <div class="flex flex-col gap-2">
                                <label for="area" class="font-semibold">Área Trabajo <b
                                        style="color: red;">*</b></label>
                                <Select v-model="selectedArea" :options="areas" optionLabel="nombre" optionValue="id"
                                    placeholder="Seleccione area" class="w-full" />
                                <Message v-if="errors.area_trabajo_id" severity="error" size="small" variant="simple">{{
                                    errors.area_trabajo_id }}</Message>
                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="formacion" class="font-semibold">Formación Profesional <b
                                        style="color: red;">*</b></label>
                                <Select v-model="selectedFormacion" :options="formaciones" optionLabel="nombre"
                                    optionValue="id" placeholder="Seleccione formación" class="w-full" />
                                <Message v-if="errors.formacion_profesional_id" severity="error" size="small"
                                    variant="simple">
                                    {{
                                        errors.formacion_profesional_id }}</Message>
                            </div>
                        </div>
                        
                        <hr>
                        <span> <b style="color: blue;">Información para personal médico</b></span>
                        <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 mt-2">

                            <div class="flex flex-col gap-2">
                                <label for="portafolio" class="font-semibold">Portafolio Servicio</label>
                                <Select v-model="selectedPortafolio" :options="portafolios" optionLabel="nombre"
                                    optionValue="id" placeholder="Seleccione portafolio" class="w-full" />
                                <Message v-if="errors.portafolio_servicio_id" severity="error" size="small"
                                    variant="simple">{{
                                        errors.portafolio_servicio_id }}</Message>
                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="especialidad" class="font-semibold">Especialidad Profesional</label>
                                <Select v-model="selectedEspecialidad" :options="especialidades" optionLabel="nombre"
                                    optionValue="id" placeholder="Seleccione especialidad" class="w-full" />
                                <Message v-if="errors.especialidad_id" severity="error" size="small" variant="simple">{{
                                    errors.especialidad_id }}</Message>
                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="tratante" class="font-semibold">Tratante</label>
                                <Select v-model="selectedTratante" :options="tratantes" optionLabel="nombre"
                                    optionValue="id" placeholder="Seleccione tratante" class="w-full" />
                                <Message v-if="errors.tratante" severity="error" size="small" variant="simple">{{
                                    errors.tratante }}</Message>
                            </div>
                        </div>
                        <hr>
                        <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                            <div class="flex flex-col gap-2 sm:col-span-2 lg:col-span-4">
                                <label for="observacion" class="w-24 font-semibold">Observación</label>
                                <Textarea id="observacion" v-model="persona.observacion" class="w-full" rows="2"
                                    autoResize placeholder="Observación"/>
                            </div>
                        </div>
                    </TabPanel>
                </TabPanels>
            </Tabs>

            <!-- Botones -->
            <div class="flex justify-end gap-2">
                <Button label="Cancelar" severity="secondary" @click="visible = false" />
                <Button label="Guardar" @click="guardarPersona()" />
            </div>
        </Dialog>

        <Dialog v-model:visible="visibleDelete" modal header="Eliminar Usuario" :style="{ width: '25vw' }" :breakpoints="{ '960px': '75vw', '640px': '90vw' }">
            <span class="text-surface-500 dark:text-surface-400 block mb-8">Esta seguro de eliminar el
                Usuario?</span>

            <div class="flex justify-end gap-2">
                <Button type="button" label="Cancelar" severity="secondary" @click="visibleDelete = false"></Button>
                <Button type="button" label="Eliminar" @click="eliminarUser()"></Button>
            </div>
        </Dialog>

        <Dialog v-model:visible="visibleUser" modal header="Usuario" :style="{ width: '25vw' }" :breakpoints="{ '960px': '75vw', '640px': '90vw' }">
            <span class="text-surface-500 dark:text-surface-400 block mb-8">Información de Usuario</span>
            <div class="flex flex-col gap-2 mb-4">
                <label for="username" class="font-semibold w-24">Nombre</label>
                <InputText id="name" type="text" class="flex-auto" autocomplete="off" v-model="user.name" />
                <Message v-if="errors.name" severity="error" size="small" variant="simple">{{ errors.name }}</Message>
            </div>
            <div class="flex flex-col gap-2 mb-4">
                <label for="email" class="font-semibold w-24">Email</label>
                <InputText id="email" type="email" class="flex-auto" autocomplete="off" v-model="user.email" />
                <Message v-if="errors.email" severity="error" size="small" variant="simple">{{ errors.email }}</Message>

            </div>
            <div class="flex flex-col gap-2 mb-4">
                <label for="email" class="font-semibold w-24">Rol</label>
                <Select v-model="selectedRole" :options="roles" optionLabel="name" optionValue="name"
                    placeholder="Seleccione Rol" class="flex-auto" />
                <Message v-if="errors.role" severity="error" size="small" variant="simple">{{ errors.role }}</Message>

            </div>
            <div class="flex flex-col gap-2 mb-4">
                <label for="pass" class="font-semibold w-24">Contraseña</label>
                <InputText id="pass" type="password" class="flex-auto" autocomplete="off" v-model="user.password" />
                <Message v-if="errors.password" severity="error" size="small" variant="simple">{{ errors.password }}
                </Message>
            </div>
            <div class="flex justify-end gap-2">
                <Button type="button" label="Cancelar" severity="secondary" @click="visibleUser = false"></Button>
                <Button type="button" label="Guardar" @click="funAsignarUsuario()"></Button>
            </div>
        </Dialog>

    </div>

</template>

<script setup>

import { onMounted } from 'vue';
import { ref } from 'vue';
import Swal from 'sweetalert2';
import Select from 'primevue/select';
import personaService from '../../../services/persona.service';
import generalService from '../../../services/general.service';
import roleService from '@/services/role.service';
import { useToast } from "primevue/usetoast";
import Toast from 'primevue/toast';

//import dayjs from 'dayjs';
const toast = useToast();
const personas = ref([]);
const identificaciones = ref([]);
const nacionalidades = ref([]);
const provincias = ref([]);
const cantones = ref([]);
const parroquias = ref([]);
const sexos = ref([]);
const tratantes = ref([]);
const etnicos = ref([]);
//const unidades = ref([]);
const especialidades = ref([]);
const portafolios = ref([]);
const formaciones = ref([]);
const areas = ref([]);
const cargando = ref(false);
const persona = ref({});
const visible = ref(false);
const visibleDelete = ref(false);
const visibleUser = ref(false);
const user = ref({});
const errors = ref({});
const selectedIdentificacion = ref(null);
const selectedNacionalidad = ref(null);
const selectedProvincia = ref(null);
const selectedCanton = ref(null);
const selectedParroquia = ref(null);
const selectedSexo = ref(null);
const selectedTratante = ref(null);
const selectedEtnico = ref(null);
//const selectedUnidades = ref(null);
const selectedEspecialidad = ref(null);
const selectedFormacion = ref(null);
const selectedPortafolio = ref(null);
const selectedArea = ref(null);
const roles = ref([]);
const selectedRole = ref(null);

onMounted(() => {
    obtenerNacionalidad();
    obtenerIdentificacion();
    obtenerProvincias()
    obtenerSexos();
    obtenerTratantes();
    obtenerEtnico();
    //obtenerUnidad();
    obtenerEspecialidad();
    obtenerFormacion();
    obtenerPortafolio();
    obtenerArea();
    obtenerRoles();
    obtenerPersonas();

});

const mostrarError = () => {
    toast.add({ severity: 'error', summary: 'Error Message', detail: 'Faltan llenar campos', life: 3000 });
};

const obtenerRoles = async () => {
    //cargando.value = true;
    const { data } = await roleService.funListar();
    roles.value = data;
    //cargando.value = false;
}

const obtenerPersonas = async () => {
    cargando.value = true;
    const { data } = await personaService.funListar();
    personas.value = data;
    cargando.value = false;
}

const obtenerIdentificacion = async () => {
    //cargando.value = true;
    const { data } = await generalService.funListarIdentificacion();
    identificaciones.value = data;
    //cargando.value = false;
}

const obtenerNacionalidad = async () => {
    //cargando.value = true;
    const { data } = await generalService.funListarNacionalidad();
    nacionalidades.value = data;
    //cargando.value = false;
}

const obtenerProvincias = async () => {
    //cargando.value = true;
    const { data } = await generalService.funListarProvincia();
    provincias.value = data;
    //cargando.value = false;
}

const obtenerEtnico = async () => {
    //cargando.value = true;
    const { data } = await generalService.funListarEtnicoGrupo();
    etnicos.value = data;
    //cargando.value = false;
}

/*const obtenerUnidad = async () => {
    //cargando.value = true;
    const { data } = await generalService.funListarUnidad();
    unidades.value = data;
    //cargando.value = false;
}*/

const obtenerEspecialidad = async () => {
    //cargando.value = true;
    const { data } = await generalService.funListarEspecialidad();
    //especialidades.value = data;
    //cargando.value = false;

     // Agregamos opción inicial
    especialidades.value = [
        { id: null, nombre: 'Seleccione...' },
        ...data
    ];
}

const obtenerFormacion = async () => {
    //cargando.value = true;
    const { data } = await generalService.funListarFormacionProfesional();
    formaciones.value = data;
    //cargando.value = false;
}

const obtenerPortafolio = async () => {
    //cargando.value = true;
    const { data } = await generalService.funListarPortafolio();
    //portafolios.value = data;
    //cargando.value = false;

    // Agregamos opción inicial
    portafolios.value = [
        { id: null, nombre: 'Seleccione...' },
        ...data
    ];
}

const obtenerArea = async () => {
    //cargando.value = true;
    const { data } = await generalService.funListarArea();
    areas.value = data;
    //cargando.value = false;
}

const obtenerSexos = () => {
    sexos.value = [
        { nombre: 'Hombre', id: 'hombre' },
        { nombre: 'Mujer', id: 'mujer' }
    ];
}

const obtenerTratantes = () => {
    tratantes.value = [
        { nombre: 'Seleccione...', id: null },
        { nombre: 'Si', id: 'si' },
        { nombre: 'No', id: 'no' }
    ];
}

function openDialogUsuario(per) {
    persona.value = per;
    user.value.name = per.nombre_primero + ' ' + per.apellido_primero;
    user.value.email = per.email;
    selectedRole.value = null;
    errors.value = {};
    visibleUser.value = true;
}

const funNuevoUser = () => {
    visible.value = true;
    errors.value = {};
    persona.value = {};
    selectedIdentificacion.value = null;
    selectedNacionalidad.value = null;
    selectedProvincia.value = null;
    selectedCanton.value = null;
    selectedParroquia.value = null;
    selectedSexo.value = null;
    selectedEtnico.value = null;
    selectedUnidades.value = null;
    selectedEspecialidad.value = null;
    selectedFormacion.value = null;
    selectedPortafolio.value = null;
    selectedArea.value = null;
    selectedTratante.value = null;
}

const cargarCantones = async (id) => {
    const { data } = await generalService.funListarCanton(id);
    cantones.value = data;
    //selectedCanton.value = null;
    parroquias.value = [];
    selectedParroquia = null;
}

const cargarParroquias = async (id) => {
    const { data } = await generalService.funListarParroquia(id);
    parroquias.value = data;
    selectedParroquia = null;
}

const formatDateTime = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleString('es-EC', {
        dateStyle: 'medium',
        timeStyle: 'short'
    });
    //return dayjs(dateStr).format('DD/MM/YYYY HH:mm');
}

const editarPersona = (per) => {
    //alert(per.)
    persona.value = per;
    selectedIdentificacion.value = per.identificacion_tipo_id;
    selectedNacionalidad.value = per.nacionalidad_id;
    selectedProvincia.value = per.provincia_id;
    cargarCantones(per.provincia_id);
    selectedCanton.value = per.canton_id;
    cargarParroquias(per.canton_id);
    selectedParroquia.value = per.parroquia_id;
    selectedSexo.value = per.sexo;
    selectedEtnico.value = per.etnico_grupo_id;
    //selectedUnidades.value = per.establecimiento_unidad_id;
    selectedEspecialidad.value = per.especialidad_id;
    selectedFormacion.value = per.formacion_profesional_id;
    selectedPortafolio.value = per.portafolio_servicio_id;
    selectedArea.value = per.area_trabajo_id;
    selectedTratante.value = per.tratante;
    errors.value = {};
    visible.value = true;
}

const guardarPersona = async () => {

    try {

        persona.value.nacionalidad_id = selectedNacionalidad.value;
        persona.value.provincia_id = selectedProvincia.value;
        persona.value.canton_id = selectedCanton.value;
        persona.value.parroquia_id = selectedParroquia.value;
        persona.value.identificacion_tipo_id = selectedIdentificacion.value;
        persona.value.portafolio_servicio_id = selectedPortafolio.value;
        persona.value.etnico_grupo_id = selectedEtnico.value;
        //persona.value.establecimiento_unidad_id = selectedUnidades.value;
        persona.value.formacion_profesional_id = selectedFormacion.value;
        persona.value.especialidad_id = selectedEspecialidad.value;
        persona.value.area_trabajo_id = selectedArea.value;
        persona.value.sexo = selectedSexo.value;
        persona.value.tratante = selectedTratante.value;

        if (persona.value.id) {
            const { data } = await personaService.funModificar(persona.value.id, persona.value);
            visible.value = false;
            obtenerPersonas();
            Swal.fire({
                title: "Persona Actualizada!",
                text: "ok para continuar!",
                icon: "success"
            });
        } else {
            const { data } = await personaService.funGuardar(persona.value);
            visible.value = false;
            obtenerPersonas();
            Swal.fire({
                title: "Persona Registrada!",
                text: "ok para continuar!",
                icon: "success"
            });
        }
    } catch (error) {
        /*Swal.fire({
            title: "Problema al registrar!",
            text: "ok para continuar!",
            icon: "warn"
        });*/
        mostrarError();
        errors.value = error.response?.data?.errors;
    }

}

async function funAsignarUsuario() {
    try {
        user.value.role = selectedRole.value;
        const { data } = await personaService.asignarUserPersona(persona.value.id, user.value);
        visibleUser.value = false;
        obtenerPersonas();
        persona.value = {};
        user.value = {};
    } catch (error) {
        console.log(error.response?.data?.errors);
        errors.value = error.response?.data?.errors;
    }
}


</script>
