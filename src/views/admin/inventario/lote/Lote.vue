<template>
    <div class="card">
        <Toast />
        <h6>Lote</h6>

        <Toolbar class="mb-6">
            <template #start>
                <Button label="Nuevo" icon="pi pi-plus" class="mr-2" @click="funNuevoLote()" />
            </template>

            <template #end>
                <FileUpload mode="basic" accept="image/*" :maxFileSize="1000000" label="Importar" customUpload
                    chooseLabel="Importar" class="mr-2" auto :chooseButtonProps="{ severity: 'secondary' }" />
                <Button label="Exportar" class="mr-2" icon="pi pi-upload" severity="secondary"
                    @click="exportCSV($event)" />
            </template>
        </Toolbar>

        <DataTable ref="dt" :value="lotes" responsiveLayout="stack" breakpoint="960px" stripedRows class="w-full" lazy
            :loading="loading" :totalRecords="totalRecords" @page="onPage($event)" dataKey="id" :paginator="true"
            :rows="5"
            paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
            :rowsPerPageOptions="[5, 10, 25]"
            currentPageReportTemplate="Mostrando {first} al {last} de {totalRecords} productos">
            <template #header>
                <div class="flex flex-wrap gap-2 items-center justify-between">
                    <h4 class="m-0">Gestionar Lotes</h4>
                    <IconField>
                        <InputIcon>
                            <i class="pi pi-search" />
                        </InputIcon>
                        <InputText v-model="buscar" placeholder="Buscar..." @keyup.enter="obtenerLotes()" />
                        <!--@input="toUpperCase()"-->
                    </IconField>
                </div>
            </template>
            <Column field="id" header="Id"></Column>
            <Column field="producto.codigo_sku" header="SKU"></Column>
            <Column field="producto.nombre_especifico" header="Nombre Especifico"></Column>
            <Column field="producto.nombre_comercial" header="Nombre Comercial"></Column>
            <Column field="numero" header="Lote"></Column>
            <Column field="fecha_caducidad" header="Fecha Caducidad"></Column>
            <Column :exportable="false" style="min-width: 12rem" header="Acción">
                <template #body="slotProps">
                    <Button icon="pi pi-eye" outlined rounded class="mr-2" severity="info"
                        @click="mostrarLote(slotProps.data)" />
                    <Button icon="pi pi-lock" outlined rounded severity="danger"
                        @click="confirmarEliminacionLote(slotProps.data)" />
                </template>
            </Column>
        </DataTable>

        <Dialog v-model:visible="visible" modal header="Lote" :style="{ width: '80vw' }"
            :breakpoints="{ '960px': '75vw', '640px': '90vw' }">
            <span class="text-surface-500 dark:text-surface-400 block mb-2">Información del Lote</span>
            <Card>
                <template #title>Datos del Producto</template>
                <template #content>
                    <span><b>Tipo de Producto:</b> {{ lote.producto.almacenamiento_tipo?.nombre }}</span><br>
                    <span><b>SKU:</b> {{ lote.producto.codigo_sku }}</span><br>
                    <span><b>Nombre Especifico:</b> {{ lote.producto.nombre_especifico }}</span><br>
                    <span><b>Nombre Comercial:</b> {{ lote.producto.nombre_comercial }}</span><br>
                </template>
            </Card>
            
            <Card>
                <template #title>Datos del Lote</template>
                <template #content>
                    <span><b>Número de Lote:</b> {{ lote.numero }}</span><br>
                    <span><b>Registro Sanitario:</b> {{ lote.registro_sanitario }}</span><br>
                    <span><b>Fecha de Caducidad:</b> {{ lote.fecha_caducidad }}</span><br>
                    <span><b>Fecha de Creación:</b> {{ lote.fecha_creacion }}</span><br>
                    <span><b>Fabricante:</b> {{ lote.laboratorio_fabricante.nombre }}</span><br>
                    <span><b>Observación:</b> {{ lote.observacion }}</span><br>
                </template>
            </Card>
            <div class="flex justify-end gap-2 mt-4">
                <Button type="button" label="Cancelar" severity="secondary" @click="visible = false"></Button>
            </div>
        </Dialog>

        <Dialog v-model:visible="visibleDelete" modal header="Eliminar Lote" :style="{ width: '25vw' }"
            :breakpoints="{ '960px': '75vw', '640px': '90vw' }">
            <span class="text-surface-500 dark:text-surface-400 block mb-8">Esta seguro de eliminar el Lote?</span>

            <div class="flex justify-end gap-2">
                <Button type="button" label="Cancelar" severity="secondary" @click="visibleDelete = false"></Button>
                <Button type="button" label="Eliminar" @click="eliminarLote()"></Button>
            </div>
        </Dialog>
    </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { ref, watch } from 'vue';
import loteService from '@/services/lote.service';
import Swal from 'sweetalert2';
import { useToast } from "primevue/usetoast";
import Toast from 'primevue/toast';

const toast = useToast();
const lotes = ref([]);
const lote = ref({});
const visible = ref(false);
const visibleDelete = ref(false);
const errors = ref({});
const buscar = ref("");
const loading = ref(false);
const totalRecords = ref(0);
const lazyParams = ref({});
const dt = ref();

onMounted(() => {
    obtenerLotes();
});

const onPage = (event) => {
    lazyParams.value = event;
    //console.log(lazyParams);
    obtenerLotes();
}

const mostrarError = (mens) => {
    toast.add({ severity: 'error', summary: 'Error Message', detail: mens, life: 3000 });
};

const obtenerLotes = async () => {
    loading.value = true;
    const respuesta = await loteService.funListar(lazyParams.value.page + 1, lazyParams.value.rows, buscar.value);
    lotes.value = respuesta.data.data;
    totalRecords.value = respuesta.data.total;
    loading.value = false;
}




const confirmarEliminacionLote = (bod) => {
    producto.value = bod;
    visibleDelete.value = true;

};

const eliminarLote = async () => {
    const { data } = await productoService.funEliminar(producto.value.id);
    visibleDelete.value = false;
    obtenerProductos();
    Swal.fire({
        title: "Producto Eliminado!",
        text: "ok para continuar!",
        icon: "success"
    });
}

const mostrarLote = (pro) => {
    lote.value = pro;
    visible.value = true;
}
</script>