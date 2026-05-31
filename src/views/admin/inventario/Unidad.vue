<template>
    <div class="card">
         <Toast />
        <ProgressSpinner style="width: 50px; height: 50px" strokeWidth="8" fill="transparent" animationDuration=".5s"
            aria-label="Custom ProgressSpinner" v-if="cargando" />
        <h6>Unidad de Medidad</h6>

        <Button label="Nuevo" @click="funNuevaUnidad()" />

        <DataTable :value="unidades" responsiveLayout="stack" breakpoint="960px" stripedRows class="w-full">
            <Column field="id" header="Id"></Column>
            <Column field="nombre" header="Nombre"></Column>
            <Column field="tipo_unidad.nombre" header="Tipo de Unidad"></Column>
            <Column :exportable="false" style="min-width: 12rem" header="Acción">
                <template #body="slotProps">
                    <Button icon="pi pi-pencil" outlined rounded class="mr-2" @click="editarUnidad(slotProps.data)" />
                    <Button icon="pi pi-lock" outlined rounded severity="danger"
                        @click="confirmarEliminacionUnidad(slotProps.data)" />
                </template>
            </Column>
        </DataTable>

        <Dialog v-model:visible="visible" modal header="Unidad" :style="{ width: '25vw' }"
            :breakpoints="{ '960px': '75vw', '640px': '90vw' }">
            <span class="text-surface-500 dark:text-surface-400 block mb-8">Información de la Unidad</span>
            <div class="flex flex-col gap-4 mb-4">
                <label for="nombre" class="font-semibold w-24">Nombre</label>
                <InputText id="nombre" class="flex-auto" autocomplete="off" v-model="unidad.nombre"
                    placeholder="Nombre" />
                <Message v-if="errors.nombre" severity="error" size="small" variant="simple">{{ errors.nombre }}
                </Message>

            </div>

            <div class="flex flex-col gap-4 mb-4">
                <label for="abreviatura" class="font-semibold w-24">Abreviatura</label>
                <InputText id="abreviatura" class="flex-auto" autocomplete="off" v-model="unidad.abreviatura"
                    placeholder="Abreviatura" />
                <Message v-if="errors.abreviatura" severity="error" size="small" variant="simple">{{ errors.abreviatura }}
                </Message>

            </div>
            
            <div class="flex flex-col gap-4 mb-4">
                <label for="email" class="font-semibold">Tipo Unidad</label>
                <Select v-model="selectedTipoUnidad" :options="tiposUnidades" optionLabel="nombre" optionValue="id"
                    placeholder="Seleccione Tipo Unidad" class="flex-auto" />
                <Message v-if="errors.tipo_unidad_id" severity="error" size="small" variant="simple">{{ errors.tipo_unidad_id }}</Message>

            </div>

            <div class="flex flex-col gap-4 mb-4">
                <label for="descripcion" class="w-24 font-semibold">Descripción</label>
                <Textarea id="descripcion" v-model="unidad.descripcion" class="w-full" rows="2" autoResize
                    placeholder="descripcion" />
            </div>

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
import unidadService from '@/services/unidad.service';
import Swal from 'sweetalert2';
import { useToast } from "primevue/usetoast";
import Toast from 'primevue/toast';

const toast = useToast();
const unidades = ref([]);
const cargando = ref(false);
const unidad = ref({});
const visible = ref(false);
const visibleDelete = ref(false);
const tiposUnidades = ref([]);
const selectedTipoUnidad = ref({});
const errors = ref({});

onMounted(() => {
    //getCategorias();
    //fetchUser();

    obtenerTiposUnidades()
    obtenerUnidades();
});

const mostrarError = (mens) => {
    toast.add({ severity: 'error', summary: 'Error Message', detail: mens, life: 3000 });
};

const obtenerUnidades = async () => {
    cargando.value = true;
    const { data } = await unidadService.funListar();
    unidades.value = data;
    cargando.value = false;
}


const obtenerTiposUnidades = async () => {
    const { data } = await unidadService.funListarTiposUnidades();
    tiposUnidades.value = data;
}

/*const fetchUser = async () => {
  //const { data } = await api.get('/me')
  const { data } = await authService.perfil();
  ability.update(data.permissions.map(p => ({ action: p, subject: 'all' })))
}*/

const editarUnidad = (uni) => {
    unidad.value = uni;
    selectedTipoUnidad.value = uni.tipo_unidad_id;
    errors.value = {};
    visible.value = true;
}

const funNuevaUnidad = () => {
    visible.value = true;
    errors.value = {};
    unidad.value = {};
    selectedTipoUnidad.value = null;
}

const funGuardar = async () => {

    try {

        unidad.value.tipo_unidad_id = selectedTipoUnidad.value;

        if (unidad.value.id) {
            const { data } = await unidadService.funModificar(unidad.value.id, unidad.value);
            visible.value = false;
            obtenerUnidades();
            Swal.fire({
                title: "Unidad Actualizada!",
                text: "ok para continuar!",
                icon: "success"
            });
        } else {
            const { data } = await unidadService.funGuardar(unidad.value);
            visible.value = false;
            obtenerUnidades();
            Swal.fire({
                title: "Unidad Registrado!",
                text: "ok para continuar!",
                icon: "success"
            });
        }
    } catch (error) {
       mostrarError('Faltan llenar campos');
        errors.value = error.response?.data?.errors;
    }

}

const confirmarEliminacionUnidad = (uni) => {
    unidad.value = uni;
    visibleDelete.value = true;

};

const eliminarUnidad = async () => {
    const { data } = await unidadService.funEliminar(unidad.value.id);
    visibleDelete.value = false;
    obtenerUnidades();
    Swal.fire({
        title: "Unidad Eliminada!",
        text: "ok para continuar!",
        icon: "success"
    });
}
</script>