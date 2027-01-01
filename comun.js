// Entretejidas · datos y funciones que comparten la tienda (index.html) y el panel (panel.html)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager, doc, getDoc, getDocFromCache }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

export const app = initializeApp({
  apiKey: "AIzaSyCUXPPvrvV8L53EML3EV48zzonR5F8hZXU",
  authDomain: "entretejidas-c8f9a.firebaseapp.com",
  projectId: "entretejidas-c8f9a",
  storageBucket: "entretejidas-c8f9a.firebasestorage.app",
  messagingSenderId: "754747394152",
  appId: "1:754747394152:web:f087478ba1ac754e67d3dd"
});
export const db = initializeFirestore(app, {
  localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() })
});

/* ---------- Textos editables. Cada campo: [clave, nombre en el panel, texto inicial, "largo" si es un párrafo] ----------
   {minimo} se reemplaza solo por el mínimo de compra. */
export const GRUPOS = [
  ["Barra y menú", [
    ["barra", "Barra de arriba", "Hecho a mano en Capital, San Juan · Compra mínima {minimo} · Envíos a todo el país"],
    ["lema", "Frase debajo del nombre", "Bosque & Macramé"],
    ["menuCatalogo", "Menú: catálogo", "Catálogo"],
    ["menuHilos", "Menú: colores de hilo", "Colores"],
    ["menuOfertas", "Menú: ofertas", "Ofertas"],
    ["menuHistoria", "Menú: historia", "Historia"],
    ["menuPiedras", "Menú: piedras", "Piedras"],
    ["menuCuidados", "Menú: cuidados", "Cuidados"],
    ["menuPreguntas", "Menú: preguntas", "Preguntas"]
  ]],
  ["Portada", [
    ["heroAntes", "Texto chico de arriba", "Hecho a mano con magia y naturaleza"],
    ["heroTitulo", "Título", "Pequeños amuletos tejidos"],
    ["heroTitulo2", "Título, parte en mostaza", "para tu historia"],
    ["heroTexto", "Párrafo", "Pulseras, collares y dijes en macramé artesanal con piedras naturales y perlas. Cada pieza se teje a pedido desde Capital, San Juan, Argentina.", "largo"],
    ["heroBoton", "Botón principal", "Explorar el catálogo"],
    ["heroBoton2", "Botón de WhatsApp", "Personalizá el tuyo"]
  ]],
  ["Catálogo", [
    ["catAntes", "Texto chico de arriba", "Nuestras creaciones"],
    ["catTitulo", "Título", "El rincón mágico"],
    ["catTexto", "Párrafo", "Tocá cualquier pieza para ver las fotos, elegir el color de hilo y sumarla al carrito.", "largo"],
    ["catTodas", "Nombre del filtro que muestra todo", "Todas"],
    ["catVacio", "Mensaje cuando no hay productos", "Estamos tejiendo las próximas piezas. Escribinos y te contamos qué hay disponible.", "largo"]
  ]],
  ["Colores de hilo", [
    ["hlAntes", "Texto chico de arriba", "Elegí tu color"],
    ["hlTitulo", "Título", "Nuestros hilos"],
    ["hlTexto", "Párrafo", "Contamos con una amplia gama de colores para que puedas elegir el que más resuene con vos y tu energía.", "largo"],
    ["hlBoton", "Botón de WhatsApp", "Quiero algo en este color"],
    ["hlAviso", "Aviso sobre los colores", "Imágenes ilustrativas. El tono puede variar un poco según la pantalla."]
  ]],
  ["Ofertas", [
    ["ofAntes", "Texto chico de arriba", "Promos del mes"],
    ["ofTitulo", "Título", "El baúl de las ofertas"],
    ["ofTexto", "Párrafo", "Combos especiales y descuentos por tiempo limitado. Consultá por tarjetas de regalo para regalar magia.", "largo"],
    ["ofBoton", "Botón de cada oferta", "Lo quiero"],
    ["ofVacio", "Mensaje cuando no hay ofertas", "Pronto sumamos nuevas ofertas. Mientras tanto, podés regalar una tarjeta con el monto que elijas.", "largo"],
    ["ofBotonVacio", "Botón cuando no hay ofertas", "Consultar por tarjetas de regalo"]
  ]],
  ["Historia", [
    ["hiAntes", "Texto chico de arriba", "Un poquito de magia"],
    ["hiTitulo", "Título", "Nuestra historia"],
    ["hiTexto", "Párrafo", "Entretejidas nació del amor por los nudos pacientes, los hilos suaves y la energía de la naturaleza. Cada pulsera, collar o amuleto se teje a mano en Capital, San Juan, cuidando cada detalle para que lleves con vos una pieza única, delicada y hecha con intención.", "largo"]
  ]],
  ["Piedras y cuidados", [
    ["piAntes", "Piedras: texto chico", "Tesoros del bosque"],
    ["piTitulo", "Piedras: título", "Significado de las piedras"],
    ["piTexto", "Piedras: párrafo", "Tocá un cristal para conocer su significado. Cada piedra tiene su propio valor, por eso el precio de una pieza puede cambiar según la que elijas.", "largo"],
    ["piBoton", "Piedras: botón de WhatsApp", "Quiero algo con esta piedra"],
    ["piAviso", "Piedras: aviso", "Son significados tradicionales y simbólicos, no reemplazan la consulta médica o psicológica. Cada piedra es única: su color y sus vetas pueden variar.", "largo"],
    ["pdAviso", "Aviso en los productos con piedra a elección", "El precio cambia según la piedra que elijas, porque no todas tienen el mismo valor."],
    ["cuAntes", "Cuidados: texto chico", "Mimos para tus piezas"],
    ["cuTitulo", "Cuidados: título", "Cuidados del macramé"]
  ]],
  ["Preguntas y pie de página", [
    ["faAntes", "Preguntas: texto chico", "Dudas comunes"],
    ["faTitulo", "Preguntas: título", "Preguntas frecuentes"],
    ["pieTexto", "Pie de página", "Capital, San Juan, Argentina · Accesorios hechos a mano"]
  ]]
];

/* Listas editables: [clave, nombre, campos de cada renglón] */
export const LISTAS = [
  ["beneficios", "Franja debajo de la portada", [["t", "Texto"]], "Portada"],
  ["tarjetas", "Recuadros al lado de la historia", [["t", "Título"], ["d", "Texto", "largo"]], "Historia"],
  ["cuidados", "Consejos de cuidado", [["t", "Consejo", "largo"]], "Piedras y cuidados"],
  ["preguntas", "Preguntas frecuentes", [["t", "Pregunta"], ["d", "Respuesta", "largo"]], "Preguntas y pie de página"]
];

const textos = {};
GRUPOS.forEach(([, campos]) => campos.forEach(([k, , v]) => textos[k] = v));

export const INICIAL = {
  textos,
  minimo: 10000,
  wa: "5492645298031",
  ig: "entretejidas.sj",
  categorias: [
    { id: "collares", n: "El rincón de los collares" },
    { id: "amuletos", n: "Pequeños amuletos" },
    { id: "tesoros", n: "Tesoros del bosque" },
    { id: "especiales", n: "Creaciones especiales" }
  ],
  banners: { hero: "hero.jpg", heroCel: "hero-celular.jpg", ofertas: "agua.jpg", historia: "pieza-perla-2.jpg" },
  // Carta de hilos: id, nombre, color de referencia y foto
  hilos: [
    { id: "blanco", n: "Blanco", c: "#E2D7C2", f: "hilo-blanco.jpg" },
    { id: "natural", n: "Natural", c: "#D8BEA2", f: "hilo-natural.jpg" },
    { id: "pistacho", n: "Pistacho", c: "#DFE07A", f: "hilo-pistacho.jpg" },
    { id: "amarillo", n: "Amarillo", c: "#EAD531", f: "hilo-amarillo.jpg" },
    { id: "mostaza", n: "Mostaza", c: "#C98E2A", f: "hilo-mostaza.jpg" },
    { id: "mango", n: "Mango", c: "#EB8F18", f: "hilo-mango.jpg" },
    { id: "naranja", n: "Naranja", c: "#EE3B23", f: "hilo-naranja.jpg" },
    { id: "rojo", n: "Rojo", c: "#E3192A", f: "hilo-rojo.jpg" },
    { id: "fucsia", n: "Fucsia", c: "#C9234C", f: "hilo-fucsia.jpg" },
    { id: "coral", n: "Coral", c: "#F28B65", f: "hilo-coral.jpg" },
    { id: "rosa", n: "Rosa bebé", c: "#EEBEB6", f: "hilo-rosa.jpg" },
    { id: "lila", n: "Lila", c: "#B9AAC6", f: "hilo-lila.jpg" },
    { id: "violeta", n: "Violeta", c: "#633C79", f: "hilo-violeta.jpg" },
    { id: "azul-noche", n: "Azul noche", c: "#333A52", f: "hilo-azul-noche.jpg" },
    { id: "azul-francia", n: "Azul francia", c: "#1C56BF", f: "hilo-azul-francia.jpg" },
    { id: "turquesa", n: "Turquesa", c: "#149EDB", f: "hilo-turquesa.jpg" },
    { id: "celeste", n: "Celeste", c: "#AFD8EC", f: "hilo-celeste.jpg" },
    { id: "aguamarina", n: "Aguamarina", c: "#7DE2D4", f: "hilo-aguamarina.jpg" },
    { id: "lima", n: "Verde lima", c: "#B5D72A", f: "hilo-lima.jpg" },
    { id: "limon", n: "Lima limón", c: "#CDED42", f: "hilo-limon.jpg" },
    { id: "manzana", n: "Verde manzana", c: "#74DE6A", f: "hilo-manzana.jpg" },
    { id: "bosque", n: "Verde bosque", c: "#5A9266", f: "hilo-bosque.jpg" },
    { id: "petroleo", n: "Verde petróleo", c: "#1D847F", f: "hilo-petroleo.jpg" },
    { id: "tostado", n: "Tostado", c: "#B98556", f: "hilo-tostado.jpg" },
    { id: "terracota", n: "Terracota", c: "#B4623A", f: "hilo-terracota.jpg" },
    { id: "gris-claro", n: "Gris claro", c: "#BBB8BA", f: "hilo-gris-claro.jpg" },
    { id: "gris-oscuro", n: "Gris oscuro", c: "#454441", f: "hilo-gris-oscuro.jpg" },
    { id: "negro", n: "Negro", c: "#1E1E20", f: "hilo-negro.jpg" }
  ],
  // Listas de piedras: cada collar usa una. Cada piedra guarda su precio y si hay stock en cada lista
  formas: [{ id: "entera", n: "Piedra entera" }, { id: "escalla", n: "Escallas" }],
  gemasV: 2,
  gemas: [
    { id: "turmalina-negra", n: "Turmalina negra", c: "#1B1B1A", c2: "#6B6A68", d: "De tonalidades negras y profundas, es una piedra tradicionalmente asociada con la protección energética y el enraizamiento. Se la vincula con la capacidad de alejar las energías negativas, fortalecer los límites personales y aportar estabilidad frente a situaciones difíciles.", en: {} },
    { id: "cuarzo-rosa", n: "Cuarzo rosa", c: "#D592A0", c2: "#F0CBD0", d: "Con sus suaves tonalidades rosadas, es conocido como la piedra del amor. Se lo asocia con el amor incondicional, la armonía emocional y la autoestima. Tradicionalmente se elige para cultivar vínculos saludables, fortalecer el amor propio y conectar con la sensibilidad.", en: {} },
    { id: "amatista", n: "Amatista", c: "#7A569A", c2: "#CFC2D8", d: "De tonalidades violetas, es una piedra vinculada con la espiritualidad, la intuición y la serenidad. Se la asocia con la calma mental, la claridad interior y la meditación. Muy elegida para acompañar procesos de introspección y conexión espiritual.", en: {} },
    { id: "citrino", n: "Citrino", c: "#DFA428", c2: "#F6DB83", d: "De tonos amarillos y dorados, es conocido como la piedra de la abundancia. Se lo asocia con la prosperidad, la alegría y la confianza personal. Tradicionalmente se elige para estimular la creatividad, atraer nuevas oportunidades y acompañar proyectos.", en: {} },
    { id: "cuarzo-verde", n: "Cuarzo verde", c: "#1C5B4B", c2: "#5E9C88", d: "De tonalidades verdes y naturales, es una piedra asociada con la renovación, la esperanza y el equilibrio emocional. Se lo vincula con la apertura a nuevas oportunidades, la tranquilidad y el crecimiento personal.", en: {} },
    { id: "aguamarina", n: "Aguamarina", c: "#2C9A9B", c2: "#9CD0D0", d: "Con sus delicadas tonalidades celestes y azuladas, evoca la serenidad del océano. Se la asocia con la comunicación sincera, la claridad mental y la tranquilidad emocional. Tradicionalmente se elige para favorecer la expresión personal y conectar con la paz interior.", en: {} },
    { id: "onix-cielo", n: "Ónix cielo", c: "#4677A8", c2: "#A9C6E2", d: "Con sus tonalidades celestes y vetas marrones, evoca la serenidad del cielo andino. Se la asocia con la calma mental y los estados meditativos profundos. Muy elegida para espacios de relajación, descanso y bijouterie espiritual.", en: {} },
    { id: "aragonita", n: "Aragonita", c: "#C76A14", c2: "#F0BE8C", d: "De tonos naranjas y amarillos con vetas blancas, es una piedra solar y energizante. Tradicionalmente se la vincula con la creatividad, la seguridad personal y la vitalidad, y se la elige en momentos de cambio o de cansancio emocional.", en: {} },
    { id: "trinita", n: "Trinita", c: "#86968A", c2: "#3E4745", d: "Verdosa, con puntitos negros, grises y blancos: tiene un aspecto rústico y fuerte. Se la asocia con el coraje, la voluntad y el propósito, y acompaña simbólicamente a quienes toman decisiones o inician proyectos.", en: {} },
    { id: "estromatolito", n: "Estromatolito", c: "#2A1C15", c2: "#C08A55", d: "Formado por organismos ancestrales, es una de las huellas de vida más antiguas del planeta. Se lo vincula con la sabiduría antigua, los ciclos vitales y soltar lo viejo. Muy usado en meditaciones profundas.", en: {} },
    { id: "creta", n: "Creta", c: "#DFC184", c2: "#8C6E3B", d: "Formada por sedimentos orgánicos fosilizados, su estética suave invita a la calma. Se la asocia con los procesos de cambio emocional y con recuperar el propio eje.", en: {} },
    { id: "rosa-mangu", n: "Rosa mangú", c: "#CDA391", c2: "#EBD0C4", d: "Un rosa suave y contenedor. Muy usada en trabajos de amor propio y autoestima, y tradicionalmente vinculada con el chakra del corazón. Perfecta para bijouterie con intención.", en: {} },
    { id: "verde-guatemala", n: "Verde Guatemala", c: "#2F5A4E", c2: "#6E9488", d: "Un verde intenso y natural. Se lo asocia con la limpieza de la energía mental, el orden interior y el pensamiento claro. Ideal para acompañar espacios de trabajo y de estudio.", en: {} },
    { id: "onix-gris", n: "Ónix gris", c: "#555865", c2: "#B4B2B8", d: "Similar al ónix cielo pero completamente en grises, es una piedra de centro y estructura. Se la vincula con mantener la calma en medio del caos y con la estabilidad emocional a la hora de decidir.", en: {} },
    { id: "rojo-tolar", n: "Rojo Tolar", c: "#8F2E18", c2: "#C98273", d: "Rojiza y amarronada, vibrante y terrenal. Se la asocia con el chakra raíz, la pasión por la vida y el impulso a la acción. Muy elegida para momentos de estancamiento.", en: {} },
    { id: "verde-alpe", n: "Verde Alpe", c: "#26231F", c2: "#7F8A76", d: "Predominantemente negra, con tonos verdes suaves y característicos. Se la vincula con la calma del corazón y el alivio emocional. Muy usada para acompañar procesos personales y armonizar ambientes.", en: {} },
    { id: "marron-mendoza", n: "Marrón Mendoza", c: "#B87F1E", c2: "#E0BB6C", d: "Su nombre no es geológico: también se la conoce como ónix marrón. Se la asocia con el anclaje profundo a la tierra, la seguridad, el orden interno y la protección energética.", en: {} },
    { id: "bardiglio", n: "Bardiglio", c: "#666B75", c2: "#C3C7CB", d: "Mármol gris veteado. Se lo vincula con la firmeza interior y la contención: acompaña simbólicamente a quienes buscan fortalecer sus límites y su confianza.", en: {} },
    { id: "negro-andino", n: "Negro andino", c: "#10131A", c2: "#3A3D44", d: "Carbonato de calcio negro, sin vetas y de brillo suave. Es una de las piedras más elegidas para la protección: se la asocia con la fuerza, la limpieza energética y con cortar las energías densas.", en: {} },
    { id: "marmol-onix", n: "Mármol ónix", c: "#867F38", c2: "#C9C795", d: "De vetas translúcidas en verdes, blancos y marrones, une lo estético y lo espiritual. Se lo vincula con la claridad emocional, suavizar tensiones y liberar bloqueos. Se extrae en La Toma.", en: {} },
    { id: "onix-blanco", n: "Ónix blanco", c: "#E6E1D8", c2: "#FFFFFF", d: "Piedra de pureza y claridad. Se la asocia con liberar tensiones y traer luz a situaciones confusas. Ideal para meditación, decoración armónica y bijouterie de protección sutil.", en: {} },
    { id: "marmol-inca", n: "Mármol inca", c: "#EDCF9D", c2: "#D29A62", d: "De tonos neutros y vetas rosadas elegantes. Representa la sabiduría ancestral y el equilibrio, y se lo vincula con el poder interior calmo y la alineación espiritual.", en: {} },
    { id: "cuarzo-cristal", n: "Cuarzo cristal", c: "#DDE7E4", c2: "#FFFFFF", d: "Armonía, claridad y energía renovada.", en: {} },
    { id: "ojo-de-tigre", n: "Ojo de tigre", c: "#B8772A", c2: "#5A3512", d: "Protección, confianza y fuerza interior.", en: {} },
    { id: "labradorita", n: "Labradorita", c: "#4F8E9B", c2: "#C9B46A", d: "Magia, transformación y creatividad.", en: {} },
    { id: "piedra-luna", n: "Piedra luna", c: "#D9DEE8", c2: "#FFFFFF", d: "Vinculada a la intuición y los nuevos comienzos.", en: {} },
    { id: "onix-negro", n: "Ónix negro", c: "#1F1F22", c2: "#55555C", d: "Un amuleto de protección.", en: {} },
    { id: "cuarzo-blanco", n: "Cuarzo blanco", c: "#F1F1EC", c2: "#D8DAD4", d: "Asociada a la claridad y la energía renovada.", en: {} }
  ],
  beneficios: [{ t: "Hecho a mano en San Juan" }, { t: "Elegí tu color de hilo" }, { t: "Mínimo {minimo} por pedido" }, { t: "Envíos a todo el país" }],
  tarjetas: [
    { t: "Regalos y combos", d: "Sets listos para regalar y tarjetas de regalo con el monto que elijas." },
    { t: "Personalizá el tuyo", d: "Elegí el color de hilo y consultanos por WhatsApp para cambiar el color de las perlas." },
    { t: "Más vendidos", d: "Los favoritos de nuestras clientas, siempre listos para tejer en tus tonos." },
    { t: "Nuevos ingresos", d: "Creaciones de temporada inspiradas en el bosque, flores y cristales." }
  ],
  cuidados: [
    { t: "Evitá mojarlos en la pileta, el mar o la ducha prolongada para cuidar los hilos y las perlas." },
    { t: "Guardalos en un lugar seco y separados de perfumes o cremas." },
    { t: "Si necesitás limpiarlos, hacelo suavemente con un paño húmedo y secalos a la sombra." },
    { t: "Las piedras naturales agradecen un rato de luz suave para conservar su brillo." }
  ],
  preguntas: [
    { t: "¿Cuál es el mínimo de compra?", d: "El monto mínimo de compra es de {minimo}. Podés combinar varios productos hasta alcanzarlo." },
    { t: "¿Cuáles son los medios de pago?", d: "Podés abonar una seña por Mercado Pago y el resto en efectivo al retirar, o pagar el total por Mercado Pago." },
    { t: "¿Cómo hacen las entregas y envíos?", d: "Retiro por Capital, San Juan (dirección por privado), Uber, entregas personales por zona, envíos a otras provincias y consultas internacionales." },
    { t: "¿Puedo cambiar el color de las perlas?", d: "¡Sí! El color del hilo lo elegís en el producto, y para cambiar las perlas nos escribís por WhatsApp para ver el stock disponible." }
  ],
  pagos: ["Seña por Mercado Pago + resto en efectivo", "Total por Mercado Pago"],
  entregas: ["Retiro por Capital, San Juan (dirección por privado)", "Envío por Uber", "Entrega personal (costo según zona)", "Envío a otra provincia", "Consulta por envío internacional"]
};

export function completar(guardado) {
  const g = guardado || {};
  const c = { ...structuredClone(INICIAL), ...structuredClone(g) };
  c.textos = { ...INICIAL.textos, ...(g.textos || {}) };
  c.banners = { ...INICIAL.banners, ...(g.banners || {}) };
  // Datos guardados antes de las listas: se completan con la guía de piedras sin perder fotos, precios ni piedras propias
  if (g.gemas && !(g.gemasV >= 2)) {
    const pasar = o => (typeof o?.precio === "number" ? { entera: { p: o.precio, s: !o.agotado } } : {});
    c.gemas = structuredClone(INICIAL.gemas).map(x => { const o = g.gemas.find(y => y.id === x.id); return { ...x, ...(o?.f ? { f: o.f } : {}), en: pasar(o) }; });
    g.gemas.filter(o => !c.gemas.some(x => x.id === o.id)).forEach(o => c.gemas.push({ id: o.id, n: o.n, c: o.c, d: o.d || "", ...(o.f ? { f: o.f } : {}), en: pasar(o) }));
    if (c.textos.piTexto === "Cada piedra tiene su propio valor, por eso el precio de una pieza puede cambiar según la que elijas.") c.textos.piTexto = INICIAL.textos.piTexto;
    c.gemasV = 2;
  }
  return c;
}

const plano = s => String(s).trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
export const hiloPorNombre = (cfg, n) => cfg.hilos.find(h => plano(h.n) === plano(n));
// Colores que ofrece un producto: los hilos elegidos más los escritos a mano
export function coloresDe(cfg, p) {
  const ids = p.todosHilos ? cfg.hilos.map(h => h.id) : p.hilos || [], r = cfg.hilos.filter(h => ids.includes(h.id)).map(h => ({ ...h, foto: p.fotosHilo?.[h.id] }));
  (p.colores || []).forEach(n => { const h = hiloPorNombre(cfg, n); if (h) { if (!r.some(x => x.id === h.id)) r.push({ ...h }); } else r.push({ n }); });
  return r;
}

// Piedras que se pueden elegir en un producto: las de su lista que tienen stock y precio
export const llevaPiedra = p => !!(p.forma || p.todasPiedras || p.piedras?.length);
export const formaDe = (cfg, p) => cfg.formas.find(f => f.id === (p.forma || "entera")) || cfg.formas[0];
export const hayEn = (g, f) => !!(g.en?.[f]?.s && typeof g.en[f].p === "number");
export function piedrasDe(cfg, p) {
  if (!llevaPiedra(p)) return [];
  const f = formaDe(cfg, p)?.id, solo = p.todasPiedras ? [] : p.piedras || [];
  return cfg.gemas.filter(g => g.n && hayEn(g, f) && (!solo.length || solo.includes(g.id))).map(g => ({ ...g, precio: g.en[f].p, foto: p.fotosPiedra?.[g.id] }));
}

export const esc = s => String(s ?? "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
export const precio = n => "$" + Number(n || 0).toLocaleString("es-AR");
export const leer = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
export const guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

/* ---------- Fotos ----------
   "db:abc"  → subida desde el panel (se guarda en la base, versión chica y grande)
   otra cosa → archivo que está en GitHub o un link */
const memo = new Map();
export function urlFoto(ref, grande = false) {
  if (!ref) return Promise.resolve("");
  if (!ref.startsWith("db:")) return Promise.resolve(!grande && /^(pieza|hilo)-[^/]+\.jpg$/.test(ref) ? ref.replace(/\.jpg$/, "-mini.jpg") : ref);
  const id = ref.slice(3) + (grande ? "-g" : "");
  if (!memo.has(id)) {
    const d = doc(db, "fotos", id);
    const p = getDocFromCache(d).catch(() => getDoc(d)).then(s => (s.exists() ? s.data().d : ""));
    p.catch(() => memo.delete(id));
    memo.set(id, p);
  }
  return memo.get(id);
}
const ojo = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { ojo.unobserve(e.target); poner(e.target); } }), { rootMargin: "400px" });
async function poner(img) {
  try { const u = await urlFoto(img.dataset.foto, img.dataset.g === "1"); if (u) img.src = u; } catch { img.alt = "No se pudo cargar la foto"; }
}
export const cargarFotos = (raiz = document) => raiz.querySelectorAll("img[data-foto]:not([data-ok])").forEach(i => { i.dataset.ok = "1"; ojo.observe(i); });
