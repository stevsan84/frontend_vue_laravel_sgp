<template>
    <div class="card">
        <Toast />
        <h6>Productos</h6>

        <Toolbar class="mb-6">
            <template #start>
                <Button label="Nuevo" icon="pi pi-plus" class="mr-2" @click="funNuevoProducto()" />
            </template>

            <template #end>
                <FileUpload mode="basic" accept="image/*" :maxFileSize="1000000" label="Importar" customUpload
                    chooseLabel="Importar" class="mr-2" auto :chooseButtonProps="{ severity: 'secondary' }" />
                <Button label="Exportar" class="mr-2" icon="pi pi-upload" severity="secondary"
                    @click="exportCSV($event)" />
            </template>
        </Toolbar>

        <DataTable ref="dt" :value="productos" responsiveLayout="stack" breakpoint="960px" stripedRows class="w-full"
            lazy :loading="loading" :totalRecords="totalRecords" @page="onPage($event)" dataKey="id" :paginator="true"
            :rows="5"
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
                        <InputText v-model="buscar" placeholder="Buscar..." @keyup.enter="obtenerProductos()" />
                        <!--@input="toUpperCase()"-->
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
                    <Button icon="pi pi-pencil" outlined rounded class="mr-2" @click="editarProducto(slotProps.data)" />
                    <Button icon="pi pi-lock" outlined rounded severity="danger"
                        @click="confirmarEliminacionProducto(slotProps.data)" />
                </template>
            </Column>
        </DataTable>

        <Dialog v-model:visible="visible" modal header="Producto" :style="{ width: '80vw' }"
            :breakpoints="{ '960px': '75vw', '640px': '90vw' }">
            <span class="text-surface-500 dark:text-surface-400 block mb-8">Información del Producto</span>
            <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div class="flex flex-col gap-2">
                    <label for="codigo_sku" class="font-semibold">Código SKU <b style="color: red;">*</b></label>
                    <InputText id="codigo_sku" type="text" v-model="producto.codigo_sku" class="w-full"
                        placeholder="Ingrese código SKU" />
                    <Message v-if="errors.codigo_sku" severity="error" size="small" variant="simple">{{
                        errors.codigo_sku }}</Message>
                </div>

                <div class="flex flex-col gap-2">
                    <label for="codigo_barra" class="font-semibold">Código de Barra</label>
                    <InputText id="codigo_barra" type="text" v-model="producto.codigo_barra" class="w-full"
                        placeholder="Ingrese código de Barra" />
                    <Message v-if="errors.codigo_barra" severity="error" size="small" variant="simple">{{
                        errors.codigo_barra }}</Message>
                </div>


            </div>
            <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div class="flex flex-col gap-2 sm:col-span-2 lg:col-span-2">
                    <label for="nombre_especifico" class="font-semibold">Nombre Especifico <b
                            style="color: red;">*</b></label>
                    <InputText id="nombre_especifico" type="text" v-model="producto.nombre_especifico" class="w-full"
                        placeholder="Ingrese nombre especifico" />
                    <Message v-if="errors.nombre_especifico" severity="error" size="small" variant="simple">{{
                        errors.nombre_especifico }}</Message>
                </div>

                <div class="flex flex-col gap-2 sm:col-span-2 lg:col-span-2">
                    <label for="nombre_comercial" class="font-semibold">Nombre Comercial <b
                            style="color: red;">*</b></label>
                    <InputText id="nombre_comercial" type="text" v-model="producto.nombre_comercial" class="w-full"
                        placeholder="Ingrese nombre especifico" />
                    <Message v-if="errors.nombre_comercial" severity="error" size="small" variant="simple">{{
                        errors.nombre_comercial }}</Message>
                </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div class="flex flex-col gap-2">
                    <label for="categoria_id" class="font-semibold">Categoría <b style="color: red;">*</b></label>
                    <Select v-model="selectedCategoria" :options="categorias" optionLabel="nombre" optionValue="id"
                        placeholder="Seleccione categoría" class="w-full" />
                    <Message v-if="errors.categoria_id" severity="error" size="small" variant="simple">{{
                        errors.categoria_id }}</Message>
                </div>

                <div class="flex flex-col gap-2">
                    <label for="unidad_id" class="font-semibold">Unidades <b style="color: red;">*</b></label>
                    <Select v-model="selectedUnidad" :options="unidades" optionLabel="nombre" optionValue="id"
                        placeholder="Seleccione unidad" class="w-full" />
                    <Message v-if="errors.unidad_id" severity="error" size="small" variant="simple">{{
                        errors.unidad_id }}</Message>
                </div>
            </div>

            <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div class="flex flex-col gap-2">
                    <label for="almacenamiento_tipo_id" class="font-semibold">Tipo <b style="color: red;">*</b></label>
                    <Select v-model="selectedAlmacenamiento" :options="almacenamientos" optionLabel="nombre"
                        @change="setearTipoProducto()" optionValue="id" placeholder="Seleccione Tipo" class="w-full" />
                    <Message v-if="errors.almacenamiento_tipo_id" severity="error" size="small" variant="simple">{{
                        errors.almacenamiento_tipo_id }}</Message>
                </div>

                <div class="flex flex-col gap-2">
                    <label for="codigo_cum_cudim" class="font-semibold">CUM/CUDIM</label>
                    <InputText id="codigo_cum_cudim" type="text" v-model="producto.codigo_cum_cudim" class="w-full"
                        placeholder="Ingrese código CUN/CUDIM" />
                </div>

                <div class="flex flex-col gap-2 sm:col-span-2 lg:col-span-2">
                    <label for="nombre_ficha" class="font-semibold">Nombre Ficha <b style="color: red;">*</b></label>
                    <InputText id="nombre_ficha" type="text" v-model="producto.nombre_ficha" class="w-full"
                        placeholder="Ingrese nombre ficha" />
                    <Message v-if="errors.nombre_ficha" severity="error" size="small" variant="simple">{{
                        errors.nombre_ficha }}</Message>
                </div>
            </div>

            <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
            <div v-if="isTipoSelected" class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <Card class="mt-0">
                    <template #title>Forma farmaceútica</template>
                    <!--<template #subtitle>Ingresar Signos Vitales</template>-->
                    <template #content>
                        <!-- 🔹 IZQUIERDA (2 campos) -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <!-- General -->
                            <div class="flex flex-col gap-2">
                                <label class="font-semibold">Farmaceútica General *</label>
                                <Select v-model="selectedGeneral" :options="famaceuticaGenerals" optionLabel="nombre"
                                    @change="cargarFarmaceuticaE(selectedGeneral)" optionValue="id" placeholder="Seleccione General" class="w-full" />
                                <Message v-if="errorsA.farmaceutica_general_id" severity="error" size="small" variant="simple">{{
                                    errorsA.farmaceutica_general_id }}</Message>
                            </div>

                            <!-- Específica -->
                            <div class="flex flex-col gap-2">
                                <label class="font-semibold">Farmaceútica Específica *</label>
                                <Select v-model="selectedEspecifica" :options="famaceuticaEspecificas"
                                    optionLabel="nombre" optionValue="id" placeholder="Seleccione Específica"
                                    class="w-full" />
                                <Message v-if="errorsA.farmaceutica_especifica_id" severity="error" size="small" variant="simple">{{
                                    errorsA.farmaceutica_especifica_id }}</Message>
                            </div>
                        </div>

                    </template>
                </Card>
                <Card class="mt-0">
                    <template #title>Presentación Comercial</template>
                    <!--<template #subtitle>Ingresar Signos Vitales</template>-->
                    <template #content>
                        <!-- 🔹 DERECHA (3 campos en fila) -->
                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <!-- Empaque -->
                            <div class="flex flex-col gap-2">
                                <label class="font-semibold">Empaque *</label>
                                <Select v-model="selectedEmpaque" :options="empaques" optionLabel="nombre"
                                    optionValue="id" placeholder="Seleccione Empaque" class="w-full" />
                                <Message v-if="errorsA.empaque_presentacion_id" severity="error" size="small" variant="simple">{{
                                    errorsA.empaque_presentacion_id }}</Message>
                            </div>

                            <!-- Cantidad -->
                            <div class="flex flex-col gap-2">
                                <label class="font-semibold">Cantidad</label>
                                <InputText v-model="producto.cantidad" class="w-full" type="number" />
                                <Message v-if="errorsA.cantidad" severity="error" size="small" variant="simple">{{
                                    errorsA.cantidad }}</Message>
                            </div>

                            <!-- Unidad -->
                            <div class="flex flex-col gap-2">
                                <label class="font-semibold">Unidad *</label>
                                <Select v-model="selectedUnidadP" :options="unidadesP" optionLabel="nombre"
                                    optionValue="id" placeholder="Seleccione Unidad" class="w-full" />
                                <Message v-if="errorsA.presentacion_unidad_id" severity="error" size="small" variant="simple">{{
                                    errorsA.presentacion_unidad_id }}</Message>
                            </div>
                        </div>
                    </template>
                </Card>
            </div>



            <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div class="flex flex-col gap-2 sm:col-span-4 lg:col-span-4">
                    <label for="descripcion" class="w-24 font-semibold">Descripción</label>
                    <Textarea id="descripcion" v-model="producto.descripcion" class="w-full" rows="2" autoResize
                        placeholder="Descripción" />
                </div>

            </div>

            <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div class="flex flex-col gap-2 sm:col-span-4 lg:col-span-4">
                    <label for="observacion" class="w-24 font-semibold">Observación</label>
                    <Textarea id="observacion" v-model="producto.observacion" class="w-full" rows="2" autoResize
                        placeholder="Observación" />
                </div>

            </div>

            <Card class="mt-6">
                <template #title><b>Parámetros Generales</b> </template>
                <!--<template #subtitle>Ingresar Signos Vitales</template>-->
                <template #content>

                </template>
                <template #footer>
                    <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                        <div class="flex items-center gap-2">
                            <label for="cadena_frio" class="font-semibold">Requiere Cadena de frío</label>
                            <ToggleSwitch v-model="producto.cadena_frio" id="cadena_frio" />
                        </div>
                        <div class="flex items-center gap-2">
                            <label for="lote" class="font-semibold">Contiene Lote</label>
                            <ToggleSwitch v-model="producto.lote" id="lote" />
                        </div>
                        <div class="flex items-center gap-2">
                            <label for="registro_sanitario" class="font-semibold">Requiere Registro Sanitario</label>
                            <ToggleSwitch v-model="producto.registro_sanitario" id="registro_sanitario" />
                        </div>
                    </div>
                    <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 mb-6">
                        <div class="flex items-center gap-2">
                            <label for="fecha_caducidad" class="w-24 font-semibold">Tiene fecha de caducidad</label>
                            <ToggleSwitch v-model="producto.fecha_caducidad" id="fecha_caducidad" />
                        </div>
                        <div class="flex items-center gap-2">
                            <label for="alerta_caducidad" class="w-36 font-semibold">Requiere días alerta para
                                caducidad</label>
                            <ToggleSwitch v-model="producto.alerta_caducidad" id="alerta_caducidad" />
                        </div>
                        <div class="flex flex-col gap-2">
                            <label for="dias_caducidad" class="font-semibold">Días alerta caducidad</label>
                            <InputText id="dias_caducidad" type="number" v-model="producto.dias_caducidad"
                                class="w-full" placeholder="Ingrese días caducidad"
                                :disabled="!producto.alerta_caducidad" />
                        </div>
                        <div class="flex items-center gap-2">
                            <label for="alerta_canje" class="font-semibold">Tiene días de canje</label>
                            <ToggleSwitch v-model="producto.alerta_canje" id="alerta_canje" />
                        </div>
                        <div class="flex flex-col gap-2">
                            <label for="dias_canje" class="font-semibold">Días Canje</label>
                            <InputText id="dias_canje" type="number" v-model="producto.dias_canje" class="w-full"
                                placeholder="Ingrese días canje" :disabled="!producto.alerta_canje" />
                        </div>
                    </div>
                </template>
            </Card>

            <Card class="mt-6">
                <template #title><b>Parámetros Dosificación de Productos</b> </template>
                <!--<template #subtitle>Ingresar Signos Vitales</template>-->
                <template #content>

                </template>
                <template #footer>
                    <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                        <div class="flex items-center gap-2">
                            <label for="cadena_frio" class="font-semibold">Vacuna</label>
                            <ToggleSwitch v-model="producto.vacuna" id="cadena_frio" />
                        </div>
                    </div>

                </template>
            </Card>



            <div class="flex justify-end gap-2 mt-4">
                <Button type="button" label="Cancelar" severity="secondary" @click="visible = false"></Button>
                <Button type="button" label="Guardar" @click="funGuardar()"></Button>
            </div>
        </Dialog>

        <Dialog v-model:visible="visibleDelete" modal header="Eliminar Producto" :style="{ width: '25vw' }"
            :breakpoints="{ '960px': '75vw', '640px': '90vw' }">
            <span class="text-surface-500 dark:text-surface-400 block mb-8">Esta seguro de eliminar el Producto?</span>

            <div class="flex justify-end gap-2">
                <Button type="button" label="Cancelar" severity="secondary" @click="visibleDelete = false"></Button>
                <Button type="button" label="Eliminar" @click="eliminarProducto()"></Button>
            </div>
        </Dialog>
    </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { ref, watch, computed } from 'vue';
import { reactive } from 'vue';
import productoService from '@/services/producto.service';
import categoriaService from '@/services/categoria.service';
import unidadService from '@/services/unidad.service';
import Swal from 'sweetalert2';
import { useToast } from "primevue/usetoast";
import Toast from 'primevue/toast';
import ToggleSwitch from 'primevue/toggleswitch';


const toast = useToast();
const productos = ref([]);
const cargando = ref(false);
//const bodega = ref({});
const producto = ref({});
const visible = ref(false);
const visibleDelete = ref(false);
const almacenamientos = ref([]);
const selectedAlmacenamiento = ref(null);
const categorias = ref([]);
const selectedCategoria = ref(null);
const unidades = ref([]);
const selectedUnidad = ref(null);
const famaceuticaGenerals = ref([]);
const selectedGeneral = ref(null);
const famaceuticaEspecificas = ref([]);
const selectedEspecifica = ref(null);
const errors = ref({});
const errorsA = ref({});
const buscar = ref("");
const loading = ref(false);
const totalRecords = ref(0);
const lazyParams = ref({});
const dt = ref();
const unidadesP = ref([]);
const selectedUnidadP = ref(null);
const empaques = ref([]);
const selectedEmpaque = ref(null);

onMounted(() => {
    obtenerFarmaceuticaG();
    obternerEmpaques();
    obternerPresentacionUnidad();
    obtenerAlmacenamientos();
    obtenerUnidades();
    obtenerCategorias();
    obtenerProductos();
});

const onPage = (event) => {
    lazyParams.value = event;
    //console.log(lazyParams);
    obtenerProductos();
}

// 🔍 Observa cambios en el toggle
watch(() => producto.value.alerta_caducidad, (newVal) => {
    //alert(newVal);
    if (!newVal) {
        producto.value.dias_caducidad = '';
    }
});


watch(() => producto.value.alerta_canje, (newVal) => {
    //alert(newVal);
    if (!newVal) {
        producto.value.dias_canje = '';
    }
});

const mostrarError = (mens) => {
    toast.add({ severity: 'error', summary: 'Error Message', detail: mens, life: 3000 });
};

const idTipo = computed(() => {
    const item = almacenamientos.value.find(e => e.nombre.toLowerCase() === 'medicamentos');
    return item ? item.id : null;
});

const isTipoSelected = computed(() => selectedAlmacenamiento.value === idTipo.value);

watch(selectedAlmacenamiento, (newVal) => {
    if (newVal !== idTipo.value) {
        selectedGeneral.value = null;
        selectedEspecifica.value = null;
    }
});

const obtenerProductos = async () => {
    loading.value = true;
    const respuesta = await productoService.funListar(lazyParams.value.page + 1, lazyParams.value.rows, buscar.value);
    productos.value = respuesta.data.data;
    totalRecords.value = respuesta.data.total;
    loading.value = false;
}

const cargarFarmaceuticaE = async (id) => {
    const { data } = await productoService.funListarFarmaceuticaE(id);
    famaceuticaEspecificas.value = data;
    selectedEspecifica = null;
}

const obtenerFarmaceuticaG = async () => {
    const { data } = await productoService.funListarFarmaceuticaG();
    famaceuticaGenerals.value = data;
}

const obternerEmpaques = async () => {
    const { data } = await productoService.funListarEmpaques();
    empaques.value = data;
}

const obternerPresentacionUnidad = async () => {
    const { data } = await productoService.funListarPresentacionUnidad();
    unidadesP.value = data;
}

const obtenerAlmacenamientos = async () => {
    const { data } = await productoService.funListarAlmacenamiento();
    almacenamientos.value = data;
}

const obtenerCategorias = async () => {
    const { data } = await categoriaService.funListar();
    categorias.value = data;
}

const obtenerUnidades = async () => {
    const { data } = await unidadService.funListar();
    unidades.value = data;
}

/*const fetchUser = async () => {
  //const { data } = await api.get('/me')
  const { data } = await authService.perfil();
  ability.update(data.permissions.map(p => ({ action: p, subject: 'all' })))
}*/

const editarProducto = (pro) => {
    producto.value = pro;
    selectedAlmacenamiento.value = pro.almacenamiento_tipo_id;
    selectedCategoria.value = pro.categoria_id;
    selectedUnidad.value = pro.unidad_id;
    selectedGeneral.value = pro.farmaceutica_general_id
    cargarFarmaceuticaE(pro.farmaceutica_general_id);
    selectedEspecifica.value = pro.farmaceutica_especifica_id;
    selectedEmpaque.value = pro.presentacion.empaque_presentacion_id;
    selectedUnidadP.value = pro.presentacion.presentacion_unidad_id;
    producto.value.cantidad = pro.presentacion.cantidad;
    errors.value = {};
    errorsA.value = {};
    visible.value = true;
}

const funNuevoProducto = () => {
    visible.value = true;
    errors.value = {};
    errorsA.value = {};
    producto.value = {
        cadena_frio: false,
        lote: false,
        registro_sanitario: false,
        fecha_caducidad: false,
        alerta_caducidad: false,
        alerta_canje: false,
        vacuna: false,
    };
    selectedAlmacenamiento.value = null;
    selectedCategoria.value = null;
    selectedGeneral.value = null;
    selectedEspecifica.value = null;
    selectedEmpaque.value = null;
    selectedUnidadP.value = null;
}

const funGuardar = async () => {

    try {

        producto.value.almacenamiento_tipo_id = selectedAlmacenamiento.value;
        producto.value.categoria_id = selectedCategoria.value;
        producto.value.unidad_id = selectedUnidad.value;
        producto.value.farmaceutica_general_id = selectedGeneral.value;
        producto.value.farmaceutica_especifica_id = selectedEspecifica.value;
        producto.value.empaque_presentacion_id = selectedEmpaque.value;
        producto.value.presentacion_unidad_id = selectedUnidadP.value;
        
        if (validar()) {
            if (producto.value.id) {
                const { data } = await productoService.funModificar(producto.value.id, producto.value);
                visible.value = false;
                obtenerProductos();
                Swal.fire({
                    title: "Producto Actualizado!",
                    text: "ok para continuar!",
                    icon: "success"
                });
            } else {
                const { data } = await productoService.funGuardar(producto.value);
                visible.value = false;
                //console.log(producto.value);
                obtenerProductos();
                Swal.fire({
                    title: "Producto Registrado!",
                    text: "ok para continuar!",
                    icon: "success"
                });
            }
        }
        //else {
        //   mostrarError('Faltan llenar campos');
        //errorsA.value.selectedAtencionTipo = '["El campo atencion tipo id es obligatorio."]';
        //}
    } catch (error) {
        mostrarError('Faltan llenar campos');
        errors.value = error.response?.data?.errors;
    }

}

function validar() {

    const seleccionado = almacenamientos.value.find(
        item => item.id === selectedAlmacenamiento.value
    );

    if (seleccionado?.nombre === 'Medicamentos') {
        if (selectedGeneral.value) {
            if (selectedEspecifica.value) {
                if (selectedEmpaque.value) {
                    if (producto.value.cantidad) {
                        if (selectedUnidadP.value) {
                            return true;
                        } else {
                            mostrarError('Faltan llenar campos');
                            errorsA.value.presentacion_unidad_id = '["El campo presentacion_unidad_id es obligatorio."]';
                            return false;
                        }
                    } else {
                        mostrarError('Faltan llenar campos');
                        errorsA.value.cantidad = '["El campo cantidad es obligatorio."]';
                        return false;
                    }
                } else {
                    mostrarError('Faltan llenar campos');
                    errorsA.value.empaque_presentacion_id = '["El campo empaque presentacion id es obligatorio."]';
                    return false;
                } 
            } else {
                mostrarError('Faltan llenar campos');
                errorsA.value.farmaceutica_especifica_id = '["El campo farmaceutica especifica id es obligatorio."]';
                return false;
            }
        } else {
            mostrarError('Faltan llenar campos');
            errorsA.value.farmaceutica_general_id = '["El campo farmaceutica general id es obligatorio."]';
            return false;
        }
    }
    return true;
}

function setearTipoProducto() {
    const seleccionado = almacenamientos.value.find(
        item => item.id === selectedAlmacenamiento.value
    );

    if (seleccionado?.nombre != 'Medicamentos') {
        selectedGeneral.value = null;
        selectedEspecifica.value = null;
    }
}

const confirmarEliminacionProducto = (bod) => {
    producto.value = bod;
    visibleDelete.value = true;

};

const eliminarProducto = async () => {
    const { data } = await productoService.funEliminar(producto.value.id);
    visibleDelete.value = false;
    obtenerProductos();
    Swal.fire({
        title: "Producto Eliminado!",
        text: "ok para continuar!",
        icon: "success"
    });
}
</script>