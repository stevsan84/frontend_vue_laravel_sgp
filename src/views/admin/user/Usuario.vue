<template>
    <div class="card">
        <ProgressSpinner style="width: 50px; height: 50px" strokeWidth="8" fill="transparent" animationDuration=".5s"
            aria-label="Custom ProgressSpinner" v-if="cargando" />
        <h6>Usuarios</h6>

        <Button label="Nuevo" @click="funNuevoUser()" />

        <DataTable :value="users" responsiveLayout="stack" breakpoint="960px" stripedRows class="w-full">
            <Column field="id" header="Id"></Column>
            <Column field="name" header="Nombre"></Column>
            <Column field="email" header="Email"></Column>
            <Column header="Rol">
                <template #body="{ data }">
                    {{ data.roles[0]?.name ?? 'Sin rol' }}
                </template>
            </Column>
            <Column :exportable="false" style="min-width: 12rem" header="Acción">
                <template #body="slotProps">
                    <Button icon="pi pi-pencil" outlined rounded class="mr-2" @click="editarUser(slotProps.data)" />
                    <Button icon="pi pi-lock" outlined rounded severity="danger"
                        @click="confirmarEliminacionUser(slotProps.data)" />
                </template>
            </Column>
        </DataTable>
        
        <Dialog v-model:visible="visible" modal header="Usuario" :style="{ width: '25vw' }" :breakpoints="{ '960px': '75vw', '640px': '90vw' }">
            <span class="text-surface-500 dark:text-surface-400 block mb-8">Información de Usuario</span>
            <div class="flex flex-col gap-2 mb-4">
                <label for="username" class="font-semibold w-24">Nombre</label>
                <InputText id="name" type="text" class="flex-auto" autocomplete="off" v-model="user.name" placeholder="Nombre"/>
                <Message v-if="errors.name" severity="error" size="small" variant="simple">{{ errors.name }}</Message>
            </div>
            <div class="flex flex-col gap-2 mb-4">
                <label for="email" class="font-semibold w-24">Email</label>
                <InputText id="email" type="email" class="flex-auto" autocomplete="off" v-model="user.email" placeholder="Email" />
                <Message v-if="errors.email" severity="error" size="small" variant="simple">{{ errors.email }}</Message>

            </div>
            <div class="flex flex-col gap-2 mb-4">
                <label for="email" class="font-semibold w-24">Rol</label>
                <Select v-model="selectedRole" :options="roles" optionLabel="name" optionValue="name" placeholder="Seleccione Rol"
                    class="flex-auto" />
                <Message v-if="errors.role" severity="error" size="small" variant="simple">{{ errors.role }}</Message>

            </div>
            <div class="flex flex-col gap-2 mb-4">
                <label for="pass" class="font-semibold w-24">Contraseña</label>
                <InputText id="pass" type="password" class="flex-auto" autocomplete="off" v-model="user.password" placeholder="Contraseña"/>
                <Message v-if="errors.password" severity="error" size="small" variant="simple">{{ errors.password }}
                </Message>
            </div>
            <div class="flex justify-end gap-2">
                <Button type="button" label="Cancelar" severity="secondary" @click="visible = false"></Button>
                <Button type="button" label="Guardar" @click="funGuardar()"></Button>
            </div>
        </Dialog>

        <Dialog v-model:visible="visibleDelete" modal header="Eliminar Usuario" :style="{ width: '25rem' }">
            <span class="text-surface-500 dark:text-surface-400 block mb-8">Esta seguro de eliminar el Usuario?</span>

            <div class="flex justify-end gap-2">
                <Button type="button" label="Cancelar" severity="secondary" @click="visibleDelete = false"></Button>
                <Button type="button" label="Eliminar" @click="eliminarUser()"></Button>
            </div>
        </Dialog>
    </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { ref } from 'vue';
//import categoriaService from '../../../../services/categoria.service';
import userService from '@/services/user.service';
import roleService from '@/services/role.service';
import Swal from 'sweetalert2';
import Select from 'primevue/select';
import { value } from '@primeuix/themes/aura/knob';


const users = ref([]);
const cargando = ref(false);
const user = ref({});
const visible = ref(false);
const visibleDelete = ref(false);
const errors = ref({});
const roles = ref([]);
const role = ref({});
const selectedRole = ref(null);

onMounted(() => {
    //getCategorias();
    obtenerRoles();
    obtenerUsers();
});

const obtenerUsers = async () => {
    cargando.value = true;
    const { data } = await userService.funListar();
    users.value = data;
    cargando.value = false;
}

const obtenerRoles = async () => {
    //cargando.value = true;
    const { data } = await roleService.funListar();
    roles.value = data;
    //cargando.value = false;
}

const editarUser = (use) => {
    user.value = use;
    //alert(use.roles[0]?.name)
    selectedRole.value = use.roles[0]?.name ?? null;
    errors.value = {};
    visible.value = true;
}

const funNuevoUser = () => {
    visible.value = true;
    errors.value = {};
    user.value = {};
    selectedRole.value = null;
}

const funGuardar = async () => {

    try {
        if (user.value.id) {
            user.value.role = selectedRole.value;
            //alert(user.value.role);
            const { data } = await userService.funModificar(user.value.id, user.value);
            visible.value = false;
            obtenerUsers();
            Swal.fire({
                title: "Usuario Actualizado!",
                text: "ok para continuar!",
                icon: "success"
            });
        } else {
            user.value.role = selectedRole.value;
            //alert(user.value.role);
            const { data } = await userService.funGuardar(user.value);
            visible.value = false;
            obtenerUsers();
            Swal.fire({
                title: "Usuario Registrado!",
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
        errors.value = error.response?.data?.errors;
    }

}

const confirmarEliminacionUser = (use) => {
    user.value = use;
    visibleDelete.value = true;
    /*categoria.value = cat;
    //deleteProductDialog.value = true;

    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {
        if (result.isConfirmed) {
            Swal.fire({
                title: "Deleted!",
                text: "Your file has been deleted.",
                icon: "success"
            });
        }
    });*/

};

const eliminarUser = async () => {
    const { data } = await userService.funEliminar(user.value.id);
    visibleDelete.value = false;
    obtenerUsers();
    Swal.fire({
        title: "Usuario Eliminada!",
        text: "ok para continuar!",
        icon: "success"
    });
}
</script>