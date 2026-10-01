import { type ReactNode, createContext, useContext } from "react";

// Datos que enseñan las réplicas (encargo, criterios, perfiles, campaña). Por defecto, la búsqueda
// de candidatos de los posts 1-4; cada escena puede pedir otra variante (post 5: clientes B2B).
// Todos los nombres, empresas y mensajes son INVENTADOS.

export type Perfil = { nombre: string; puesto: string; empresa: string; ciudad: string; criterios: number; email?: string; telefono?: string };
export type CriterioPedido = { color: string; alto: number; texto: string };
export type Paso = { tipo: string; cuando: string; texto: string; escribe: number };
export type Persona = { nombre: string; rol: string; respuesta?: string; tResp?: number };

export type Contenido = {
  encargo: string;
  criteriosPedidos: CriterioPedido[];
  mensajeAgente: string;
  tituloBusqueda: string;
  nombreCampana: string;
  resumenBusqueda: string;
  perfiles: Perfil[];
  nuevos: Perfil[];
  detalles: [string, string][];
  contacto: [string, string][];
  criteriosPerfil: [string, string][]; // [criterio, porqué] del primer perfil
  pasos: Paso[];
  responden: Persona[];
  esperan: Persona[];
  elegido: number; // el que se destaca al final de la campaña
  contactoDeSerie: boolean; // email y teléfono ya en cada ficha, sin pedirlos por el chat
};

export type Variante = "candidatos" | "b2b-ideal" | "b2b-lista";

const SEGUIMIENTOS: Paso[] = [
  { tipo: "Follow-up", cuando: "No reply · 3 days", texto: "{{firstName}}, por si se te pasó: ¿te encaja hablarlo 10 minutos esta semana?", escribe: 0.8 },
  { tipo: "Follow-up", cuando: "No reply · 5 days", texto: "No te escribo más después de este. Si en algún momento te interesa, aquí estoy.", escribe: 0.8 },
];

const RESPONDEN_CANDIDATOS: Persona[] = [
  { nombre: "Elena M.", rol: "Sales Director · SaaS", respuesta: "Hola, sí me interesa. ¿Me cuentas más?", tResp: 20.5 },
  { nombre: "Carlos R.", rol: "Head of Sales · HR Tech", respuesta: "Hola David, me interesa. ¿Lo hablamos el jueves?", tResp: 20.9 },
  { nombre: "Tomás G.", rol: "Country Manager · Software", respuesta: "Encaja con lo que busco. ¿Es en remoto?", tResp: 21.3 },
  { nombre: "Sofía L.", rol: "Sales Manager · B2B", respuesta: "Gracias por escribir. Cuéntame, sí.", tResp: 21.7 },
];

const CANDIDATOS: Contenido = {
  encargo:
    "Busco un responsable de ventas para una empresa de software en Barcelona. Tiene que haber vendido a departamentos de RRHH y hablar inglés con soltura. Si viene de startup y ha montado un equipo desde cero, mejor. Nadie de las grandes consultoras.",
  criteriosPedidos: [
    { color: "rgb(0, 0, 255)", alto: 77, texto: "Ocupa un puesto de dirección comercial en una empresa de software en España, con más de 5 años vendiendo software" },
    { color: "rgb(0, 128, 0)", alto: 77, texto: "Experiencia demostrada vendiendo soluciones de software a departamentos de Recursos Humanos (RRHH)" },
    { color: "rgb(255, 165, 0)", alto: 40, texto: "Inglés fluido (nivel profesional)" },
    { color: "rgb(255, 0, 0)", alto: 77, texto: "Ha trabajado en una startup y ha montado un equipo de ventas desde cero (preferible, pero no imprescindible)" },
    { color: "rgb(238, 130, 238)", alto: 58, texto: "No ha trabajado anteriormente en grandes consultoras" },
  ],
  mensajeAgente:
    "¡Genial! Me pongo con esta nueva búsqueda. Dame un par de minutos y te entrego los primeros 20 resultados para que veas si son lo que buscas.",
  tituloBusqueda: "Responsable de ventas · software",
  nombreCampana: "Responsable de ventas",
  resumenBusqueda:
    "Busco un responsable de ventas para una empresa de software en Barcelona. Tiene que haber vendido a departamentos de RRHH y hablar inglés con soltura…",
  perfiles: [
    { nombre: "Laura M.", puesto: "Directora comercial", empresa: "Software de RRHH", ciudad: "Madrid", criterios: 5 },
    { nombre: "Marc P.", puesto: "Head of Sales", empresa: "SaaS B2B", ciudad: "Barcelona", criterios: 5 },
    { nombre: "Sergio R.", puesto: "Director de ventas", empresa: "Startup HR tech", ciudad: "Valencia", criterios: 5 },
    { nombre: "Ana G.", puesto: "Sales Manager", empresa: "Software de nóminas", ciudad: "Madrid", criterios: 5 },
    { nombre: "Pablo V.", puesto: "Country Manager", empresa: "Plataforma de talento", ciudad: "Bilbao", criterios: 5 },
    { nombre: "Nerea C.", puesto: "Directora de ventas", empresa: "SaaS de formación", ciudad: "Sevilla", criterios: 5 },
  ],
  nuevos: [
    { nombre: "Jordi T.", puesto: "Director comercial", empresa: "Software de talento", ciudad: "Barcelona", criterios: 5 },
    { nombre: "Elena S.", puesto: "Head of Sales Iberia", empresa: "HR SaaS", ciudad: "Madrid", criterios: 5 },
    { nombre: "Iván R.", puesto: "Sales Director", empresa: "Software de selección", ciudad: "Zaragoza", criterios: 5 },
  ],
  detalles: [
    ["Title", "Directora comercial"],
    ["Company", "Software de RRHH (40 empleados)"],
    ["Location", "Madrid, Spain"],
    ["LinkedIn", "linkedin.com/in/laura-m-••••••"],
  ],
  contacto: [
    ["Email", "laura.m••••@••••••.com"],
    ["Phone", "+34 6•• ••• •••"],
  ],
  criteriosPerfil: [
    ["Dirección comercial en software, España, 5+ años", "Directora comercial desde 2017 en una empresa de software de Madrid."],
    ["Ha vendido a departamentos de RRHH", "Su empresa vende software a equipos de RRHH; ella lleva esas cuentas."],
    ["Inglés fluido", "Lleva cuentas internacionales y su perfil está escrito en inglés."],
    ["Startup y equipo desde cero (preferible)", "Primera comercial de la empresa; hoy dirige un equipo de 7."],
    ["No viene de grandes consultoras", "Toda su carrera en empresas de producto, ninguna consultora."],
  ],
  pasos: [
    { tipo: "Connection request", cuando: "Day 0", texto: "Hola {{firstName}}, he visto que llevas las ventas de {{companyName}} a equipos de RRHH. Me gustaría conectar.", escribe: 1.4 },
    { tipo: "Message", cuando: "When they accept", texto: "Gracias por aceptar. Busco a alguien que dirija las ventas de una empresa de software en Barcelona. ¿Te cuento?", escribe: 1.0 },
    ...SEGUIMIENTOS,
  ],
  responden: RESPONDEN_CANDIDATOS,
  esperan: [
    { nombre: "Laura P.", rol: "Sales Director · Fintech" },
    RESPONDEN_CANDIDATOS[0],
    { nombre: "Marc S.", rol: "Head of Sales · SaaS" },
    RESPONDEN_CANDIDATOS[1],
    { nombre: "Sergio F.", rol: "Sales Manager · Software" },
    { nombre: "Ana B.", rol: "Account Director · HR Tech" },
    { nombre: "Pablo V.", rol: "Sales Lead · B2B" },
  ],
  elegido: 1,
  contactoDeSerie: false,
};

// ── Post 5: buscar clientes (B2B) ─────────────────────────────────────────────
const RESPONDEN_B2B: Persona[] = [
  { nombre: "Lucía F.", rol: "CEO · Nubio", respuesta: "Hola, sí. ¿Me cuentas más?", tResp: 20.5 },
  { nombre: "Andrés P.", rol: "Director comercial · Kraftia", respuesta: "Me interesa. ¿Lo hablamos el jueves?", tResp: 20.9 },
  { nombre: "Valeria R.", rol: "Head of Sales · Datalia", respuesta: "Justo lo estamos mirando. ¿Tienes un ejemplo?", tResp: 21.3 },
  { nombre: "Martín G.", rol: "CEO · Tecnova", respuesta: "Gracias por escribir. Cuéntame, sí.", tResp: 21.7 },
];

const B2B_LISTA: Contenido = {
  encargo:
    "Quiero llegar a los directores comerciales y a los CEOs de estas 30 empresas: Nubio, Kraftia, Datalia, Tecnova, Lumbra, Ventix, Ondara, Coremia, Brisa Labs, Sinergo… Si en alguna no hay director comercial, me vale quien lleve las ventas.",
  criteriosPedidos: [
    { color: "rgb(0, 0, 255)", alto: 58, texto: "Trabaja ahora en una de las 30 empresas de tu lista" },
    { color: "rgb(0, 128, 0)", alto: 58, texto: "Es CEO o dirige el área comercial (dirección comercial, Head of Sales)" },
    { color: "rgb(255, 165, 0)", alto: 58, texto: "Si no hay dirección comercial, quien lleve las ventas de la empresa" },
  ],
  mensajeAgente: "¡Genial! Me pongo con esta búsqueda. Voy empresa por empresa y te entrego los primeros 20 resultados para que veas si son lo que buscas.",
  tituloBusqueda: "Dirección comercial y CEOs · 30 empresas",
  nombreCampana: "Clientes B2B",
  resumenBusqueda: "Quiero llegar a los directores comerciales y a los CEOs de estas 30 empresas: Nubio, Kraftia, Datalia, Tecnova, Lumbra, Ventix…",
  perfiles: [
    { nombre: "Lucía F.", puesto: "CEO", empresa: "Nubio", ciudad: "Madrid", criterios: 3, email: "lucia.f••••@nubio.io", telefono: "+34 6•• ••• •••" },
    { nombre: "Andrés P.", puesto: "Director comercial", empresa: "Kraftia", ciudad: "Barcelona", criterios: 3, email: "andres.p••••@kraftia.com", telefono: "+34 6•• ••• •••" },
    { nombre: "Valeria R.", puesto: "Head of Sales", empresa: "Datalia", ciudad: "Ciudad de México", criterios: 3, email: "valeria.r••••@datalia.mx", telefono: "+52 55 •••• ••••" },
    { nombre: "Martín G.", puesto: "CEO", empresa: "Tecnova", ciudad: "Buenos Aires", criterios: 3, email: "martin.g••••@tecnova.com.ar", telefono: "+54 9 11 •••• ••••" },
    { nombre: "Irene S.", puesto: "Directora comercial", empresa: "Lumbra", ciudad: "Valencia", criterios: 3, email: "irene.s••••@lumbra.es", telefono: "+34 6•• ••• •••" },
    { nombre: "Diego M.", puesto: "Head of Sales", empresa: "Ventix", ciudad: "Bogotá", criterios: 3, email: "diego.m••••@ventix.co", telefono: "+57 3•• ••• ••••" },
  ],
  nuevos: [
    { nombre: "Sara N.", puesto: "CEO", empresa: "Ondara", ciudad: "Sevilla", criterios: 3, email: "sara.n••••@ondara.es", telefono: "+34 6•• ••• •••" },
    { nombre: "Hugo L.", puesto: "Director comercial", empresa: "Coremia", ciudad: "Santiago de Chile", criterios: 3, email: "hugo.l••••@coremia.cl", telefono: "+56 9 •••• ••••" },
    { nombre: "Paula D.", puesto: "CEO", empresa: "Brisa Labs", ciudad: "Lima", criterios: 3, email: "paula.d••••@brisalabs.pe", telefono: "+51 9•• ••• •••" },
  ],
  detalles: [
    ["Title", "CEO y cofundadora"],
    ["Company", "Nubio (35 empleados)"],
    ["Location", "Madrid, Spain"],
    ["LinkedIn", "linkedin.com/in/lucia-f-••••••"],
  ],
  contacto: [
    ["Email", "lucia.f••••@nubio.io"],
    ["Phone", "+34 6•• ••• •••"],
  ],
  criteriosPerfil: [
    ["Trabaja en una de las 30 empresas", "CEO de Nubio, una de las empresas de tu lista, desde 2021."],
    ["CEO o dirección comercial", "Es la CEO y cofundadora de la empresa."],
    ["Lleva las ventas", "Nubio no tiene director comercial: las ventas grandes las cierra ella."],
  ],
  pasos: [
    { tipo: "Connection request", cuando: "Day 0", texto: "Hola {{firstName}}, he visto que llevas el área comercial de {{companyName}}. Me gustaría conectar.", escribe: 1.4 },
    { tipo: "Message", cuando: "When they accept", texto: "Gracias por aceptar. Ayudamos a empresas como {{companyName}} a conseguir más reuniones con clientes. ¿Te cuento cómo?", escribe: 1.0 },
    ...SEGUIMIENTOS,
  ],
  responden: RESPONDEN_B2B,
  esperan: [
    { nombre: "Irene S.", rol: "Directora comercial · Lumbra" },
    RESPONDEN_B2B[0],
    { nombre: "Diego M.", rol: "Head of Sales · Ventix" },
    RESPONDEN_B2B[1],
    { nombre: "Sara N.", rol: "CEO · Ondara" },
    { nombre: "Hugo L.", rol: "Director comercial · Coremia" },
    { nombre: "Paula D.", rol: "CEO · Brisa Labs" },
  ],
  elegido: 1,
  contactoDeSerie: true,
};

const B2B_IDEAL: Contenido = {
  ...B2B_LISTA,
  encargo:
    "Busco fundadores de startups de software B2B en España y Latinoamérica, de 10 a 60 empleados, que hayan cerrado una ronda de inversión en el último año.",
  criteriosPedidos: [
    { color: "rgb(0, 0, 255)", alto: 58, texto: "Fundador/a o CEO de una startup de software B2B" },
    { color: "rgb(0, 128, 0)", alto: 58, texto: "La empresa tiene sede en España o en Latinoamérica" },
    { color: "rgb(255, 165, 0)", alto: 40, texto: "Entre 10 y 60 empleados" },
    { color: "rgb(255, 0, 0)", alto: 58, texto: "Ha cerrado una ronda de inversión en los últimos 12 meses" },
  ],
  mensajeAgente: CANDIDATOS.mensajeAgente,
};

export const CONTENIDOS: Record<Variante, Contenido> = {
  candidatos: CANDIDATOS,
  "b2b-ideal": B2B_IDEAL,
  "b2b-lista": B2B_LISTA,
};

const ContextoContenido = createContext<Contenido>(CANDIDATOS);

export const ProveedorContenido: React.FC<{ variante?: Variante; children: ReactNode }> = ({ variante, children }) => (
  <ContextoContenido.Provider value={CONTENIDOS[variante ?? "candidatos"]}>{children}</ContextoContenido.Provider>
);

export const useContenido = () => useContext(ContextoContenido);
