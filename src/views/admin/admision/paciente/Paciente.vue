<template>
    <div class="card">
        <Toast />
        <!--<ProgressSpinner style="width: 50px; height: 50px" strokeWidth="8" fill="transparent" animationDuration=".5s"
            aria-label="Custom ProgressSpinner" v-if="cargando" />-->
        <h6>Pacientes</h6>

        <Toolbar class="mb-6">
            <template #start>
                <Button label="Nuevo" icon="pi pi-plus" class="mr-2" @click="funNuevoUser()" />
            </template>

            <template #end>
                <FileUpload mode="basic" accept="image/*" :maxFileSize="1000000" label="Importar" customUpload
                    chooseLabel="Importar" class="mr-2" auto :chooseButtonProps="{ severity: 'secondary' }" />
                <Button label="Exportar" class="mr-2" icon="pi pi-upload" severity="secondary" @click="exportCSV($event)" />
            </template>
        </Toolbar>

        <DataTable ref="dt" :value="pacientes" responsiveLayout="stack" breakpoint="960px" stripedRows class="w-full"
            lazy :loading="loading" :totalRecords="totalRecords" @page="onPage($event)" dataKey="id" :paginator="true"
            :rows="5"
            paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
            :rowsPerPageOptions="[5, 10, 25]"
            currentPageReportTemplate="Mostrando {first} al {last} de {totalRecords} pacientes">
            <template #header>
                <div class="flex flex-wrap gap-2 items-center justify-between">
                    <h4 class="m-0">Gestionar Pacientes</h4>
                    <IconField>
                        <InputIcon>
                            <i class="pi pi-search" />
                        </InputIcon>
                        <InputText v-model="buscar"  placeholder="Buscar..."
                            @keyup.enter="obtenerPacientes()" /> <!--@input="toUpperCase()"-->
                    </IconField>
                </div>
            </template>
            <Column field="id" header="Id"></Column>
            <Column header="Identificación">
                <template #body="slotProps">
                    {{ slotProps.data.identificacion_tipo?.nombre }}
                </template>
            </Column>
            <Column field="identificacion_code" header="Número"></Column>
            <Column header="Apellidos y Nombres">
                <template #body="slotProps">
                    {{ slotProps.data.apellido_primero }} {{ slotProps.data.apellido_segundo }} {{
                        slotProps.data.nombre_primero }} {{ slotProps.data.nombre_segundo }}
                </template>
            </Column>
            <Column field="sexo" header="Sexo"></Column>
            <Column field="fecha_nacimiento" header="Fecha_Nacimiento"></Column>
            <Column :exportable="false" style="min-width: 12rem" header="Acción">
                <template #body="slotProps">
                    <Button icon="pi pi-pencil" outlined rounded class="mr-2" @click="editarPaciente(slotProps.data)" />
                    <Button icon="pi pi-lock" outlined rounded severity="danger"
                        @click="confirmarEliminacionUser(slotProps.data)" />
                </template>
            </Column>
        </DataTable>

        <Dialog v-model:visible="visible" modal header="Registro de Paciente" :style="{ width: '80vw' }" :breakpoints="{ '960px': '75vw', '640px': '90vw' }">
            <span class="text-surface-500 dark:text-surface-400 block mb-6">Completa los datos del paciente</span>
            <Tabs value="0">
                <TabList>
                    <Tab value="0">Datos Personales</Tab>
                    <Tab value="1">Datos de Nacimiento</Tab>
                    <Tab value="2">Datos de Residencia</Tab>
                    <Tab value="3">Datos de Adicionales</Tab>
                    <Tab value="4">Datos de Contacto</Tab>
                </TabList>
                <TabPanels>
                    <TabPanel value="0">
                        <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                            <div class="flex flex-col gap-2">
                                <label for="identificacion" class="font-semibold">Tipo de Identificación <b
                                        style="color: red;">*</b></label>
                                <Select v-model="selectedIdentificacion" :options="identificaciones"
                                    optionLabel="nombre" optionValue="id" placeholder="Seleccione identificación"
                                    class="w-full" />
                                <!--class="w-full md:w-56"-->
                                <Message v-if="errors.identificacion_tipo_id" severity="error" size="small"
                                    variant="simple">{{
                                        errors.identificacion_tipo_id }}</Message>
                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="identificacion_code" class="font-semibold">Número de Identificación <b
                                        style="color: red;">*</b></label>
                                <InputText id="identificacion_code" type="text" v-model="paciente.identificacion_code"
                                    class="w-full" placeholder="Ingresa tu identificación" />
                                <Message v-if="errors.identificacion_code" severity="error" size="small"
                                    variant="simple">{{
                                        errors.identificacion_code }}</Message>
                                 <Message v-if="cedulaValida === false"  severity="error" size="small"
                                    variant="simple"> La cédula es inválida.</Message>
                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="apellido" class="font-semibold">Primer Apellido <b
                                        style="color: red;">*</b></label>
                                <InputText id="apellido" type="text" v-model="paciente.apellido_primero"
                                    class="w-full" placeholder="Primer Apellido"/>
                                <Message v-if="errors.apellido_primero" severity="error" size="small" variant="simple">
                                    {{
                                        errors.apellido_primero }}</Message>
                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="apellido" class="font-semibold">Segundo Apellido</label>
                                <InputText id="apellido" type="text" v-model="paciente.apellido_segundo"
                                    class="w-full" placeholder="Segundo Apellido"/>

                            </div>
                        </div>

                        <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                            <div class="flex flex-col gap-2">
                                <label for="nombre" class="font-semibold">Primer Nombre <b
                                        style="color: red;">*</b></label>
                                <InputText id="nombre" type="text" v-model="paciente.nombre_primero" class="w-full" placeholder="Primer Nombre"/>
                                <Message v-if="errors.nombre_primero" severity="error" size="small" variant="simple">{{
                                    errors.nombre_primero }}
                                </Message>
                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="nombre" class="font-semibold">Segundo Nombre</label>
                                <InputText id="nombre" type="text" v-model="paciente.nombre_segundo" class="w-full" placeholder="Segundo Nombre"/>

                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="estado_civil" class="font-semibold">Estado Civil <b
                                        style="color: red;">*</b></label>
                                <Select v-model="selectedEstadoC" :options="estadoCivil" optionLabel="nombre"
                                    optionValue="id" placeholder="Seleccione estado civil" class="w-full" />
                                <Message v-if="errors.estado_civil" severity="error" size="small" variant="simple">{{
                                    errors.estado_civil }}</Message>
                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="sexo" class="font-semibold">Sexo <b style="color: red;">*</b></label>
                                <Select v-model="selectedSexo" :options="sexos" optionLabel="nombre" optionValue="id"
                                    placeholder="Seleccione sexo" class="w-full" />
                                <Message v-if="errors.sexo" severity="error" size="small" variant="simple">{{
                                    errors.sexo }}
                                </Message>
                            </div>
                        </div>

                        <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                            <div class="flex flex-col gap-2">
                                <label for="telefono" class="font-semibold">Teléfono</label>
                                <InputText id="telefono" type="text" v-model="paciente.telefono_fijo"
                                    class="w-full" placeholder="Teléfono"/>

                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="telefono" class="font-semibold">Celular</label>
                                <InputText id="telefono" type="text" v-model="paciente.telefono_celular"
                                    class="w-full" placeholder="Celular"/>

                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="email" class="w-24 font-semibold">Email</label>
                                <InputText id="email" type="email" v-model="paciente.email" class="w-full" placeholder="Email"/>

                            </div>
                        </div>
                    </TabPanel>
                    <TabPanel value="1">
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                            <div class="flex flex-col gap-2">
                                <label for="nacionalidad" class="font-semibold">Nacionalidad <b
                                        style="color: red;">*</b></label>
                                <Select v-model="selectedNacionalidad" :options="nacionalidades" optionLabel="nombre"
                                    optionValue="id" placeholder="Seleccione nacionalidad" class="w-full" />
                                <Message v-if="errors.nacionalidad_id" severity="error" size="small" variant="simple">{{
                                    errors.nacionalidad_id }}</Message>
                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="fecha_nacimiento" class="font-semibold">Fecha Nacimiento <b
                                        style="color: red;">*</b></label>
                                <InputText id="fecha_nacimiento" type="date" v-model="paciente.fecha_nacimiento"
                                    class="w-full"/>
                                <Message v-if="errors.fecha_nacimiento" severity="error" size="small" variant="simple">
                                    {{
                                        errors.fecha_nacimiento }}</Message>
                            </div>

                            <div class="flex flex-col gap-2 sm:col-span-2 lg:col-span-2">
                                <label for="nacimiento_lugar" class="font-semibold">Lugar de Nacimiento</label>
                                <InputText id="nacimiento_lugar" type="text" v-model="paciente.nacimiento_lugar"
                                    class="w-full" placeholder="Lugar de Nacimiento"/>

                            </div>
                        </div>

                    </TabPanel>
                    <TabPanel value="2">

                        <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                            <div class="flex flex-col gap-2">
                                <label for="pais" class="font-semibold">País de Residencia <b
                                        style="color: red;">*</b></label>
                                <Select v-model="selectedPais" :options="paises" optionLabel="nombre" optionValue="id"
                                    placeholder="Seleccione país" class="w-full" />
                                <Message v-if="errors.pais_id" severity="error" size="small" variant="simple">{{
                                    errors.pais_id }}</Message>
                            </div>

                        </div>

                        <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                            <div class="flex flex-col gap-2">
                                <label for="provincia" class="font-semibold">Provincia <b
                                        style="color: red;">*</b></label>
                                <Select v-model="selectedProvincia" :options="provincias"
                                    @change="cargarCantones(selectedProvincia)" optionLabel="nombre" optionValue="id"
                                    placeholder="Seleccione provincia" class="w-full" />
                                <Message v-if="errors.provincia_id" severity="error" size="small" variant="simple">{{
                                    errors.provincia_id }}</Message>
                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="canton" class="font-semibold">Cantón <b style="color: red;">*</b></label>
                                <Select v-model="selectedCanton" :options="cantones"
                                    @change="cargarParroquias(selectedCanton)" optionLabel="nombre" optionValue="id"
                                    placeholder="Seleccione cantón" class="w-full" />
                                <Message v-if="errors.canton_id" severity="error" size="small" variant="simple">{{
                                    errors.canton_id }}</Message>
                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="parroquia" class="font-semibold">Parroquia <b
                                        style="color: red;">*</b></label>
                                <Select v-model="selectedParroquia" :options="parroquias" optionLabel="nombre"
                                    optionValue="id" placeholder="Seleccione parroquia" class="w-full" />
                                <Message v-if="errors.parroquia_id" severity="error" size="small" variant="simple">{{
                                    errors.parroquia_id }}</Message>
                            </div>
                        </div>

                        <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                            <div class="flex flex-col gap-2">
                                <label for="calle_principal" class="font-semibold">Calle Principal <b
                                        style="color: red;">*</b></label>
                                <InputText id="calle_principal" type="text" v-model="paciente.calle_principal"
                                    class="w-full" placeholder="Calle Principal"/>
                                <Message v-if="errors.calle_principal" severity="error" size="small" variant="simple">{{
                                    errors.calle_principal }}
                                </Message>
                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="numero" class="font-semibold">Número</label>
                                <InputText id="numero" type="text" v-model="paciente.numero" class="w-full" placeholder="Número"/>

                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="calle_secundaria" class="font-semibold">Calle Secundaria</label>
                                <InputText id="calle_secundaria" type="text" v-model="paciente.calle_secundaria"
                                    class="w-full" placeholder="Calle Secundaria"/>

                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="sector" class="font-semibold">Barrio <b style="color: red;">*</b></label>
                                <InputText id="sector" type="text" v-model="paciente.sector" class="w-full" placeholder="Barrio"/>
                                <Message v-if="errors.sector" severity="error" size="small" variant="simple">{{
                                    errors.sector }}
                                </Message>
                            </div>
                        </div>

                        <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                            <div class="flex flex-col gap-2 sm:col-span-4 lg:col-span-4">
                                <label for="referencia" class="font-semibold">Referencia de Residencia <b
                                        style="color: red;">*</b></label>
                                <InputText id="referencia" type="text" v-model="paciente.referencia"
                                    class="w-full" placeholder="Referencia de Residencia"/>
                                <Message v-if="errors.referencia" severity="error" size="small" variant="simple">{{
                                    errors.referencia }}</Message>
                            </div>
                        </div>

                    </TabPanel>
                    <TabPanel value="3">
                        <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

                            <div class="flex flex-col gap-2">
                                <label for="etnico" class="font-semibold">Autoidentificación Étnica <b
                                        style="color: red;">*</b></label>
                                <Select v-model="selectedEtnico" :options="etnicos" optionLabel="nombre"
                                    optionValue="id" placeholder="Seleccione autoidentificación" class="w-full" />
                                <Message v-if="errors.etnico_grupo_id" severity="error" size="small" variant="simple">{{
                                    errors.etnico_grupo_id }}</Message>
                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="indigenaNacionalidad" class="font-semibold">Nacionalidad Étnica/Pueblos
                                    <b v-if="isIndigenaSelected" style="color: red;">*</b></label>
                                <Select v-model="selectedIndigenaN" :options="indigenaNacionalidads"
                                    optionLabel="nombre" optionValue="id" placeholder="Seleccione nacionalidad étnica"
                                    class="w-full" :disabled="!isIndigenaSelected" />
                                <Message v-if="errors.indigena_nacionalidad_id" severity="error" size="small"
                                    variant="simple">
                                    {{
                                        errors.indigena_nacionalidad_id }}</Message>
                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="indigenaPueblo" class="font-semibold">Pueblos Kichwa <b
                                        v-if="isPuebloSelected" style="color: red;">*</b></label>
                                <Select v-model="selectedIndigenaP" :options="indigenaPueblos" optionLabel="nombre"
                                    optionValue="id" placeholder="Seleccione pueblo kichwa" class="w-full"
                                    :disabled="!isIndigenaSelected || !isPuebloSelected" />
                                <Message v-if="errors.indigena_pueblo_id" severity="error" size="small"
                                    variant="simple">{{
                                        errors.indigena_pueblo_id }}</Message>
                            </div>

                        </div>

                        <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">


                            <div class="flex flex-col gap-2">
                                <label for="educacionN" class="font-semibold">Nivel de Educación <b
                                        style="color: red;">*</b></label>
                                <Select v-model="selectedEducacionN" :options="educacionNiveles" optionLabel="nombre"
                                    optionValue="id" placeholder="Seleccione nivel" class="w-full" />
                                <Message v-if="errors.educacion_nivel_id" severity="error" size="small"
                                    variant="simple">{{
                                        errors.educacion_nivel_id }}</Message>
                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="educacionE" class="font-semibold">Estado de Nivel de Educación <b
                                        style="color: red;">*</b></label>
                                <Select v-model="selectedEducacionE" :options="educacionEstados" optionLabel="nombre"
                                    optionValue="id" placeholder="Seleccione estado" class="w-full" />
                                <Message v-if="errors.educacion_estado_nivel_id" severity="error" size="small"
                                    variant="simple">
                                    {{
                                        errors.educacion_estado_nivel_id }}</Message>
                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="empresa_tipo_trabajo" class="font-semibold">Tipo de Empresa de Trabajo <b
                                        style="color: red;">*</b></label>
                                <Select v-model="selectedEmpresaT" :options="empresaTipos" optionLabel="nombre"
                                    optionValue="id" placeholder="Seleccione tipo" class="w-full" />
                                <Message v-if="errors.educacion_estado_nivel_id" severity="error" size="small"
                                    variant="simple">
                                    {{
                                        errors.educacion_estado_nivel_id }}</Message>
                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="empresa_trabajo" class="font-semibold">Nombre de Empresa de Trabajo <b
                                        style="color: red;">*</b></label>
                                <InputText id="empresa_trabajo" type="text" v-model="paciente.empresa_nombre_trabajo"
                                    class="w-full" placeholder="Nombre de Empresa de Trabajo"/>
                                <Message v-if="errors.empresa_nombre_trabajo" severity="error" size="small"
                                    variant="simple">{{
                                        errors.empresa_nombre_trabajo }}</Message>
                            </div>

                        </div>

                        <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

                            <div class="flex flex-col gap-2">
                                <label for="ocupacion_profesion" class="font-semibold">Ocupación/Profesión <b
                                        style="color: red;">*</b></label>
                                <InputText id="ocupacion_profesion" type="text" v-model="paciente.ocupacion_profesion"
                                    class="w-full" placeholder="Ocupación/Profesión"/>
                                <Message v-if="errors.ocupacion_profesion" severity="error" size="small"
                                    variant="simple">{{
                                        errors.ocupacion_profesion }}</Message>
                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="etnico" class="font-semibold">Seguro Salud Principal <b
                                        style="color: red;">*</b></label>
                                <Select v-model="selectedSeguro" :options="seguros" optionLabel="nombre"
                                    optionValue="id" placeholder="Seleccione seguro salud" class="w-full" />
                                <Message v-if="errors.salud_seguro_id" severity="error" size="small" variant="simple">{{
                                    errors.salud_seguro_id }}</Message>
                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="salud_seguro_secundario" class="font-semibold">Seguro Salud Secundario</label>
                                <InputText id="salud_seguro_secundario" type="text"
                                    v-model="paciente.salud_seguro_secundario" class="w-full" placeholder="Seguro Salud Secundario"/>
                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="discapacidad" class="font-semibold">Tiene Discapacidad <b
                                        style="color: red;">*</b></label>
                                <Select v-model="selectedDispacacidad" :options="discapacidades" optionLabel="nombre"
                                    optionValue="id" placeholder="Seleccione discapacidad" class="w-full" />
                                <Message v-if="errors.discapacidad" severity="error" size="small" variant="simple">{{
                                    errors.discapacidad }}</Message>
                            </div>

                        </div>

                    </TabPanel>
                    <TabPanel value="4">
                        <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

                            <div class="flex flex-col gap-2">
                                <label for="contacto_referencia" class="font-semibold">Contacto a llamar <b
                                        style="color: red;">*</b></label>
                                <InputText id="contacto_referencia" type="text" v-model="paciente.contacto_referencia"
                                    class="w-full" placeholder="Contacto a llamar"/>
                                <Message v-if="errors.contacto_referencia" severity="error" size="small"
                                    variant="simple">{{
                                        errors.contacto_referencia }}</Message>
                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="parentesco" class="font-semibold">Parentesco <b
                                        style="color: red;">*</b></label>
                                <Select v-model="selectedParentesco" :options="parentescos" optionLabel="nombre"
                                    optionValue="id" placeholder="Seleccione parentesco" class="w-full" />
                                <Message v-if="errors.familiar_parentesco_id" severity="error" size="small"
                                    variant="simple">{{
                                        errors.familiar_parentesco_id }}</Message>
                            </div>

                            <div class="flex flex-col gap-2">
                                <label for="telefono_contacto" class="font-semibold">Teléfono/Contacto</label>
                                <InputText id="telefono_contacto" type="text" v-model="paciente.telefono_contacto"
                                    class="w-full" placeholder="Teléfono/Contacto"/>
                            </div>

                        </div>

                        <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                            <div class="flex flex-col gap-2 sm:col-span-4 lg:col-span-4">
                                <label for="direccion" class="w-24 font-semibold">Dirección</label>
                                <Textarea id="direccion" v-model="paciente.direccion" class="w-full" rows="2"
                                    autoResize placeholder="Dirección"/>
                            </div>

                        </div>
                    </TabPanel>
                </TabPanels>
            </Tabs>

            <!-- Botones -->
            <div class="flex justify-end gap-2">
                <Button label="Cancelar" severity="secondary" @click="visible = false" />
                <Button label="Guardar" @click="guardarPaciente()" />
            </div>

        </Dialog>

        <Dialog v-model:visible="visibleDelete" modal header="Eliminar Usuario" :style="{ width: '25vw' }" :breakpoints="{ '960px': '75vw', '640px': '90vw' }" >
            <span class="text-surface-500 dark:text-surface-400 block mb-8">Esta seguro de eliminar el
                Usuario?</span>

            <div class="flex justify-end gap-2">
                <Button type="button" label="Cancelar" severity="secondary" @click="visibleDelete = false"></Button>
                <Button type="button" label="Eliminar" @click="eliminarUser()"></Button>
            </div>
        </Dialog>

    </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { ref, computed, watch } from 'vue';
import Swal from 'sweetalert2';
import Select from 'primevue/select';
import generalService from '../../../../services/general.service';
import pacienteService from '../../../../services/paciente.service';
import { useToast } from "primevue/usetoast";
import Toast from 'primevue/toast';
//import dayjs from 'dayjs';

const toast = useToast();
const pacientes = ref([]);
const identificaciones = ref([]);
const nacionalidades = ref([]);
const provincias = ref([]);
const cantones = ref([]);
const parroquias = ref([]);
const sexos = ref([]);
const estadoCivil = ref([]);
const etnicos = ref([]);
const seguros = ref([]);
const indigenaNacionalidads = ref([]);
const indigenaPueblos = ref([]);
const discapacidades = ref([]);
const paises = ref([]);
const educacionNiveles = ref([]);
const educacionEstados = ref([]);
const empresaTipos = ref([]);
//const bonos = ref([]);
const parentescos = ref([]);
const cargando = ref(false);
const paciente = ref({});
const visible = ref(false);
const visibleDelete = ref(false);
const visibleUser = ref(false);
const user = ref({});
const errors = ref({});
const buscar = ref("");
const loading = ref(false);
const totalRecords = ref(0);
const lazyParams = ref({});
const dt = ref();
const selectedIdentificacion = ref(null);
const selectedNacionalidad = ref(null);
const selectedProvincia = ref(null);
const selectedCanton = ref(null);
const selectedParroquia = ref(null);
const selectedSexo = ref(null);
const selectedEstadoC = ref(null);
const selectedEtnico = ref(null);
const selectedSeguro = ref(null);
const selectedIndigenaN = ref(null);
const selectedIndigenaP = ref(null);
const selectedDispacacidad = ref(null);
const selectedPais = ref(null);
const selectedEducacionN = ref(null);
const selectedEducacionE = ref(null);
const selectedEmpresaT = ref(null);
//const selectedBonos = ref(null);
const selectedParentesco = ref(null);
const cedulaValida = ref(true);  // Para almacenar si la cédula es válida o no

onMounted(() => {
    obtenerNacionalidad();
    obtenerIdentificacion();
    obtenerProvincias()
    obtenerSexos();
    obtenerEstadoCivil();
    obtenerEtnico();
    obtenerSeguro();
    obtenerIndigenasN();
    obtenerIndigenasP();
    obtenerDiscapacidad();
    obtenerPais();
    obtenerEducacionN();
    obtenerEducacionE();
    obtenerEmpresaTipo();
    //obtenerBonos();
    obtenerParentesco();
    obtenerPacientes();
});

const mostrarError = (mens) => {
    toast.add({ severity: 'error', summary: 'Error Message', detail: mens, life: 3000 });
};

const idIndigena = computed(() => {
    const item = etnicos.value.find(e => e.nombre.toLowerCase() === 'indígena');
    return item ? item.id : null;
});

const idPueblo = computed(() => {
    const item = indigenaNacionalidads.value.find(e => e.nombre.toLowerCase() === 'kichwa');
    return item ? item.id : null;
});

const isIndigenaSelected = computed(() => selectedEtnico.value === idIndigena.value);
const isPuebloSelected = computed(() => selectedIndigenaN.value === idPueblo.value);

// Función de validación al salir del input (evento blur)

//const validarCedula = () => {
    //alert(paciente.identificacion_code.value);
 //   cedulaValida.value = validarCedulaEcuador("0919909127");
 //   alert(cedulaValida.value);

//};

watch(selectedEtnico, (newVal) => {
    if (newVal !== idIndigena.value) {
        selectedIndigenaN.value = null;
    }
});

watch(selectedIndigenaN, (newVal) => {
    if (newVal !== idPueblo.value) {
        selectedIndigenaP.value = null;
    }
});

const onPage = (event) => {
    lazyParams.value = event;
    //console.log(lazyParams);
    obtenerPacientes();
}

const obtenerPacientes = async () => {
    //cargando.value = true;
    //alert (buscar.value);
    loading.value = true;
    const respuesta = await pacienteService.funListar(lazyParams.value.page + 1, lazyParams.value.rows, buscar.value);
    pacientes.value = respuesta.data.data;
    totalRecords.value = respuesta.data.total;
    loading.value = false;
    //cargando.value = false;
}

const obtenerParentesco = async () => {
    //cargando.value = true;
    const { data } = await  generalService.funListarParentesco();
    parentescos.value = data;
    //cargando.value = false;
}

/*const obtenerBonos = async () => {
    //cargando.value = true;
    const { data } = await generalService.funListarBono();
    bonos.value = data;
    //cargando.value = false;
}*/

const obtenerPais = async () => {
    //cargando.value = true;
    const { data } = await generalService.funListarPais();
    paises.value = data;
    //cargando.value = false;
}

const obtenerEducacionN = async () => {
    //cargando.value = true;
    const { data } = await generalService.funListarEducacionN();
    educacionNiveles.value = data;
    //cargando.value = false;
}

const obtenerEducacionE = async () => {
    //cargando.value = true;
    const { data } = await generalService.funListarEducacionE();
    educacionEstados.value = data;
    //cargando.value = false;
}

const obtenerIdentificacion = async () => {
    //cargando.value = true;
    const { data } = await generalService.funListarIdentificacion();
    identificaciones.value = data;
    //cargando.value = false;
}

const obtenerNacionalidad = async () => {
    //cargando.value = true;
    const { data } = await generalService.funListarNacionalidad();
    nacionalidades.value = data;
    //cargando.value = false;
}

const obtenerProvincias = async () => {
    //cargando.value = true;
    const { data } = await generalService.funListarProvincia();
    provincias.value = data;
    //cargando.value = false;
}

const obtenerEtnico = async () => {
    //cargando.value = true;
    const { data } = await generalService.funListarEtnicoGrupo();
    etnicos.value = data;
    //cargando.value = false;
}

const obtenerSeguro = async () => {
    //cargando.value = true;
    const { data } = await generalService.funListarSeguro();
    seguros.value = data;
    //cargando.value = false;
}

const obtenerIndigenasN = async () => {
    //cargando.value = true;
    const { data } = await generalService.funListarIndigenaN();
    indigenaNacionalidads.value = data;
    //cargando.value = false;
}

const obtenerIndigenasP = async () => {
    //cargando.value = true;
    const { data } = await generalService.funListarIndigenaP();
    indigenaPueblos.value = data;
    //cargando.value = false;
}

const obtenerSexos = () => {
    sexos.value = [
        { nombre: 'Hombre', id: 'hombre' },
        { nombre: 'Mujer', id: 'mujer' }
    ];
}

const obtenerEstadoCivil = () => {
    estadoCivil.value = [
        { nombre: 'Soltero', id: 'soltero' },
        { nombre: 'Unión Libre', id: 'union_libre' },
        { nombre: 'Casado', id: 'casado' },
        { nombre: 'Separado', id: 'separado' },
        { nombre: 'Divorciado', id: 'divorciado' },
        { nombre: 'Viudo', id: 'viudo' }
    ];
}

const obtenerDiscapacidad = () => {
    discapacidades.value = [
        { nombre: 'Si', id: 'si' },
        { nombre: 'No', id: 'no' }
    ];
}

const obtenerEmpresaTipo = () => {
    empresaTipos.value = [
        { nombre: 'Pública', id: 'publica' },
        { nombre: 'Privada', id: 'privada' },
        { nombre: 'Ninguna', id: 'ninguna' }
    ];
}

const funNuevoUser = () => {
    visible.value = true;
    errors.value = {};
    paciente.value = {};
    selectedIdentificacion.value = null;
    selectedNacionalidad.value = null;
    selectedProvincia.value = null;
    selectedCanton.value = null;
    selectedParroquia.value = null;
    selectedSexo.value = null;
    selectedEtnico.value = null;
    selectedEstadoC.value = null;
    selectedSeguro.value = null;
    selectedIndigenaN.value = null;
    selectedIndigenaP.value = null;
    selectedDispacacidad.value = null;
    selectedPais.value = null;
    selectedEducacionN.value = null;
    selectedEducacionE.value = null;
    selectedEmpresaT.value = null;
    //selectedBonos.value = null;
    selectedParentesco.value = null;
    cedulaValida.value = true; 
}

const cargarCantones = async (id) => {
    const { data } = await generalService.funListarCanton(id);
    cantones.value = data;
    //selectedCanton.value = null;
    parroquias.value = [];
    selectedParroquia = null;
}

const cargarParroquias = async (id) => {
    const { data } = await generalService.funListarParroquia(id);
    parroquias.value = data;
    selectedParroquia = null;
}

const formatDateTime = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleString('es-EC', {
        dateStyle: 'medium',
        timeStyle: 'short'
    });
    //return dayjs(dateStr).format('DD/MM/YYYY HH:mm');
}

const editarPaciente = (per) => {
    //alert(per.)
    paciente.value = per;
    selectedIdentificacion.value = per.identificacion_tipo_id;
    selectedNacionalidad.value = per.nacionalidad_id;
    selectedProvincia.value = per.provincia_id;
    cargarCantones(per.provincia_id);
    selectedCanton.value = per.canton_id;
    cargarParroquias(per.canton_id);
    selectedParroquia.value = per.parroquia_id;
    selectedSexo.value = per.sexo;
    selectedEtnico.value = per.etnico_grupo_id;
    selectedEstadoC.value = per.estado_civil;
    selectedSeguro.value = per.salud_seguro_id;
    selectedIndigenaN.value = per.indigena_nacionalidad_id;
    selectedIndigenaP.value = per.indigena_pueblo_id;
    selectedDispacacidad.value = per.discapacidad;
    selectedPais.value = per.pais_id;
    selectedEducacionN.value = per.educacion_nivel_id;
    selectedEducacionE.value = per.educacion_estado_nivel_id;
    selectedEmpresaT.value = per.empresa_tipo_trabajo;
    //selectedBonos.value = per.bono_solidario_id;
    selectedParentesco.value = per.familiar_parentesco_id;
    errors.value = {};
    visible.value = true;
    cedulaValida.value = true;
}

const guardarPaciente = async () => {

    try {
        //alert(paciente.value.identificacion_code);
        if (validarCedulaEcuatoriana(paciente.value.identificacion_code)) {
           
            paciente.value.nacionalidad_id = selectedNacionalidad.value;
            paciente.value.provincia_id = selectedProvincia.value;
            paciente.value.canton_id = selectedCanton.value;
            paciente.value.parroquia_id = selectedParroquia.value;
            paciente.value.identificacion_tipo_id = selectedIdentificacion.value;
            paciente.value.etnico_grupo_id = selectedEtnico.value;
            paciente.value.sexo = selectedSexo.value;
            paciente.value.estado_civil = selectedEstadoC.value;
            paciente.value.salud_seguro_id = selectedSeguro.value;
            paciente.value.indigena_nacionalidad_id = selectedIndigenaN.value;
            paciente.value.indigena_pueblo_id = selectedIndigenaP.value;
            paciente.value.discapacidad = selectedDispacacidad.value;
            paciente.value.pais_id = selectedPais.value;
            paciente.value.educacion_nivel_id = selectedEducacionN.value;
            paciente.value.educacion_estado_nivel_id = selectedEducacionE.value;
            paciente.value.empresa_tipo_trabajo = selectedEmpresaT.value;
            //paciente.value.bono_solidario_id = selectedBonos.value;
            paciente.value.familiar_parentesco_id = selectedParentesco.value;

            if (paciente.value.id) {
                const { data } = await pacienteService.funModificar(paciente.value.id, paciente.value);
                visible.value = false;
                obtenerPacientes();
                Swal.fire({
                    title: "Paciente Actualizado!",
                    text: "ok para continuar!",
                    icon: "success"
                });
            } else {
                //console.log(paciente.value);
                const { data } = await pacienteService.funGuardar(paciente.value);
                visible.value = false;
                obtenerPacientes();
                Swal.fire({
                    title: "Paciente Registrado!",
                    text: "ok para continuar!",
                    icon: "success"
                });
            }
        }
        else{
            cedulaValida.value = false;
            mostrarError('La cédula es inválida.');
            }
    } catch (error) {
        /*Swal.fire({
            title: "Problema al registrar!",
            text: "ok para continuar!",
            icon: "warn"
        });*/
        mostrarError('Faltan llenar campos');
        errors.value = error.response?.data?.errors;
    }


}

const toUpperCase = () => {
    buscar.value = buscar.value.toUpperCase();
}

function validarCedulaEcuatoriana(cedula) {
if (selectedIdentificacion.value == 1){
    // Eliminar cualquier carácter no numérico y limpiar espacios
    cedula = cedula.replace(/\D/g, '').trim();

  //  Verificar que la cédula tenga 10 dígitos
  if (cedula.length !== 10) {
    return false;
  }

  //  Obtener los primeros 9 dígitos
  const primerosDigitos = cedula.substring(0, 9);
  const digitoVerificador = parseInt(cedula.substring(9, 10));

  //  Calcular el dígito verificador
  let suma = 0;
  for (let i = 0; i < 9; i++) {
    let digito = parseInt(primerosDigitos[i]);
    if (i % 2 === 0) {
      digito *= 2;
      if (digito > 9) {
        digito -= 9;
      }
    }
    suma += digito;
  }

  const resultado = suma % 10 === 0 ? 0 : 10 - (suma % 10);

  //  Comparar con el dígito verificador
  return resultado === digitoVerificador;
  }
  else{
    return true;
  }
}

// Ejemplo de uso
//const cedulaValida = "1716740213";
//const cedulaInvalida = "1716740214";

//console.log(`Cédula ${cedulaValida} es válida:`, validarCedulaEcuatoriana(cedulaValida));
//console.log(`Cédula ${cedulaInvalida} es válida:`, validarCedulaEcuatoriana(cedulaInvalida));

</script>
