<template>
    <div class="card">
        <ProgressSpinner style="width: 50px; height: 50px" strokeWidth="8" fill="transparent" animationDuration=".5s"
            aria-label="Custom ProgressSpinner" v-if="cargando" />
        <h6>Roles</h6>

        <Button v-if="$can('create role','all')" label="Nuevo" @click="funNuevoRole()" />

        <DataTable :value="roles" responsiveLayout="stack" breakpoint="960px" stripedRows class="w-full">
            <Column field="id" header="Id"></Column>
            <Column field="name" header="Nombre"></Column>
            <Column :exportable="false" style="min-width: 12rem" header="Acción">
                <template #body="slotProps">
                    <Button v-if="$can('edit role','all')" icon="pi pi-pencil" outlined rounded class="mr-2"
                        @click="editarRole(slotProps.data)"/>
                    <Button v-if="$can('delete role','all')" icon="pi pi-lock" outlined rounded severity="danger"
                        @click="confirmarEliminacionRole(slotProps.data)" />
                </template>
            </Column>
        </DataTable>

        <Dialog v-model:visible="visible" modal header="Role" :style="{ width: '25vw' }" :breakpoints="{ '960px': '75vw', '640px': '90vw' }">
            <span class="text-surface-500 dark:text-surface-400 block mb-8">Información de Rol</span>
            <div class="flex items-center gap-4 mb-4">
                <label for="name" class="font-semibold w-24">Nombre</label>
                <InputText id="name" class="flex-auto" autocomplete="off" v-model="role.name" placeholder="Nombre"/>
            </div>
            <div class="flex justify-end gap-2">
                <Button type="button" label="Cancelar" severity="secondary" @click="visible = false"></Button>
                <Button type="button" label="Guardar" @click="funGuardar()"></Button>
            </div>
        </Dialog>

        <Dialog v-model:visible="visibleDelete" modal header="Eliminar Rol" :style="{ width: '25vw' }" :breakpoints="{ '960px': '75vw', '640px': '90vw' }">
            <span class="text-surface-500 dark:text-surface-400 block mb-8">Esta seguro de eliminar el Rol?</span>

            <div class="flex justify-end gap-2">
                <Button type="button" label="Cancelar" severity="secondary" @click="visibleDelete = false"></Button>
                <Button type="button" label="Eliminar" @click="eliminarRole()"></Button>
            </div>
        </Dialog>
    </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { ref } from 'vue';
//import categoriaService from '../../../../services/categoria.service';
import roleService from '@/services/role.service';
import Swal from 'sweetalert2';
import { ability } from '../../../ability';
import authService from '../../../services/auth.service';

const roles = ref([]);
const cargando = ref(false);
const role = ref({});
const visible = ref(false);
const visibleDelete = ref(false);

onMounted(() => {
    //getCategorias();
    //fetchUser();
    obtenerRoles();
});

const obtenerRoles = async () => {
    cargando.value = true;
    const { data } = await roleService.funListar();
    roles.value = data;
    cargando.value = false;
}

/*const fetchUser = async () => {
  //const { data } = await api.get('/me')
  const { data } = await authService.perfil();
  ability.update(data.permissions.map(p => ({ action: p, subject: 'all' })))
}*/

const editarRole = (rol) => {
    role.value = rol;
    visible.value = true;
}

const funNuevoRole = () => {
    visible.value = true;
    role.value = {};
}

const funGuardar = async () => {

    try {
        if (role.value.id) {
            const { data } = await roleService.funModificar(role.value.id, role.value);
            visible.value = false;
            obtenerRoles();
            Swal.fire({
                title: "Rol Actualizado!",
                text: "ok para continuar!",
                icon: "success"
            });
        } else {
            const { data } = await roleService.funGuardar(role.value);
            visible.value = false;
            obtenerRoles();
            Swal.fire({
                title: "Rol Registrado!",
                text: "ok para continuar!",
                icon: "success"
            });
        }
    } catch (error) {
        Swal.fire({
            title: "Problema al registrar!",
            text: "ok para continuar!",
            icon: "warn"
        });
    }

}

const confirmarEliminacionRole = (rol) => {
    role.value = rol;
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

const eliminarRole = async () => {
    const { data } = await roleService.funEliminar(role.value.id);
    visibleDelete.value = false;
    obtenerRoles();
    Swal.fire({
        title: "Usuario Eliminada!",
        text: "ok para continuar!",
        icon: "success"
    });
}
</script>