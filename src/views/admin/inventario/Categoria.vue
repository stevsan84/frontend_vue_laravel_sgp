<template>
    <div class="card">
         <Toast />
        <ProgressSpinner style="width: 50px; height: 50px" strokeWidth="8" fill="transparent" animationDuration=".5s"
            aria-label="Custom ProgressSpinner" v-if="cargando" />
        <h6>Categorías</h6>

        <Button label="Nuevo" @click="funNuevaCategoria()" />

        <DataTable :value="categorias" responsiveLayout="stack" breakpoint="960px" stripedRows class="w-full">
            <Column field="id" header="Id"></Column>
            <Column field="nombre" header="Nombre"></Column>
            <Column field="almacenamiento_tipo.nombre" header="Tipo de Almacenamiento"></Column>
            <Column :exportable="false" style="min-width: 12rem" header="Acción">
                <template #body="slotProps">
                    <Button icon="pi pi-pencil" outlined rounded class="mr-2" @click="editarCategoria(slotProps.data)" />
                    <Button icon="pi pi-lock" outlined rounded severity="danger"
                        @click="confirmarEliminacionCategoria(slotProps.data)" />
                </template>
            </Column>
        </DataTable>

        <Dialog v-model:visible="visible" modal header="Categoria" :style="{ width: '25vw' }"
            :breakpoints="{ '960px': '75vw', '640px': '90vw' }">
            <span class="text-surface-500 dark:text-surface-400 block mb-8">Información de la Categoría</span>
            <div class="flex flex-col gap-4 mb-4">
                <label for="codigo" class="font-semibold w-24">Código</label>
                <InputText id="codigo" class="flex-auto" autocomplete="off" v-model="categoria.codigo"
                    placeholder="Código" />
                <Message v-if="errors.codigo" severity="error" size="small" variant="simple">{{ errors.codigo }}
                </Message>

            </div>

            <div class="flex flex-col gap-4 mb-4">
                <label for="nombre" class="font-semibold w-24">Nombre</label>
                <InputText id="nombre" class="flex-auto" autocomplete="off" v-model="categoria.nombre"
                    placeholder="Nombre" />
                <Message v-if="errors.nombre" severity="error" size="small" variant="simple">{{ errors.nombre }}
                </Message>

            </div>
            
            <div class="flex flex-col gap-4 mb-4">
                <label for="email" class="font-semibold">Tipo Almacenamiento</label>
                <Select v-model="selectedAlmacenamiento" :options="almacenamientos" optionLabel="nombre"
                    optionValue="id" placeholder="Seleccione Tipo Almacenamiento" class="flex-auto" />
                <Message v-if="errors.almacenamiento_tipo_id" severity="error" size="small" variant="simple">{{
                    errors.almacenamiento_tipo_id }}
                </Message>

            </div>

            <div class="flex flex-col gap-4 mb-4">
                <label for="descripcion" class="w-24 font-semibold">Descripción</label>
                <Textarea id="descripcion" v-model="categoria.descripcion" class="w-full" rows="2" autoResize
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
                <Button type="button" label="Eliminar" @click="eliminarCategoria()"></Button>
            </div>
        </Dialog>
    </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { ref } from 'vue';
//import categoriaService from '../../../../services/categoria.service';
import categoriaService from '@/services/categoria.service';
import Swal from 'sweetalert2';
import { useToast } from "primevue/usetoast";
import Toast from 'primevue/toast';

const toast = useToast();
const categorias = ref([]);
const cargando = ref(false);
const categoria = ref({});
const visible = ref(false);
const visibleDelete = ref(false);
const almacenamientos = ref([]);
const selectedAlmacenamiento = ref({});
const errors = ref({});

onMounted(() => {
    //getCategorias();
    //fetchUser();

    obtenerAlmacenamientos();
    obtenerCategorias();
});

const mostrarError = (mens) => {
    toast.add({ severity: 'error', summary: 'Error Message', detail: mens, life: 3000 });
};

const obtenerCategorias = async () => {
    cargando.value = true;
    const { data } = await categoriaService.funListar();
    categorias.value = data;
    cargando.value = false;
}


const obtenerAlmacenamientos = async () => {
    const { data } = await categoriaService.funListarAlmacenamiento();
    almacenamientos.value = data;
}

/*const fetchUser = async () => {
  //const { data } = await api.get('/me')
  const { data } = await authService.perfil();
  ability.update(data.permissions.map(p => ({ action: p, subject: 'all' })))
}*/

const editarCategoria = (cat) => {
    categoria.value = cat;
    selectedAlmacenamiento.value = cat.almacenamiento_tipo_id;
    errors.value = {};
    visible.value = true;
}

const funNuevaCategoria = () => {
    visible.value = true;
    errors.value = {};
    categoria.value = {};
    selectedAlmacenamiento.value = null;
}

const funGuardar = async () => {

    try {

        categoria.value.almacenamiento_tipo_id = selectedAlmacenamiento.value;

        if (categoria.value.id) {
            const { data } = await categoriaService.funModificar(categoria.value.id, categoria.value);
            visible.value = false;
            obtenerCategorias();
            Swal.fire({
                title: "Categoría Actualizada!",
                text: "ok para continuar!",
                icon: "success"
            });
        } else {
            const { data } = await categoriaService.funGuardar(categoria.value);
            visible.value = false;
            obtenerCategorias();
            Swal.fire({
                title: "Categoría Registrado!",
                text: "ok para continuar!",
                icon: "success"
            });
        }
    } catch (error) {
       mostrarError('Faltan llenar campos');
        errors.value = error.response?.data?.errors;
    }

}

const confirmarEliminacionCategoria = (cat) => {
    categoria.value = cat;
    visibleDelete.value = true;

};

const eliminarCategoria = async () => {
    const { data } = await categoriaService.funEliminar(categoria.value.id);
    visibleDelete.value = false;
    obtenerCategorias();
    Swal.fire({
        title: "Categoría Eliminada!",
        text: "ok para continuar!",
        icon: "success"
    });
}
</script>