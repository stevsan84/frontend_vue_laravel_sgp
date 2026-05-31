<template>
    <Card>
        <template #title>Preparación Emergencia</template>
        <!--<template #subtitle>Ingresar Signos Vitales</template>-->
        <template #content>
            <Tabs value="0">
                <TabList>
                    <Tab value="0">Datos del Pacientes</Tab>
                    <Tab value="1">Constantes Vitales, Antropometría</Tab>
                </TabList>
                <TabPanels>
                    <TabPanel value="0">
                        <Card>
                            <template #subtitle>Datos del Paciente</template>
                            <template #content>
                                <div class="flex gap-4 mt-2 mb-2">
                                    <Button label="Buscar Paciente" icon="pi pi-search" @click="visible = true" />
                                </div>
                                <div class="grid grid-cols-4 gap-2">
                                    <div><strong>Apellidos y Nombres:</strong><br> {{ paciente.apellido_primero }} {{
                                        paciente.apellido_segundo }} {{ paciente.nombre_primero }} {{
                                            paciente.nombre_segundo }}</div>
                                    <div><strong>{{ paciente.identificacion_tipo?.nombre }}:</strong><br> {{
                                        paciente.identificacion_code }}</div>
                                    <div><strong>Estado Civil:</strong><br> {{ paciente.estado_civil }}</div>
                                    <div><strong>Sexo:</strong><br> {{ paciente.sexo }}</div>
                                    <div><strong>Teléfono Fijo:</strong><br> {{ paciente.telefono_fijo }}</div>
                                    <div><strong>Teléfono Celular:</strong><br> {{ paciente.telefono_celular }}</div>
                                    <div><strong>Fecha de Nacimiento:</strong><br> <template v-if="paciente.id">{{
                                        fechaFormateada }}</template>
                                    </div>
                                    <div><strong>Lugar de Nacimiento:</strong><br> {{ paciente.nacimiento_lugar }}</div>
                                    <div><strong>Nacionalidad:</strong><br> {{ paciente.nacionalidad?.nombre }}</div>
                                    <div><strong>Edad:</strong><br> {{ edad }}</div>
                                    <div><strong>Autoidentificación Étnica:</strong><br> {{
                                        paciente.etnico_grupo?.nombre }}</div>
                                    <div><strong>Nacionalidad Étnica:</strong><br> {{
                                        paciente.indigena_nacionalidad?.nombre }}</div>
                                    <div><strong>Pueblos:</strong><br> {{ paciente.indigena_pueblo?.nombre }}</div>
                                    <div><strong>Nivel de Educación:</strong><br> {{ paciente.educacion_nivel?.nombre }}
                                    </div>
                                    <div><strong>Estado de Nivel de Educación:</strong><br> {{
                                        paciente.educacion_estado_nivel?.nombre }}</div>
                                    <div><strong>Tipo de Empresa de Trabajo:</strong><br> {{
                                        paciente.empresa_tipo_trabajo }}</div>
                                    <div><strong>Ocupación/Profesión:</strong><br> {{ paciente.ocupacion_profesion }}
                                    </div>
                                    <div class="col-span-2"><strong>Residencia</strong></div>
                                    <div><strong>Provincia:</strong><br> {{ paciente.provincia?.nombre }}</div>
                                    <div><strong>Cantón:</strong><br> {{ paciente.canton?.nombre }}</div>
                                    <div><strong>Parroquia:</strong><br> {{ paciente.parroquia?.nombre }}</div>
                                    <div><strong>Barrio o Sector:</strong><br> {{ paciente.sector }}</div>
                                    <div><strong>Calle Principal:</strong><br> {{ paciente.calle_principal }}</div>
                                    <div><strong>Calle Secundaria:</strong><br> {{ paciente.calle_secundaria }}</div>
                                    <div><strong>Referencia:</strong><br> {{ paciente.referencia }}</div>
                                    <div><strong>En caso necesario llamar a:</strong><br> {{
                                        paciente.contacto_referencia }}</div>
                                    <div><strong>Parentesco:</strong><br> {{ paciente.familiar_parentesco?.nombre }}
                                    </div>
                                    <div><strong>Dirección:</strong><br> {{ paciente.direccion }}</div>
                                    <div><strong>Teléfono:</strong><br> {{ paciente.telefono_contacto }}</div>
                                </div>
                                <Message v-if="errors.admisionPaciente" severity="error" size="small" variant="simple">
                                    {{
                                        errors.admisionPaciente }}</Message>

                                <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 mb-6">
                                    <div class="flex flex-col gap-2 sm:col-span-2 lg:col-span-2">
                                        <label for="portafolio" class="font-semibold">Forma de LLegada <b
                                                style="color: red;">*</b></label>
                                        <Select v-model="selectedLlegada" :options="llegadas" optionLabel="nombre"
                                            optionValue="id" placeholder="Seleccione forma" class="w-full" />
                                        <Message v-if="errors.forma_llegada" severity="error" size="small"
                                            variant="simple">{{
                                                errors.forma_llegada }}</Message>
                                    </div>
                                    <div class="flex flex-col gap-2 sm:col-span-2 lg:col-span-2">
                                        <label for="fuente_informacion" class="font-semibold">Fuente de
                                            Información</label>
                                        <InputText id="fuente_informacion" type="text"
                                            v-model="paciente.fuente_informacion" class="w-full"
                                            placeholder="Fuente de Información" v-uppercase />
                                    </div>

                                </div>
                                <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 mb-6">
                                    <div class="flex flex-col gap-2 sm:col-span-2 lg:col-span-2">
                                        <label for="portafolio" class="font-semibold">Institución o Persona que entrega
                                            al Paciente</label>
                                        <InputText id="nombre" type="text" v-model="paciente.institucion_persona"
                                            class="w-full" placeholder="Institución o Persona que entrega al Paciente"
                                            v-uppercase />
                                    </div>
                                    <div class="flex flex-col gap-2 sm:col-span-2 lg:col-span-2">
                                        <label for="identificacion" class="font-semibold">Teléfono</label>
                                        <InputText id="nombre" type="number" v-model="paciente.telefono" class="w-full"
                                            placeholder="Teléfono" />
                                    </div>
                                </div>
                                <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 mb-6">
                                    <div class="flex flex-col gap-2 sm:col-span-2 lg:col-span-2">
                                        <label for="cita_subtipo_id" class="font-semibold">Unidad que refiere</label>
                                        <Select v-model="selectedCitaSubtipo" :options="citaSubtipos"
                                            optionLabel="nombre" optionValue="id" placeholder="Seleccione..."
                                            class="w-full" />
                                    </div>
                                </div>
                            </template>
                        </Card>

                        <Dialog v-model:visible="visible" modal header="Pacientes" :style="{ width: '80vw' }"
                            :breakpoints="{ '960px': '75vw', '640px': '90vw' }">
                            <span class="text-surface-500 dark:text-surface-400 block mb-8">Datos de los
                                paciente.</span>
                            <DataTable ref="dt" :value="pacientes" responsiveLayout="stack" breakpoint="960px"
                                stripedRows lazy :loading="loading" :totalRecords="totalRecords" @page="onPage($event)"
                                dataKey="id" :paginator="true" :rows="5"
                                paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                                :rowsPerPageOptions="[5, 10, 25]"
                                currentPageReportTemplate="Mostrando {first} al {last} de {totalRecords} pacientes">
                                <template #header>
                                    <div class="flex flex-wrap gap-2 items-center justify-between">
                                        <h4 class="m-0">Buscar Paciente</h4>
                                        <IconField>
                                            <InputIcon>
                                                <i class="pi pi-search" />
                                            </InputIcon>
                                            <InputText v-model="buscar" v-uppercase placeholder="Buscar..."
                                                @keyup.enter="obtenerPacientes()" />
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
                                        <Button icon="pi pi-plus" outlined rounded class="mr-2"
                                            @click="mostrarPaciente(slotProps.data)" />
                                    </template>
                                </Column>
                            </DataTable>
                        </Dialog>
                    </TabPanel>
                    <TabPanel value="1">
                        <Card class="mt-2">
                            <template #title>Signos Vitales</template>
                            <!--<template #subtitle>Ingresar Signos Vitales</template>-->
                            <template #content>
                                <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 mb-6">
                                    <div class="flex flex-col gap-2">
                                        <label for="presion_arterial_sistolica" class="font-semibold">Presión arterial
                                            sistólica <b style="color: red;">*</b></label>
                                        <InputText id="presion_arterial_sistolica" type="number"
                                            v-model.number="signosVitales.presion_arterial_sistolica" class="w-full"
                                            placeholder="mmHg" @input="calcularPAM" />
                                        <Message v-if="errors['signosVitales.presion_arterial_sistolica']"
                                            severity="error" size="small" variant="simple">
                                            {{ errors['signosVitales.presion_arterial_sistolica'][0] }}
                                        </Message>
                                    </div>
                                    <div class="flex flex-col gap-2">
                                        <label for="presion_arterial_diastolica" class="font-semibold">Presión arterial
                                            diastólica <b style="color: red;">*</b></label>
                                        <InputText id="presion_arterial_distolica" type="number"
                                            v-model.number="signosVitales.presion_arterial_diastolica" class="w-full"
                                            placeholder="mmHg" @input="calcularPAM" />
                                        
                                        <Message v-if="errors['signosVitales.presion_arterial_diastolica']"
                                            severity="error" size="small" variant="simple">
                                            {{ errors['signosVitales.presion_arterial_diastolica'][0] }}
                                        </Message>
                                    </div>
                                    <div class="flex flex-col gap-2">
                                        <label for="presion_arterial_media" class="font-semibold">Presión arterial
                                            media</label>
                                        <InputText id="presion_arterial_media" type="number"
                                            v-model="signosVitales.presion_arterial_media" class="w-full"
                                            placeholder="mmHg" disabled="true" />
                                        <p><strong>Categoría:</strong> {{ signosVitales.presion_categoria }}</p>
                                    </div>
                                    <div class="flex flex-col gap-2">
                                        <label for="temperatura" class="font-semibold">Temperatura <b
                                                style="color: red;">*</b></label>
                                        <InputText id="temperatura" type="number" v-model.number="signosVitales.temperatura"
                                            class="w-full" placeholder="C°" />
                                        <Message v-if="errors['signosVitales.temperatura']" severity="error"
                                            size="small" variant="simple">
                                            {{ errors['signosVitales.temperatura'][0] }}
                                        </Message>
                                    </div>
                                </div>

                                <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 mb-6">
                                    <div class="flex flex-col gap-2">
                                        <label for="frecuencia_respiratoria" class="font-semibold">Frecuncia
                                            respiratoria
                                            <b style="color: red;">*</b></label>
                                        <InputText id="frecuencia_respiratoria" type="number"
                                            v-model.number="signosVitales.frecuencia_respiratoria" class="w-full"
                                            placeholder="resp/min" />
                                        <Message v-if="errors['signosVitales.frecuencia_respiratoria']" severity="error"
                                            size="small" variant="simple">
                                            {{ errors['signosVitales.frecuencia_respiratoria'][0] }}
                                        </Message>
                                    </div>
                                    <div class="flex flex-col gap-2">
                                        <label for="frecuencia_cardiaca" class="font-semibold">Frecuencia cardiaca <b
                                                style="color: red;">*</b></label>
                                        <InputText id="frecuencia_cardiaca" type="number"
                                            v-model.number="signosVitales.frecuencia_cardiaca" class="w-full"
                                            placeholder="lat/min" />
                                        <Message v-if="errors['signosVitales.frecuencia_cardiaca']" severity="error"
                                            size="small" variant="simple">
                                            {{ errors['signosVitales.frecuencia_cardiaca'][0] }}
                                        </Message>
                                    </div>
                                    <div class="flex flex-col gap-2">
                                        <label for="saturacion_oxigeno" class="font-semibold">Saturación de oxigeno <b
                                                style="color: red;">*</b></label>
                                        <InputText id="saturacion_oxigeno" type="number"
                                            v-model.number="signosVitales.saturacion_oxigeno" class="w-full" placeholder="%" />
                                        <Message v-if="errors['signosVitales.saturacion_oxigeno']" severity="error"
                                            size="small" variant="simple">
                                            {{ errors['signosVitales.saturacion_oxigeno'][0] }}
                                        </Message>
                                    </div>

                                </div>
                            </template>
                        </Card>

                        <Card class="mt-2">
                            <template #title>Datos Antropométricos</template>
                            <!--<template #subtitle>Ingresar Signos Vitales</template>-->
                            <template #content>
                                <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 mb-6">
                                    <div class="flex flex-col gap-2">
                                        <label for="peso" class="font-semibold">Peso <b
                                                style="color: red;">*</b></label>
                                        <InputText id="peso" type="number" v-model.number="antropometricasMedidas.peso"
                                            class="w-full" placeholder="kg" @input="calcularIMC" />
                                        <Message v-if="errors['antropometricasMedidas.peso']" severity="error"
                                            size="small" variant="simple">
                                            {{ errors['antropometricasMedidas.peso'][0] }}
                                        </Message>
                                    </div>
                                    <div class="flex flex-col gap-2">
                                        <label for="talla_estatura" class="font-semibold">Talla/estatura <b
                                                style="color: red;">*</b></label>
                                        <InputText id="talla_estatura" type="number"
                                            v-model.number="antropometricasMedidas.talla_estatura" class="w-full"
                                            placeholder="cm" @input="calcularIMC" />
                                        <Message v-if="errors['antropometricasMedidas.talla_estatura']" severity="error"
                                            size="small" variant="simple">
                                            {{ errors['antropometricasMedidas.talla_estatura'][0] }}
                                        </Message>
                                    </div>
                                    <div class="flex flex-col gap-2">
                                        <label for="tallaje" class="font-semibold">Tallaje <b
                                                style="color: red;">*</b></label>
                                        <div class="flex items-center gap-2 col-span-6" v-for="tal in tallajes">
                                            <RadioButton :id="`tallaje${tal.id}`"
                                                v-model="antropometricasMedidas.tallaje" name="tallaje"
                                                :value="tal.id" />
                                            <label :for="`tallaje${tal.id}`">{{ tal.nombre }}</label>
                                        </div>
                                        <Message v-if="errors['antropometricasMedidas.tallaje']" severity="error"
                                            size="small" variant="simple">
                                            {{ errors['antropometricasMedidas.tallaje'][0] }}
                                        </Message>
                                    </div>
                                    <div class="flex flex-col gap-2">
                                        <label for="imc" class="font-semibold">I.M.C <b
                                                style="color: red;">*</b></label>
                                        <InputText id="imc" type="number" v-model="antropometricasMedidas.imc"
                                            class="w-full" placeholder="0.0" disabled="true" />
                                        <p><strong>Categoría:</strong> {{ antropometricasMedidas.imc_categoria }}</p>

                                    </div>
                                </div>
                                <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 mb-6">
                                    <div class="flex flex-col gap-2">
                                        <label for="perimetro_abdominal" class="font-semibold">Perimetro
                                            abdominal</label>
                                        <InputText id="perimetro_abdominal" type="number"
                                            v-model="antropometricasMedidas.perimetro_abdominal" class="w-full"
                                            placeholder="cm" />
                                    </div>
                                    <div class="flex flex-col gap-2">
                                        <label for="perimetro_cefalico" class="font-semibold">Perimetro cefalico</label>
                                        <InputText id="perimetro_cefalico" type="number"
                                            v-model="antropometricasMedidas.perimetro_cefalico" class="w-full"
                                            placeholder="cm" />
                                    </div>

                                </div>
                            </template>
                        </Card>

                        <!-- Contenedor con 2 columnas para colocar dos Cards uno al lado del otro -->
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Card class="mt-2">
                                <template #title>Mediciones Capilares</template>
                                <!--<template #subtitle>Ingresar Signos Vitales</template>-->
                                <template #content>
                                    <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 mb-6">
                                        <div class="flex flex-col gap-2 sm:col-span-2 lg:col-span-2">
                                            <label for="glucosa_capilar" class="font-semibold">Glucosa capilar</label>
                                            <InputText id="glucosa_capilar" type="number"
                                                v-model.number="capilarMedicions.glucosa_capilar" class="w-full"
                                                placeholder="mg/dl" />
                                        </div>
                                        <div class="flex flex-col gap-2 sm:col-span-2 lg:col-span-2">
                                            <label for="hemoglobina" class="font-semibold">Hemoglobina</label>
                                            <InputText id="hemoglobina" type="number"
                                                v-model.number="capilarMedicions.hemoglobina" class="w-full"
                                                placeholder="g/dl" />
                                        </div>
                                    </div>
                                </template>
                            </Card>

                            <Card class="mt-2">
                                <template #title>Triage Manchester <b style="color: red;">*</b></template>
                                <!--<template #subtitle>Ingresar Signos Vitales</template>-->
                                <template #content>
                                    <DataTable v-model:selection="selectedManchesterTriage" :value="manchesterTriage"
                                        :rowClass="rowClass" dataKey="id" responsiveLayout="stack" breakpoint="960px"
                                        class="w-full">
                                        <Column field="nivel" header="Nivel"></Column>
                                        <Column field="color" header="Color"></Column>
                                        <Column field="categoria" header="Categoría"></Column>
                                        <Column field="tiempo_espera" header="Tiempo de Atención"
                                            headerStyle="text-align: center;">
                                            <template #body="slotProps">
                                                <div style="text-align: center;">
                                                    {{ slotProps.data.tiempo_espera }}
                                                </div>
                                            </template>
                                        </Column>
                                        <Column selectionMode="single" header="Seleccionar"></Column>
                                    </DataTable>
                                    <Message v-if="errors.manchester_triage_id" severity="error" size="small"
                                        variant="simple">{{
                                            errors.manchester_triage_id }}</Message>
                                </template>
                            </Card>
                        </div>


                    </TabPanel>
                </TabPanels>
            </Tabs>
        </template>

        <template #footer>
            <div class="flex gap-4 mt-1">
                <Button label="Cancelar" severity="secondary" outlined />
                <Button label="Guardar" @click="guardarPreparacion()" />
            </div>
        </template>
    </Card>

</template>

<script setup>
import { onMounted } from 'vue';
import { ref, computed, watch } from 'vue';

import Swal from 'sweetalert2';
//import dayjs from 'https://esm.sh/dayjs';
//import dayjs from 'https://cdn.skypack.dev/dayjs';
import dayjs from 'dayjs';
import 'dayjs/locale/es'; // idioma español
import { useToast } from "primevue/usetoast";
import Toast from 'primevue/toast';
import pacienteService from '../../../../services/paciente.service';
import citaService from '../../../../services/cita.service';
import preparacionService from '../../../../services/preparacion.service';


dayjs.locale('es'); // establecer español como idioma por defecto

const toast = useToast();
const errors = ref({});
const visible = ref(false);
const buscar = ref("");
const loading = ref(false);
const totalRecords = ref(0);
const lazyParams = ref({});
const dt = ref();
const pacientes = ref([]);
const paciente = ref({
        fuente_informacion: null,
        institucion_persona: null,
        telefono: null,
    });
const citaSubtipos = ref([]);
const selectedCitaSubtipo = ref(null);
const manchesterTriage = ref([]);
const selectedManchesterTriage = ref(null);
const selectedLlegada = ref(null);
const llegadas = ref([]);
const selectedTallaje = ref(null);
const tallajes = ref([]);
const signosVitales = ref({});
const antropometricasMedidas = ref({
     perimetro_abdominal: null,
     perimetro_cefalico: null,

});
const capilarMedicions = ref({
    glucosa_capilar: null,
    hemoglobina: null,
});


onMounted(() => {
    obtenerTallaje();
    obtenerLlegada();
    obtenerCitaSubtipo(3);
    obtenerManchesterTriage();
    obtenerPacientes();
});


const fechaFormateada = computed(() =>
    dayjs(paciente.value.fecha_nacimiento).format('DD [de] MMMM [de] YYYY')
);

const edad = computed(() => {
    if (!paciente.value.fecha_nacimiento) return '';

    const nacimiento = new Date(paciente.value.fecha_nacimiento);
    const hoy = new Date();

    let años = hoy.getFullYear() - nacimiento.getFullYear();
    let meses = hoy.getMonth() - nacimiento.getMonth();
    let dias = hoy.getDate() - nacimiento.getDate();

    if (dias < 0) {
        // Restar un mes si los días aún no se han cumplido
        meses--;
        // Obtener los días del mes anterior
        const mesAnterior = new Date(hoy.getFullYear(), hoy.getMonth(), 0).getDate();
        dias += mesAnterior;
    }

    if (meses < 0) {
        años--;
        meses += 12;
    }

    return `${años} años, ${meses} meses y ${dias} días`;
});

const onPage = (event) => {
    lazyParams.value = event;
    //console.log(lazyParams);
    obtenerPacientes();
}

const mostrarError = (mens) => {
    toast.add({ severity: 'error', summary: 'Error Message', detail: mens, life: 3000 });
};

const obtenerTallaje = () => {
    tallajes.value = [
        { nombre: 'De pie', id: 'de_pie' },
        { nombre: 'Acostado', id: 'acostado' }
    ];
}

const obtenerLlegada = () => {
    llegadas.value = [
        { nombre: 'Ambulatorio', id: 'ambulatorio' },
        { nombre: 'Ambulancia', id: 'ambulancia' },
        { nombre: 'Otro transporte', id: 'otro transporte' }
    ];
    //selectedLlegada.value = 'ambulatorio';
}

function calcularPAM() {

    const sistolica = Number(signosVitales.value.presion_arterial_sistolica);
    const diastolica = Number(signosVitales.value.presion_arterial_diastolica);
    //console.log(sistolica);
    //console.log(diastolica);
    if (sistolica > 0 && diastolica > 0) {
        const pam = (2 * diastolica + sistolica) / 3
        //console.log(pam);
        signosVitales.value.presion_arterial_media = Math.round(pam * 100) / 100;
        signosVitales.value.presion_categoria = obtenerCategoriaPresion(sistolica, diastolica);
    } else {
        signosVitales.value.presion_arterial_media = 0;
        signosVitales.value.presion_categoria = '';
    }
}

function obtenerCategoriaPresion(sistolica, diastolica) {
  if (sistolica > 180 || diastolica > 120) return 'Crisis hipertensiva'
  if (sistolica >= 140 || diastolica >= 90) return 'Hipertensión grado 2'
  if (sistolica >= 130 || diastolica >= 80) return 'Hipertensión grado 1'
  if (sistolica >= 120 && diastolica < 80) return 'Presión elevada'
  return 'Presión normal'
}

function calcularIMC() {
    const peso = antropometricasMedidas.value.peso
    const talla = antropometricasMedidas.value.talla_estatura

    if (peso > 0 && talla > 0) {
        const tallaEnMetros = talla / 100
        const imcCalculado = peso / (tallaEnMetros ** 2)
        const imcRedondeado = Math.round(imcCalculado * 100) / 100

        antropometricasMedidas.value.imc = imcRedondeado
        antropometricasMedidas.value.imc_categoria = obtenerCategoriaIMC(imcRedondeado)
    } else {
        antropometricasMedidas.value.imc = 0
        antropometricasMedidas.value.imc_categoria = ''
    }
}

function obtenerCategoriaIMC(imc) {
    if (imc < 18.5) return 'Bajo peso'
    if (imc < 25) return 'Peso normal'
    if (imc < 30) return 'Sobrepeso'
    if (imc < 35) return 'Obesidad grado 1'
    if (imc < 40) return 'Obesidad grado 2'
    return 'Obesidad grado 3 (mórbida)'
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

const obtenerCitaSubtipo = async (id) => {
    //cargando.value = true;
    const { data } = await citaService.funListarCitaSubtipo(id);
    //citaSubtipos.value = data;
    //cargando.value = false;

    // Agregamos opción inicial
    citaSubtipos.value = [
        { id: null, nombre: 'Seleccione...' },
        ...data
    ];


}


const obtenerManchesterTriage = async () => {
    //cargando.value = true;
    const { data } = await citaService.funListarTriageM();
    manchesterTriage.value = data;
    //cargando.value = false;

}

const guardarPreparacion = async () => {

    try {

        let datos = {
            admisionPaciente: paciente.value,
            signosVitales: signosVitales.value,
            antropometricasMedidas: antropometricasMedidas.value,
            capilarMedicions: capilarMedicions.value,
            manchester_triage_id: selectedManchesterTriage.value,
            forma_llegada: selectedLlegada.value,
            cita_subtipo_id: selectedCitaSubtipo.value,

            //productos: carrito.value
        }

        const { data } = await preparacionService.funGuardarEmergencia(datos);
        limpiarCampos();
        Swal.fire({
                    title: "Paciente Preparado!",
                    text: "ok para continuar!",
                    icon: "success"
                });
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

const limpiarCampos = () => {
    paciente.value = {};
    signosVitales.value = {};
    antropometricasMedidas.value = {};
    capilarMedicions.value = {};
    errors.value = {};
    selectedCitaSubtipo.value = null;
    selectedManchesterTriage.value = null;
    selectedLlegada.value = null;
   
}

function rowClass(data) {
    console.log('rowClass data.color:', data.color);
    const color = data.color?.toLowerCase();

    switch (color) {
        case 'rojo':
            return 'fila-roja';
        case 'naranja':
            return 'fila-naranja';
        case 'amarillo':
            return 'fila-amarilla';
        case 'verde':
            return 'fila-verde';
        case 'azul':
            return 'fila-azul';
        default:
            return '';
    }
}

const toUpperCase = (val, field) => {
    console.log(field);
    field.value = val.toUpperCase()
}

const mostrarPaciente = async (pac) => {

    const response = await pacienteService.mostrar(pac.id)
    //console.log("Respuesta completa:", response)
    paciente.value = response.data;
    paciente.value.fuente_informacion= null;
    paciente.value.institucion_persona= null;
    paciente.value.telefono= null;
    //paciente.value = pac;

    visible.value = false;
}


</script>

<style>
.fila-roja {
    background-color: #fde2e2 !important;
}

.fila-naranja {
    background-color: #ffd8a8 !important;
}

.fila-amarilla {
    background-color: #fff9c4 !important;
}

.fila-verde {
    background-color: #d0f5d8 !important;
}

.fila-azul {
    background-color: #d0e7ff !important;
}
</style>