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
    ["piTexto", "Piedras: párrafo", "Cada piedra tiene su propio valor, por eso el precio de una pieza puede cambiar según la que elijas.", "largo"],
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
  ["piedras", "Piedras", [["t", "Nombre"], ["d", "Significado"], ["c", "Color", "color"]], "Piedras y cuidados"],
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
  // Piedras a elección: nombre, color, significado y precio (sin precio no se ofrece en la tienda)
  gemas: [
    { id: "onix-blanco", n: "Ónix blanco", c: "#EFEBE0", d: "Asociada a la serenidad y la claridad.", precio: null },
    { id: "onix-cielo", n: "Ónix cielo", c: "#9CCBD6", d: "Evoca la calma y ayuda a expresar lo que sentís.", precio: null },
    { id: "marmol-inca", n: "Mármol inca", c: "#B58A6A", d: "Símbolo de fortaleza y conexión con la tierra.", precio: null },
    { id: "piedra-luna", n: "Piedra luna", c: "#D9DEE8", d: "Vinculada a la intuición y los nuevos comienzos.", precio: null },
    { id: "onix-negro", n: "Ónix negro", c: "#1F1F22", d: "Un amuleto de protección.", precio: null },
    { id: "cuarzo-rosa", n: "Cuarzo rosa", c: "#EFB3BC", d: "La piedra del amor, la ternura y el amor propio.", precio: null },
    { id: "amatista", n: "Amatista", c: "#8457B0", d: "Asociada a la calma, la intuición y el descanso.", precio: null },
    { id: "cuarzo-blanco", n: "Cuarzo blanco", c: "#F4F4F1", d: "Asociada a la claridad y la energía renovada.", precio: null }
  ],
  beneficios: [{ t: "Hecho a mano en San Juan" }, { t: "Elegí tu color de hilo" }, { t: "Mínimo {minimo} por pedido" }, { t: "Envíos a todo el país" }],
  tarjetas: [
    { t: "Regalos y combos", d: "Sets listos para regalar y tarjetas de regalo con el monto que elijas." },
    { t: "Personalizá el tuyo", d: "Elegí el color de hilo y consultanos por WhatsApp para cambiar el color de las perlas." },
    { t: "Más vendidos", d: "Los favoritos de nuestras clientas, siempre listos para tejer en tus tonos." },
    { t: "Nuevos ingresos", d: "Creaciones de temporada inspiradas en el bosque, flores y cristales." }
  ],
  piedras: [
    { t: "Cuarzo cristal", d: "Armonía, claridad y energía renovada.", c: "#DDE7E4" },
    { t: "Amatista", d: "Calma, intuición y descanso sereno.", c: "#8B62B8" },
    { t: "Ojo de tigre", d: "Protección, confianza y fuerza interior.", c: "#B8772A" },
    { t: "Labradorita", d: "Magia, transformación y creatividad.", c: "#4F8E9B" }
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

// Piedras que se pueden elegir en un producto (solo las que tienen precio cargado)
export const llevaPiedra = p => !!(p.todasPiedras || p.piedras?.length);
export const piedrasDe = (cfg, p) => cfg.gemas.filter(g => g.n && typeof g.precio === "number" && (p.todasPiedras || p.piedras?.includes(g.id))).map(g => ({ ...g, foto: p.fotosPiedra?.[g.id] }));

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
