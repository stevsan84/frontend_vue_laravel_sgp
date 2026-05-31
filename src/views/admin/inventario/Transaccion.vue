<template>
    <div class="card">
        <Toast />
        <ProgressSpinner style="width: 50px; height: 50px" strokeWidth="8" fill="transparent" animationDuration=".5s"
            aria-label="Custom ProgressSpinner" v-if="cargando" />
        <h6>Tipo de Transacción</h6>

        <Button label="Nuevo" @click="funNuevaTransaccion()" />

        <DataTable :value="transacciones" responsiveLayout="stack" breakpoint="960px" stripedRows class="w-full">
            <Column field="id" header="Id"></Column>
            <Column field="tipo_transaccion.nombre" header="Tipo"></Column>
            <Column field="nombre" header="Nombre"></Column>
            <Column :exportable="false" style="min-width: 12rem" header="Acción">
                <template #body="slotProps">
                    <Button icon="pi pi-pencil" outlined rounded class="mr-2" @click="editarTransaccion(slotProps.data)" />
                    <Button icon="pi pi-lock" outlined rounded severity="danger"
                        @click="confirmarEliminacionTransaccion(slotProps.data)" />
                </template>
            </Column>
        </DataTable>

        <Dialog v-model:visible="visible" modal header="Transacción" :style="{ width: '40vw' }"
            :breakpoints="{ '960px': '75vw', '640px': '90vw' }">
            <span class="text-surface-500 dark:text-surface-400 block mb-8">Información de la Transacción</span>
            <div class="flex flex-col gap-4 mb-4">
                <label for="nombre" class="font-semibold w-24">Nombre <b
                                        style="color: red;">*</b></label>
                <InputText id="nombre" class="flex-auto" autocomplete="off" v-model="transaccion.nombre"
                    placeholder="Nombre" />
                <Message v-if="errors.nombre" severity="error" size="small" variant="simple">{{ errors.nombre }}
                </Message>

            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 mt-4 mb-4">
                <div class="flex flex-col gap-4 mb-4">
                    <label for="codigo" class="font-semibold w-24">Código <b
                                        style="color: red;">*</b></label>
                    <InputText id="codigo" class="flex-auto" autocomplete="off" v-model="transaccion.codigo"
                        placeholder="Código" />
                    <Message v-if="errors.codigo" severity="error" size="small" variant="simple">{{ errors.codigo }}
                    </Message>

                </div>

                <div class="flex flex-col gap-4 mb-4">
                    <label for="email" class="font-semibold">Tipo <b
                                        style="color: red;">*</b></label>
                    <Select v-model="selectedTipoTransaccion" :options="tiposTransacciones" optionLabel="nombre"
                        optionValue="id" placeholder="Seleccione Tipo Unidad" class="flex-auto" />
                    <Message v-if="errors.tipo_transaccion_id" severity="error" size="small" variant="simple">{{
                        errors.tipo_transaccion_id }}</Message>

                </div>
            </div>
            <div class="flex flex-col gap-4 mb-4">
                <label for="descripcion" class="w-24 font-semibold">Descripción</label>
                <Textarea id="descripcion" v-model="transaccion.descripcion" class="w-full" rows="2" autoResize
                    placeholder="Descripción" />
            </div>

            <Fieldset legend="Gestión de Vacunas *">
                <div class="card flex justify-center">
                    <div class="flex flex-wrap gap-4">
                        <div class="flex items-center gap-2" v-for="acc in vacunas" :key="acc.id">
                            <RadioButton :id="`gvacuna${acc.id}`" v-model="transaccion.gestion_vacuna" name="gvacuna"
                                :value="acc.id" />
                            <label :for="`gvacuna${acc.id}`">{{ acc.nombre }}</label>
                        </div>
                    </div>
                </div>
                <Message v-if="errors.gestion_vacuna" severity="error" size="small" variant="simple">{{
                        errors.gestion_vacuna }}</Message>
            </Fieldset>

            <div class="flex justify-end gap-2">
                <Button type="button" label="Cancelar" severity="secondary" @click="visible = false"></Button>
                <Button type="button" label="Guardar" @click="funGuardar()"></Button>
            </div>


        </Dialog>

        <Dialog v-model:visible="visibleDelete" modal header="Eliminar Unidad" :style="{ width: '25vw' }"
            :breakpoints="{ '960px': '75vw', '640px': '90vw' }">
            <span class="text-surface-500 dark:text-surface-400 block mb-8">Esta seguro de eliminar la Unidad?</span>

            <div class="flex justify-end gap-2">
                <Button type="button" label="Cancelar" severity="secondary" @click="visibleDelete = false"></Button>
                <Button type="button" label="Eliminar" @click="eliminarUnidad()"></Button>
            </div>
        </Dialog>
    </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { ref } from 'vue';
//import categoriaService from '../../../../services/categoria.service';
import transaccionService from '@/services/transaccion.service';
import Swal from 'sweetalert2';
import { useToast } from "primevue/usetoast";
import Toast from 'primevue/toast';

const toast = useToast();
const transacciones = ref([]);
const cargando = ref(false);
const transaccion = ref({});
const visible = ref(false);
const visibleDelete = ref(false);
const tiposTransacciones = ref([]);
const vacunas = ref([])
const selectedTipoTransaccion = ref({});
const errors = ref({});

onMounted(() => {
    //getCategorias();
    //fetchUser();
    obtenerVacunas();
    obtenerTiposTransacciones()
    obtenerTransacciones();
});

const mostrarError = (mens) => {
    toast.add({ severity: 'error', summary: 'Error Message', detail: mens, life: 3000 });
};

const obtenerTransacciones = async () => {
    cargando.value = true;
    const { data } = await transaccionService.funListar();
    transacciones.value = data;
    cargando.value = false;
}


const obtenerTiposTransacciones = async () => {
    const { data } = await transaccionService.funListarTiposTransacciones();
    tiposTransacciones.value = data;
}

const obtenerVacunas = () => {
    vacunas.value = [
        { nombre: 'No', id: 'No' },
        { nombre: 'Registro de Dosis', id: 'Registro de Dosis' },
        { nombre: 'Transacciones de Inventario', id: 'Transacciones de Inventario' }
    ];
    //selectedLlegada.value = 'ambulatorio';
}

const editarTransaccion = (tra) => {
    transaccion.value = tra;
    selectedTipoTransaccion.value = tra.tipo_transaccion_id;
    errors.value = {};
    visible.value = true;
}

const funNuevaTransaccion = () => {
    visible.value = true;
    errors.value = {};
    transaccion.value = {};
    selectedTipoTransaccion.value = null;
}

const funGuardar = async () => {

    try {

        transaccion.value.tipo_transaccion_id = selectedTipoTransaccion.value;

        if (transaccion.value.id) {
            const { data } = await transaccionService.funModificar(transaccion.value.id, transaccion.value);
            visible.value = false;
            obtenerTransacciones();
            Swal.fire({
                title: "Transacción Actualizada!",
                text: "ok para continuar!",
                icon: "success"
            });
        } else {
            const { data } = await transaccionService.funGuardar(transaccion.value);
            visible.value = false;
            obtenerTransacciones();
            Swal.fire({
                title: "Transacción Registrado!",
                text: "ok para continuar!",
                icon: "success"
            });
        }
    } catch (error) {
        mostrarError('Faltan llenar campos');
        errors.value = error.response?.data?.errors;
    }

}

const confirmarEliminacionTransaccion = (uni) => {
    transaccion.value = uni;
    visibleDelete.value = true;

};

const eliminarTransacion = async () => {
    const { data } = await transaccionService.funEliminar(transaccion.value.id);
    visibleDelete.value = false;
    obtenerTransacciones();
    Swal.fire({
        title: "Transacción Eliminada!",
        text: "ok para continuar!",
        icon: "success"
    });
}
</script>