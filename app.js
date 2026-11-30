import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDDhsv1WiyKHv5iK8cdS5wWSvzGsUt1iEE",
  authDomain: "chapas-7386f.firebaseapp.com",
  projectId: "chapas-7386f",
  storageBucket: "chapas-7386f.firebasestorage.app",
  messagingSenderId: "323963002162",
  appId: "1:323963002162:web:c96d24143fa0de970b0b2b"
};

const CLAVE_ADMIN = "AdminForja2026";

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const PRODUCTOS_INICIALES = [
  { id: "prod-1", nombre: "Chapa de Seguridad Acero 3 Golpes", precio: 85.0, stock: 15, categoria: "Chapas", oferta: true },
  { id: "prod-2", nombre: "Candado Blindado Arco Corto 60mm", precio: 42.0, stock: 25, categoria: "Candados", oferta: false },
  { id: "prod-3", nombre: "Bisagra Reforzada Acero Inoxidable (Par)", precio: 18.5, stock: 40, categoria: "Bisagras", oferta: true },
  { id: "prod-4", nombre: "Cerrojo de Alta Seguridad Llave Multipunto", precio: 110.0, stock: 10, categoria: "Seguridad", oferta: false }
];

let productos = [];
let pedidos = [];
let carrito = [];
let clienteActual = { nombre: "", telefono: "" };
let adminAutenticado = false;

const $ = (id) => document.getElementById(id);

function mostrarSeccion(idSeccion) {
  ["panel-carrito", "panel-cuenta", "panel-admin"].forEach((id) => {
    const el = $(id);
    if (el) el.classList.toggle("oculto", id !== idSeccion);
  });
}

function renderCatalogo() {
  const texto = ($("buscador")?.value || "").trim().toLowerCase();
  const cat = $("filtro-categoria")?.value || "todas";
  const soloOfertas = Boolean($("solo-ofertas")?.checked);

  const filtrados = productos.filter((p) => {
    const coincideTexto = !texto || p.nombre.toLowerCase().includes(texto);
    const coincideCat = cat === "todas" || p.categoria === cat;
    const coincideOferta = !soloOfertas || Boolean(p.oferta);
    return coincideTexto && coincideCat && coincideOferta;
  });

  if (!filtrados.length) {
    $("catalogo").innerHTML = "<p>No hay productos que coincidan con el filtro.</p>";
    return;
  }

  $("catalogo").innerHTML = filtrados
    .map(
      (p) => `
      <article class="producto-card">
        ${p.oferta ? '<span class="badge-oferta">OFERTA</span>' : ""}
        <h3>${p.nombre}</h3>
        <p>Categoría: ${p.categoria}</p>
        <p class="precio">S/ ${Number(p.precio).toFixed(2)}</p>
        <p>Stock disponible: <strong>${p.stock}</strong></p>
        <button type="button" ${p.stock <= 0 ? "disabled" : ""} onclick="window.agregarAlCarrito('${p.id}')">
          ${p.stock > 0 ? "Agregar al carrito" : "Sin stock"}
        </button>
      </article>
    `
    )
    .join("");
}

window.agregarAlCarrito = function (prodId) {
  const prod = productos.find((p) => p.id === prodId);
  if (!prod || prod.stock <= 0) return;

  const itemExistente = carrito.find((i) => i.id === prodId);
  const cantidadActual = itemExistente ? itemExistente.cantidad : 0;
  if (cantidadActual + 1 > prod.stock) {
    alert("No hay más stock disponible de este producto.");
    return;
  }

  if (itemExistente) {
    itemExistente.cantidad += 1;
  } else {
    carrito.push({ id: prod.id, nombre: prod.nombre, precio: Number(prod.precio), cantidad: 1 });
  }
  renderCarrito();
  mostrarSeccion("panel-carrito");
};

window.cambiarCantidadCarrito = function (prodId, delta) {
  const item = carrito.find((i) => i.id === prodId);
  const prod = productos.find((p) => p.id === prodId);
  if (!item) return;

  const nuevaCant = item.cantidad + delta;
  if (nuevaCant <= 0) {
    carrito = carrito.filter((i) => i.id !== prodId);
  } else if (prod && nuevaCant > prod.stock) {
    alert("Supera el stock disponible.");
    return;
  } else {
    item.cantidad = nuevaCant;
  }
  renderCarrito();
};

function renderCarrito() {
  const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const totalMonto = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  if ($("contador-carrito")) $("contador-carrito").textContent = String(totalUnidades);
  if ($("total-carrito")) $("total-carrito").textContent = totalMonto.toFixed(2);

  if (!carrito.length) {
    $("items-carrito").innerHTML = "<p>Tu carrito está vacío.</p>";
    return;
  }

  $("items-carrito").innerHTML = carrito
    .map(
      (item) => `
      <div class="item-carrito">
        <span><strong>${item.nombre}</strong> — S/ ${(item.precio * item.cantidad).toFixed(2)} (${item.cantidad})</span>
        <div>
          <button type="button" onclick="window.cambiarCantidadCarrito('${item.id}', -1)">-</button>
          <button type="button" onclick="window.cambiarCantidadCarrito('${item.id}', 1)">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

async function confirmarPedido() {
  if (!carrito.length) {
    alert("Agrega al menos un producto al carrito.");
    return;
  }

  const nombre = ($("cliente-nombre")?.value || clienteActual.nombre || "").trim();
  const telefono = ($("cliente-telefono")?.value || clienteActual.telefono || "").trim();
  const tipoEntrega = $("tipo-entrega")?.value || "Envío a domicilio";
  const direccion = ($("direccion-entrega")?.value || "").trim();
  const metodoPago = $("metodo-pago")?.value || "Yape / Plin";

  if (!nombre || !telefono) {
    alert("Completa tu nombre y teléfono en Cuenta o antes de pedir.");
    mostrarSeccion("panel-cuenta");
    return;
  }
  if (tipoEntrega === "Envío a domicilio" && !direccion) {
    alert("Ingresa la dirección para envío a domicilio.");
    return;
  }

  const total = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  const nuevoPedido = {
    clienteNombre: nombre,
    clienteTelefono: telefono,
    tipoEntrega,
    direccion: direccion || "Recojo en tienda",
    metodoPago,
    items: carrito,
    total,
    estado: "Pendiente",
    creadoEn: new Date().toISOString()
  };

  await addDoc(collection(db, "pedidos"), nuevoPedido);

  for (const item of carrito) {
    const prod = productos.find((p) => p.id === item.id);
    if (prod) {
      const nuevoStock = Math.max(0, Number(prod.stock) - item.cantidad);
      await updateDoc(doc(db, "productos", prod.id), { stock: nuevoStock });
    }
  }

  carrito = [];
  if ($("direccion-entrega")) $("direccion-entrega").value = "";
  renderCarrito();
  alert("Pedido registrado en el servidor correctamente.");
}

async function guardarCliente() {
  const nombre = ($("cliente-nombre")?.value || "").trim();
  const telefono = ($("cliente-telefono")?.value || "").trim();
  if (!nombre || !telefono) {
    if ($("estado-cliente")) $("estado-cliente").textContent = "Ingresa nombre y teléfono.";
    return;
  }

  clienteActual = { nombre, telefono };
  const docId = telefono.replace(/\D/g, "") || `cliente-${Date.now()}`;
  await setDoc(doc(db, "usuarios", docId), {
    nombre,
    telefono,
    actualizadoEn: new Date().toISOString()
  });

  if ($("estado-cliente")) $("estado-cliente").textContent = "Datos guardados en el servidor.";
  renderMisPedidos();
}

function renderMisPedidos() {
  const telLimpio = (clienteActual.telefono || $("cliente-telefono")?.value || "").replace(/\D/g, "");
  const mios = telLimpio
    ? pedidos.filter((p) => (p.clienteTelefono || "").replace(/\D/g, "") === telLimpio)
    : [];

  if (!mios.length) {
    $("mis-pedidos").innerHTML = "<p>No hay pedidos asociados a este teléfono todavía.</p>";
    return;
  }

  $("mis-pedidos").innerHTML = mios
    .map(
      (p) => `
      <div class="pedido-item">
        <strong>Pedido #${String(p.id).slice(0, 6)}</strong> — Estado: <strong>${p.estado}</strong> — Total: S/ ${Number(p.total).toFixed(2)}<br/>
        Entrega: ${p.tipoEntrega} (${p.direccion}) | Pago: ${p.metodoPago}
      </div>
    `
    )
    .join("");
}

function verificarClaveAdmin() {
  const ingresada = ($("clave-admin-input")?.value || "").trim();
  if (ingresada === CLAVE_ADMIN) {
    adminAutenticado = true;
    if ($("error-admin")) $("error-admin").textContent = "";
    $("admin-login").classList.add("oculto");
    $("admin-contenido").classList.remove("oculto");
    renderAdmin();
  } else if ($("error-admin")) {
    $("error-admin").textContent = "Contraseña incorrecta.";
  }
}

async function agregarProductoAdmin() {
  const nombre = ($("prod-nombre")?.value || "").trim();
  const precio = parseFloat($("prod-precio")?.value);
  const stock = parseInt($("prod-stock")?.value, 10);
  const categoria = $("prod-categoria")?.value || "Chapas";
  const oferta = Boolean($("prod-oferta")?.checked);

  if (!nombre || isNaN(precio) || precio <= 0 || isNaN(stock) || stock < 0) {
    alert("Completa nombre, precio mayor a 0 y stock válido.");
    return;
  }

  await addDoc(collection(db, "productos"), {
    nombre,
    precio,
    stock,
    categoria,
    oferta
  });

  $("prod-nombre").value = "";
  $("prod-precio").value = "";
  $("prod-stock").value = "";
  $("prod-oferta").checked = false;
}

window.ajustarStockAdmin = async function (prodId, nuevoStockStr) {
  const nuevoStock = parseInt(nuevoStockStr, 10);
  if (isNaN(nuevoStock) || nuevoStock < 0) return;
  await updateDoc(doc(db, "productos", prodId), { stock: nuevoStock });
};

window.toggleOfertaAdmin = async function (prodId, ofertaActual) {
  await updateDoc(doc(db, "productos", prodId), { oferta: !ofertaActual });
};

window.eliminarProductoAdmin = async function (prodId) {
  await deleteDoc(doc(db, "productos", prodId));
};

window.cambiarEstadoPedidoAdmin = async function (pedidoId, nuevoEstado) {
  await updateDoc(doc(db, "pedidos", pedidoId), { estado: nuevoEstado });
};

function renderAdmin() {
  if (!adminAutenticado) return;

  const ventasConfirmadas = pedidos
    .filter((p) => p.estado === "Confirmado" || p.estado === "Entregado")
    .reduce((acc, p) => acc + Number(p.total || 0), 0);

  if ($("admin-ventas")) $("admin-ventas").textContent = ventasConfirmadas.toFixed(2);
  if ($("admin-total-pedidos")) $("admin-total-pedidos").textContent = String(pedidos.length);

  $("admin-inventario").innerHTML = productos
    .map(
      (p) => `
      <div class="fila-admin">
        <span><strong>${p.nombre}</strong> (S/ ${Number(p.precio).toFixed(2)})</span>
        <label>
          Stock:
          <input type="number" min="0" value="${p.stock}" onchange="window.ajustarStockAdmin('${p.id}', this.value)" />
        </label>
        <button type="button" onclick="window.toggleOfertaAdmin('${p.id}', ${Boolean(p.oferta)})">
          ${p.oferta ? "Quitar oferta" : "Poner oferta"}
        </button>
        <button type="button" onclick="window.eliminarProductoAdmin('${p.id}')">Eliminar</button>
      </div>
    `
    )
    .join("");

  $("admin-pedidos").innerHTML = pedidos.length
    ? pedidos
        .map(
          (p) => `
          <div class="fila-admin">
            <div>
              <strong>${p.clienteNombre}</strong> (${p.clienteTelefono}) — S/ ${Number(p.total).toFixed(2)}<br/>
              ${p.tipoEntrega}: ${p.direccion} | Pago: ${p.metodoPago}
            </div>
            <select onchange="window.cambiarEstadoPedidoAdmin('${p.id}', this.value)">
              <option value="Pendiente" ${p.estado === "Pendiente" ? "selected" : ""}>Pendiente</option>
              <option value="Confirmado" ${p.estado === "Confirmado" ? "selected" : ""}>Confirmado</option>
              <option value="Entregado" ${p.estado === "Entregado" ? "selected" : ""}>Entregado</option>
              <option value="Cancelado" ${p.estado === "Cancelado" ? "selected" : ""}>Cancelado</option>
            </select>
          </div>
        `
        )
        .join("")
    : "<p>No hay pedidos registrados aún.</p>";
}

function iniciarEscuchaFirestore() {
  let semillaEjecutada = false;

  onSnapshot(collection(db, "productos"), async (snap) => {
    if (snap.empty && !semillaEjecutada) {
      semillaEjecutada = true;
      for (const item of PRODUCTOS_INICIALES) {
        await setDoc(doc(db, "productos", item.id), {
          nombre: item.nombre,
          precio: item.precio,
          stock: item.stock,
          categoria: item.categoria,
          oferta: item.oferta
        });
      }
      return;
    }

    productos = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    renderCatalogo();
    renderCarrito();
    renderAdmin();
  });

  onSnapshot(collection(db, "pedidos"), (snap) => {
    pedidos = snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .sort((a, b) => (b.creadoEn || "").localeCompare(a.creadoEn || ""));
    renderMisPedidos();
    renderAdmin();
  });
}

$("btn-carrito")?.addEventListener("click", () => mostrarSeccion("panel-carrito"));
$("btn-cuenta")?.addEventListener("click", () => mostrarSeccion("panel-cuenta"));
$("btn-admin")?.addEventListener("click", () => {
  mostrarSeccion("panel-admin");
  if (adminAutenticado) {
    $("admin-login").classList.add("oculto");
    $("admin-contenido").classList.remove("oculto");
    renderAdmin();
  }
});

$("buscador")?.addEventListener("input", renderCatalogo);
$("filtro-categoria")?.addEventListener("change", renderCatalogo);
$("solo-ofertas")?.addEventListener("change", renderCatalogo);
$("btn-confirmar-pedido")?.addEventListener("click", confirmarPedido);
$("btn-guardar-cliente")?.addEventListener("click", guardarCliente);
$("btn-entrar-admin")?.addEventListener("click", verificarClaveAdmin);
$("btn-agregar-producto")?.addEventListener("click", agregarProductoAdmin);

renderCarrito();
iniciarEscuchaFirestore();
