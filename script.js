/* ===== DATOS DEL MENÚ ===== */
const PLATOS = [
  {id:1,nombre:'Ceviche Peruano',cat:'entradas',desc:'Pescado fresco marinado en leche de tigre con camote y choclo.',precio:22.00,icon:'🍤',bg:'linear-gradient(135deg,#e74c3c,#c0392b)',tag:'Popular'},
  {id:2,nombre:'Guacamole Premium',cat:'entradas',desc:'Aguacate hass, tomate, cilantro, chile y totopos artesanales.',precio:12.50,icon:'🥑',bg:'linear-gradient(135deg,#2ecc71,#27ae60)'},
  {id:3,nombre:'Nachos Supremos',cat:'entradas',desc:'Totopos con queso fundido, frijoles, jalapeños y crema.',precio:14.00,icon:'🧀',bg:'linear-gradient(135deg,#f39c12,#e67e22)'},
  {id:4,nombre:'Empanadas Argentinas',cat:'entradas',desc:'Relleno de carne cortada a cuchillo, huevo y especias.',precio:11.00,icon:'🥟',bg:'linear-gradient(135deg,#d4a24e,#b8860b)'},
  {id:5,nombre:'Parrilla Argentina',cat:'principales',desc:'Cortes premium a la parrilla con chimichurri artesanal y papas rústicas.',precio:28.90,icon:'🥩',bg:'linear-gradient(135deg,#ff6b35,#f7931e)',tag:'Estrella'},
  {id:6,nombre:'Tacos Mexicanos',cat:'principales',desc:'Trilogía de tacos al pastor, cochinita y carnitas con salsas de autor.',precio:18.50,icon:'🌮',bg:'linear-gradient(135deg,#e67e22,#d35400)',tag:'Popular'},
  {id:7,nombre:'Lomo Saltado',cat:'principales',desc:'Lomo de res salteado con cebolla, tomate, papas fritas y arroz.',precio:24.00,icon:'🍛',bg:'linear-gradient(135deg,#c0392b,#922b21)'},
  {id:8,nombre:'Paella del Caribe',cat:'principales',desc:'Arroz con mariscos frescos, azafrán, pimientos y limón.',precio:32.00,icon:'🥘',bg:'linear-gradient(135deg,#f1c40f,#f39c12)',tag:'Premium'},
  {id:9,nombre:'Pollo a la Brasa',cat:'principales',desc:'Pollo marinado en especias, papa dorada y ensalada fresca.',precio:19.90,icon:'🍗',bg:'linear-gradient(135deg,#d35400,#a04000)'},
  {id:10,nombre:'Tres Leches',cat:'postres',desc:'Bizcocho esponjoso bañado en tres leches con crema chantilly y canela.',precio:9.90,icon:'🍰',bg:'linear-gradient(135deg,#9b59b6,#8e44ad)',tag:'Favorito'},
  {id:11,nombre:'Churros con Chocolate',cat:'postres',desc:'Churros crujientes con salsa de chocolate belga caliente.',precio:8.50,icon:'🥨',bg:'linear-gradient(135deg,#8e44ad,#6c3483)'},
  {id:12,nombre:'Flan Casero',cat:'postres',desc:'Flan tradicional con caramelo y crema batida.',precio:7.50,icon:'🍮',bg:'linear-gradient(135deg,#f39c12,#e67e22)'},
  {id:13,nombre:'Mojito Cubano',cat:'bebidas',desc:'Ron blanco, menta fresca, lima, azúcar y agua con gas.',precio:11.00,icon:'🍹',bg:'linear-gradient(135deg,#2ecc71,#1e8449)'},
  {id:14,nombre:'Margarita Clásica',cat:'bebidas',desc:'Tequila, triple sec, jugo de lima y borde de sal.',precio:12.00,icon:'🍸',bg:'linear-gradient(135deg,#3498db,#2980b9)'},
  {id:15,nombre:'Pisco Sour',cat:'bebidas',desc:'Pisco, limón, jarabe de goma, clara de huevo y amargo.',precio:13.00,icon:'🥃',bg:'linear-gradient(135deg,#f1c40f,#d4ac0d)',tag:'Premium'},
  {id:16,nombre:'Café de Colombia',cat:'bebidas',desc:'Café de origen colombiano, tostado medio y aroma intenso.',precio:5.50,icon:'☕',bg:'linear-gradient(135deg,#6e2c00,#4a1e00)'},
  {id:17,nombre:'Agua de Horchata',cat:'bebidas',desc:'Bebida tradicional de arroz, canela y un toque de vainilla.',precio:4.50,icon:'🥛',bg:'linear-gradient(135deg,#f5f5dc,#e8e0c8)'},
  {id:18,nombre:'Vino Malbec',cat:'bebidas',desc:'Copa de Malbec argentino, cuerpo robusto y notas frutales.',precio:14.00,icon:'🍷',bg:'linear-gradient(135deg,#8e1b1b,#5c0d0d)'}
];

/* ===== ESTADO ===== */
let carrito = JSON.parse(localStorage.getItem('carritoLasAmericas') || '[]');
let filtroActual = 'all';

/* ===== REFERENCIAS DOM ===== */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);
const menuGrid = $('#menuGrid');
const menuFilters = $('#menuFilters');
const cartPanel = $('#cartPanel');
const cartItems = $('#cartItems');
const cartTotal = $('#cartTotal');
const cartCount = $('#cartCount');
const overlay = $('#overlay');
const toast = $('#toast');
const navbar = $('#navbar');
const progressBar = $('#progressBar');

/* ===== RENDER MENÚ ===== */
function renderMenu() {
  const filtrados = filtroActual === 'all' ? PLATOS : PLATOS.filter(p => p.cat === filtroActual);
  menuGrid.innerHTML = filtrados.map((p, i) => `
    <div class="menu-card" style="animation-delay:${i * 0.05}s">
      <div class="menu-card-img" style="background:${p.bg}">
        ${p.tag ? `<span class="menu-tag">${p.tag}</span>` : ''}
        ${p.icon}
      </div>
      <div class="menu-card-body">
        <h3>${p.nombre}</h3>
        <p>${p.desc}</p>
        <div class="menu-card-footer">
          <span class="menu-price">$${p.precio.toFixed(2)}</span>
          <button class="add-btn" data-id="${p.id}">+ Agregar</button>
        </div>
      </div>
    </div>
  `).join('');

  $$('.add-btn').forEach(btn => {
    btn.addEventListener('click', () => agregarAlCarrito(Number(btn.dataset.id)));
  });
}

/* ===== FILTROS ===== */
menuFilters.addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;
  $$('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  filtroActual = btn.dataset.filter;
  renderMenu();
});

/* ===== CARRITO ===== */
function agregarAlCarrito(id) {
  const plato = PLATOS.find(p => p.id === id);
  if (!plato) return;
  const existente = carrito.find(item => item.id === id);
  if (existente) {
    existente.cantidad++;
  } else {
    carrito.push({ id, nombre: plato.nombre, precio: plato.precio, icon: plato.icon, bg: plato.bg, cantidad: 1 });
  }
  guardarCarrito();
  actualizarCarrito();
  mostrarToast(`✅ ${plato.nombre} agregado`);
}

function guardarCarrito() {
  localStorage.setItem('carritoLasAmericas', JSON.stringify(carrito));
}

function actualizarCarrito() {
  const total = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
  const cantidad = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  cartTotal.textContent = `$${total.toFixed(2)}`;
  cartCount.textContent = cantidad;

  if (carrito.length === 0) {
    cartItems.innerHTML = '<p class="cart-empty">Tu carrito está vacío 🛒</p>';
    return;
  }

  cartItems.innerHTML = carrito.map(item => `
    <div class="cart-item">
      <div class="cart-item-img" style="background:${item.bg}">${item.icon}</div>
      <div class="cart-item-info">
        <h4>${item.nombre}</h4>
        <span>$${(item.precio * item.cantidad).toFixed(2)}</span>
      </div>
      <div class="cart-qty">
        <button data-action="restar" data-id="${item.id}">−</button>
        <span>${item.cantidad}</span>
        <button data-action="sumar" data-id="${item.id}">+</button>
      </div>
      <button class="cart-remove" data-action="quitar" data-id="${item.id}">🗑️</button>
    </div>
  `).join('');

  cartItems.querySelectorAll('button[data-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.id);
      const accion = btn.dataset.action;
      const item = carrito.find(i => i.id === id);
      if (!item) return;
      if (accion === 'sumar') item.cantidad++;
      if (accion === 'restar') { item.cantidad--; if (item.cantidad <= 0) carrito = carrito.filter(i => i.id !== id); }
      if (accion === 'quitar') carrito = carrito.filter(i => i.id !== id);
      guardarCarrito();
      actualizarCarrito();
    });
  });
}

/* ===== PANEL CARRITO ===== */
function abrirCarrito() { cartPanel.classList.add('open'); overlay.classList.add('active'); }
function cerrarCarrito() { cartPanel.classList.remove('open'); overlay.classList.remove('active'); }
$('#cartBtn').addEventListener('click', abrirCarrito);
$('#cartClose').addEventListener('click', cerrarCarrito);
overlay.addEventListener('click', cerrarCarrito);

/* ===== CHECKOUT ===== */
$('#checkoutBtn').addEventListener('click', () => {
  if (carrito.length === 0) { mostrarToast('🛒 Tu carrito está vacío'); return; }
  abrirModalPago();
});

/* ===== TOAST ===== */
let toastTimer;
function mostrarToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

/* ===== NAVBAR SCROLL ===== */
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  navbar.classList.toggle('scrolled', y > 60);
  const h = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = h > 0 ? `${(y / h) * 100}%` : '0%';
});

/* ===== MENÚ MÓVIL ===== */
const hamburger = $('#hamburger');
const navMenu = $('#navMenu');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('open');
});
$$('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('open');
  });
});

/* ===== NAV LINK ACTIVO ===== */
const secciones = $$('section[id]');
window.addEventListener('scroll', () => {
  const y = window.scrollY + 120;
  secciones.forEach(sec => {
    const link = document.querySelector(`.nav-link[href="#${sec.id}"]`);
    if (!link) return;
    if (y >= sec.offsetTop && y < sec.offsetTop + sec.offsetHeight) {
      $$('.nav-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    }
  });
});

/* ===== REVEAL ON SCROLL ===== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
$$('.reveal').forEach(el => revealObserver.observe(el));

/* ===== CONTADORES HERO ===== */
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = Number(el.dataset.count);
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 60));
    const interval = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(interval); }
      el.textContent = current + (target === 98 ? '%' : '+');
    }, 20);
    statObserver.unobserve(el);
  });
}, { threshold: 0.5 });
$$('.stat strong[data-count]').forEach(el => statObserver.observe(el));

/* ===== FORM RESERVAS ===== */
const reservasForm = $('#reservasForm');
const formNote = $('#formNote');
reservasForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const datos = new FormData(reservasForm);
  const nombre = datos.get('nombre')?.trim();
  const email = datos.get('email')?.trim();
  const telefono = datos.get('telefono')?.trim();
  const fecha = datos.get('fecha');
  const hora = datos.get('hora');
  const personas = datos.get('personas');

  if (!nombre || !email || !telefono || !fecha || !hora || !personas) {
    formNote.textContent = '⚠️ Completa todos los campos obligatorios.';
    formNote.className = 'form-note error';
    return;
  }

  // Guardar reserva para el panel admin
  const reservas = JSON.parse(localStorage.getItem('reservasLasAmericas') || '[]');
  reservas.push({
    nombre, email, telefono, fecha, hora,
    personas,
    ocasion: datos.get('ocasion') || '—',
    creada: new Date().toISOString()
  });
  localStorage.setItem('reservasLasAmericas', JSON.stringify(reservas));

  formNote.textContent = `✅ ¡Reserva confirmada, ${nombre.split(' ')[0]}! Te esperamos el ${fecha} a las ${hora}.`;
  formNote.className = 'form-note success';
  mostrarToast('✅ Reserva confirmada');
  reservasForm.reset();
  setTimeout(() => { formNote.textContent = ''; formNote.className = 'form-note'; }, 6000);
});

/* ===== FECHA MÍNIMA ===== */
const fechaInput = $('#fecha');
if (fechaInput) {
  const hoy = new Date().toISOString().split('T')[0];
  fechaInput.setAttribute('min', hoy);
}

/* ===== GALERÍA (lightbox simple) ===== */
$$('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    mostrarToast('📸 Vista de galería - Imagen ampliada');
  });
});

/* ===== SMOOTH SCROLL FALLBACK ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ===== INICIALIZAR ===== */
renderMenu();
actualizarCarrito();
console.log('🍽️ Las Américas - Web lista');

/* ============================================================
   MODO OSCURO
============================================================ */
const themeBtn = $('#themeBtn');
const temaGuardado = localStorage.getItem('temaLasAmericas');
if (temaGuardado === 'dark') { document.body.classList.add('dark'); themeBtn.textContent = '☀️'; }
themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const oscuro = document.body.classList.contains('dark');
  themeBtn.textContent = oscuro ? '☀️' : '🌙';
  localStorage.setItem('temaLasAmericas', oscuro ? 'dark' : 'light');
  mostrarToast(oscuro ? '🌙 Modo oscuro activado' : '☀️ Modo claro activado');
});

/* ============================================================
   UTILIDAD MODALES
============================================================ */
function abrirModal(id) {
  const m = document.getElementById(id);
  if (!m) return;
  m.classList.add('open');
  m.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function cerrarModal(id) {
  const m = document.getElementById(id);
  if (!m) return;
  m.classList.remove('open');
  m.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
$('.modal-close').forEach(btn => {
  btn.addEventListener('click', () => cerrarModal(btn.dataset.close));
});
$('.modal').forEach(m => {
  m.addEventListener('click', (e) => { if (e.target === m) cerrarModal(m.id); });
});

/* ============================================================
   LOGIN / REGISTRO
============================================================ */
function getUsuarios() { return JSON.parse(localStorage.getItem('usuariosLasAmericas') || '[]'); }
function guardarUsuarios(u) { localStorage.setItem('usuariosLasAmericas', JSON.stringify(u)); }

$('#loginBtn').addEventListener('click', () => {
  const sesion = localStorage.getItem('sesionLasAmericas');
  if (sesion) {
    const u = JSON.parse(sesion);
    if (confirm(`¿Cerrar sesión de ${u.nombre}?`)) {
      localStorage.removeItem('sesionLasAmericas');
      $('#loginBtn').textContent = '👤';
      mostrarToast('👋 Sesión cerrada');
    }
    return;
  }
  abrirModal('loginModal');
});

// Pestañas login/registro
$('.modal-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    $('.modal-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const esLogin = tab.dataset.tab === 'login';
    $('#loginForm').classList.toggle('hidden', !esLogin);
    $('#registerForm').classList.toggle('hidden', esLogin);
  });
});

// Login
$('#loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const email = $('#loginEmail').value.trim().toLowerCase();
  const pass = $('#loginPass').value;
  const note = $('#loginNote');
  const usuario = getUsuarios().find(u => u.email === email && u.pass === pass);
  if (!usuario) {
    note.textContent = '⚠️ Email o contraseña incorrectos.';
    note.className = 'form-note error';
    return;
  }
  localStorage.setItem('sesionLasAmericas', JSON.stringify({ nombre: usuario.nombre, email: usuario.email }));
  $('#loginBtn').textContent = '✅';
  cerrarModal('loginModal');
  mostrarToast(`👋 ¡Bienvenido, ${usuario.nombre.split(' ')[0]}!`);
  e.target.reset();
  note.textContent = '';
});

// Registro
$('#registerForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const nombre = $('#regName').value.trim();
  const email = $('#regEmail').value.trim().toLowerCase();
  const pass = $('#regPass').value;
  const note = $('#registerNote');
  if (pass.length < 6) {
    note.textContent = '⚠️ La contraseña debe tener al menos 6 caracteres.';
    note.className = 'form-note error';
    return;
  }
  const usuarios = getUsuarios();
  if (usuarios.some(u => u.email === email)) {
    note.textContent = '⚠️ Ese email ya está registrado.';
    note.className = 'form-note error';
    return;
  }
  usuarios.push({ nombre, email, pass });
  guardarUsuarios(usuarios);
  localStorage.setItem('sesionLasAmericas', JSON.stringify({ nombre, email }));
  $('#loginBtn').textContent = '✅';
  cerrarModal('loginModal');
  mostrarToast(`🎉 Cuenta creada. ¡Bienvenido, ${nombre.split(' ')[0]}!`);
  e.target.reset();
  note.textContent = '';
});

// Restaurar sesión al cargar
const sesionActiva = localStorage.getItem('sesionLasAmericas');
if (sesionActiva) $('#loginBtn').textContent = '✅';

/* ============================================================
   PAGO
============================================================ */
function abrirModalPago() {
  const total = carrito.reduce((a, i) => a + i.precio * i.cantidad, 0);
  $('#payTotal').textContent = `${total.toFixed(2)}`;
  cerrarCarrito();
  abrirModal('paymentModal');
}

// Formateo de tarjeta
$('#cardNumber').addEventListener('input', (e) => {
  let v = e.target.value.replace(/\D/g, '').slice(0, 16);
  e.target.value = v.replace(/(.{4})/g, '$1 ').trim();
});
$('#cardExp').addEventListener('input', (e) => {
  let v = e.target.value.replace(/\D/g, '').slice(0, 4);
  if (v.length >= 2) v = v.slice(0, 2) + '/' + v.slice(2);
  e.target.value = v;
});
$('#cardCvv').addEventListener('input', (e) => {
  e.target.value = e.target.value.replace(/\D/g, '').slice(0, 4);
});

$('#paymentForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const note = $('#paymentNote');
  const nombre = $('#cardName').value.trim();
  const num = $('#cardNumber').value.replace(/\s/g, '');
  const exp = $('#cardExp').value;
  const cvv = $('#cardCvv').value;
  if (num.length < 16) {
    note.textContent = '⚠️ Número de tarjeta inválido (16 dígitos).';
    note.className = 'form-note error';
    return;
  }
  if (!/^\d{2}\/\d{2}$/.test(exp)) {
    note.textContent = '⚠️ Fecha de vencimiento inválida (MM/AA).';
    note.className = 'form-note error';
    return;
  }
  if (cvv.length < 3) {
    note.textContent = '⚠️ CVV inválido.';
    note.className = 'form-note error';
    return;
  }
  const total = carrito.reduce((a, i) => a + i.precio * i.cantidad, 0);

  // Guardar pedido para el panel admin
  const pedidos = JSON.parse(localStorage.getItem('pedidosLasAmericas') || '[]');
  pedidos.push({
    fecha: new Date().toLocaleString('es-ES'),
    cliente: nombre,
    items: carrito.map(i => ({ nombre: i.nombre, cantidad: i.cantidad, precio: i.precio })),
    total: Number(total.toFixed(2)),
    tarjeta: num.slice(-4),
    estado: 'pagado'
  });
  localStorage.setItem('pedidosLasAmericas', JSON.stringify(pedidos));

  note.textContent = `✅ Pago de ${total.toFixed(2)} aprobado. ¡Gracias, ${nombre.split(' ')[0]}!`;
  note.className = 'form-note success';
  mostrarToast('💳 Pago confirmado');
  carrito = [];
  guardarCarrito();
  actualizarCarrito();
  e.target.reset();
  setTimeout(() => {
    cerrarModal('paymentModal');
    note.textContent = '';
    note.className = 'form-note';
  }, 2200);
});

/* ============================================================
   CHATBOT
============================================================ */
const chatbot = $('#chatbot');
const chatbotBody = $('#chatbotBody');
const chatbotBadge = $('#chatbotBadge');
const chatbotToggle = $('#chatbotToggle');
let chatbotAbierto = false;

chatbotToggle.addEventListener('click', () => {
  chatbotAbierto = !chatbotAbierto;
  chatbot.classList.toggle('open', chatbotAbierto);
  if (chatbotAbierto) chatbotBadge.style.display = 'none';
});
$('#chatbotClose').addEventListener('click', () => {
  chatbotAbierto = false;
  chatbot.classList.remove('open');
});

function agregarMensaje(texto, tipo) {
  const div = document.createElement('div');
  div.className = `chat-msg ${tipo}`;
  div.textContent = texto;
  chatbotBody.appendChild(div);
  chatbotBody.scrollTop = chatbotBody.scrollHeight;
}

function respuestaBot(msg) {
  const t = msg.toLowerCase();
  if (/(hola|buenas|hey|saludos)/.test(t))
    return '¡Hola! 😊 ¿Te gustaría ver el menú, hacer una reserva o conocer nuestras promociones?';
  if (/(men[uú]|plato|comer|ceviche|parrilla|taco)/.test(t))
    return 'Nuestro menú incluye entradas como Ceviche Peruano ($22) y Guacamole Premium ($12.50), principales como Parrilla Argentina ($28.90) y Tacos Mexicanos ($18.50), y postres como Tres Leches ($9.90). ¿Quieres que te recomiende algo? 🍽️';
  if (/(reserv|mesa|reserva)/.test(t))
    return 'Puedes reservar tu mesa en la sección «Reservas» de la web. Indica fecha, hora y número de personas y te confirmamos al instante. 📅';
  if (/(horario|hora|abierto|cierra|abren)/.test(t))
    return 'Abrimos de lunes a jueves de 12:00 a 23:00, y viernes a domingo de 12:00 a 01:00. ¡Te esperamos! 🕐';
  if (/(promo|oferta|descuento|2x1|especial)/.test(t))
    return '🎉 Promociones vigentes: 2x1 en Mojitos los martes, 15% de descuento en postres los miércoles y menú familiar los domingos. ¿Te interesa alguna?';
  if (/(pago|tarjeta|paypal|pagar|cobro)/.test(t))
    return 'Aceptamos tarjeta de crédito/débito, PayPal, Apple Pay y pago por WhatsApp. Al finalizar tu pedido se abre el formulario de pago seguro. 💳';
  if (/(d[oó]nde|ubicaci[oó]n|direcci[oó]n|llegar)/.test(t))
    return 'Estamos en Av. Las Américas 123, Ciudad. Puedes ver el mapa en la sección «Contacto» del sitio. 📍';
  if (/(gracias|genial|perfecto|excelente)/.test(t))
    return '¡Con gusto! 😊 Si necesitas algo más, aquí estoy.';
  return 'No estoy seguro de eso 🤔. Puedo ayudarte con el menú, reservas, horarios, promociones, pagos o ubicación. ¿Cuál te interesa?';
}

function enviarMensajeChat(texto) {
  if (!texto.trim()) return;
  agregarMensaje(texto, 'user');
  setTimeout(() => agregarMensaje(respuestaBot(texto), 'bot'), 500);
}

$('#chatbotForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = $('#chatbotText');
  enviarMensajeChat(input.value);
  input.value = '';
});

$('#chatbotQuick button').forEach(btn => {
  btn.addEventListener('click', () => enviarMensajeChat(btn.dataset.q));
});

console.log('🧩 Módulos nuevos cargados: tema, login, pago, chatbot');
