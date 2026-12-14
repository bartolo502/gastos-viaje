// Ajustes de la app de gastos. La "apiKey" de Firebase no es secreta: Google la hace pública a propósito.
// Lo que protege los datos es el usuario y la contraseña, y las reglas de la base de datos.
window.GASTOS_CONFIG = {
  NOMBRE: "Vietnam y Tailandia",
  VIAJE: "vietnam-tailandia-2026",
  INICIO: "2026-12-12",
  PERSONAS: 2,
  // Días del viaje en Asia: lo apuntado fuera de estas fechas va a «Gastos en España»
  ASIA: { inicio: "2026-12-13", fin: "2026-12-30" },
  // Gasto estimado por persona y día (del PDF «Nuestros consejos · Vietnam + Tailandia»)
  PREVISTO_PP: {
    "2026-12-13": 11, "2026-12-14": 25, "2026-12-15": 10, "2026-12-16": 19, "2026-12-17": 29, "2026-12-18": 21,
    "2026-12-19": 16, "2026-12-20": 32, "2026-12-21": 27, "2026-12-22": 39, "2026-12-23": 20, "2026-12-24": 59,
    "2026-12-25": 20, "2026-12-26": 41, "2026-12-27": 26, "2026-12-28": 32, "2026-12-29": 32, "2026-12-30": 41
  },
  HOTELES_EFECTIVO: [
    { id: "hotel_tamcoc", fecha: "2026-12-16", nombre: "Tam Coc Cuong Hieu Homestay", importe: 2276640, moneda: "VND", nota: "3 noches · al hacer el check-in" },
    { id: "hotel_chillax", fecha: "2026-12-21", nombre: "Chillax Old Town Villa (Hoi An)", importe: 1718105, moneda: "VND", nota: "2 noches · solo efectivo" }
  ],
  CAMBIOS_PLAN: [
    { fecha: "2026-12-20", donde: "Joyería Phú Cường (Hue), incluye el pago del Chillax", cuanto: "260–310 €" },
    { fecha: "2026-12-23", donde: "Aeropuerto de Phuket", cuanto: "350–400 €" }
  ],
  FIREBASE: {
    apiKey: "AIzaSyAQE_lWLkf9RlCdZHvOwUOJrk5vceX5XJA",
    authDomain: "gastos-viaje-6154d.firebaseapp.com",
    projectId: "gastos-viaje-6154d",
    storageBucket: "gastos-viaje-6154d.firebasestorage.app",
    messagingSenderId: "852602346592",
    appId: "1:852602346592:web:c2e30f46b2d5728a04b705"
  }
};
