// Ajustes de la app de gastos. La "apiKey" de Firebase no es secreta: Google la hace pública a propósito.
// Lo que protege los datos es el usuario y la contraseña, y las reglas de la base de datos.
window.GASTOS_CONFIG = {
  NOMBRE: "Vietnam y Tailandia",
  VIAJE: "vietnam-tailandia-2026",
  INICIO: "2026-12-12",
  FIREBASE: {
    apiKey: "AIzaSyAQE_lWLkf9RlCdZHvOwUOJrk5vceX5XJA",
    authDomain: "gastos-viaje-6154d.firebaseapp.com",
    projectId: "gastos-viaje-6154d",
    storageBucket: "gastos-viaje-6154d.firebasestorage.app",
    messagingSenderId: "852602346592",
    appId: "1:852602346592:web:c2e30f46b2d5728a04b705"
  }
};
