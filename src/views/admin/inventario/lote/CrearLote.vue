<template>
    <Card>
        <template #title>Lote</template>
        <template #subtitle>Crear Lote</template>
        <template #content>
            <Card>
                <template #subtitle>Datos del Producto</template>
                <template #content>
                    <div class="flex gap-4 mt-2 mb-2">
                        <Button label="Buscar Producto" icon="pi pi-search" @click="visible = true" />
                    </div>
                    <span><b>Tipo de Producto:</b> {{ producto.almacenamiento_tipo?.nombre }}</span><br>
                    <span><b>SKU:</b> {{ producto.codigo_sku }}</span><br>
                    <span><b>Nombre Especifico:</b> {{ producto.nombre_especifico }}</span><br>
                    <span><b>Nombre Comercial:</b> {{ producto.nombre_comercial }}</span><br>
                    <Message v-if="errors.producto_id" severity="error" size="small" variant="simple">{{
                        errors.producto_id }}</Message>

                    <Dialog v-model:visible="visible" modal header="Productos" :style="{ width: '80vw' }"
                        :breakpoints="{ '960px': '75vw', '640px': '90vw' }">
                        <span class="text-surface-500 dark:text-surface-400 block mb-8">Datos de los productos.</span>
                        <DataTable ref="dt" :value="productos" responsiveLayout="stack" breakpoint="960px" stripedRows
                            class="w-full" lazy :loading="loading" :totalRecords="totalRecords" @page="onPage($event)"
                            dataKey="id" :paginator="true" :rows="5"
                            paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                            :rowsPerPageOptions="[5, 10, 25]"
                            currentPageReportTemplate="Mostrando {first} al {last} de {totalRecords} productos">
                            <template #header>
                                <div class="flex flex-wrap gap-2 items-center justify-between">
                                    <h4 class="m-0">Gestionar Productos</h4>
                                    <IconField>
                                        <InputIcon>
                                            <i class="pi pi-search" />
                                        </InputIcon>
                                        <InputText v-model="buscar" placeholder="Buscar..."
                                            @keyup.enter="obtenerProductos()" /> <!--@input="toUpperCase()"-->
                                    </IconField>
                                </div>
                            </template>
                            <Column field="id" header="Id"></Column>
                            <Column field="almacenamiento_tipo.nombre" header="Tipo de Producto"></Column>
                            <Column field="codigo_sku" header="SKU"></Column>
                            <Column field="nombre_especifico" header="Nombre Especifico"></Column>
                            <Column field="nombre_comercial" header="Nombre Comercial"></Column>
                            <Column field="categoria.nombre" header="Categoría"></Column>
                            <Column field="unidad.nombre" header="Unidad"></Column>
                            <Column :exportable="false" style="min-width: 12rem" header="Acción">
                                <template #body="slotProps">
                                    <Button icon="pi pi-plus" outlined rounded class="mr-2"
                                        @click="mostrarProducto(slotProps.data)" />
                                </template>
                            </Column>
                        </DataTable>
                    </Dialog>
                </template>
            </Card>
            <Card class="mt-4">
                <template #subtitle>Datos del Fabricante</template>
                <template #content>
                    <div class="flex gap-4 mt-2 mb-2">
                        <Button label="Crear Fabricante" icon="pi pi-plus" @click="funNuevoFabricante()" />
                    </div>

                    <!--<Select v-model="selectedFabricante" :options="fabricantes" optionValue="id" filter optionLabel="nombre"
                        placeholder="Seleccione un Fabricante" class="w-full md:w-56">
                        <template #value="slotProps">
                            <div v-if="slotProps.value" class="flex items-center">
                                <img :alt="slotProps.value.label"
                                    src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png"
                                    :class="`mr-2 flag flag-${slotProps.value.id.toLowerCase()}`"
                                    style="width: 18px" />
                                <div>{{ slotProps.value.nombre }}</div>
                            </div>
                            <span v-else>
                                {{ slotProps.placeholder }}
                            </span>
                        </template>
    <template #option="slotProps">
                            <div class="flex items-center">
                                <img :alt="slotProps.option.label"
                                    src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png"
                                    :class="`mr-2 flag flag-${slotProps.option.id.toLowerCase()}`"
                                    style="width: 18px" /
                                <div>{{ slotProps.option.nombre }}</div>
                            </div>
                        </template>
    </Select>-->

                    <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 mb-6">
                        <div class="flex flex-col gap-2 sm:col-span-2 lg:col-span-2">
                            <label for="Fabricante" class="font-semibold">Fabricante</label>
                            <AutoComplete v-model="selectedFabricante" :suggestions="fabricantes" optionLabel="nombre"
                                optionValue="id" placeholder="Buscar fabricante..." @complete="buscarFabricantes"
                                class="w-auto" forceSelection dropdown fluid />
                            <!--:completeMethod="(e) => buscarFabricantesDebounce(e.query)"-->
                        </div>
                    </div>
                    <p>Seleccionado: {{ selectedFabricante?.nombre }}</p>
                    <Message v-if="errors.laboratorio_fabricante_id" severity="error" size="small" variant="simple">{{
                                errors.laboratorio_fabricante_id }}</Message>
                    <Dialog v-model:visible="visibleFab" modal header="Laboratorio Fabricante"
                        :style="{ width: '25vw' }" :breakpoints="{ '960px': '75vw', '640px': '90vw' }">
                        <span class="text-surface-500 dark:text-surface-400 block mb-8">Información de Laboratorio
                            Fabricante</span>
                        <div class="flex flex-col gap-4 mb-4">
                            <label for="nombre" class="font-semibold w-24">Nombre</label>
                            <InputText id="nombre" class="flex-auto" autocomplete="off" v-model="fabricante.nombre"
                                placeholder="Nombre" />
                            <Message v-if="errors.nombre" severity="error" size="small" variant="simple">{{
                                errors.nombre }}
                            </Message>

                        </div>

                        <div class="flex flex-col gap-4 mb-4">
                            <label for="descripcion" class="w-24 font-semibold">Descripción</label>
                            <Textarea id="descripcion" v-model="fabricante.descripcion" class="w-full" rows="2"
                                autoResize placeholder="Observacion" />
                        </div>

                        <div class="flex justify-end gap-2">
                            <Button type="button" label="Cancelar" severity="secondary"
                                @click="visibleFab = false"></Button>
                            <Button type="button" label="Guardar" @click="funGuardarFab()"></Button>
                        </div>
                    </Dialog>
                </template>
            </Card>
            <Card class="mt-4">
                <template #subtitle>Datos del Lote</template>
                <template #content>
                    <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 mb-6">
                        <div class="flex flex-col gap-2 sm:col-span-2 lg:col-span-2">
                            <label for="numero" class="font-semibold">Número de Lote <b
                                    style="color: red;">*</b></label>
                            <InputText id="numero" type="text" v-model="lote.numero" class="flex-auto"
                                placeholder="Número de Lote" />
                            <!--class="w-full md:w-56"-->
                            <Message v-if="errors.numero" severity="error" size="small" variant="simple">{{
                                errors.numero }}</Message>
                        </div>

                        <div class="flex flex-col gap-2 sm:col-span-2 lg:col-span-2">
                            <label for="registro_sanitario" class="font-semibold">Registro Sanitario</label>
                            <InputText id="registro_sanitario" type="text" v-model="lote.registro_sanitario"
                                class="flex-auto" placeholder="Registro Sanitario" />

                        </div>

                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 mb-6">

                        <div class="flex flex-col gap-2 sm:col-span-2 lg:col-span-2">
                            <label for="fecha_caducidad" class="font-semibold">Fecha de Caducidad <b
                                    style="color: red;">*</b></label>
                            <InputText id="fecha_caducidad" type="date" v-model="lote.fecha_caducidad"
                                class="flex-auto" />
                            <!--class="w-full md:w-56"-->
                            <Message v-if="errors.fecha_caducidad" severity="error" size="small" variant="simple">{{
                                errors.fecha_caducidad }}</Message>
                        </div>

                        <div class="flex flex-col gap-2 sm:col-span-2 lg:col-span-2">
                            <label for="fecha_creacion" class="font-semibold">Fecha de Creación</label>
                            <InputText id="fecha_creacion" type="date" v-model="lote.fecha_creacion"
                                class="flex-auto" />
                        </div>

                    </div>

                    <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                        <div class="flex flex-col gap-2 sm:col-span-4 lg:col-span-4">
                            <label for="observacion" class="w-24 font-semibold">Observación</label>
                            <Textarea id="observacion" v-model="lote.observacion" class="w-full" rows="3" autoResize
                                placeholder="Observación" />
                        </div>

                    </div>
                </template>
            </Card>
        </template>
        <template #footer>
            <div class="flex gap-4 mt-1">
                <Button label="Cancelar" severity="secondary" outlined />
                <Button label="Guardar" @click="guardarLote()" />
            </div>
        </template>
    </Card>
</template>

<script setup>
import { onMounted } from 'vue';
import { ref, watch } from 'vue';
import { reactive } from 'vue';
import productoService from '@/services/producto.service';
import fabricanteService from '@/services/fabricante.service';
import loteService from '@/services/lote.service';
//import AutoComplete from 'primevue/autocomplete';
import Swal from 'sweetalert2';
import { useToast } from "primevue/usetoast";
import Toast from 'primevue/toast';
import debounce from 'lodash/debounce';

const toast = useToast();
const productos = ref([]);
const fabricantes = ref([]);
const cargando = ref(false);
const producto = ref({});
const fabricante = ref({});
const selectedFabricante = ref(null);
const lote = ref({});
const visible = ref(false);
const visibleFab = ref(false);
const errors = ref({});
const buscar = ref("");
const loading = ref(false);
const totalRecords = ref(0);
const lazyParams = ref({});
const dt = ref();

onMounted(() => {
    //obtenerFabricantes();
    obtenerProductos();
});

const onPage = (event) => {
    lazyParams.value = event;
    //console.log(lazyParams);
    obtenerProductos();
}

const mostrarError = (mens) => {
    toast.add({ severity: 'error', summary: 'Error Message', detail: mens, life: 3000 });
};

const obtenerFabricantes = async () => {
    const { data } = await fabricanteService.funListar();
    fabricantes.value = data;
}

// Función que se ejecuta mientras el usuario escribe sin esperar
//const buscarFabricantes = async (event) => {
/*axios.get("/api/fabricantes", {
    params: { search: event.query }
})
.then(res => {
    fabricantes.value = res.data;
});*/

//  const { data } = await fabricanteService.funListar(event.query);
//  fabricantes.value = data;
//console.log(fabricantes.value);
//};

let timeout = null;

const buscarFabricantes = (event) => {
    // event.query contiene lo que el usuario escribe
    if (timeout) clearTimeout(timeout);

    timeout = setTimeout(async () => {
        if (!event.query) {
            fabricantes.value = [];
            return;
        }

        try {
            const { data } = await fabricanteService.funListar(event.query);
            fabricantes.value = data;
        } catch (error) {
            console.error("Error buscando fabricantes", error);
        }
    }, 500); // espera 300ms tras dejar de escribir
};

// no funcionó
const buscarFabricantesDebounce = debounce(async (query) => {
    if (!query) return;
    const { data } = await fabricanteService.funListar(query);
    fabricantes.value = data;
}, 300); // espera 300ms tras dejar de escribir

const obtenerProductos = async () => {
    loading.value = true;
    const respuesta = await productoService.funListar(lazyParams.value.page + 1, lazyParams.value.rows, buscar.value);
    productos.value = respuesta.data.data;
    totalRecords.value = respuesta.data.total;
    loading.value = false;
}

const mostrarProducto = (pro) => {
    producto.value = pro;
    visible.value = false;
}

const funGuardarFab = async () => {

    try {

        if (fabricante.value.id) {
            const { data } = await fabricanteService.funModificar(fabricante.value.id, fabricante.value);
            visibleFab.value = false;
            obtenerFabricantes();
            Swal.fire({
                title: "Fabricante Actualizado!",
                text: "ok para continuar!",
                icon: "success"
            });
        } else {
            const { data } = await fabricanteService.funGuardar(fabricante.value);
            visibleFab.value = false;
            obtenerFabricantes();
            Swal.fire({
                title: "Fabricante Registrado!",
                text: "ok para continuar!",
                icon: "success"
            });
        }
    } catch (error) {
        mostrarError('Faltan llenar campos');
        errors.value = error.response?.data?.errors;
    }

}

const guardarLote = async () => {

    try {
        lote.value.producto_id = producto.value?.id;
        lote.value.laboratorio_fabricante_id = selectedFabricante.value?.id;

        const { data } = await loteService.funGuardar(lote.value);
        limpiarCampos();
        //visibleFab.value = false;
        //obtenerFabricantes();
        Swal.fire({
            title: "Lote Registrado!",
            text: "ok para continuar!",
            icon: "success"
        });
    } catch (error) {
        mostrarError('Faltan llenar campos');
        errors.value = error.response?.data?.errors;
    }

}

const limpiarCampos = () => {
    lote.value = {};
    producto.value = {};
    errors.value = {};
    selectedFabricante.value = null;
}

const funNuevoFabricante = () => {
    visibleFab.value = true;
    errors.value = {};
    fabricante.value = {};
}

/*const funNuevoLote = () => {
    visible.value = true;
    errors.value = {};
    lote.value = {};
}*/
</script>