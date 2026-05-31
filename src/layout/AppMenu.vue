<script setup>
import { ref, computed } from 'vue';

import AppMenuItem from './AppMenuItem.vue';
import { ability } from '../ability';

const model = ref([
    {
        label: 'Admin',
        items: [
            { label: 'Administración', icon: 'pi pi-fw pi-home', to: '/admin' },
            { label: 'Mi Perfil', icon: 'pi pi-fw pi-user', to: '/admin/perfil' }
        ]
    },
    {
        label: 'Gestión Seguridad',
        items: [
            {
                label: 'Usuarios',
                icon: 'pi pi-fw pi-id-card',
                to: '/admin/usuario',
                //permission: 'view users'
            },
            {
                label: 'Roles',
                icon: 'pi pi-fw pi-check-square',
                to: '/admin/role',
                permission: 'view roles'
            },
            { 
                label: 'Permisos', 
                icon: 'pi pi-fw pi-mobile', 
                to: '/admin/permiso', 
                class: 'rotated-icon',
                permission: 'view users' },
            { 
                label: 'Datos Personales', 
                icon: 'pi pi-fw pi-id-card', 
                to: '/admin/persona',
                permission: 'view users' },
        ]
    },
    {
        label: 'Gestión Configuración',
        icon: 'pi pi-fw pi-briefcase',
        items: [
            {
                label: 'Bodega',
                icon: 'pi pi-fw pi-table',
                to: '/admin/bodega'
            },
            {
                label: 'Unidad de Medida',
                icon: 'pi pi-fw pi-box',
                to: '/admin/unidad'
            },
            {
                label: 'Categoría',
                icon: 'pi pi-fw pi-objects-column',
                to: '/admin/categoria'
            },
            {
                label: 'Producto',
                icon: 'pi pi-fw pi-briefcase',
                to: '/admin/producto'
            },
            {
                label: 'Lote',
                icon: 'pi pi-fw pi-ticket',
                //to: '/admin/cliente'
                items: [
                    {
                        label: 'Listado de Lote',
                        icon: 'pi pi-fw pi-calendar-clock',
                        to: '/admin/lote'
                    },
                    {
                        label: 'Nuevo Lote',
                        icon: 'pi pi-fw pi-plus-circle',
                        to: '/admin/lote/crear'
                    },
                ]
            },
            {
                label: 'Transacción',
                icon: 'pi pi-fw pi-list',
                to: '/admin/transaccion'
            },
        ]
    },
    {
        label: 'Gestión Compras',
        icon: 'pi pi-fw pi-briefcase',
        items: [
            {
                label: 'Proveedores',
                icon: 'pi pi-fw pi-id-card',
                to: '/admin/bodega'
            },
            {
                label: 'Laboratorio Fabricante',
                icon: 'pi pi-fw pi-warehouse',
                to: '/admin/unidad'
            },
            ]
    },
    {
        label: 'Estadistica',
        icon: 'pi pi-fw pi-briefcase',
        items: [
            {
                label: 'Paciente',
                icon: 'pi pi-fw pi-user',
                to: '/admin/paciente'
            },
            /*{
                label: 'Citas Médicas',
                icon: 'pi pi-fw pi-box',
                to: '/admin/cita'
            },*/
            {
                label: 'Citas Médicas',
                icon: 'pi pi-fw pi-window-maximize',
                items: [
                    {
                        label: 'Citas Agendadas',
                        icon: 'pi pi-fw pi-calendar-clock',
                        to: '/admin/cita'
                    },
                    {
                        label: 'Nueva Cita',
                        icon: 'pi pi-fw pi-plus-circle',
                        to: '/admin/cita/crear'
                    },
                ]
            },
        ]
    },
    {
        label: 'Enfermería',
        icon: 'pi pi-fw pi-briefcase',
        items: [
            {
                label: 'Preparación Consulta Externa',
                icon: 'pi pi-fw pi-table',
                to: '/enfermeria/preparacion/consulta'
            },
            {
                label: 'Preparación Emergencia',
                icon: 'pi pi-fw pi-box',
                to: '/enfermeria/preparacion/emergencia'
            },
            {
                label: 'Reporte',
                icon: 'pi pi-fw pi-users',
                to: '/admin/cliente'
            },
        ]
    },
    {
        label: 'MÉDICO',
        icon: 'pi pi-fw pi-briefcase',
        items: [
            {
                label: 'Atención Consulta Externa',
                icon: 'pi pi-fw pi-table',
                to: '/medico/atencion/consulta'
            },
            {
                label: 'Atención Emergencia',
                icon: 'pi pi-fw pi-box',
                to: '/medico/atencion/emergencia'
            },
            {
                label: 'Reporte',
                icon: 'pi pi-fw pi-users',
                to: '/admin/cliente'
            },
        ]
    },
    {
        label: 'Hierarchy',
        items: [
            {
                label: 'Submenu 1',
                icon: 'pi pi-fw pi-bookmark',
                items: [
                    {
                        label: 'Submenu 1.1',
                        icon: 'pi pi-fw pi-bookmark',
                        items: [
                            { label: 'Submenu 1.1.1', icon: 'pi pi-fw pi-bookmark' },
                            { label: 'Submenu 1.1.2', icon: 'pi pi-fw pi-bookmark' },
                            { label: 'Submenu 1.1.3', icon: 'pi pi-fw pi-bookmark' }
                        ]
                    },
                    {
                        label: 'Submenu 1.2',
                        icon: 'pi pi-fw pi-bookmark',
                        items: [{ label: 'Submenu 1.2.1', icon: 'pi pi-fw pi-bookmark' }]
                    }
                ]
            },
            {
                label: 'Submenu 2',
                icon: 'pi pi-fw pi-bookmark',
                items: [
                    {
                        label: 'Submenu 2.1',
                        icon: 'pi pi-fw pi-bookmark',
                        items: [
                            { label: 'Submenu 2.1.1', icon: 'pi pi-fw pi-bookmark' },
                            { label: 'Submenu 2.1.2', icon: 'pi pi-fw pi-bookmark' }
                        ]
                    },
                    {
                        label: 'Submenu 2.2',
                        icon: 'pi pi-fw pi-bookmark',
                        items: [{ label: 'Submenu 2.2.1', icon: 'pi pi-fw pi-bookmark' }]
                    }
                ]
            }
        ]
    },
]);

// 📌 Función recursiva para filtrar por permisos
function filterMenu(items) {
    return items
        .map(item => {
            // Si el item no tiene permiso o sí lo tiene y CASL lo permite
            if (!item.permission || ability.can(item.permission, 'all')) {
                return {
                    ...item,
                    items: item.items ? filterMenu(item.items) : null
                }
            }
            return null
        })
        .filter(item => item !== null && (item.items === null || item.items.length > 0))
}

// 📌 Computed que genera el menú final
const menuItems = computed(() => filterMenu(model.value))
</script>

<template>
    <!--<ul class="layout-menu">
        <template v-for="(item, i) in model" :key="item">
            <app-menu-item v-if="!item.separator" :item="item" :index="i"></app-menu-item>
            <li v-if="item.separator" class="menu-separator"></li>
        </template>
    </ul>-->
    <div class="layout-menu">
        <template v-for="(item, i) in menuItems" :key="i">
            <AppMenuItem :item="item" :index="i" />
        </template>
    </div>
</template>

<style lang="scss" scoped></style>
