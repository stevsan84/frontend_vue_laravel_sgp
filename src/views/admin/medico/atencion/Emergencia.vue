<template>
    <BlockUI :blocked="cargando">
        <Card>
            <template #title>Atención Emergencia</template>
            <!--<template #subtitle>Ingresar Signos Vitales</template>-->
            <template #content>
                <Tabs value="0">
                    <div class="overflow-x-auto">
                        <TabList class="min-w-max flex-nowrap whitespace-nowrap">
                            <Tab value="0">Datos del Pacientes</Tab>
                            <Tab value="1">Incio de Atención</Tab>
                            <Tab value="2">Problema Actual/Signos Vitales</Tab>
                            <Tab value="3">Examen Físico/Embarazo</Tab>
                            <Tab value="4">Exámenes/Tratamiento</Tab>
                            <Tab value="5">Egreso</Tab>
                        </TabList>
                    </div>
                    <TabPanels>
                        <TabPanel value="0">
                            <Card>
                                <template #subtitle>Datos del Paciente</template>
                                <template #content>
                                    <div class="flex gap-4 mt-2 mb-4">
                                        <Button label="Pacientes Agendados" icon="pi pi-search"
                                            @click="visible = true" />
                                    </div>

                                    <div class="grid grid-cols-4 gap-2">
                                        <div><strong>Apellidos y Nombres:</strong><br> {{ paciente.apellido_primero }}
                                            {{
                                                paciente.apellido_segundo }} {{ paciente.nombre_primero }} {{
                                                paciente.nombre_segundo }}</div>
                                        <div><strong>{{ paciente.identificacion_tipo?.nombre }}:</strong><br> {{
                                            paciente.identificacion_code }}</div>
                                        <div><strong>Estado Civil:</strong><br> {{ paciente.estado_civil }}</div>
                                        <div><strong>Sexo:</strong><br> {{ paciente.sexo }}</div>
                                        <div><strong>Teléfono Fijo:</strong><br> {{ paciente.telefono_fijo }}</div>
                                        <div><strong>Teléfono Celular:</strong><br> {{ paciente.telefono_celular }}
                                        </div>
                                        <div><strong>Fecha de Nacimiento:</strong><br> <template v-if="paciente.id">{{
                                            fechaFormateada }}</template>
                                        </div>
                                        <div><strong>Lugar de Nacimiento:</strong><br> {{ paciente.nacimiento_lugar }}
                                        </div>
                                        <div><strong>Nacionalidad:</strong><br> {{ paciente.nacionalidad?.nombre }}
                                        </div>
                                        <div><strong>Edad:</strong><br> {{ edad }}</div>
                                        <div><strong>Autoidentificación Étnica:</strong><br> {{
                                            paciente.etnico_grupo?.nombre }}</div>
                                        <div><strong>Nacionalidad Étnica:</strong><br> {{
                                            paciente.indigena_nacionalidad?.nombre }}</div>
                                        <div><strong>Pueblos:</strong><br> {{ paciente.indigena_pueblo?.nombre }}</div>
                                        <div><strong>Nivel de Educación:</strong><br> {{
                                            paciente.educacion_nivel?.nombre }}
                                        </div>
                                        <div><strong>Estado de Nivel de Educación:</strong><br> {{
                                            paciente.educacion_estado_nivel?.nombre }}</div>
                                        <div><strong>Tipo de Empresa de Trabajo:</strong><br> {{
                                            paciente.empresa_tipo_trabajo }}</div>
                                        <div><strong>Ocupación/Profesión:</strong><br> {{ paciente.ocupacion_profesion
                                        }}
                                        </div>
                                        <div class="col-span-2"><strong>Residencia</strong></div>
                                        <div><strong>Provincia:</strong><br> {{ paciente.provincia?.nombre }}</div>
                                        <div><strong>Cantón:</strong><br> {{ paciente.canton?.nombre }}</div>
                                        <div><strong>Parroquia:</strong><br> {{ paciente.parroquia?.nombre }}</div>
                                        <div><strong>Barrio o Sector:</strong><br> {{ paciente.sector }}</div>
                                        <div><strong>Calle Principal:</strong><br> {{ paciente.calle_principal }}</div>
                                        <div><strong>Calle Secundaria:</strong><br> {{ paciente.calle_secundaria }}
                                        </div>
                                        <div><strong>Referencia:</strong><br> {{ paciente.referencia }}</div>
                                        <div><strong>En caso necesario llamar a:</strong><br> {{
                                            paciente.contacto_referencia }}</div>
                                        <div><strong>Parentesco:</strong><br> {{ paciente.familiar_parentesco?.nombre }}
                                        </div>
                                        <div><strong>Dirección:</strong><br> {{ paciente.direccion }}</div>
                                        <div><strong>Teléfono:</strong><br> {{ paciente.telefono_contacto }}</div>
                                    </div>

                                    <Message v-if="errors.admisionPaciente" severity="error" size="small"
                                        variant="simple">
                                        {{ errors.admisionPaciente }}
                                    </Message>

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
                                            <label for="portafolio" class="font-semibold">Institución o Persona que
                                                entrega
                                                al Paciente</label>
                                            <InputText id="nombre" type="text" v-model="paciente.institucion_persona"
                                                class="w-full"
                                                placeholder="Institución o Persona que entrega al Paciente"
                                                v-uppercase />
                                        </div>
                                        <div class="flex flex-col gap-2 sm:col-span-2 lg:col-span-2">
                                            <label for="identificacion" class="font-semibold">Teléfono</label>
                                            <InputText id="nombre" type="number" v-model="paciente.telefono"
                                                class="w-full" placeholder="Teléfono" />
                                        </div>
                                    </div>
                                    <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 mb-6">
                                        <div class="flex flex-col gap-2 sm:col-span-2 lg:col-span-2">
                                            <label for="cita_subtipo_id" class="font-semibold">Unidad que
                                                refiere</label>
                                            <Select v-model="selectedCitaSubtipo" :options="citaSubtipos"
                                                optionLabel="nombre" optionValue="id" placeholder="Seleccione..."
                                                class="w-full" />
                                        </div>
                                    </div>
                                </template>
                                <template #footer>
                                    <div class="flex gap-4 mt-1">
                                        <Button label="Guardar" @click="guardarInicioAtencion()" />
                                    </div>
                                </template>
                            </Card>
                            <Dialog v-model:visible="visible" modal header="Pacientes" :style="{ width: '80vw' }"
                                :breakpoints="{ '960px': '75vw', '640px': '90vw' }">
                                <span class="text-surface-500 dark:text-surface-400 block mb-8">Datos de los
                                    paciente.</span>
                                <DataTable :value="pacientes" responsiveLayout="stack" breakpoint="960px" stripedRows
                                    class="w-full">
                                    <template #header>
                                        <div class="flex flex-wrap gap-2 items-center justify-between">
                                            <h4 class="m-0">Buscar Paciente</h4>
                                        </div>
                                    </template>
                                    <Column field="id" header="Id"></Column>
                                    <Column field="fecha" header="Fecha y Hora"></Column>
                                    <Column header="Identificación">
                                        <template #body="slotProps">
                                            {{ slotProps.data.paciente.identificacion_tipo?.nombre }}
                                        </template>
                                    </Column>
                                    <Column field="paciente.identificacion_code" header="Número"></Column>
                                    <Column header="Apellidos y Nombres">
                                        <template #body="slotProps">
                                            {{ slotProps.data.paciente.apellido_primero }} {{
                                                slotProps.data.paciente.apellido_segundo }} {{
                                                slotProps.data.paciente.nombre_primero }} {{
                                                slotProps.data.paciente.nombre_segundo }}
                                        </template>
                                    </Column>
                                    <Column field="paciente.sexo" header="Sexo"></Column>
                                    <Column field="paciente.fecha_nacimiento" header="Fecha_Nacimiento"></Column>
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
                                <template #title><b>Inicio de Atención</b> </template>
                                <!--<template #subtitle>Ingresar Signos Vitales</template>-->
                                <template #content>


                                    <div class="flex flex-col gap-2">
                                        <label for="condicion_llegada" class="font-semibold mt-2 mb-2">Condición de
                                            Llegada
                                            <b style="color: red;">*</b></label>

                                        <div class="flex flex-wrap gap-4">
                                            <div class="flex items-center gap-2" v-for="con in condicionLlegada">
                                                <RadioButton :id="`condicion${con.id}`"
                                                    v-model="atencion.condicion_llegada" name="condicion"
                                                    :value="con.id" />
                                                <label :for="`condicion${con.id}`">{{ con.nombre }}</label>
                                            </div>
                                        </div>
                                        <Message v-if="errors['atencion.condicion_llegada']" severity="error"
                                            size="small" variant="simple">{{
                                                errors['atencion.condicion_llegada'] }}</Message>
                                    </div>

                                    <div class="flex flex-col gap-2 sm:col-span-4 lg:col-span-4">
                                        <label for="motivo_atencion" class="font-semibold mt-6 mb-2">Motivo de Atención
                                            <b style="color: red;">*</b></label>
                                        <Textarea id="motivo_atencion" v-model="atencion.motivo_atencion" class="w-full"
                                            rows="4" autoResize placeholder="Motivo de Atención" v-uppercase />
                                        <Message v-if="errors['atencion.motivo_atencion']" severity="error" size="small"
                                            variant="simple">{{
                                                errors['atencion.motivo_atencion'] }}</Message>
                                    </div>
                                </template>
                                <template #footer>
                                    <div class="flex gap-4 mt-1">
                                        <Button label="Guardar" @click="guardarInicioAtencion()" />
                                    </div>
                                </template>
                            </Card>

                            <Card class="mt-2">
                                <template #title><b>Accidente, Violencia, Intoxicación</b></template>
                                <!--<template #subtitle>Ingresar Signos Vitales</template>-->
                                <template #content>
                                    <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 mt-2">
                                        <div class="flex flex-col gap-2 ">
                                            <label for="fecha" class="font-semibold">Fecha y Hora <b
                                                    style="color: red;">*</b></label>
                                            <InputText id="fecha" type="datetime-local" v-model="evento.fecha"
                                                class="flex-auto" />
                                            <Message v-if="errors['evento.fecha']" severity="error" size="small"
                                                variant="simple">{{
                                                    errors['evento.fecha'] }}</Message>
                                        </div>

                                        <div class="flex flex-col gap-2">
                                            <label for="lugar_evento" class="font-semibold">Lugar del Evento <b
                                                    style="color: red;">*</b></label>
                                            <InputText id="lugar_evento" type="text" v-model="evento.lugar_evento"
                                                class="flex-auto" placeholder="Lugar del Evento" />
                                            <Message v-if="errors['evento.lugar_evento']" severity="error" size="small"
                                                variant="simple">{{
                                                    errors['evento.lugar_evento'] }}</Message>
                                        </div>
                                        <div class="flex flex-col gap-2 sm:col-span-2 lg:col-span-2">
                                            <label for="direccion_evento" class="font-semibold">Dirección del Evento <b
                                                    style="color: red;">*</b></label>
                                            <InputText id="direccion_evento" type="text"
                                                v-model="evento.direccion_evento" class="flex-auto"
                                                placeholder="Dirección del Evento" />
                                            <Message v-if="errors['evento.direccion_evento']" severity="error"
                                                size="small" variant="simple">{{
                                                    errors['evento.direccion_evento'] }}</Message>
                                        </div>

                                    </div>
                                    <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                                        <div class="flex flex-col gap-2">
                                            <label for="custodia_policial" class="font-semibold mt-2 mb-2">Custodia
                                                Policial
                                                <b style="color: red;">*</b></label>
                                            <div class="flex flex-wrap gap-4">
                                                <div class="flex items-center gap-2">
                                                    <RadioButton v-model="evento.custodia_policial"
                                                        inputId="custodia_policial1" name="custodia_policial"
                                                        value="si" />
                                                    <label for="custodia_policial1">Si</label>
                                                </div>
                                                <div class="flex items-center gap-2">
                                                    <RadioButton v-model="evento.custodia_policial"
                                                        inputId="custodia_policial1" name="custodia_policial"
                                                        value="no" />
                                                    <label for="custodia_policial1">No</label>
                                                </div>
                                            </div>
                                            <Message v-if="errors['evento.custodia_policial']" severity="error"
                                                size="small" variant="simple">{{
                                                    errors['evento.custodia_policial'] }}</Message>
                                        </div>

                                        <div class="flex flex-col gap-2">
                                            <label for="sugestivo_aliento_alcoholico"
                                                class="font-semibold mt-2 mb-2">Sugestivo de Aliento Alcohólico</label>
                                            <div class="flex items-center gap-2">
                                                <Checkbox v-model="evento.sugestivo_aliento_alcoholico"
                                                    inputId="sugestivo_aliento_alcoholico1"
                                                    name="sugestivo_aliento_alcoholico" :binary="true" />
                                                <label for="sugestivo_aliento_alcoholico1"> Aliento Alcohólico
                                                </label>
                                            </div>
                                        </div>
                                        <div class="flex flex-col gap-2">
                                            <label for="alcocheck" class="font-semibold">Valor de Alcocheck</label>
                                            <InputText id="alcocheck" type="number" v-model="evento.alcocheck"
                                                class="flex-auto" placeholder="Valor de Alcocheck" />
                                        </div>
                                    </div>
                                    <div class="flex flex-col gap-2">
                                        <label for="condicion_llegada"
                                            class="font-semibold mt-2 mb-2"><b>Accidente</b></label>

                                        <div class="flex flex-wrap gap-4">
                                            <div class="flex items-center gap-2" v-for="acc in accidentes"
                                                :key="acc.id">
                                                <Checkbox :id="`accidente${acc.id}`" v-model="evento.accidente"
                                                    name="accidente" :value="acc.id" />
                                                <label :for="`accidente${acc.id}`">{{ acc.nombre }}</label>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="flex flex-col gap-2 mt-2">
                                        <label for="condicion_llegada"
                                            class="font-semibold mt-2 mb-2"><b>Violencia</b></label>

                                        <div class="flex flex-wrap gap-4">
                                            <div class="flex items-center gap-2" v-for="acc in violencias"
                                                :key="acc.id">
                                                <Checkbox :id="`violencia${acc.id}`" v-model="evento.violencia"
                                                    name="violencia" :value="acc.id" />
                                                <label :for="`violencia${acc.id}`">{{ acc.nombre }}</label>
                                            </div>
                                        </div>

                                        <div class="flex flex-col gap-2">
                                            <label for="notificacion" class="font-semibold mt-2 mb-2">Notificación
                                                Violencia</label>
                                            <div class="flex flex-wrap gap-4">
                                                <div class="flex items-center gap-2">
                                                    <RadioButton v-model="evento.notificacion" inputId="notificacion1"
                                                        name="notificacion" value="si" />
                                                    <label for="notificacion1">Si</label>
                                                </div>
                                                <div class="flex items-center gap-2">
                                                    <RadioButton v-model="evento.notificacion" inputId="notificacion2"
                                                        name="notificacion" value="no" />
                                                    <label for="notificacion2">No</label>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="flex flex-col gap-2 mt-2">
                                        <label for="intoxicacion" class="font-semibold mt-2 mb-2"><b>Intoxicación</b>
                                        </label>

                                        <div class="flex flex-wrap gap-4">
                                            <div class="flex items-center gap-2" v-for="acc in intoxicaciones"
                                                :key="acc.id">
                                                <Checkbox :id="`intoxicacion${acc.id}`" v-model="evento.intoxicacion"
                                                    name="intoxicacion" :value="acc.id" />
                                                <label :for="`intoxicacion${acc.id}`">{{ acc.nombre }}</label>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="flex flex-col gap-2 sm:col-span-4 lg:col-span-4">
                                        <label for="observacion" class="font-semibold mt-6 mb-2">Observaciones <b
                                                style="color: red;">*</b></label>
                                        <Textarea id="observacion" v-model="evento.observacion" class="w-full" rows="6"
                                            autoResize placeholder="Observaciones" />
                                        <Message v-if="errors['evento.observacion']" severity="error" size="small"
                                            variant="simple">{{
                                                errors['evento.observacion'] }}</Message>
                                    </div>
                                </template>
                                <template #footer>
                                    <div class="flex gap-4 mt-1">
                                        <Button label="Guardar" @click="guardarEvento()" />
                                    </div>
                                </template>
                            </Card>

                            <Card class="mt-2">
                                <template #title><b>Antecedentes Patológicos, Personales y Familiares</b> </template>
                                <!--<template #subtitle>Ingresar Signos Vitales</template>-->
                                <template #content>
                                    <div class="flex flex-col gap-2 mt-2">
                                        <label for="antecedente" class="font-semibold mt-2 mb-2">Antecedente <b
                                                style="color: red;">*</b></label>
                                        <div class="flex flex-wrap gap-4">
                                            <div class="flex items-center gap-2" v-for="acc in antecedentes"
                                                :key="acc.id">
                                                <Checkbox :id="`antecedente${acc.id}`" v-model="antecedente.antecedente"
                                                    name="antecedente" :value="acc.id" />
                                                <label :for="`antecedente${acc.id}`"> {{ acc.id }}. {{ acc.nombre
                                                }}</label>
                                            </div>
                                        </div>
                                        <Message v-if="errors['antecedente.antecedente']" severity="error" size="small"
                                            variant="simple">{{
                                                errors['antecedente.antecedente'] }}</Message>
                                    </div>
                                    <div class="flex flex-col gap-2 sm:col-span-4 lg:col-span-4">
                                        <label for="observacion" class="font-semibold mt-6 mb-2">Observaciones <b
                                                style="color: red;">*</b></label>
                                        <Textarea id="observacion" v-model="antecedente.observacion" class="w-full"
                                            rows="6" autoResize placeholder="Observaciones" />
                                        <Message v-if="errors['antecedente.observacion']" severity="error" size="small"
                                            variant="simple">{{
                                                errors['antecedente.observacion'] }}</Message>
                                    </div>
                                </template>
                                <template #footer>
                                    <div class="flex gap-4 mt-1">
                                        <Button label="Guardar" @click="guardarAntecedente()" />
                                    </div>
                                </template>
                            </Card>
                        </TabPanel>
                        <TabPanel value="2">
                            <Card>
                                <template #title><b>Enfermedad o Problema Actual</b> </template>
                                <!--<template #subtitle>Ingresar Signos Vitales</template>-->
                                <template #content>
                                    <div class="flex flex-col gap-2 sm:col-span-4 lg:col-span-4">
                                        <label for="evolucion" class="font-semibold mt-2 mb-2">Evolución <b
                                                style="color: red;">*</b></label>
                                        <Textarea id="observacion" v-model="evolucion.evolucion" class="w-full" rows="8"
                                            autoResize placeholder="Evolución" />
                                        <Message v-if="errors['evolucion.evolucion']" severity="error" size="small"
                                            variant="simple">{{
                                                errors['evolucion.evolucion'] }}</Message>
                                    </div>
                                </template>
                                <template #footer>
                                    <div class="flex gap-4 mt-2">
                                        <Button label="Guardar" @click="guardarEvolucion()" />
                                    </div>
                                </template>
                            </Card>
                            <div class="mt-6">
                                <h5>Constantes Vitales y Antropometría</h5>
                                <Card>
                                    <template #title><b>Signos Vitales</b></template>
                                    <!--<template #subtitle>Ingresar Signos Vitales</template>-->
                                    <template #content>
                                        <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 mb-4">
                                            <div class="flex flex-col gap-2">
                                                <label for="presion_arterial_sistolica" class="font-semibold">Presión
                                                    arterial
                                                    sistólica <b style="color: red;">*</b></label>
                                                <InputText id="presion_arterial_sistolica" type="number"
                                                    v-model.number="signosVitales.presion_arterial_sistolica"
                                                    class="w-full" placeholder="mmHg" @input="calcularPAM" />
                                                <Message v-if="errors['signosVitales.presion_arterial_sistolica']"
                                                    severity="error" size="small" variant="simple">
                                                    {{ errors['signosVitales.presion_arterial_sistolica'][0] }}
                                                </Message>
                                            </div>
                                            <div class="flex flex-col gap-2">
                                                <label for="presion_arterial_diastolica" class="font-semibold">Presión
                                                    arterial
                                                    diastólica <b style="color: red;">*</b></label>
                                                <InputText id="presion_arterial_distolica" type="number"
                                                    v-model.number="signosVitales.presion_arterial_diastolica"
                                                    class="w-full" placeholder="mmHg" @input="calcularPAM" />

                                                <Message v-if="errors['signosVitales.presion_arterial_diastolica']"
                                                    severity="error" size="small" variant="simple">
                                                    {{ errors['signosVitales.presion_arterial_diastolica'][0] }}
                                                </Message>
                                            </div>
                                            <div class="flex flex-col gap-2">
                                                <label for="presion_arterial_media" class="font-semibold">Presión
                                                    arterial
                                                    media</label>
                                                <InputText id="presion_arterial_media" type="number"
                                                    v-model="signosVitales.presion_arterial_media" class="w-full"
                                                    placeholder="mmHg" disabled="true" />
                                                <p><strong>Categoría:</strong> {{ signosVitales.presion_categoria }}</p>
                                            </div>
                                            <div class="flex flex-col gap-2">
                                                <label for="temperatura" class="font-semibold">Temperatura <b
                                                        style="color: red;">*</b></label>
                                                <InputText id="temperatura" type="number"
                                                    v-model.number="signosVitales.temperatura" class="w-full"
                                                    placeholder="C°" />
                                                <Message v-if="errors['signosVitales.temperatura']" severity="error"
                                                    size="small" variant="simple">
                                                    {{ errors['signosVitales.temperatura'][0] }}
                                                </Message>
                                            </div>
                                        </div>

                                        <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 mb-4">
                                            <div class="flex flex-col gap-2">
                                                <label for="frecuencia_respiratoria" class="font-semibold">Frecuncia
                                                    respiratoria
                                                    <b style="color: red;">*</b></label>
                                                <InputText id="frecuencia_respiratoria" type="number"
                                                    v-model.number="signosVitales.frecuencia_respiratoria"
                                                    class="w-full" placeholder="resp/min" />
                                                <Message v-if="errors['signosVitales.frecuencia_respiratoria']"
                                                    severity="error" size="small" variant="simple">
                                                    {{ errors['signosVitales.frecuencia_respiratoria'][0] }}
                                                </Message>
                                            </div>
                                            <div class="flex flex-col gap-2">
                                                <label for="frecuencia_cardiaca" class="font-semibold">Frecuencia
                                                    cardiaca
                                                    <b style="color: red;">*</b></label>
                                                <InputText id="frecuencia_cardiaca" type="number"
                                                    v-model.number="signosVitales.frecuencia_cardiaca" class="w-full"
                                                    placeholder="lat/min" />
                                                <Message v-if="errors['signosVitales.frecuencia_cardiaca']"
                                                    severity="error" size="small" variant="simple">
                                                    {{ errors['signosVitales.frecuencia_cardiaca'][0] }}
                                                </Message>
                                            </div>
                                            <div class="flex flex-col gap-2">
                                                <label for="saturacion_oxigeno" class="font-semibold">Saturación de
                                                    oxigeno
                                                    <b style="color: red;">*</b></label>
                                                <InputText id="saturacion_oxigeno" type="number"
                                                    v-model.number="signosVitales.saturacion_oxigeno" class="w-full"
                                                    placeholder="%" />
                                                <Message v-if="errors['signosVitales.saturacion_oxigeno']"
                                                    severity="error" size="small" variant="simple">
                                                    {{ errors['signosVitales.saturacion_oxigeno'][0] }}
                                                </Message>
                                            </div>

                                        </div>
                                    </template>
                                </Card>

                                <Card class="mt-2">
                                    <template #title><b>Datos Antropométricos</b></template>
                                    <!--<template #subtitle>Ingresar Signos Vitales</template>-->
                                    <template #content>
                                        <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 mb-4">
                                            <div class="flex flex-col gap-2">
                                                <label for="peso" class="font-semibold">Peso <b
                                                        style="color: red;">*</b></label>
                                                <InputText id="peso" type="number"
                                                    v-model.number="antropometricasMedidas.peso" class="w-full"
                                                    placeholder="kg" @input="calcularIMC" />
                                                <Message v-if="errors['antropometricasMedidas.peso']" severity="error"
                                                    size="small" variant="simple">
                                                    {{ errors['antropometricasMedidas.peso'][0] }}
                                                </Message>
                                            </div>
                                            <div class="flex flex-col gap-2">
                                                <label for="talla_estatura" class="font-semibold">Talla/estatura <b
                                                        style="color: red;">*</b></label>
                                                <InputText id="talla_estatura" type="number"
                                                    v-model.number="antropometricasMedidas.talla_estatura"
                                                    class="w-full" placeholder="cm" @input="calcularIMC" />
                                                <Message v-if="errors['antropometricasMedidas.talla_estatura']"
                                                    severity="error" size="small" variant="simple">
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
                                                <Message v-if="errors['antropometricasMedidas.tallaje']"
                                                    severity="error" size="small" variant="simple">
                                                    {{ errors['antropometricasMedidas.tallaje'][0] }}
                                                </Message>
                                            </div>
                                            <div class="flex flex-col gap-2">
                                                <label for="imc" class="font-semibold">I.M.C <b
                                                        style="color: red;">*</b></label>
                                                <InputText id="imc" type="number" v-model="antropometricasMedidas.imc"
                                                    class="w-full" placeholder="0.0" disabled="true" />
                                                <p><strong>Categoría:</strong> {{ antropometricasMedidas.imc_categoria
                                                }}
                                                </p>

                                            </div>
                                        </div>
                                        <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 mb-4">
                                            <div class="flex flex-col gap-2">
                                                <label for="perimetro_abdominal" class="font-semibold">Perimetro
                                                    abdominal</label>
                                                <InputText id="perimetro_abdominal" type="number"
                                                    v-model="antropometricasMedidas.perimetro_abdominal" class="w-full"
                                                    placeholder="cm" />
                                            </div>
                                            <div class="flex flex-col gap-2">
                                                <label for="perimetro_cefalico" class="font-semibold">Perimetro
                                                    cefalico</label>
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
                                        <template #title><b>Mediciones Capilares</b></template>
                                        <!--<template #subtitle>Ingresar Signos Vitales</template>-->
                                        <template #content>
                                            <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                                            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 mt-4 mb-4">
                                                <div class="flex flex-col gap-2">
                                                    <label for="glucosa_capilar" class="font-semibold">Glucosa
                                                        capilar</label>
                                                    <InputText id="glucosa_capilar" type="number"
                                                        v-model.number="capilarMedicions.glucosa_capilar" class="w-full"
                                                        placeholder="mg/dl" />
                                                </div>
                                                <div class="flex flex-col gap-2">
                                                    <label for="tiempo_llenado_capilar" class="font-semibold">Tiempo
                                                        Llenado
                                                        Capilar</label>
                                                    <InputText id="tiempo_llenado_capilar" type="number"
                                                        v-model.number="capilarMedicions.tiempo_llenado_capilar"
                                                        class="w-full" placeholder="seg" />
                                                </div>
                                            </div>
                                        </template>
                                    </Card>

                                    <Card class="mt-2">
                                        <template #title><b>Glasgow Inicial</b></template>
                                        <!--<template #subtitle>Ingresar Signos Vitales</template>-->
                                        <template #content>
                                            <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                                            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4 mb-4">
                                                <div class="flex flex-col gap-2">
                                                    <label for="glasgow_ocular" class="font-semibold">Glasgow
                                                        Ocular</label>
                                                    <InputText id="glasgow_ocular" type="number"
                                                        v-model.number="neurologica_valoracion.glasgow_ocular"
                                                        class="w-full" placeholder="Glasgow Ocular" />
                                                </div>
                                                <div class="flex flex-col gap-2">
                                                    <label for="glasgow_verbal" class="font-semibold">Glasgow
                                                        Verbal</label>
                                                    <InputText id="glasgow_verbal" type="number"
                                                        v-model.number="neurologica_valoracion.glasgow_verbal"
                                                        class="w-full" placeholder="Glasgow Verbal" />
                                                </div>
                                                <div class="flex flex-col gap-2">
                                                    <label for="glasgow_motora" class="font-semibold">Glasgow
                                                        Motora</label>
                                                    <InputText id="glasgow_motora" type="number"
                                                        v-model.number="neurologica_valoracion.glasgow_motora"
                                                        class="w-full" placeholder="Glasgow Motora" />
                                                </div>
                                            </div>
                                            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 mt-4 mb-4">
                                                <div class="flex flex-col gap-2">
                                                    <label for="reaccion_pupilar_derecha" class="font-semibold">Reacción
                                                        Pupilar Derecha</label>
                                                    <InputText id="reaccion_pupilar_derecha" type="number"
                                                        v-model.number="neurologica_valoracion.reaccion_pupilar_derecha"
                                                        class="w-full" placeholder="Reacción Pupilar Derecha" />
                                                </div>
                                                <div class="flex flex-col gap-2">
                                                    <label for="reaccion_pupilar_izquierda"
                                                        class="font-semibold">Reacción
                                                        Pupilar Izquierda</label>
                                                    <InputText id="reaccion_pupilar_izquierda" type="number"
                                                        v-model.number="neurologica_valoracion.reaccion_pupilar_izquierda"
                                                        class="w-full" placeholder="Reacción Pupilar Derecha" />
                                                </div>
                                            </div>
                                        </template>
                                    </Card>
                                </div>
                                <div class="flex gap-4 mt-4">
                                    <Button label="Guardar" @click="guardarSignosVitales()" />
                                </div>
                            </div>
                        </TabPanel>
                        <TabPanel value="3">
                            <Card>
                                <template #title><b>Examen Físico</b> </template>
                                <!--<template #subtitle>Ingresar Signos Vitales</template>-->
                                <template #content>
                                    <div class="flex flex-col gap-2 mt-2">
                                        <label for="antecedente" class="font-semibold mt-2 mb-2">Examen Físico <b
                                                style="color: red;">*</b></label>
                                        <div class="flex flex-wrap gap-4">
                                            <div class="flex items-center gap-2" v-for="acc in examenesFisicos"
                                                :key="acc.id">
                                                <Checkbox :id="`examen${acc.id}`" v-model="examenFisico.examenFisico"
                                                    name="examen" :value="acc.id" />
                                                <label :for="`examen${acc.id}`">{{ acc.id }}. {{ acc.nombre }}</label>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="flex flex-col gap-2 sm:col-span-4 lg:col-span-4">
                                        <label for="observacion" class="font-semibold mt-6 mb-2">Observaciones <b
                                                style="color: red;">*</b></label>
                                        <Textarea id="observacion" v-model="examenFisico.observacion" class="w-full"
                                            rows="6" autoResize placeholder="Observaciones" />
                                        <Message v-if="errors['examenFisico.observacion']" severity="error" size="small"
                                            variant="simple">
                                            {{ errors['examenFisico.observacion'][0] }}
                                        </Message>
                                    </div>
                                </template>
                                <template #footer>
                                    <div class="flex gap-4 mt-1">
                                        <Button label="Guardar" @click="guardarExamenFisico()" />
                                    </div>
                                </template>
                            </Card>

                            <Card class="mt-6">
                                <template #title><b>Examen Físico de Trauma / Crítico</b> </template>
                                <!--<template #subtitle>Ingresar Signos Vitales</template>-->
                                <template #content>
                                    <div class="flex flex-col gap-2 sm:col-span-4 lg:col-span-4">
                                        <label for="examen_fisco_trauma" class="font-semibold mt-6 mb-2">Examen Físico
                                            de
                                            Truma / Crítico <b style="color: red;">*</b></label>
                                        <Textarea id="examen_fisco_trauma" v-model="examenFisicoT.observacion"
                                            class="w-full" rows="6" autoResize
                                            placeholder="Examen Físico de Truma / Crítico" />
                                        <Message v-if="errors['examen_fisco_trauma.observacion']" severity="error"
                                            size="small" variant="simple">
                                            {{ errors['examen_fisco_trauma.observacion'][0] }}
                                        </Message>

                                    </div>
                                </template>
                                <template #footer>
                                    <div class="flex gap-4 mt-1">
                                        <Button label="Guardar" @click="guardarExamenTrauma()" />
                                    </div>
                                </template>
                            </Card>

                            <Card class="mt-6">
                                <template #title><b>Embarazo - Parto</b> </template>
                                <!--<template #subtitle>Ingresar Signos Vitales</template>-->
                                <template #content>

                                    <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 mb-4">
                                        <div class="flex flex-col gap-2">
                                            <label for="numero_gestas" class="font-semibold">Número Gestas</label>
                                            <InputText id="numero_gestas" type="text"
                                                v-model.number="embarazo.numero_gestas" class="w-full"
                                                placeholder="Número Gestas" />
                                        </div>
                                        <div class="flex flex-col gap-2">
                                            <label for="numero_partos" class="font-semibold">Número Partos</label>
                                            <InputText id="numero_partos" type="text"
                                                v-model.number="embarazo.numero_partos" class="w-full"
                                                placeholder="Número Partos" />
                                        </div>
                                        <div class="flex flex-col gap-2">
                                            <label for="numero_abortos" class="font-semibold">Número Abortos</label>
                                            <InputText id="numero_abortos" type="text" v-model="embarazo.numero_abortos"
                                                class="w-full" placeholder="Número Abortos" />
                                        </div>
                                        <div class="flex flex-col gap-2">
                                            <label for="numero_cesareas" class="font-semibold">Número Cesáreas</label>
                                            <InputText id="numero_cesareas" type="text"
                                                v-model.number="embarazo.numero_cesareas" class="w-full"
                                                placeholder="Número Cesáreas" />
                                        </div>
                                    </div>

                                    <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 mb-4">
                                        <div class="flex flex-col gap-2">
                                            <label for="fum" class="font-semibold">Fum</label>
                                            <InputText id="fum" type="text" v-model.number="embarazo.fum" class="w-full"
                                                placeholder="Fum" />
                                        </div>
                                        <div class="flex flex-col gap-2">
                                            <label for="semanas_gestacion" class="font-semibold">Semanas
                                                Gestación</label>
                                            <InputText id="semanas_gestacion" type="text"
                                                v-model.number="embarazo.semanas_gestacion" class="w-full"
                                                placeholder="Semanas Gestación" />
                                        </div>
                                        <div class="flex flex-col gap-2">
                                            <label for="movimiento_fetal" class="font-semibold">Movimiento Fetal</label>
                                            <InputText id="movimiento_fetal" type="text"
                                                v-model="embarazo.movimiento_fetal" class="w-full"
                                                placeholder="Movimiento Fetal" />
                                        </div>
                                        <div class="flex flex-col gap-2">
                                            <label for="frecuencia_cardiaca_fetal" class="font-semibold">Frecuencia
                                                Cardiaca Fetal</label>
                                            <InputText id="frecuencia_cardiaca_fetal" type="text"
                                                v-model.number="embarazo.frecuencia_cardiaca_fetal" class="w-full"
                                                placeholder="Frecuencia Cardiaca Fetal" />
                                        </div>
                                    </div>

                                    <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 mb-4">
                                        <div class="flex flex-col gap-2">
                                            <label for="ruptura_membranas" class="font-semibold">Ruptura
                                                Membranas</label>
                                            <InputText id="ruptura_membranas" type="text"
                                                v-model.number="embarazo.ruptura_membranas" class="w-full"
                                                placeholder="Ruptura Membranas" />
                                        </div>
                                        <div class="flex flex-col gap-2">
                                            <label for="tiempo" class="font-semibold">Tiempo</label>
                                            <InputText id="tiempo" type="text" v-model.number="embarazo.tiempo"
                                                class="w-full" placeholder="Tiempo" />
                                        </div>
                                        <div class="flex flex-col gap-2">
                                            <label for="afu" class="font-semibold">Afu</label>
                                            <InputText id="afu" type="text" v-model="embarazo.afu" class="w-full"
                                                placeholder="Afu" />
                                        </div>
                                        <div class="flex flex-col gap-2">
                                            <label for="presentacion" class="font-semibold">Presentación</label>
                                            <InputText id="presentacion" type="text"
                                                v-model.number="embarazo.presentacion" class="w-full"
                                                placeholder="Presentación" />
                                        </div>
                                    </div>

                                    <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 mb-4">
                                        <div class="flex flex-col gap-2">
                                            <label for="dilatacion" class="font-semibold">Dilatación</label>
                                            <InputText id="dilatacion" type="text" v-model.number="embarazo.dilatacion"
                                                class="w-full" placeholder="Dilatación" />
                                        </div>
                                        <div class="flex flex-col gap-2">
                                            <label for="borramiento" class="font-semibold">Borramiento</label>
                                            <InputText id="borramiento" type="text"
                                                v-model.number="embarazo.borramiento" class="w-full"
                                                placeholder="Borramiento" />
                                        </div>
                                        <div class="flex flex-col gap-2">
                                            <label for="plano" class="font-semibold">Plano</label>
                                            <InputText id="plano" type="text" v-model="embarazo.plano" class="w-full"
                                                placeholder="Plano" />
                                        </div>
                                        <div class="flex flex-col gap-2">
                                            <label for="pelvis_viable" class="font-semibold">Pelvis Viable</label>
                                            <InputText id="pelvis_viable" type="text"
                                                v-model.number="embarazo.pelvis_viable" class="w-full"
                                                placeholder="Pelvis Viable" />
                                        </div>
                                    </div>

                                    <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 mb-4">
                                        <div class="flex flex-col gap-2">
                                            <label for="sangrado_vaginal" class="font-semibold">Sangrado Vaginal</label>
                                            <InputText id="sangrado_vaginal" type="text"
                                                v-model.number="embarazo.sangrado_vaginal" class="w-full"
                                                placeholder="Sangrado Vaginal" />
                                        </div>
                                        <div class="flex flex-col gap-2">
                                            <label for="contracciones" class="font-semibold">Contracciones</label>
                                            <InputText id="contracciones" type="text"
                                                v-model.number="embarazo.contracciones" class="w-full"
                                                placeholder="Contracciones" />
                                        </div>
                                        <div class="flex flex-col gap-2">
                                            <label for="score_mama" class="font-semibold">Score Mama</label>
                                            <InputText id="score_mama" type="text" v-model="embarazo.score_mama"
                                                class="w-full" placeholder="Score Mama" />
                                        </div>
                                    </div>

                                    <div class="flex flex-col gap-2 sm:col-span-4 lg:col-span-4">
                                        <label for="observacion" class="font-semibold">Observación</label>
                                        <Textarea id="observacion" v-model="embarazo.observacion" class="w-full"
                                            rows="6" autoResize placeholder="Observacion" />

                                    </div>
                                </template>
                                <template #footer>
                                    <div class="flex gap-4 mt-2">
                                        <Button label="Guardar" @click="guardarEmbarazo()" />
                                    </div>
                                </template>
                            </Card>
                        </TabPanel>
                        <TabPanel value="4">
                            <Card>
                                <template #title><b>Exámenes Complementarios</b> </template>
                                <!--<template #subtitle>Ingresar Signos Vitales</template>-->
                                <template #content>
                                    <div class="flex flex-col gap-2 mt-2">
                                        <label for="antecedente" class="font-semibold mt-2 mb-2">Examen Físico <b
                                                style="color: red;">*</b></label>
                                        <div class="grid grid-cols-6 gap-y-2 gap-x-4">
                                            <div class="flex items-center gap-2" v-for="acc in examenesComplementarios"
                                                :key="acc.id">
                                                <Checkbox :id="`examen${acc.id}`"
                                                    v-model="examenComplementario.examenComplementario" name="examen"
                                                    :value="acc.id" />
                                                <label :for="`examen${acc.id}`">{{ acc.id }}. {{ acc.nombre }}</label>
                                            </div>
                                        </div>
                                        <!--
                                            grid grid-cols-6: divide el contenedor en 6 columnas.
                                            gap-y-2: espacio vertical entre filas.
                                            gap-x-4: espacio horizontal entre columnas.
                                            Los ítems se colocan verticalmente por columna, no horizontalmente por fila.
                                        -->
                                        <!--<div class="flex flex-wrap gap-4">
                                            <div class="flex items-center gap-2" v-for="acc in examenesComplementarios"
                                                :key="acc.id">
                                                <Checkbox :id="`examen${acc.id}`"
                                                    v-model="examenComplementario.examenComplementario" name="examen"
                                                    :value="acc.id" />
                                                <label :for="`examen${acc.id}`">{{ acc.id }}. {{ acc.nombre }}</label>
                                            </div>
                                        </div>-->
                                    </div>
                                    <div class="flex flex-col gap-2 sm:col-span-4 lg:col-span-4">
                                        <label for="observacion" class="font-semibold mt-6 mb-2">Observaciones <b
                                                style="color: red;">*</b></label>
                                        <Textarea id="observacion" v-model="examenComplementario.observacion"
                                            class="w-full" rows="6" autoResize placeholder="Observaciones" />
                                        <Message v-if="errors['examenComplementario.observacion']" severity="error"
                                            size="small" variant="simple">
                                            {{ errors['examenComplementario.observacion'][0] }}
                                        </Message>
                                    </div>
                                </template>
                                <template #footer>
                                    <div class="flex gap-4 mt-1">
                                        <Button label="Guardar" @click="guardarExamenComplementario()" />
                                    </div>
                                </template>
                            </Card>

                            <Card class="mt-6">
                                <template #title><b>Diagnóstico</b> </template>
                                <!--<template #subtitle>Ingresar Signos Vitales</template>-->
                                <template #content>
                                    <!-- Contenedor con 2 columnas para colocar dos Cards uno al lado del otro -->
                                    <div class="grid grid-cols-1 md:grid-cols-1 gap-4">
                                        <Card class="mt-2">
                                            <template #title><b>Diagnóstico</b> <Button label="Agregar"
                                                    @click="visibleCie10 = true" /></template>
                                            <!--<template #subtitle>Ingresar Signos Vitales</template>-->
                                            <template #content>
                                                <DataTable :value="ciesP">
                                                    <Column field="id" header="Id"></Column>
                                                    <Column field="clave" header="Clave"></Column>
                                                    <Column field="nombre" header="Nombre"></Column>
                                                    <!-- Columna con Dropdown -->
                                                    <Column header="Condición" style="min-width: 150px">
                                                        <template #body="slotProps">
                                                            <Dropdown :options="condicionCie" optionLabel="label"
                                                                optionValue="value" v-model="slotProps.data.condicion"
                                                                placeholder="Selecciona"
                                                                @change="() => onOptionChange(slotProps.data)"
                                                                style="width: 100%" />
                                                        </template>
                                                    </Column>
                                                    <!-- Columna con Dropdown -->
                                                    <Column header="Cronología" style="min-width: 150px">
                                                        <template #body="slotProps">
                                                            <Dropdown :options="cronologiaCie" optionLabel="label"
                                                                optionValue="value" v-model="slotProps.data.cronologia"
                                                                placeholder="Selecciona"
                                                                @change="() => onOptionChange(slotProps.data)"
                                                                style="width: 100%" />
                                                        </template>
                                                    </Column>
                                                    <Column :exportable="false" style="min-width: 12rem"
                                                        header="Acción">
                                                        <template #body="slotProps">
                                                            <Button icon="pi pi-times" outlined rounded class="mr-2"
                                                                @click="removeCiePById(slotProps.data.id)" />
                                                        </template>
                                                    </Column>
                                                </DataTable>
                                            </template>
                                        </Card>
                                    </div>
                                </template>
                                <template #footer>
                                    <div class="flex gap-4 mt-1">
                                        <Button label="Guardar" @click="guardarDiagnostico()" />
                                    </div>
                                </template>
                            </Card>

                            <Dialog v-model:visible="visibleCie10" modal header="Cie10" :style="{ width: '60vw' }"
                                :breakpoints="{ '960px': '75vw', '640px': '90vw' }">

                                <DataTable ref="dt" :value="cies" responsiveLayout="stack" breakpoint="960px"
                                    stripedRows lazy :loading="loading" :totalRecords="totalRecords"
                                    @page="onPage($event)" dataKey="id" :paginator="true" :rows="5"
                                    paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                                    :rowsPerPageOptions="[5, 10, 25]"
                                    currentPageReportTemplate="Mostrando {first} al {last} de {totalRecords} cies">
                                    <template #header>
                                        <div class="flex flex-wrap gap-2 items-center justify-between">
                                            <h4 class="m-0">Buscar Cie10</h4>
                                            <IconField>
                                                <InputIcon>
                                                    <i class="pi pi-search" />
                                                </InputIcon>
                                                <InputText v-model="buscar" v-uppercase placeholder="Buscar..."
                                                    @keyup.enter="obtenerCies()" />
                                            </IconField>
                                        </div>
                                    </template>
                                    <Column field="id" header="Id"></Column>
                                    <Column field="clave" header="Cie10"></Column>
                                    <Column field="nombre" header="Nombre"></Column>
                                    <Column :exportable="false" style="min-width: 12rem" header="Acción">
                                        <template #body="slotProps">
                                            <Button icon="pi pi-plus" outlined rounded class="mr-2"
                                                @click="funAddCieP(slotProps.data)" />
                                        </template>
                                    </Column>
                                </DataTable>
                            </Dialog>

                            <Card class="mt-6">
                                <template #title><b>Plan de Tratamiento</b> </template>
                                <!--<template #subtitle>Ingresar Signos Vitales</template>-->
                                <template #content>

                                </template>
                                <template #footer>
                                    <div class="flex gap-4 mt-1">
                                        <Button label="Guardar" @click="guardarExamenFisico()" />
                                    </div>
                                </template>
                            </Card>
                        </TabPanel>
                        <TabPanel value="5">
                            <Card>
                                <template #title><b>Condición al Egreso de Emergencia</b> </template>
                                <!--<template #subtitle>Ingresar Signos Vitales</template>-->
                                <template #content>
                                    <div class="flex flex-col gap-2 mt-2">
                                        <label for="antecedente" class="font-semibold mt-2 mb-2">Condiciones de Egreso
                                            <b style="color: red;">*</b></label>
                                        <div class="grid grid-cols-6 gap-y-2 gap-x-4">
                                            <div class="flex items-center gap-2" v-for="acc in condicionesEgresos"
                                                :key="acc.id">
                                                <Checkbox :id="`examen${acc.id}`"
                                                    v-model="condicionEgreso.condicionEgreso" name="examen"
                                                    :value="acc.id" />
                                                <label :for="`examen${acc.id}`"> {{ acc.nombre }}</label>
                                            </div>
                                        </div>
                                        <!--
                                            grid grid-cols-6: divide el contenedor en 6 columnas.
                                            gap-y-2: espacio vertical entre filas.
                                            gap-x-4: espacio horizontal entre columnas.
                                            Los ítems se colocan verticalmente por columna, no horizontalmente por fila.
                                        -->
                                    </div>
                                    <!-- Grid responsive: 1 en móvil, 2 en tablet, 4 en desktop -->
                                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 mb-4">
                                        <div class="flex flex-col gap-2">
                                            <label for="dias_reposo" class="font-semibold">Dias de Reposo</label>
                                            <InputText id="dias_reposo" type="number"
                                                v-model.number="condicionEgreso.dias_reposo" class="w-full"
                                                placeholder="Dias de Reposo" />
                                        </div>
                                        <div class="flex flex-col gap-2 sm:col-span-4 lg:col-span-4">
                                            <label for="observacion" class="font-semibold">Observaciones</label>
                                            <Textarea id="observacion" v-model="condicionEgreso.observacion"
                                                class="w-full" rows="6" autoResize placeholder="Observaciones" />
                                        </div>
                                    </div>
                                </template>
                                <template #footer>
                                    <div class="flex gap-4 mt-1">
                                        <Button label="Guardar" @click="guardarExamenFisico()" />
                                    </div>
                                </template>
                            </Card>

                        </TabPanel>
                    </TabPanels>
                </Tabs>
            </template>

            <template #footer>
                <div class="flex gap-4 mt-2">
                    <Button label="Cancelar" severity="secondary" outlined />
                    <Button label="Finalizar Atención" @click="generarPdfPedido(atencion_formulario_id)" />
                </div>
            </template>
        </Card>
    </BlockUI>
</template>

<script setup>
import { onMounted } from 'vue';
import { ref, computed, watch } from 'vue';

import BlockUI from 'primevue/blockui';
import Swal from 'sweetalert2';
//import dayjs from 'https://esm.sh/dayjs';
//import dayjs from 'https://cdn.skypack.dev/dayjs';
import dayjs from 'dayjs';
import 'dayjs/locale/es'; // idioma español
import { useToast } from "primevue/usetoast";
import Toast from 'primevue/toast';
import pacienteService from '../../../../services/paciente.service';
import preparacionService from '../../../../services/preparacion.service';
import atencionService from '../../../../services/atencion.service';
import citaService from '../../../../services/cita.service';
import generalService from '../../../../services/general.service';

dayjs.locale('es'); // establecer español como idioma por defecto

const cargando = ref(true);
const toast = useToast();
const errors = ref({});
const visible = ref(false);
const visibleCie10 = ref(false);
const pacientes = ref([]);
const buscar = ref("");
const cies = ref([]);
const ciesP = ref([]);
const ciesD = ref({});
const loading = ref(false);
const totalRecords = ref(0);
const lazyParams = ref({});
const dt = ref();
const paciente = ref({
    fuente_informacion: null,
    institucion_persona: null,
    telefono: null,
});
const citaSubtipos = ref([]);
const selectedCitaSubtipo = ref(null);
const selectedLlegada = ref(null);
const llegadas = ref([]);
const condicionLlegada = ref([]);
const atencion = ref({});
const evento = ref({});
const accidentes = ref([]);
const violencias = ref([]);
const intoxicaciones = ref([]);
const antecedentes = ref([]);
const antecedente = ref({
    id: null,
});
const admision = ref({});
const evolucion = ref({});
const tallajes = ref([]);
const signosVitales = ref({});
const antropometricasMedidas = ref({
    perimetro_abdominal: null,
    perimetro_cefalico: null,

});
const capilarMedicions = ref({
    glucosa_capilar: null,
    tiempo_llenado_capilar: null,
    hemoglobina: null,
});
const preparacion_id = ref(null);
const atencion_formulario_id = ref(null);
const atencion_id = ref(null);
const area_salud_id = ref(null);
const neurologica_valoracion = ref({
    glasgow_ocular: null,
    glasgow_verbal: null,
    glasgow_motora: null,
    reaccion_pupilar_derecha: null,
    reaccion_pupilar_izquierda: null,
});
const examenesFisicos = ref([]);
const examenFisico = ref({});
const examenFisicoT = ref({});
const embarazo = ref({});
const examenesComplementarios = ref([]);
const examenComplementario = ref({});
const condicionesEgresos = ref([]);
const condicionEgreso = ref({});

onMounted(() => {
    obtenerCondicionLlegada();
    obtenerAccidentes();
    obtenerViolencias();
    obtenerIntoxicaciones();
    obtenerAntecedentes();
    obtenerTallaje();
    obtenerExamenesFisicos();
    obtenerLlegada();
    obtenerCitaSubtipo(3);
    obtenerExamenesComplementarios();
    obtenerCondicionesEgresos();
    obtenerCies();
    obtenerPacientes();
});

const condicionCie = ref([
    { label: 'Presuntivo', value: 'Presuntivo' },
    { label: 'Definitivo Inicial', value: 'Definitivo Inicial' },
    { label: 'Definitivo Inicial Confirmado por Laboratorio', value: 'Definitivo Inicial Confirmado por Laboratorio' },
    { label: 'Definitivo Control', value: 'Definitivo Control' },
]);

const cronologiaCie = ref([
    { label: 'Primera', value: 'Primera' },
    { label: 'Subsecuente', value: 'Subsecuente' },
]);

const onPage = (event) => {
    lazyParams.value = event;
    //console.log(lazyParams);
    obtenerCies();
}

const obtenerCondicionLlegada = () => {
    cargando.value = true;
    condicionLlegada.value = [
        { nombre: 'Estable', id: 'estable' },
        { nombre: 'Inestable', id: 'inestable' },
        { nombre: 'Fallecido', id: 'fallecido' }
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

const obtenerTallaje = () => {
    tallajes.value = [
        { nombre: 'De pie', id: 'de_pie' },
        { nombre: 'Acostado', id: 'acostado' }
    ];
}

const obtenerExamenesComplementarios = async () => {
    const { data } = await atencionService.funListarExamenComplementario();
    examenesComplementarios.value = data;
    /*examenesComplementarios.value = [
        { nombre: 'Biometría', id: 1 },
        { nombre: 'Uroanalisis', id: 2 },
        { nombre: 'Química Sanguínea', id: 3 },
        { nombre: 'Electrolitos', id: 4 },
        { nombre: 'Gasometría', id: 5 },
        { nombre: 'Electro Cardiograma', id: 6 },
        { nombre: 'Endoscopia', id: 7 },
        { nombre: 'Rx Tórax', id: 8 },
        { nombre: 'Rx Abdomen', id: 9 },
        { nombre: 'Rx Osea', id: 10 },
        { nombre: 'Ecografìa Abdomen', id: 11 },
        { nombre: 'Ecografìa Pèlvica', id: 12 },
        { nombre: 'Tomografìa', id: 13 },
        { nombre: 'Resonancia', id: 14 },
        { nombre: 'Interconsulta', id: 15 },
        { nombre: 'Otros', id: 16 },
    ];*/
}

const obtenerCondicionesEgresos = () => {
    condicionesEgresos.value = [
        { nombre: 'Vivo', id: 1 },
        { nombre: 'Estable', id: 2 },
        { nombre: 'Inestable', id: 3 },
        { nombre: 'Fallecido', id: 4 },
        { nombre: 'Alta Definitiva', id: 5 },
        { nombre: 'Consulta Externa', id: 6 },
        { nombre: 'Observación de Emergencia', id: 7 },
        { nombre: 'Hospitalización', id: 8 },
        { nombre: 'Referencia', id: 9 },
        { nombre: 'Referencia Inversa', id: 10 },
        { nombre: 'Derivación', id: 11 },
        { nombre: 'Establecimiento', id: 12 },
    ];
}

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



const mostrarError = (mens) => {
    toast.add({ severity: 'error', summary: 'Error Message', detail: mens, life: 3000 });
};


const obtenerPacientes = async () => {
    const { data } = await preparacionService.funAgendaEmergencia();
    pacientes.value = data;
    cargando.value = false;

}

const obtenerCies = async () => {

    loading.value = true;
    const respuesta = await generalService.funListarCies(lazyParams.value.page + 1, lazyParams.value.rows, buscar.value);
    cies.value = respuesta.data.data;
    totalRecords.value = respuesta.data.total;
    loading.value = false;

    //loading.value = false;

}

const obtenerAccidentes = async () => {
    const { data } = await atencionService.funListarEventoTipo(1);
    accidentes.value = data;
}

const obtenerViolencias = async () => {
    const { data } = await atencionService.funListarEventoTipo(2);
    violencias.value = data;
}

const obtenerIntoxicaciones = async () => {
    const { data } = await atencionService.funListarEventoTipo(3);
    intoxicaciones.value = data;
}

const obtenerAntecedentes = async () => {
    const { data } = await atencionService.funListarAntecedente();
    antecedentes.value = data;
}

const obtenerExamenesFisicos = async () => {
    const { data } = await atencionService.funListarExamenFisico();
    examenesFisicos.value = data;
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




const guardarInicioAtencion = async () => {

    try {
        let datos = {
            atencion_id: atencion_id.value,
            atencion_formulario_id: atencion_formulario_id.value,
            paciente_id: paciente.value.id,
            area_salud_id: area_salud_id.value,
            atencion: atencion.value,
        }

        if (atencion.value.id) {
            //console.log(datos);
            const { data } = await atencionService.funActualizarInicioAtencion(atencion.value.id, datos);
        } else {
            const { data } = await atencionService.funGuardarInicioAtencion(datos);
        }
        obtenerInicioAtencion(atencion_formulario_id.value);
        //obtenerAdmision(atencion_formulario_id.value);
        Swal.fire({
            title: "Inicio de Atencion guardado!",
            text: "ok para continuar!",
            icon: "success"
        });
    } catch (error) {
        mostrarError('Faltan llenar campos');
        errors.value = error.response?.data?.errors;
    }
}

const guardarEvento = async () => {
    //console.log(evento.value.id);
    try {

        let datos = {
            atencion_id: atencion_id.value,
            atencion_formulario_id: atencion_formulario_id.value,
            paciente_id: paciente.value.id,
            area_salud_id: area_salud_id.value,
            evento: evento.value,
        }

        if (evento.value.id) {
            //console.log(datos);
            const { data } = await atencionService.funActualizarEvento(evento.value.id, datos);
        } else {
            //console.log(datos);
            const { data } = await atencionService.funGuardarEvento(datos);
            //limpiarCampos();
        }
        obtenerAccVioInt(atencion_formulario_id.value);
        Swal.fire({
            title: "Eventos guardado!",
            text: "ok para continuar!",
            icon: "success"
        });
    } catch (error) {
        mostrarError('Faltan llenar campos');
        errors.value = error.response?.data?.errors;
    }
}

const guardarAntecedente = async () => {

    try {

        let datos = {

            atencion_id: atencion_id.value,
            atencion_formulario_id: atencion_formulario_id.value,
            paciente_id: paciente.value.id,
            area_salud_id: area_salud_id.value,
            antecedente: antecedente.value,
        }

        if (antecedente.value.id) {
            //console.log(datos);
            const { data } = await atencionService.funActualizarAntecedente(antecedente.value.id, datos);
        } else {
            //console.log(datos);
            const { data } = await atencionService.funGuardarAntecedente(datos);
            //limpiarCampos();
        }
        obtenerAntecedente(atencion_formulario_id.value);
        Swal.fire({
            title: "Antecedente guardado!",
            text: "ok para continuar!",
            icon: "success"
        });
    } catch (error) {
        mostrarError('Faltan llenar campos');
        errors.value = error.response?.data?.errors;
    }
}


const guardarEvolucion = async () => {

    try {
        let datos = {

            atencion_id: atencion_id.value,
            atencion_formulario_id: atencion_formulario_id.value,
            paciente_id: paciente.value.id,
            area_salud_id: area_salud_id.value,
            evolucion: evolucion.value,
        }
        if (evolucion.value.id) {
            //console.log(datos);
            const { data } = await atencionService.funActualizarEvolucion(evolucion.value.id, datos);
        } else {
            //console.log(datos);
            const { data } = await atencionService.funGuardarEvolucion(datos);
            //limpiarCampos();
        }
        obtenerEvolucion(atencion_formulario_id.value);
        Swal.fire({
            title: "Evolucion guardado!",
            text: "ok para continuar!",
            icon: "success"
        });
    } catch (error) {
        mostrarError('Faltan llenar campos');
        errors.value = error.response?.data?.errors;
    }
}

const guardarSignosVitales = async () => {

    try {
        let datos = {

            atencion_id: atencion_id.value,
            atencion_formulario_id: atencion_formulario_id.value,
            paciente_id: paciente.value.id,
            area_salud_id: area_salud_id.value,
            signosVitales: signosVitales.value,
            antropometricasMedidas: antropometricasMedidas.value,
            capilarMedicions: capilarMedicions.value,
            neurologica_valoracion: neurologica_valoracion.value,
        }
        if (signosVitales.value.atencion_formulario_id) {
            //console.log(datos);
            const { data } = await atencionService.funActualizarSignosVitales(signosVitales.value.id, datos);
        } else {
            //console.log(datos);
            const { data } = await atencionService.funGuardarSignosVitales(datos);
            //limpiarCampos();
        }
        obtenerSignosVitalesM(atencion_formulario_id.value);
        obtenerAntropometricaMedidaM(atencion_formulario_id.value);
        obtenerMedicionCapilarM(atencion_formulario_id.value);
        obtenerValoracionNeurologica(atencion_formulario_id.value);
        Swal.fire({
            title: "Constantes Vitales guardado!",
            text: "ok para continuar!",
            icon: "success"
        });
    } catch (error) {
        mostrarError('Faltan llenar campos');
        errors.value = error.response?.data?.errors;
    }
}

const guardarExamenFisico = async () => {

    try {

        let datos = {

            atencion_id: atencion_id.value,
            atencion_formulario_id: atencion_formulario_id.value,
            paciente_id: paciente.value.id,
            area_salud_id: area_salud_id.value,
            examenFisico: examenFisico.value,
        }

        if (examenFisico.value.id) {
            //console.log(datos);
            const { data } = await atencionService.funActualizarExamenFisico(examenFisico.value.id, datos);
        } else {
            //console.log(datos);
            const { data } = await atencionService.funGuardarExamenFisico(datos);
            //limpiarCampos();
        }
        obtenerExamenFisico(atencion_formulario_id.value);
        Swal.fire({
            title: "Examen Físico guardado!",
            text: "ok para continuar!",
            icon: "success"
        });
    } catch (error) {
        mostrarError('Faltan llenar campos');
        errors.value = error.response?.data?.errors;
    }
}

const guardarExamenTrauma = async () => {

    try {

        let datos = {

            atencion_id: atencion_id.value,
            atencion_formulario_id: atencion_formulario_id.value,
            paciente_id: paciente.value.id,
            area_salud_id: area_salud_id.value,
            examenFisicoT: examenFisicoT.value,
        }

        if (examenFisicoT.value.id) {
            //console.log(datos);
            const { data } = await atencionService.funActualizarExamenFisicoTrauma(examenFisico.value.id, datos);
        } else {
            //console.log(datos);
            const { data } = await atencionService.funGuardarExamenFisicoTrauma(datos);
            //limpiarCampos();
        }
        obtenerExamenFisicoTrauma(atencion_formulario_id.value);
        Swal.fire({
            title: "Examen Físico guardado!",
            text: "ok para continuar!",
            icon: "success"
        });
    } catch (error) {
        mostrarError('Faltan llenar campos');
        errors.value = error.response?.data?.errors;
    }
}

const guardarEmbarazo = async () => {
    //console.log(evento.value.id);
    try {

        let datos = {
            atencion_id: atencion_id.value,
            atencion_formulario_id: atencion_formulario_id.value,
            paciente_id: paciente.value.id,
            area_salud_id: area_salud_id.value,
            embarazo: embarazo.value,
        }

        if (embarazo.value.id) {
            //console.log(datos);
            const { data } = await atencionService.funActualizarEmbarazo(embarazo.value.id, datos);
        } else {
            //console.log(datos);
            const { data } = await atencionService.funGuardarEmbarazo(datos);
            //limpiarCampos();
        }
        obtenerEmbarazo(atencion_formulario_id.value);
        Swal.fire({
            title: "Embarazo guardado!",
            text: "ok para continuar!",
            icon: "success"
        });
    } catch (error) {
        mostrarError('Faltan llenar campos');
        errors.value = error.response?.data?.errors;
    }
}

const guardarExamenComplementario = async () => {

    try {

        let datos = {

            atencion_id: atencion_id.value,
            atencion_formulario_id: atencion_formulario_id.value,
            paciente_id: paciente.value.id,
            area_salud_id: area_salud_id.value,
            examenComplementario: examenComplementario.value,
        }

        if (examenComplementario.value.id) {
            //console.log(datos);
            const { data } = await atencionService.funActualizarExamenComplementario(examenComplementario.value.id, datos);
        } else {
            //console.log(datos);
            const { data } = await atencionService.funGuardarExamenComplementario(datos);
            //limpiarCampos();
        }
        obtenerExamenComplementario(atencion_formulario_id.value);
        Swal.fire({
            title: "Examen Complementario guardado!",
            text: "ok para continuar!",
            icon: "success"
        });
    } catch (error) {
        mostrarError('Faltan llenar campos');
        errors.value = error.response?.data?.errors;
    }
}

const guardarDiagnostico = async () => {

    try {

        let datos = {

            atencion_id: atencion_id.value,
            atencion_formulario_id: atencion_formulario_id.value,
            paciente_id: paciente.value.id,
            area_salud_id: area_salud_id.value,
            diagnostico: ciesP.value,
        }

        if (ciesD.value.id) {
            //console.log(datos);
            const { data } = await atencionService.funActualizarDiagnostico(ciesD.value.id, datos);
        } else {
            //console.log(datos);
            const { data } = await atencionService.funGuardarDiagnostico(datos);
            //limpiarCampos();
        }
        obtenerDiagnostico(atencion_formulario_id.value);
        Swal.fire({
            title: "Diagnostico guardado!",
            text: "ok para continuar!",
            icon: "success"
        });
    } catch (error) {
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

const mostrarPaciente = async (pac) => {
    cargando.value = true;
    preparacion_id.value = pac.id;
    atencion_formulario_id.value = pac.atencion_formulario_id;
    atencion_id.value = pac.atencion_id;
    area_salud_id.value = pac.area_salud_id;
    //console.log(pac.id);
    const response = await pacienteService.mostrar(pac.paciente.id)
    paciente.value = response.data;

    obtenerSignosVitales(preparacion_id.value);
    obtenerSignosVitalesM(atencion_formulario_id.value);
    obtenerAntropometricaMedida(preparacion_id.value);
    obtenerAntropometricaMedidaM(atencion_formulario_id.value);
    obtenerMedicionCapilar(preparacion_id.value);
    obtenerMedicionCapilarM(atencion_formulario_id.value);
    obtenerValoracionNeurologica(atencion_formulario_id.value);
    obtenerAdmision(atencion_formulario_id.value);
    obtenerInicioAtencion(atencion_formulario_id.value);
    obtenerAccVioInt(atencion_formulario_id.value);
    obtenerAntecedente(atencion_formulario_id.value);
    obtenerEvolucion(atencion_formulario_id.value);
    obtenerExamenFisico(atencion_formulario_id.value);
    obtenerExamenFisicoTrauma(atencion_formulario_id.value);
    obtenerEmbarazo(atencion_formulario_id.value);
    obtenerExamenComplementario(atencion_formulario_id.value);
    obtenerDiagnostico(atencion_formulario_id.value);
    errors.value = {};
    visible.value = false;
}

const obtenerSignosVitales = async (id) => {
    const response = await atencionService.funObtenerSignosVitale(id)
    signosVitales.value = response.data;
    //console.log(signosVitales.value);
    calcularPAM();
}

const obtenerSignosVitalesM = async (id) => {
    const response = await atencionService.funObtenerSignosVitaleM(id)
    if (response.data && Object.keys(response.data).length > 0) {
        signosVitales.value = response.data;
        calcularPAM();
    }

}

const obtenerAntropometricaMedida = async (id) => {
    const response = await atencionService.funObtenerAntropometricaMedida(id)
    antropometricasMedidas.value = response.data;
    //console.log(signosVitales.value);
    calcularIMC();
}

const obtenerAntropometricaMedidaM = async (id) => {
    const response = await atencionService.funObtenerAntropometricaMedidaM(id)
    if (response.data && Object.keys(response.data).length > 0) {
        antropometricasMedidas.value = response.data;
        calcularIMC();
    }
}

const obtenerMedicionCapilar = async (id) => {
    const response = await atencionService.funobtenerMedicionCapilar(id)
    capilarMedicions.value = response.data;
}

const obtenerMedicionCapilarM = async (id) => {
    const response = await atencionService.funobtenerMedicionCapilarM(id)
    if (response.data && Object.keys(response.data).length > 0) {
        capilarMedicions.value = response.data;
    }
}

const obtenerValoracionNeurologica = async (id) => {
    const response = await atencionService.funobtenerValoracionNeurologica(id)
    neurologica_valoracion.value = response.data || {};
}

const obtenerAdmision = async (id) => {
    const response = await atencionService.funObtenerAdmision(id)
    admision.value = response.data;

    paciente.value.fuente_informacion = admision.value.fuente_informacion;
    paciente.value.institucion_persona = admision.value.institucion_persona;
    paciente.value.telefono = admision.value.telefono;
    selectedLlegada.value = admision.value.forma_llegada;
    selectedCitaSubtipo.value = admision.value.cita_subtipo_id;
}

const obtenerInicioAtencion = async (id) => {
    const response = await atencionService.funObtenerInicioAtencion(id)
    atencion.value = response.data || {};
}

const obtenerEvolucion = async (id) => {
    const response = await atencionService.funObtenerEvolucion(id)
    evolucion.value = response.data || {};
}

const obtenerAntecedente = async (id) => {
    const response = await atencionService.funObtenerAntecedente(id)
    antecedente.value = response.data || {};

    // Asignar los arrays directamente desde el backend
    antecedente.value.antecedente = antecedente.value.antecedentes?.map(et => et.id) || []

}

const obtenerExamenFisico = async (id) => {
    const response = await atencionService.funObtenerExamenFisico(id)
    examenFisico.value = response.data || {};

    // Asignar los arrays directamente desde el backend
    examenFisico.value.examenFisico = examenFisico.value.examen_fisicos?.map(et => et.id) || []

}

const obtenerExamenFisicoTrauma = async (id) => {
    const response = await atencionService.funObtenerExamenFisicoTrauma(id)
    examenFisicoT.value = response.data || {};

}

const obtenerEmbarazo = async (id) => {
    const response = await atencionService.funObtenerEmbarazo(id)
    embarazo.value = response.data || {};

}

const obtenerAccVioInt = async (id) => {
    const response = await atencionService.funObtenerEvento(id)
    evento.value = response.data.evento || {};

    // Asignar los arrays directamente desde el backend
    evento.value.accidente = response.data.tipos_evento_agrupados.accidente || []
    evento.value.violencia = response.data.tipos_evento_agrupados.violencia || []
    evento.value.intoxicacion = response.data.tipos_evento_agrupados.intoxicación || []


    //evento.value.accidente = res.data.tipos_evento_agrupados[1] || []
    //evento.value.violencia = res.data.tipos_evento_agrupados[2] || []
    //evento.value.intoxicacion = res.data.tipos_evento_agrupados[3] || []

    // Convertir evento_tipos a array de IDs para seleccionar los checkboxes
    /*evento.value.accidente = evento.value.evento_tipos.map(et => et.id)
    evento.value.violencia = evento.value.evento_tipos.map(et => et.id)
    evento.value.intoxicacion = evento.value.evento_tipos.map(et => et.id)*/

    /*evento.value.accidente = evento.value.evento_tipos
        .filter(et => et.evento_id === 1)
        .map(et => et.id)

    evento.value.violencia = evento.value.evento_tipos
        .filter(et => et.evento_id === 2)
        .map(et => et.id)

    evento.value.intoxicacion = evento.value.evento_tipos
        .filter(et => et.evento_id === 3)
        .map(et => et.id)*/
}

const obtenerExamenComplementario = async (id) => {
    const response = await atencionService.funObtenerExamenComplementario(id)
    examenComplementario.value = response.data || {};

    // Asignar los arrays directamente desde el backend
    examenComplementario.value.examenComplementario = examenComplementario.value.examen_complementarios?.map(et => et.id) || []

}

const obtenerDiagnostico = async (id) => {
    const response = await atencionService.funObtenerDiagnostico(id)
    ciesD.value = response.data || {};
    //ciesP.value = response.data?.cie10s || [];

    // Transformar los datos de respuesta
    ciesP.value = (response.data?.cie10s || []).map(cie => ({
        id: cie.id,
        clave: cie.clave,
        nombre: cie.nombre,
        condicion: cie.pivot?.condicion || null,
        cronologia: cie.pivot?.cronologia || null
    }));

    cargando.value = false;
    
    //const diagnosticos = response?.data;

    //ciesP.value = Array.isArray(diagnosticos) ? diagnosticos : [];

    //otra forma si viene null mantener el array
    /*if (diagnostico) {
        ciesP.value = [diagnostico]; // Envolverlo en array para mantener estructura
    } else {
        ciesP.value = [];
    }*/
}

const funAddCieP = (cieAdd) => {
    // Evita duplicados
    if (!ciesP.value.some(cie => cie.id === cieAdd.id)) {
        ciesP.value.push({ id: cieAdd.id, clave: cieAdd.clave, nombre: cieAdd.nombre });
    }
    visibleCie10.value = false;
}

function onOptionChange(row) {
    //console.log(`Opción seleccionada para registro ${row.id}:`, row.selectedOption);
    // Aquí puedes poner la lógica para guardar cambios o actualizar algo
}

const removeCiePById = (id) => {
    ciesP.value = ciesP.value.filter(cie => cie.id !== id);
    console.log(ciesP.value);
};

/*function funEliCieP(row) {
    
    //alert(ciesP.value);
    //console.log(ciesP.value);
    //cnsole.log('Eliminar', row);
    // Lógica para eliminar o manejar el registro
}*/

const generarPdfPedido = async (id) => {

    const response = await atencionService.funReporte(id);

    const blob = new Blob([response.data], { type: 'application/pdf' });
    const url = window.URL.createObjectURL(blob);
    window.open(url); // Abrir en nueva pestaña

    //para descargar
    /* const link = document.createElement('a');
     link.href = url;
     link.setAttribute('download',`recibo_pedido_${id}.pdf`);
     document.body.appendChild(link);
     link.click();
 
     //limpieza
     document.body.removeChild(link);
     window.URL.revokeObjectURL(url);
 */
}


</script>