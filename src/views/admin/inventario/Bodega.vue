<template>
    <div class="card">
        <Toast />
        <ProgressSpinner style="width: 50px; height: 50px" strokeWidth="8" fill="transparent" animationDuration=".5s"
            aria-label="Custom ProgressSpinner" v-if="cargando" />
        <h6>Bodegas</h6>

        <Button label="Nuevo" @click="funNuevaBodega()" />

        <DataTable :value="bodegas" responsiveLayout="stack" breakpoint="960px" stripedRows class="w-full">
            <Column field="id" header="Id"></Column>
            <Column field="nombre" header="Nombre"></Column>
            <Column field="almacenamiento_tipo.nombre" header="Tipo de Almacenamiento"></Column>
            <Column field="bodega_tipo.nombre" header="Tipo de Bodega"></Column>
            <Column :exportable="false" style="min-width: 12rem" header="Acción">
                <template #body="slotProps">
                    <Button icon="pi pi-pencil" outlined rounded class="mr-2" @click="editarBodega(slotProps.data)" />
                    <Button icon="pi pi-lock" outlined rounded class="mr-2" severity="danger"
                        @click="confirmarEliminacionBodega(slotProps.data)" />
                    <Button icon="pi pi-cog" outlined rounded severity="info"
                        @click="configurarBodega(slotProps.data)" />
                </template>
            </Column>
        </DataTable>

        <Dialog v-model:visible="visible" modal header="Bodega" :style="{ width: '25vw' }"
            :breakpoints="{ '960px': '75vw', '640px': '90vw' }">
            <span class="text-surface-500 dark:text-surface-400 block mb-8">Información de la Bodega</span>
            <div class="flex flex-col gap-4 mb-4">
                <label for="nombre" class="font-semibold w-24">Nombre</label>
                <InputText id="nombre" class="flex-auto" autocomplete="off" v-model="bodega.nombre"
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
                <label for="email" class="font-semibold">Tipo Bodega</label>
                <Select v-model="selectedTipo" :options="tipos" optionLabel="nombre" optionValue="id"
                    placeholder="Seleccione Tipo Bodega" class="flex-auto" />
                <Message v-if="errors.bodega_tipo_id" severity="error" size="small" variant="simple">{{
                    errors.bodega_tipo_id }}
                </Message>

            </div>

            <div class="flex flex-col gap-4 mb-4">
                <label for="email" class="font-semibold">Grupo</label>
                <Select v-model="selectedGrupo" :options="grupos" optionLabel="nombre" optionValue="id"
                    placeholder="Seleccione Grupo Bodega" class="flex-auto" />
                <Message v-if="errors.bodega_grupo_id" severity="error" size="small" variant="simple">{{
                    errors.bodega_grupo_id }}
                </Message>

            </div>

            <div class="flex flex-col gap-4 mb-4">
                <label for="vacuna" class="font-semibold">Recibe Vacunas para aplicar</label>
                <ToggleSwitch v-model="bodega.vacuna" id="lote" />
            </div>

            <div class="flex flex-col gap-4 mb-4">
                <label for="observacion" class="w-24 font-semibold">Observación</label>
                <Textarea id="observacion" v-model="bodega.observacion" class="w-full" rows="2" autoResize
                    placeholder="Observacion" />
            </div>

            <div class="flex justify-end gap-2">
                <Button type="button" label="Cancelar" severity="secondary" @click="visible = false"></Button>
                <Button type="button" label="Guardar" @click="funGuardar()"></Button>
            </div>
        </Dialog>

        <Dialog v-model:visible="visibleConfig" modal header="Asociar Usuario - Bodega" :style="{ width: '80vw' }"
            :breakpoints="{ '960px': '75vw', '640px': '90vw' }">
            <span class="text-surface-500 dark:text-surface-400 block mb-2">{{ bodega.nombre }}</span>

            <Fieldset legend="Datos">
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-2 mb-2">
                    <div class="flex flex-col gap-2 sm:col-span-2 lg:col-span-2">
                        <label for="user" class="font-semibold">Usuario</label>
                        <AutoComplete v-model="selectedUser" :suggestions="filteredUsers" optionLabel="name"
                            optionValue="id" placeholder="Buscar Usuario..." @complete="searchUser"
                            @item-select="transaccionesPermitidas()" forceSelection showClear fluid dropdown
                            class="w-auto" />
                        <!--:completeMethod="(e) => buscarFabricantesDebounce(e.query)"-->
                    </div>
                </div>
                <!--<p>Seleccionado: {{ selectedUser?.name }}</p>-->
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 mb-2">
                    <div class="flex flex-col gap-2 sm:col-span-2 lg:col-span-4">
                        <label for="transacciones" class="font-semibold">Transacciones</label>
                        <AutoComplete v-model="selectedTransacciones" :suggestions="transacciones"
                            :optionLabel="formatLabel" optionValue="id" placeholder="Buscar Transacciones..."
                            @complete="searchTransacciones" class="w-auto" forceSelection multiple fluid dropdown />
                        <!--:completeMethod="(e) => buscarFabricantesDebounce(e.query)"-->
                    </div>
                </div>
                <!--<p>Seleccionado: {{ selectedTransacciones }}</p>-->

                <div class="flex gap-2 mt-4">
                    <Button type="button" label="Agregar" @click="guardarAsociacion()"></Button>
                </div>
            </Fieldset>
            <br>

            <TreeTable v-if="nodes.length" :value="nodes">
                <Column expander />

                <!-- Columna 1: Usuario (padre) / Nombre (hijo) -->
                <Column header="Usuario / Nombre">
                    <template #body="{ node }">

                        <!-- PADRE -->
                        <span v-if="node.data.esPadre" class="font-bold text-blue-600">
                            👤 {{ node.data.nombre }}
                        </span>

                        <!-- HIJO -->
                        <span v-else class="text-gray-800">
                            🔄 {{ node.data.nombre }}
                        </span>

                    </template>
                </Column>

                <!-- Columna 2: Acciones (solo para padre) / Tipo (solo para hijos) -->
                <Column header="Acciones / Tipo">
                    <template #body="{ node }">

                        <!-- PADRE: botón eliminar -->
                        <div v-if="node.data.esPadre">
                            <Button icon="pi pi-trash" class="p-button-danger p-button-sm"
                                @click="eliminarUsuario(node)" />
                        </div>

                        <!-- HIJO: mostrar tipo -->
                        <span v-else class="text-green-700">
                            {{ node.data.tipo }}
                        </span>

                    </template>
                </Column>

            </TreeTable>

        </Dialog>

        <Dialog v-model:visible="visibleDelete" modal header="Eliminar Bodega" :style="{ width: '25vw' }"
            :breakpoints="{ '960px': '75vw', '640px': '90vw' }">
            <span class="text-surface-500 dark:text-surface-400 block mb-8">Esta seguro de eliminar la Bodega?</span>

            <div class="flex justify-end gap-2">
                <Button type="button" label="Cancelar" severity="secondary" @click="visibleDelete = false"></Button>
                <Button type="button" label="Eliminar" @click="eliminarBodega()"></Button>
            </div>
        </Dialog>
    </div>
</template>

<script setup>
import { onMounted, watch } from 'vue';
import { ref } from 'vue';
//import categoriaService from '../../../../services/categoria.service';
import bodegaService from '@/services/bodega.service';
import Swal from 'sweetalert2';
import { useToast } from "primevue/usetoast";
import Toast from 'primevue/toast';
import userService from '@/services/user.service';
import transaccionService from '../../../services/transaccion.service';
import TreeTable from 'primevue/treetable'
import Column from 'primevue/column'
//import AutoComplete from 'primevue/autocomplete';

const toast = useToast();
const bodegas = ref([]);
const cargando = ref(false);
const bodega = ref({});
const visible = ref(false);
const visibleDelete = ref(false);
const visibleConfig = ref(false);
const almacenamientos = ref([]);
const selectedAlmacenamiento = ref({});
const tipos = ref([]);
const selectedTipo = ref({});
const grupos = ref([]);
const selectedGrupo = ref({});
const errors = ref({});
const users = ref([]);
const selectedUser = ref({});
const transacciones = ref([]);
const selectedTransacciones = ref({});
const filteredUsers = ref([]);
const filteredTransacciones = ref([]);
const nodes = ref([]);

onMounted(() => {
    //getCategorias();
    //fetchUser();
    obtenerAlmacenamientos();
    obtenerTipos();
    obtenerGrupos();
    obtenerBodegas();
});

const mostrarError = (mens) => {
    toast.add({ severity: 'error', summary: 'Error Message', detail: mens, life: 3000 });
};

const mostrarSuccess = (mens) => {
    toast.add({ severity: 'success', summary: 'Success Message', detail: mens, life: 3000 });
};


watch(selectedUser, (newVal) => {
    //alert(newVal);
    if (newVal === null) {
        selectedTransacciones.value = null;
    }
});

function eliminarUsuario(node) {
    alert("Eliminar: " + node.data.nombre)
}

const obtenerBodegas = async () => {
    cargando.value = true;
    const { data } = await bodegaService.funListar();
    bodegas.value = data;
    cargando.value = false;
}

const obtenerAlmacenamientos = async () => {
    const { data } = await bodegaService.funListarAlmacenamiento();
    almacenamientos.value = data;
}

const obtenerGrupos = async () => {
    const { data } = await bodegaService.funListarGrupos();
    grupos.value = data;
}

const obtenerTipos = async () => {
    const { data } = await bodegaService.funListarTipos();
    tipos.value = data;
}

const transaccionesPermitidas = async () => {
    //alert ("Hola");
    const { data } = await bodegaService.funListarTransaccionesPermitidas(selectedUser.value.id, bodega.value.id);
    selectedTransacciones.value = data;
}

const obtenerUsers = async () => {
    //cargando.value = true;
    const { data } = await userService.funListar();
    users.value = data;
    //cargando.value = false;
}

const usuariosTransacciones = async () => {
    //alert ("Hola");
    const { data } = await bodegaService.funListarUsuariosTransacciones(bodega.value.id);
    nodes.value = data;
}

const searchUser = (event) => {
    const query = event.query.toLowerCase()

    // Filtrar de la lista de usuarios cargados
    filteredUsers.value = users.value.filter(u =>
        u.name.toLowerCase().includes(query)
    )
}

const obtenerTransacciones = async () => {
    //cargando.value = true;
    const { data } = await transaccionService.funListar();
    transacciones.value = data;
    //cargando.value = false;
}

const searchTransacciones = (event) => {
    const query = event.query.toLowerCase()

    // Filtrar de la lista de usuarios cargados
    filteredTransacciones.value = transacciones.value.filter(u =>
        u.name.toLowerCase().includes(query)
    )
}

/*let timeout = null;
const buscarUsers = async (event) => {

    // event.query contiene lo que el usuario escribe
    if (timeout) clearTimeout(timeout);

    timeout = setTimeout(async () => {
        if (!event.query) {
            users.value = [];
            return;
        }

        try {
            const { data } = await userService.funBuscar(event.query);
            users.value = data;
        } catch (error) {
            console.error("Error buscando usuarios", error);
        }
    }, 500); // espera 300ms tras dejar de escribir

}

const buscarTransacciones = async (event) => {

    // event.query contiene lo que el usuario escribe
    if (timeout) clearTimeout(timeout);

    timeout = setTimeout(async () => {
        if (!event.query) {
            transacciones.value = [];
            return;
        }

        try {
            const { data } = await transaccionService.funBuscar(event.query);
            transacciones.value = data;
        } catch (error) {
            console.error("Error buscando transacciones", error);
        }
    }, 500); // espera 300ms tras dejar de escribir

}*/

// Función que formatea el texto mostrado en AutoComplete
const formatLabel = (item) => {
    if (!item) return ''
    return `${item.nombre} - ${item.tipo_transaccion?.nombre}`
}



/*const fetchUser = async () => {
  //const { data } = await api.get('/me')
  const { data } = await authService.perfil();
  ability.update(data.permissions.map(p => ({ action: p, subject: 'all' })))
}*/
const configurarBodega = (bod) => {
    bodega.value = bod;
    obtenerUsers();
    obtenerTransacciones();
    //users.value = {};
    //transacciones.value = {};
    selectedUser.value = null;
    selectedTransacciones.value = null;
    errors.value = {};
    usuariosTransacciones();
    visibleConfig.value = true;
}

const editarBodega = (bod) => {
    bodega.value = bod;
    selectedAlmacenamiento.value = bod.almacenamiento_tipo_id;
    selectedTipo.value = bod.bodega_tipo_id;
    selectedGrupo.value = bod.bodega_grupo_id;
    errors.value = {};
    visible.value = true;
}

const funNuevaBodega = () => {
    visible.value = true;
    errors.value = {};
    bodega.value = {
        vacuna: false,
    };
    selectedAlmacenamiento.value = null;
    selectedTipo.value = null;
    selectedGrupo.value = null;
}

const funGuardar = async () => {

    try {

        bodega.value.almacenamiento_tipo_id = selectedAlmacenamiento.value;
        bodega.value.bodega_tipo_id = selectedTipo.value;
        bodega.value.bodega_grupo_id = selectedGrupo.value;

        if (bodega.value.id) {
            const { data } = await bodegaService.funModificar(bodega.value.id, bodega.value);
            visible.value = false;
            obtenerBodegas();
            Swal.fire({
                title: "Bodega Actualizada!",
                text: "ok para continuar!",
                icon: "success"
            });
        } else {
            const { data } = await bodegaService.funGuardar(bodega.value);
            visible.value = false;
            obtenerBodegas();
            Swal.fire({
                title: "Bodega Registrado!",
                text: "ok para continuar!",
                icon: "success"
            });
        }
    } catch (error) {
        mostrarError('Faltan llenar campos');
        errors.value = error.response?.data?.errors;
    }

}

const guardarAsociacion = async () => {

    try {
        let datos = {
            user_id: selectedUser.value.id,
            bodega_id: bodega.value.id,
            transacciones: selectedTransacciones.value
        }

        const { data } = await bodegaService.funGuardarAsociacion(datos);
        funlimpiarAsociacion();
        usuariosTransacciones();
        mostrarSuccess('Transacciones Registradas');
        //toast.add({ severity: 'success', summary: 'Transacciones Registradas', detail: mens, life: 3000 });
        //visibleConfig.value = false;
        //obtenerBodegas();
        /*Swal.fire({
            title: "Permisos Registrados!",
            text: "ok para continuar!",
            icon: "success"
        });*/
    }
    catch (error) {
        mostrarError('Faltan llenar campos');
        errors.value = error.response?.data?.errors;
    }
}

const funlimpiarAsociacion = () => {
    //obtenerUsers();
    //obtenerTransacciones();
    selectedUser.value = null;
    selectedTransacciones.value = null;
    errors.value = {};
}

const confirmarEliminacionBodega = (bod) => {
    bodega.value = bod;
    visibleDelete.value = true;

};

const eliminarBodega = async () => {
    const { data } = await bodegaService.funEliminar(bodega.value.id);
    visibleDelete.value = false;
    obtenerBodegas();
    Swal.fire({
        title: "Bodega Eliminada!",
        text: "ok para continuar!",
        icon: "success"
    });
}
</script>