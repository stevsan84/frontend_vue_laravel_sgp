<template>
    <Card>
        <!--<template #header>
            <img alt="user header" src="https://primefaces.org/cdn/primevue/images/usercard.png" />
        </template>-->
        <template #title>Listado de Citas</template>
        <!--<template #subtitle>Card subtitle</template>-->
        <template #content>
            <Toolbar class="mb-6">
                <template #start>
                    <!--<RouterLink :to="'/admin/cita/crear'">
                        <Button label="Nuevo" icon="pi pi-plus" class="mr-2" />
                    </RouterLink>-->
                    <Calendar v-model="fechaDesde" class="mr-2" dateFormat="dd-mm-yy" :inputReadonly="true"
                        placeholder="Desde" @update:modelValue="obtenerCitas" />
                    <Calendar v-model="fechaHasta" class="mr-2" dateFormat="dd-mm-yy" :inputReadonly="true"
                        placeholder="Hasta" @update:modelValue="obtenerCitas" />
                </template>

                <template #end>
                    <FileUpload mode="basic" accept="image/*" :maxFileSize="1000000" label="Importar" customUpload
                        chooseLabel="Importar" class="mr-2" auto :chooseButtonProps="{ severity: 'secondary' }" />
                    <Button label="Exportar" icon="pi pi-upload" severity="secondary" @click="exportCSV($event)" />
                </template>
            </Toolbar>

            <DataTable ref="dt" :value="citas" responsiveLayout="stack" breakpoint="960px" stripedRows
                class="w-full p-datatable-sm" lazy :loading="loading" :totalRecords="totalRecords"
                @page="onPage($event)" dataKey="id" :paginator="true" :rows="5"
                paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                :rowsPerPageOptions="[5, 10, 25]"
                currentPageReportTemplate="Mostrando {first} al {last} de {totalRecords} citas">

                <template #header>
                    <div class="flex flex-wrap gap-2 items-center justify-between">
                        <h4 class="m-0">Gestionar Citas</h4>
                        <IconField>
                            <InputIcon>
                                <i class="pi pi-search" />
                            </InputIcon>
                            <InputText v-model="buscar" placeholder="Buscar..." @keyup.enter="obtenerCitas()" />
                        </IconField>
                    </div>
                </template>

                <Column field="id" header="Id" style="width: 5%" />
                <Column field="portafolio" header="Especialidad" style="width: 15%">
                    <template #body="slotProps">
                        {{ slotProps.data.portafolio_servicio?.nombre }}
                    </template>
                </Column>
                <Column field="persona" header="Médico" style="width: 20%">
                    <template #body="slotProps">
                        {{ slotProps.data.persona?.apellido_primero }} {{ slotProps.data.persona?.apellido_segundo }}
                        {{ slotProps.data.persona?.nombre_primero }} {{ slotProps.data.persona?.nombre_segundo }}
                    </template>
                </Column>
                <Column field="paciente" header="Paciente" style="width: 20%">
                    <template #body="slotProps">
                        {{ slotProps.data.paciente?.apellido_primero }} {{ slotProps.data.paciente?.apellido_segundo }}
                        {{ slotProps.data.paciente?.nombre_primero }} {{ slotProps.data.paciente?.nombre_segundo }}
                    </template>
                </Column>
                <Column field="fecha" header="Fecha y Hora" style="width: 15%">
                    <template #body="slotProps">
                        <!--{{ slotProps.data.fecha }} {{ slotProps.data.hora }}-->
                        {{ formatFecha(slotProps.data) }}
                    </template>
                </Column>
                <!--<Column field="turno_extra" header="Extra" style="width: 5%" />
                <Column header="Turno" style="width: 5%">
                    <template #body="slotProps">
                        <Tag :value="slotProps.data.turno_extra ? 'Extra' : 'Normal'"
                            :severity="slotProps.data.turno_extra ? 'warning' : 'info'" />
                    </template>
                </Column>-->
                <Column header="Turno" style="width: 5%">
                    <template #body="slotProps">
                        <span v-if="slotProps.data.turno_extra">
                            <i class="pi pi-star-fill" style="color: orange; margin-right: 4px" />
                            Extra
                        </span>
                        <span v-else>
                            <i class="pi pi-clock" style="color: gray; margin-right: 4px" />
                            Normal
                        </span>
                    </template>
                </Column>
                <Column field="estado" header="Estado" style="width: 10%">
                    <template #body="slotProps">
                        <Tag :value="slotProps.data.estado" :severity="getStatusLabel(slotProps.data.estado)" />
                    </template>
                </Column>
                <Column :exportable="false" header="Acción" style="width: 10%">
                    <template #body="slotProps">
                        <Button icon="pi pi-eye" outlined rounded class="mr-2" @click="detalleCita(slotProps.data)"
                            v-tooltip.top="'Ver detalles de la cita'" />
                        <Button icon="pi pi-trash" outlined rounded severity="danger"
                            @click="confirmarCancelarCita(slotProps.data)"
                            :disabled="slotProps.data.estado !== 'agendada'"
                            v-tooltip.top="slotProps.data.estado !== 'agendada' ? 'Solo se puede cancelar cuando está agendada' : 'Cancelar cita'" />
                    </template>
                </Column>
            </DataTable>
        </template>
        <!--<template #footer>
            <div class="flex gap-4 mt-1">
                <Button label="Cancelar" severity="secondary" outlined />
                <Button label="Guardar" />
            </div>
        </template>-->
    </Card>
    <Dialog v-model:visible="visibleCita" modal header="Detalle de la Cita" :style="{ width: '30vw' }"
        :breakpoints="{ '960px': '75vw', '640px': '90vw' }">
        <span class="text-surface-500 dark:text-surface-400 block mb-4">Especialidad:
            {{ cita.portafolio_servicio.nombre }}</span>
        <span class="text-surface-500 dark:text-surface-400 block mb-4">Médico: {{ cita.persona.apellido_primero }} {{
            cita.persona.apellido_segundo }} {{
                cita.persona.nombre_primero }} {{ cita.persona.nombre_segundo }}</span>
        <span class="text-surface-500 dark:text-surface-400 block mb-4">Paciente: {{ cita.paciente.apellido_primero }}
            {{
                cita.paciente.apellido_segundo }} {{
                cita.paciente.nombre_primero }} {{ cita.paciente.nombre_segundo }}</span>
        <span class="text-surface-500 dark:text-surface-400 block mb-4">Fecha y Hora: {{ cita.fecha }} {{ cita.hora }}
        </span>
        <span class="text-surface-500 dark:text-surface-400 block mb-4">Estado: {{ cita.estado }}</span>

        <div class="flex justify-end gap-2">
            <Button type="button" label="Cancelar" severity="secondary" @click="visibleCita = false"></Button>
        </div>
    </Dialog>
    <!--<router-view></router-view>-->
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';
import dayjs from 'dayjs';
import 'dayjs/locale/es' // para español
//import customParseFormat from 'dayjs/plugin/customParseFormat'
import citaService from '../../../../services/cita.service';
import Swal from 'sweetalert2';


const citas = ref([]);
const buscar = ref("");
const loading = ref(false);
const totalRecords = ref(0);
const lazyParams = ref({});
const dt = ref();
const fechaDesde = ref(new Date()); //= dayjs().startOf('day');
const fechaHasta = ref(new Date()); //= dayjs().startOf('day');
const visibleCita = ref(false);
const cita = ref({});

dayjs.locale('es') // establecer idioma
//dayjs.extend(customParseFormat)


onMounted(() => {
    obtenerCitas();
});

// Función para formatear la fecha
const formatFecha = (rowData) => {
    if (rowData?.hora) {
        return dayjs(rowData?.fecha + rowData?.hora).format('DD/MM/YYYY HH:mm');
    } else {
        return dayjs(rowData?.fecha).format('DD/MM/YYYY');
    }

    //const fecha = rowData.fecha_inicio.replace(' ', 'T');
    //return dayjs(fecha).format('DD/MM/YYYY HH:mm');
};

const onPage = (event) => {
    lazyParams.value = event;
    //console.log(lazyParams);
    obtenerCitas();
}


const obtenerCitas = async () => {

    // Formatea pero sin modificar el v-model (fechaDesde, fechaHasta)
    const fechaDesdeFormateada = fechaDesde.value instanceof Date
        ? dayjs(fechaDesde.value).format('YYYY-MM-DD')
        : ''

    const fechaHastaFormateada = fechaHasta.value instanceof Date
        ? dayjs(fechaHasta.value).format('YYYY-MM-DD')
        : ''

    loading.value = true;
    const respuesta = await citaService.funListar({
        fechaDesde: fechaDesdeFormateada,
        fechaHasta: fechaHastaFormateada,
        page: lazyParams.value.page + 1,
        limit: lazyParams.value.rows,
        q: buscar.value
    });
    citas.value = respuesta.data.data;
    totalRecords.value = respuesta.data.total;
    loading.value = false;
}

const getStatusLabel = (status) => {
    switch (status) {
        case 'agendada':
            return 'info';

        case 'preparacion':
            return 'secondary';

        case 'atentida':
            return 'success';

        case 'incumplida':
            return 'danger';

        case 'cancelada':
            return 'warn';

        case 'en atencion':
            return 'success';

        /*default:
            return null;*/
    }
};

const detalleCita = (det_cita) => {
    cita.value = det_cita;
    visibleCita.value = true;

}

const confirmarCancelarCita = (det_cita) => {
    try {
        cita.value = det_cita;
        //visibleDelete.value = true;

        Swal.fire({
            title: "Estas seguro?",
            text: "¡No podrás revertir esto!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Sí, cancelar!"
        }).then((result) => {
            if (result.isConfirmed) {
                cancelarCita();
            }
        });
    } catch (error) {
        Swal.fire({
            title: "Problema al cancelar la cita!",
            text: "ok para continuar!",
            icon: "warn"
        });
    }
}

const cancelarCita = async () => {
    const { data } = await citaService.funEliminar(cita.value.id);
    obtenerCitas();
    Swal.fire({
        title: "Cita cancelada!",
        text: "ok para continuar!",
        icon: "success"
    });
}
</script>