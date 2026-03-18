// ============================================
// Sesión 3 — JavaScript & el DOM
// ============================================

// ---- SECCIÓN 1: Dark Mode Toggle ----
// Objetivo: Al hacer clic en el botón #dark-mode-toggle,
// agregar o quitar la clase "dark-mode" del <body>.
// Bonus: cambiar el emoji del botón entre 🌙 y ☀️.

// camelCase
// kebab-case
// snake_case
// PascalCase

const DARK_MODE_SELECTOR = "#dark-mode-toggle";
const DARK_MODE_CLASS = "dark-mode";

const darkModeButton = document.querySelector(DARK_MODE_SELECTOR);

darkModeButton.addEventListener("click", () => {
  const isDarkMode = document.body.classList.toggle(DARK_MODE_CLASS);
  darkModeButton.textContent = isDarkMode ? "☀️" : "🌙";
});

// ---- SECCIÓN 2: Carrito de Compras ----
// Objetivo:
// 1. Escuchar clics en los botones ".btn-agregar"
// 2. Leer data-nombre y data-precio del botón clickeado
// 3. Agregar un <li> al #cart-items con el nombre y precio
// 4. Actualizar #cart-count y #cart-total
// 5. Ocultar #cart-empty cuando haya productos
