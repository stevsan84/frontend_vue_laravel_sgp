import { createWebHashHistory, createRouter, createWebHistory } from 'vue-router'

import Inicio from "./../views/web/Inicio.vue";
import LayoutSitio from '../components/layousitio/LayoutSitio.vue';
import Login from "../views/auth/Login.vue"
import Api from '../services/api.service';
import AppLayout from '@/layout/AppLayout.vue';
import Perfil from '../views/admin/perfil/Perfil.vue';
import Usuario from '../views/admin/user/Usuario.vue';
import Role from '../views/admin/role/Role.vue';
import Persona from '../views/admin/persona/Persona.vue';
import Paciente from '../views/admin/admision/paciente/Paciente.vue';
import Cita from '../views/admin/admision/cita/Cita.vue';
import CrearCita from '../views/admin/admision/cita/CrearCita.vue';
import PreparacionEmergencia from '../views/admin/enfermeria/preparacion/Emergencia.vue';
import PreparacionConsulta from '../views/admin/enfermeria/preparacion/Consulta.vue';
import AtencionConsulta from '../views/admin/medico/atencion/Consulta.vue';
import AtencionEmergencia from '../views/admin/medico/atencion/Emergencia.vue';
import Bodega from '../views/admin/inventario/Bodega.vue';
import Unidad from '../views/admin/inventario/Unidad.vue';
import Categoria from '../views/admin/inventario/Categoria.vue';
import Producto from '../views/admin/inventario/Producto.vue';
import Lote from '../views/admin/inventario/lote/Lote.vue';
import CrearLote from '../views/admin/inventario/lote/CrearLote.vue';
import Transaccion from '../views/admin/inventario/Transaccion.vue';

//import Paciente from '../views/admin/admision/cita/Cita.vue';

const routes = [
    {
        /*path: "/",
        name: "root",
        //component: LayoutSitio,
        children: [
            //{ path: "/", component: Inicio },
            {
                path: "/auth/login",
                component: Login,
                name: "Login",
                meta: { redirectIfAuth: true }
            },
        ]*/
        /*path: "/auth/login",
        component: Login,
        name: "Login",
        meta: { redirectIfAuth: true }*/
        path: "/",
        name: "root",
        beforeEnter: async (to, from, next) => {
            const token = localStorage.getItem("access_token");

            if (!token) {
                return next({ name: "Login" });
            }

            try {
                const api = Api();
                await api.get("/v1/auth/profile");
                return next({ name: "MiPerfil" });
            } catch (err) {
                localStorage.removeItem("access_token");
                return next({ name: "Login" });
            }
        }
    },
    {
        path: "/auth/login",
        component: Login,
        name: "Login",
        meta: { redirectIfAuth: true }
    },
{
    path: "/admin",
        component: AppLayout,
            children: [
                {
                    path: "perfil",
                    component: Perfil,
                    name: "MiPerfil",
                    meta: { requireAuth: true }
                },
                {
                    path: "usuario",
                    component: Usuario,
                    name: "Usuario",
                    meta: { requireAuth: true }
                },
                {
                    path: "role",
                    component: Role,
                    name: "Role",
                    meta: { requireAuth: true }
                },
                {
                    path: "persona",
                    component: Persona,
                    name: "Persona",
                    meta: { requireAuth: true }
                },
                {
                    path: "bodega",
                    component: Bodega,
                    name: "Bodega",
                    meta: { requireAuth: true }
                },
                {
                    path: "unidad",
                    component: Unidad,
                    name: "Unidad",
                    meta: { requireAuth: true }
                },
                {
                    path: "categoria",
                    component: Categoria,
                    name: "Categoria",
                    meta: { requireAuth: true }
                },
                {
                    path: "producto",
                    component: Producto,
                    name: "Producto",
                    meta: { requireAuth: true }
                },
                {
                    path: "lote",
                    component: Lote,
                    name: "Lote",
                    meta: { requireAuth: true }
                },
                {
                    path: "lote/crear",
                    component: CrearLote,
                    name: "CrearLote",
                    meta: { requireAuth: true }
                },
                {
                    path: "transaccion",
                    component: Transaccion,
                    name: "Transaccion",
                    meta: { requireAuth: true }
                },
                {
                    path: "paciente",
                    component: Paciente,
                    name: "Paciente",
                    meta: { requireAuth: true }
                },
                {
                    path: "cita",
                    component: Cita,
                    name: "Cita",
                    meta: { requireAuth: true }
                },
                {
                    path: "cita/crear",
                    component: CrearCita,
                    name: "CrearCita",
                    meta: { requireAuth: true }
                },
                {
                    path: "/enfermeria/preparacion/consulta",
                    component: PreparacionConsulta,
                    name: "PreparacionConsulta",
                    meta: { requireAuth: true }
                },
                {
                    path: "/enfermeria/preparacion/emergencia",
                    component: PreparacionEmergencia,
                    name: "PreparacionEmergencia",
                    meta: { requireAuth: true }
                },
                {
                    path: "/medico/atencion/consulta",
                    component: AtencionConsulta,
                    name: "AtencionConsulta",
                    meta: { requireAuth: true }
                },
                {
                    path: "/medico/atencion/emergencia",
                    component: AtencionEmergencia,
                    name: "AtencionEmergencia",
                    meta: { requireAuth: true }
                },
                /*{
                    path: "admision",
                    component: Admision,
                    meta: { requireAuth: true },
                    children: [
                        {
                            path: "paciente",
                            component: Paciente,
                            name: "Paciente",
                            meta: { requireAuth: true }
                        },
                        {
                            path: "cita",
                            component: Cita,
                            name: "Cita",
                            meta: { requireAuth: true }
                        }
                    ]
                },*/
            ]
},

]

const router = createRouter({
    history: createWebHistory(),
    routes,  //routes : routes,
})

// Guards
router.beforeEach((to, from, next) => {
    const token = localStorage.getItem("access_token");
    if (to.meta.requireAuth) {
        if (!token) {
            return next({ name: "Login" });
        }
        return next();
    }

    if (to.meta.redirectIfAuth && token) {
        return next({ name: "MiPerfil" });
    }
    return next();
})

export default router;