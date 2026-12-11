/* ==========================================================
   LAS AMÉRICAS — app.js compartido (navbar, carrito, modales, chat)
   ========================================================== */

/* ---------- DATOS ---------- */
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

const $ = (s, ctx=document) => ctx.querySelector(s);
const $$ = (s, ctx=document) => Array.from(ctx.querySelectorAll(s));

/* Página actual (para marcar link activo) */
const PAGINA = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

const NAV_ITEMS = [
  {href:'index.html', label:'Inicio', key:'index.html'},
  {href:'menu.html', label:'Menú', key:'menu.html'},
  {href:'especialidades.html', label:'Especialidades', key:'especialidades.html'},
  {href:'galeria.html', label:'Galería', key:'galeria.html'},
  {href:'reservas.html', label:'Reservas', key:'reservas.html'},
  {href:'contacto.html', label:'Contacto', key:'contacto.html'}
];

/* ---------- INYECCIÓN DE COMPONENTES ---------- */
function inyectarNavbar(){
  const mount = $('#navbar-mount');
  if(!mount) return;
  const links = NAV_ITEMS.map(n=>`<a href="${n.href}" class="nav-link${n.key===PAGINA?' active':''}">${n.label}</a>`).join('');
  mount.innerHTML = `
  <header class="navbar" id="navbar">
    <div class="nav-container">
      <a href="index.html" class="logo"><span class="logo-icon">★</span><span class="logo-text">Las <em>Américas</em></span></a>
      <nav class="nav-menu" id="navMenu">${links}</nav>
      <div class="nav-actions">
        <button class="icon-btn" id="themeBtn" aria-label="Modo oscuro" title="Modo oscuro">🌙</button>
        <button class="icon-btn" id="loginBtn" aria-label="Cuenta" title="Iniciar sesión">👤</button>
        <button class="cart-btn" id="cartBtn" aria-label="Ver carrito">🛒 <span class="cart-count" id="cartCount">0</span></button>
        <a href="reservas.html" class="btn btn-primary nav-cta">Reservar</a>
        <button class="hamburger" id="hamburger" aria-label="Menú"><span></span><span></span><span></span></button>
      </div>
    </div>
  </header>`;
}

function inyectarFooter(){
  const mount = $('#footer-mount');
  if(!mount) return;
  mount.innerHTML = `
  <footer class="footer">
    <div class="container footer-grid">
      <div class="footer-col">
        <a href="index.html" class="logo footer-logo"><span class="logo-icon">★</span><span class="logo-text">Las <em>Américas</em></span></a>
        <p>El auténtico sabor de Latinoamérica en un ambiente de lujo y tradición.</p>
        <div class="social"><a href="#" aria-label="Instagram">📷</a><a href="#" aria-label="Facebook">👍</a><a href="#" aria-label="TikTok">🎵</a><a href="https://wa.me/1234567890" aria-label="WhatsApp">💬</a></div>
      </div>
      <div class="footer-col"><h4>Secciones</h4>
        <a href="menu.html">Menú</a><a href="especialidades.html">Especialidades</a><a href="galeria.html">Galería</a><a href="reservas.html">Reservas</a><a href="contacto.html">Contacto</a>
      </div>
      <div class="footer-col"><h4>Contacto</h4><p>📍 Av. Central 123, Ciudad</p><p>📞 +1 234 567 890</p><p>✉️ info@lasamericas.com</p></div>
      <div class="footer-col"><h4>Horario</h4><p>Lunes a Viernes<br>12:00 - 23:00</p><p>Sábado y Domingo<br>12:00 - 00:00</p></div>
    </div>
    <div class="footer-bottom"><p>© 2025 Las Américas. Todos los derechos reservados.</p></div>
  </footer>`;
}

function inyectarOverlays(){
  if($('#cartPanel')) return; // ya existen
  const html = `
  <aside class="cart-panel" id="cartPanel">
    <div class="cart-header"><h3>Tu Pedido</h3><button class="cart-close" id="cartClose" aria-label="Cerrar">✕</button></div>
    <div class="cart-items" id="cartItems"><p class="cart-empty">Tu carrito está vacío 🛒</p></div>
    <div class="cart-footer"><div class="cart-total">Total: <strong id="cartTotal">$0.00</strong></div><button class="btn btn-primary btn-block" id="checkoutBtn">Pedir ahora</button></div>
  </aside>
  <div class="overlay" id="overlay"></div>
  <div class="toast" id="toast"></div>
  <a href="https://wa.me/1234567890" class="whatsapp-float" target="_blank" rel="noopener" aria-label="WhatsApp">💬</a>

  <div class="modal" id="loginModal" aria-hidden="true">
    <div class="modal-content">
      <button class="modal-close" data-close="loginModal" aria-label="Cerrar">✕</button>
      <div class="modal-tabs"><button class="modal-tab active" data-tab="login">Iniciar sesión</button><button class="modal-tab" data-tab="register">Registrarse</button></div>
      <form class="modal-form" id="loginForm">
        <h3>Bienvenido de nuevo</h3>
        <div class="form-group"><label>Email</label><input type="email" id="loginEmail" required placeholder="tu@email.com"></div>
        <div class="form-group"><label>Contraseña</label><input type="password" id="loginPass" required placeholder="••••••••"></div>
        <button type="submit" class="btn btn-primary btn-block">Entrar</button>
        <p class="form-note" id="loginNote"></p>
      </form>
      <form class="modal-form hidden" id="registerForm">
        <h3>Crea tu cuenta</h3>
        <div class="form-group"><label>Nombre</label><input type="text" id="regName" required placeholder="Tu nombre"></div>
        <div class="form-group"><label>Email</label><input type="email" id="regEmail" required placeholder="tu@email.com"></div>
        <div class="form-group"><label>Contraseña</label><input type="password" id="regPass" required minlength="6" placeholder="Mínimo 6 caracteres"></div>
        <button type="submit" class="btn btn-primary btn-block">Crear cuenta</button>
        <p class="form-note" id="registerNote"></p>
      </form>
    </div>
  </div>

  <div class="modal" id="paymentModal" aria-hidden="true">
    <div class="modal-content">
      <button class="modal-close" data-close="paymentModal" aria-label="Cerrar">✕</button>
      <h3>💳 Finalizar pago</h3>
      <p class="modal-sub">Total a pagar: <strong id="payTotal">$0.00</strong></p>
      <form class="modal-form" id="paymentForm">
        <div class="form-group"><label>Nombre en la tarjeta</label><input type="text" id="cardName" required placeholder="Como aparece en la tarjeta"></div>
        <div class="form-group"><label>Número de tarjeta</label><input type="text" id="cardNumber" required inputmode="numeric" maxlength="19" placeholder="1234 5678 9012 3456"></div>
        <div class="form-row">
          <div class="form-group"><label>Vencimiento</label><input type="text" id="cardExp" required maxlength="5" placeholder="MM/AA"></div>
          <div class="form-group"><label>CVV</label><input type="text" id="cardCvv" required maxlength="4" inputmode="numeric" placeholder="123"></div>
        </div>
        <div class="pay-methods"><span>💳 Tarjeta</span><span>🅿️ PayPal</span><span>🍎 Pay</span><span>💚 WhatsApp</span></div>
        <button type="submit" class="btn btn-primary btn-block">Pagar ahora</button>
        <p class="form-note" id="paymentNote"></p>
      </form>
    </div>
  </div>

  <button class="chatbot-toggle" id="chatbotToggle" aria-label="Abrir chat">💬<span class="chatbot-badge" id="chatbotBadge">1</span></button>
  <div class="chatbot" id="chatbot">
    <div class="chatbot-header"><div><strong>Asistente Las Américas</strong><small>En línea 🟢</small></div><button class="chatbot-close" id="chatbotClose" aria-label="Cerrar">✕</button></div>
    <div class="chatbot-body" id="chatbotBody"><div class="chat-msg bot">¡Hola! 👋 Soy tu asistente virtual. ¿En qué puedo ayudarte? Puedes preguntarme por el menú, reservas, horarios o promociones.</div></div>
    <div class="chatbot-quick" id="chatbotQuick"><button data-q="menú">Ver menú</button><button data-q="reservas">Reservar mesa</button><button data-q="horario">Horarios</button><button data-q="promociones">Promociones</button></div>
    <form class="chatbot-input" id="chatbotForm"><input type="text" id="chatbotText" placeholder="Escribe tu mensaje..." autocomplete="off"><button type="submit" aria-label="Enviar">➤</button></form>
  </div>
  <a href="admin.html" class="admin-link" id="adminLink" title="Panel de administración">⚙️</a>`;
  document.body.insertAdjacentHTML('beforeend', html);
}

/* ---------- ESTADO ---------- */
let carrito = JSON.parse(localStorage.getItem('carritoLasAmericas') || '[]');
let filtroActual = 'all';

let toastTimer;
function mostrarToast(msg){
  const t = $('#toast'); if(!t) return;
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>t.classList.remove('show'), 2600);
}

/* ---------- TEMA ---------- */
function initTema(){
  const btn = $('#themeBtn'); if(!btn) return;
  if(localStorage.getItem('temaLasAmericas')==='dark'){ document.body.classList.add('dark'); btn.textContent='☀️'; }
  btn.addEventListener('click', ()=>{
    document.body.classList.toggle('dark');
    const oscuro = document.body.classList.contains('dark');
    btn.textContent = oscuro?'☀️':'🌙';
    localStorage.setItem('temaLasAmericas', oscuro?'dark':'light');
    mostrarToast(oscuro?'🌙 Modo oscuro activado':'☀️ Modo claro activado');
  });
}

/* ---------- NAVBAR MÓVIL + SCROLL ---------- */
function initNavbar(){
  const navbar = $('#navbar');
  const hamburger = $('#hamburger');
  const navMenu = $('#navMenu');
  if(hamburger && navMenu){
    hamburger.addEventListener('click', ()=>{ hamburger.classList.toggle('active'); navMenu.classList.toggle('open'); });
    $$('.nav-link').forEach(l=> l.addEventListener('click', ()=>{ hamburger.classList.remove('active'); navMenu.classList.remove('open'); }));
  }
  if(navbar){
    const onScroll = ()=> navbar.classList.toggle('scrolled', window.scrollY>60);
    window.addEventListener('scroll', onScroll); onScroll();
  }
}

/* ---------- MENÚ ---------- */
function renderMenu(){
  const grid = $('#menuGrid'); if(!grid) return;
  const filtrados = filtroActual==='all' ? PLATOS : PLATOS.filter(p=>p.cat===filtroActual);
  grid.innerHTML = filtrados.map((p,i)=>`
    <div class="menu-card" style="animation-delay:${i*0.05}s">
      <div class="menu-card-img" style="background:${p.bg}">${p.tag?`<span class="menu-tag">${p.tag}</span>`:''}${p.icon}</div>
      <div class="menu-card-body"><h3>${p.nombre}</h3><p>${p.desc}</p>
        <div class="menu-card-footer"><span class="menu-price">$${p.precio.toFixed(2)}</span><button class="add-btn" data-id="${p.id}">+ Agregar</button></div>
      </div></div>`).join('');
  $$('.add-btn', grid).forEach(btn=> btn.addEventListener('click', ()=> agregarAlCarrito(Number(btn.dataset.id))));
}

function initMenuFiltros(){
  const box = $('#menuFilters'); if(!box) return;
  box.addEventListener('click', (e)=>{
    const btn = e.target.closest('.filter-btn'); if(!btn) return;
    $$('.filter-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    filtroActual = btn.dataset.filter;
    renderMenu();
  });
}

/* ---------- CARRITO ---------- */
function guardarCarrito(){ localStorage.setItem('carritoLasAmericas', JSON.stringify(carrito)); }

function agregarAlCarrito(id){
  const plato = PLATOS.find(p=>p.id===id); if(!plato) return;
  const ex = carrito.find(i=>i.id===id);
  if(ex) ex.cantidad++; else carrito.push({id,nombre:plato.nombre,precio:plato.precio,icon:plato.icon,bg:plato.bg,cantidad:1});
  guardarCarrito(); actualizarCarrito(); mostrarToast(`✅ ${plato.nombre} agregado`);
}

function actualizarCarrito(){
  const count = $('#cartCount'); const items = $('#cartItems'); const totalEl = $('#cartTotal');
  const total = carrito.reduce((a,i)=>a+i.precio*i.cantidad,0);
  const cant = carrito.reduce((a,i)=>a+i.cantidad,0);
  if(count) count.textContent = cant;
  if(totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
  if(!items) return;
  if(carrito.length===0){ items.innerHTML = '<p class="cart-empty">Tu carrito está vacío 🛒</p>'; return; }
  items.innerHTML = carrito.map(it=>`
    <div class="cart-item">
      <div class="cart-item-img" style="background:${it.bg}">${it.icon}</div>
      <div class="cart-item-info"><h4>${it.nombre}</h4><span>$${(it.precio*it.cantidad).toFixed(2)}</span></div>
      <div class="cart-qty"><button data-action="restar" data-id="${it.id}">−</button><span>${it.cantidad}</span><button data-action="sumar" data-id="${it.id}">+</button></div>
      <button class="cart-remove" data-action="quitar" data-id="${it.id}">🗑️</button>
    </div>`).join('');
  $$('button[data-action]', items).forEach(btn=> btn.addEventListener('click', ()=>{
    const id = Number(btn.dataset.id); const acc = btn.dataset.action;
    const it = carrito.find(i=>i.id===id); if(!it) return;
    if(acc==='sumar') it.cantidad++;
    if(acc==='restar'){ it.cantidad--; if(it.cantidad<=0) carrito = carrito.filter(i=>i.id!==id); }
    if(acc==='quitar') carrito = carrito.filter(i=>i.id!==id);
    guardarCarrito(); actualizarCarrito();
  }));
}

function abrirCarrito(){ $('#cartPanel')?.classList.add('open'); $('#overlay')?.classList.add('active'); }
function cerrarCarrito(){ $('#cartPanel')?.classList.remove('open'); $('#overlay')?.classList.remove('active'); }

function initCarrito(){
  $('#cartBtn')?.addEventListener('click', abrirCarrito);
  $('#cartClose')?.addEventListener('click', cerrarCarrito);
  $('#overlay')?.addEventListener('click', cerrarCarrito);
  $('#checkoutBtn')?.addEventListener('click', ()=>{
    if(carrito.length===0){ mostrarToast('🛒 Tu carrito está vacío'); return; }
    abrirModalPago();
  });
  actualizarCarrito();
}

/* ---------- MODALES ---------- */
function abrirModal(id){
  const m = document.getElementById(id); if(!m) return;
  m.classList.add('open'); m.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden';
}
function cerrarModal(id){
  const m = document.getElementById(id); if(!m) return;
  m.classList.remove('open'); m.setAttribute('aria-hidden','true'); document.body.style.overflow='';
}
function initModales(){
  $$('.modal-close').forEach(btn=> btn.addEventListener('click', ()=> cerrarModal(btn.dataset.close)));
  $$('.modal').forEach(m=> m.addEventListener('click', e=>{ if(e.target===m) cerrarModal(m.id); }));
}

/* ---------- LOGIN / REGISTRO ---------- */
function getUsuarios(){ return JSON.parse(localStorage.getItem('usuariosLasAmericas') || '[]'); }
function guardarUsuarios(u){ localStorage.setItem('usuariosLasAmericas', JSON.stringify(u)); }

function actualizarBotonLogin(){
  const btn = $('#loginBtn'); if(!btn) return;
  btn.textContent = localStorage.getItem('sesionLasAmericas') ? '✅' : '👤';
}

function initLogin(){
  const btn = $('#loginBtn'); if(!btn) return;
  btn.addEventListener('click', ()=>{
    const sesion = localStorage.getItem('sesionLasAmericas');
    if(sesion){
      const u = JSON.parse(sesion);
      if(confirm(`¿Cerrar sesión de ${u.nombre}?`)){
        localStorage.removeItem('sesionLasAmericas');
        actualizarBotonLogin();
        mostrarToast('👋 Sesión cerrada');
      }
      return;
    }
    abrirModal('loginModal');
  });

  $$('.modal-tab').forEach(tab=> tab.addEventListener('click', ()=>{
    $$('.modal-tab').forEach(t=>t.classList.remove('active'));
    tab.classList.add('active');
    const esLogin = tab.dataset.tab==='login';
    $('#loginForm').classList.toggle('hidden', !esLogin);
    $('#registerForm').classList.toggle('hidden', esLogin);
  }));

  $('#loginForm')?.addEventListener('submit', e=>{
    e.preventDefault();
    const email = $('#loginEmail').value.trim().toLowerCase();
    const pass = $('#loginPass').value;
    const note = $('#loginNote');
    const usuario = getUsuarios().find(u=>u.email===email && u.pass===pass);
    if(!usuario){ note.textContent='⚠️ Email o contraseña incorrectos.'; note.className='form-note error'; return; }
    localStorage.setItem('sesionLasAmericas', JSON.stringify({nombre:usuario.nombre,email:usuario.email}));
    actualizarBotonLogin(); cerrarModal('loginModal');
    mostrarToast(`👋 ¡Bienvenido, ${usuario.nombre.split(' ')[0]}!`);
    e.target.reset(); note.textContent=''; note.className='form-note';
  });

  $('#registerForm')?.addEventListener('submit', e=>{
    e.preventDefault();
    const nombre = $('#regName').value.trim();
    const email = $('#regEmail').value.trim().toLowerCase();
    const pass = $('#regPass').value;
    const note = $('#registerNote');
    if(pass.length<6){ note.textContent='⚠️ La contraseña debe tener al menos 6 caracteres.'; note.className='form-note error'; return; }
    const usuarios = getUsuarios();
    if(usuarios.some(u=>u.email===email)){ note.textContent='⚠️ Ese email ya está registrado.'; note.className='form-note error'; return; }
    usuarios.push({nombre,email,pass}); guardarUsuarios(usuarios);
    localStorage.setItem('sesionLasAmericas', JSON.stringify({nombre,email}));
    actualizarBotonLogin(); cerrarModal('loginModal');
    mostrarToast(`🎉 Cuenta creada. ¡Bienvenido, ${nombre.split(' ')[0]}!`);
    e.target.reset(); note.textContent=''; note.className='form-note';
  });

  actualizarBotonLogin();
}

/* ---------- PAGO ---------- */
function abrirModalPago(){
  const total = carrito.reduce((a,i)=>a+i.precio*i.cantidad,0);
  const payTotal = $('#payTotal'); if(payTotal) payTotal.textContent = `$${total.toFixed(2)}`;
  cerrarCarrito(); abrirModal('paymentModal');
}

function initPago(){
  $('#cardNumber')?.addEventListener('input', e=>{
    let v = e.target.value.replace(/\D/g,'').slice(0,16);
    e.target.value = v.replace(/(.{4})/g,'$1 ').trim();
  });
  $('#cardExp')?.addEventListener('input', e=>{
    let v = e.target.value.replace(/\D/g,'').slice(0,4);
    if(v.length>=2) v = v.slice(0,2)+'/'+v.slice(2);
    e.target.value = v;
  });
  $('#cardCvv')?.addEventListener('input', e=>{ e.target.value = e.target.value.replace(/\D/g,'').slice(0,4); });

  $('#paymentForm')?.addEventListener('submit', e=>{
    e.preventDefault();
    const note = $('#paymentNote');
    const nombre = $('#cardName').value.trim();
    const num = $('#cardNumber').value.replace(/\s/g,'');
    const exp = $('#cardExp').value;
    const cvv = $('#cardCvv').value;
    if(num.length<16){ note.textContent='⚠️ Número de tarjeta inválido (16 dígitos).'; note.className='form-note error'; return; }
    if(!/^\d{2}\/\d{2}$/.test(exp)){ note.textContent='⚠️ Fecha de vencimiento inválida (MM/AA).'; note.className='form-note error'; return; }
    if(cvv.length<3){ note.textContent='⚠️ CVV inválido.'; note.className='form-note error'; return; }
    const total = carrito.reduce((a,i)=>a+i.precio*i.cantidad,0);
    const pedidos = JSON.parse(localStorage.getItem('pedidosLasAmericas') || '[]');
    pedidos.push({fecha:new Date().toLocaleString('es-ES'),cliente:nombre,items:carrito.map(i=>({nombre:i.nombre,cantidad:i.cantidad,precio:i.precio})),total:Number(total.toFixed(2)),tarjeta:num.slice(-4),estado:'pagado'});
    localStorage.setItem('pedidosLasAmericas', JSON.stringify(pedidos));
    note.textContent = `✅ Pago de $${total.toFixed(2)} aprobado. ¡Gracias, ${nombre.split(' ')[0]}!`;
    note.className='form-note success'; mostrarToast('💳 Pago confirmado');
    carrito = []; guardarCarrito(); actualizarCarrito(); e.target.reset();
    setTimeout(()=>{ cerrarModal('paymentModal'); note.textContent=''; note.className='form-note'; }, 2200);
  });
}

/* ---------- RESERVAS ---------- */
function initReservas(){
  const form = $('#reservasForm'); if(!form) return;
  const fechaInput = $('#fecha');
  if(fechaInput) fechaInput.setAttribute('min', new Date().toISOString().split('T')[0]);
  const formNote = $('#formNote');
  form.addEventListener('submit', e=>{
    e.preventDefault();
    const d = new FormData(form);
    const nombre=d.get('nombre')?.trim(), email=d.get('email')?.trim(), telefono=d.get('telefono')?.trim();
    const fecha=d.get('fecha'), hora=d.get('hora'), personas=d.get('personas');
    if(!nombre||!email||!telefono||!fecha||!hora||!personas){
      formNote.textContent='⚠️ Completa todos los campos obligatorios.'; formNote.className='form-note error'; return;
    }
    const reservas = JSON.parse(localStorage.getItem('reservasLasAmericas') || '[]');
    reservas.push({nombre,email,telefono,fecha,hora,personas,ocasion:d.get('ocasion')||'—',creada:new Date().toISOString()});
    localStorage.setItem('reservasLasAmericas', JSON.stringify(reservas));
    formNote.textContent = `✅ ¡Reserva confirmada, ${nombre.split(' ')[0]}! Te esperamos el ${fecha} a las ${hora}.`;
    formNote.className='form-note success'; mostrarToast('✅ Reserva confirmada');
    form.reset();
    setTimeout(()=>{ formNote.textContent=''; formNote.className='form-note'; }, 6000);
  });
}

/* ---------- CHATBOT ---------- */
function initChatbot(){
  const bot = $('#chatbot'), body = $('#chatbotBody'), toggle = $('#chatbotToggle');
  const badge = $('#chatbotBadge'), form = $('#chatbotForm'), input = $('#chatbotText');
  if(!bot || !toggle) return;
  let abierto = false;
  toggle.addEventListener('click', ()=>{ abierto=!abierto; bot.classList.toggle('open',abierto); if(abierto && badge) badge.style.display='none'; });
  $('#chatbotClose')?.addEventListener('click', ()=>{ abierto=false; bot.classList.remove('open'); });

  const respuestas = [
    {k:['menu','menú','plato','comida'], r:'Contamos con 18 platos: entradas, principales, postres y bebidas. ¿Quieres ver el menú completo? Está en la sección Menú 🍽️'},
    {k:['reserva','mesa','reservar'], r:'Puedes reservar en la sección Reservas, eligiendo fecha, hora y número de personas. ¡Te esperamos! 📅'},
    {k:['horario','hora','abierto'], r:'Abrimos de Lunes a Viernes de 12:00 a 23:00 y fines de semana de 12:00 a 00:00. 🕐'},
    {k:['promo','descuento','oferta'], r:'Tenemos promoción de martes de tacos 2x1 y 20% de descuento en postres los jueves. 🎉'},
    {k:['pago','tarjeta','paypal'], r:'Aceptamos tarjeta, PayPal, Apple Pay y pago por WhatsApp. 💳'},
    {k:['ubicacion','dirección','donde','ubicación'], r:'Estamos en Av. Central 123, Ciudad. 📍'},
    {k:['gracias','adios','adiós'], r:'¡Gracias a ti! Que tengas un excelente día. 😊'}
  ];

  function addMsg(txt, tipo){
    const div = document.createElement('div'); div.className = `chat-msg ${tipo}`; div.textContent = txt;
    body.appendChild(div); body.scrollTop = body.scrollHeight;
  }
  function responder(texto){
    const t = texto.toLowerCase();
    const found = respuestas.find(r=> r.k.some(k=> t.includes(k)));
    setTimeout(()=> addMsg(found ? found.r : 'Puedo ayudarte con menú, reservas, horarios, promociones, pagos y ubicación. ¿Qué necesitas? 😊', 'bot'), 550);
  }
  form?.addEventListener('submit', e=>{
    e.preventDefault();
    const v = input.value.trim(); if(!v) return;
    addMsg(v,'user'); input.value=''; responder(v);
  });
  $$('#chatbotQuick button').forEach(b=> b.addEventListener('click', ()=>{ addMsg(b.textContent,'user'); responder(b.textContent); }));
}

/* ---------- REVEAL / CONTADORES ---------- */
function initReveal(){
  if(!('IntersectionObserver' in window)) return;
  const obs = new IntersectionObserver((ents)=> ents.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('visible'); obs.unobserve(en.target); } }), {threshold:.15});
  $$('.reveal').forEach(el=> obs.observe(el));
  const statObs = new IntersectionObserver((ents)=> ents.forEach(en=>{
    if(!en.isIntersecting) return;
    const el = en.target, target = Number(el.dataset.count); let cur=0;
    const step = Math.max(1, Math.ceil(target/60));
    const iv = setInterval(()=>{ cur+=step; if(cur>=target){ cur=target; clearInterval(iv); } el.textContent = cur + (target===98?'%':'+'); }, 20);
    statObs.unobserve(el);
  }), {threshold:.5});
  $$('.stat strong[data-count]').forEach(el=> statObs.observe(el));
}

/* ---------- INIT GLOBAL ---------- */
function init(){
  inyectarNavbar();
  inyectarFooter();
  inyectarOverlays();
  initTema();
  initNavbar();
  initModales();
  initLogin();
  initCarrito();
  initPago();
  initChatbot();
  initMenuFiltros();
  renderMenu();
  initReservas();
  initReveal();
  console.log('🍽️ Las Américas — app.js listo en', PAGINA);
}

document.addEventListener('DOMContentLoaded', init);
