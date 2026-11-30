<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>FORJA &amp; SEGURIDAD — Chapas, Manijas y Cerrojos</title>
  <link rel="stylesheet" href="estilos.css" />
</head>
<body>
  <header class="topbar">
    <div class="brand">
      <div class="brand-logo" aria-hidden="true">🔒</div>
      <div>
        <h1>FORJA &amp; SEGURIDAD</h1>
        <span class="subtitle">Chapas • Manijas • Cerrojos</span>
      </div>
    </div>

    <nav class="nav-actions">
      <button id="btn-catalogo" class="nav-link activo" type="button">Catálogo</button>
      <button id="btn-admin" class="nav-link" type="button">Panel Admin</button>
      <button id="btn-carrito" class="btn-carrito" type="button">
        🛒 Carrito <span id="contador-carrito" class="badge-contador">0</span>
      </button>
      <span id="badge-admin-activo" class="badge-admin oculto">🛡️ Admin Activo</span>
      <span id="saludo-admin" class="saludo-admin oculto">Hola, Administrador</span>
      <button id="btn-salir-admin" class="btn-salir oculto" type="button">Salir</button>
      <button id="btn-cuenta" class="nav-link" type="button">Cuenta</button>
    </nav>
  </header>

  <main class="container">
    <section class="hero-banner">
      <div class="hero-texto">
        <span class="hero-kicker">⚡ LÍNEA RESIDENCIAL &amp; ALTA SEGURIDAD</span>
        <h2>Protege y renueva tus puertas con estilo</h2>
        <p>Chapas para dormitorio y baño, manijas de diseño interior y cerrojos reforzados en oferta.</p>
      </div>
      <div class="hero-highlights">
        <div class="highlight-card">
          <strong>🔥 Ofertas Activas</strong>
          <span>Ahorra hasta 25%</span>
        </div>
        <div class="highlight-card">
          <strong>🚚 Envío y Pago Fácil</strong>
          <span>Yape, Plin, Transferencia o Contra Entrega</span>
        </div>
      </div>
    </section>

    <section class="ofertas-especiales card-seccion">
      <div class="seccion-header">
        <div>
          <span class="kicker-rojo">🔥 OPORTUNIDADES DEL DÍA</span>
          <h2>Ofertas Especiales</h2>
        </div>
        <button id="btn-ver-todas-ofertas" class="link-ofertas" type="button">Ver todas las ofertas →</button>
      </div>

      <div class="grid-ofertas-especiales">
        <article class="oferta-especial-card" data-filtro="Dormitorio">
          <div class="oferta-top">
            <span class="oferta-cat">Dormitorio</span>
            <span class="descuento-pill">-22% OFERTA</span>
          </div>
          <div class="oferta-icono" aria-hidden="true">🚪</div>
        </article>

        <article class="oferta-especial-card" data-filtro="Baño">
          <div class="oferta-top">
            <span class="oferta-cat">Baño</span>
            <span class="descuento-pill">-24% OFERTA</span>
          </div>
          <div class="oferta-icono" aria-hidden="true">🚿</div>
        </article>

        <article class="oferta-especial-card" data-filtro="Manija">
          <div class="oferta-top">
            <span class="oferta-cat">Manija Interior</span>
            <span class="descuento-pill">-22% OFERTA</span>
          </div>
          <div class="oferta-icono" aria-hidden="true">🛠️</div>
        </article>

        <article class="oferta-especial-card" data-filtro="Cerrojo">
          <div class="oferta-top">
            <span class="oferta-cat">Cerrojo</span>
            <span class="descuento-pill">-20% OFERTA</span>
          </div>
          <div class="oferta-icono" aria-hidden="true">🔐</div>
        </article>
      </div>
    </section>

    <section class="filtros">
      <input id="buscador" type="search" placeholder="Buscar chapa, candado, bisagra..." />
      <select id="filtro-categoria">
        <option value="todas">Todas las categorías</option>
        <option value="Chapas">Chapas</option>
        <option value="Candados">Candados</option>
        <option value="Bisagras">Bisagras</option>
        <option value="Seguridad">Seguridad</option>
      </select>
      <label class="check-ofertas">
        <input id="solo-ofertas" type="checkbox" />
        Solo ofertas
      </label>
    </section>

    <section id="seccion-catalogo">
      <h2>Catálogo</h2>
      <div id="catalogo" class="grid-productos"></div>
    </section>

    <section id="panel-carrito" class="card oculto">
      <h2>Carrito de compras</h2>
      <div id="items-carrito"></div>
      <p>Total: <strong>S/ <span id="total-carrito">0.00</span></strong></p>

      <div class="checkout-form">
        <label>
          Tipo de entrega:
          <select id="tipo-entrega">
            <option value="Envío a domicilio">Envío a domicilio</option>
            <option value="Recojo en tienda">Recojo en tienda</option>
          </select>
        </label>
        <label>
          Dirección / Referencia:
          <input id="direccion-entrega" type="text" placeholder="Ej. Jr. Huánuco 123" />
        </label>
        <label>
          Método de pago:
          <select id="metodo-pago">
            <option value="Yape / Plin">Yape / Plin</option>
            <option value="Pago Contra Entrega">Pago Contra Entrega</option>
            <option value="Transferencia Bancaria">Transferencia Bancaria</option>
            <option value="Tarjeta">Tarjeta</option>
          </select>
        </label>
        <button id="btn-confirmar-pedido" class="btn-primario" type="button">Confirmar pedido</button>
      </div>
    </section>

    <section id="panel-cuenta" class="card oculto">
      <h2>Cuenta de cliente</h2>
      <div class="form-inline">
        <input id="cliente-nombre" type="text" placeholder="Tu nombre" />
        <input id="cliente-telefono" type="tel" placeholder="Tu teléfono / WhatsApp" />
        <button id="btn-guardar-cliente" class="btn-primario" type="button">Guardar datos</button>
      </div>
      <p id="estado-cliente"></p>
      <h3>Mis pedidos</h3>
      <div id="mis-pedidos"></div>
    </section>

    <section id="panel-admin" class="card oculto">
      <h2>Panel de Administración</h2>
      <div id="admin-login">
        <div class="form-inline">
          <input id="clave-admin-input" type="password" placeholder="Contraseña de administrador" />
          <button id="btn-entrar-admin" class="btn-primario" type="button">Entrar al Panel</button>
        </div>
        <p id="error-admin" class="error-texto"></p>
      </div>

      <div id="admin-contenido" class="oculto">
        <div class="resumen-admin">
          <div>Ventas confirmadas: <strong>S/ <span id="admin-ventas">0.00</span></strong></div>
          <div>Pedidos registrados: <strong><span id="admin-total-pedidos">0</span></strong></div>
        </div>

        <h3>Agregar producto</h3>
        <div class="form-producto">
          <input id="prod-nombre" type="text" placeholder="Nombre del producto" />
          <input id="prod-precio" type="number" step="0.10" placeholder="Precio (S/)" />
          <input id="prod-stock" type="number" placeholder="Stock" />
          <select id="prod-categoria">
            <option value="Chapas">Chapas</option>
            <option value="Candados">Candados</option>
            <option value="Bisagras">Bisagras</option>
            <option value="Seguridad">Seguridad</option>
          </select>
          <label class="check-ofertas">
            <input id="prod-oferta" type="checkbox" />
            En oferta
          </label>
          <button id="btn-agregar-producto" class="btn-primario" type="button">Guardar producto</button>
        </div>

        <h3>Inventario</h3>
        <div id="admin-inventario"></div>

        <h3>Pedidos de clientes</h3>
        <div id="admin-pedidos"></div>
      </div>
    </section>
  </main>

  <script type="module" src="app.js"></script>
  <script>
    document.addEventListener("DOMContentLoaded", () => {
      const btnCatalogo = document.getElementById("btn-catalogo");
      const btnAdmin = document.getElementById("btn-admin");
      const btnSalir = document.getElementById("btn-salir-admin");
      const btnEntrar = document.getElementById("btn-entrar-admin");
      const errorAdmin = document.getElementById("error-admin");
      const badgeAdmin = document.getElementById("badge-admin-activo");
      const saludoAdmin = document.getElementById("saludo-admin");
      const adminLogin = document.getElementById("admin-login");
      const adminContenido = document.getElementById("admin-contenido");
      const buscador = document.getElementById("buscador");
      const soloOfertas = document.getElementById("solo-ofertas");
      const btnVerOfertas = document.getElementById("btn-ver-todas-ofertas");

      function sincronizarEstadoAdmin() {
        const activo = !adminContenido.classList.contains("oculto");
        badgeAdmin.classList.toggle("oculto", !activo);
        saludoAdmin.classList.toggle("oculto", !activo);
        btnSalir.classList.toggle("oculto", !activo);
      }

      if (btnCatalogo) {
        btnCatalogo.addEventListener("click", () => {
          ["panel-carrito", "panel-cuenta", "panel-admin"].forEach((id) => {
            const el = document.getElementById(id);
            if (el) el.classList.add("oculto");
          });
          document.getElementById("seccion-catalogo")?.scrollIntoView({ behavior: "smooth" });
        });
      }

      if (btnEntrar) {
        btnEntrar.addEventListener("click", () => {
          setTimeout(sincronizarEstadoAdmin, 80);
        });
      }

      if (btnAdmin) {
        btnAdmin.addEventListener("click", () => {
          setTimeout(sincronizarEstadoAdmin, 80);
        });
      }

      if (btnSalir) {
        btnSalir.addEventListener("click", () => {
          adminContenido.classList.add("oculto");
          adminLogin.classList.remove("oculto");
          if (errorAdmin) errorAdmin.textContent = "";
          sincronizarEstadoAdmin();
          window.location.reload();
        });
      }

      document.querySelectorAll(".oferta-especial-card").forEach((card) => {
        card.addEventListener("click", () => {
          const termino = card.getAttribute("data-filtro") || "";
          if (buscador) {
            buscador.value = termino;
            buscador.dispatchEvent(new Event("input"));
          }
          document.getElementById("seccion-catalogo")?.scrollIntoView({ behavior: "smooth" });
        });
      });

      if (btnVerOfertas && soloOfertas) {
        btnVerOfertas.addEventListener("click", () => {
          soloOfertas.checked = true;
          soloOfertas.dispatchEvent(new Event("change"));
          document.getElementById("seccion-catalogo")?.scrollIntoView({ behavior: "smooth" });
        });
      }
    });
  </script>
</body>
</html>

