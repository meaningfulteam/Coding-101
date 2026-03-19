// ========== Constantes ==========
const API_URL = "https://jsonplaceholder.typicode.com/users";
const usersGrid = document.querySelector("#users-grid");
const loadingEl = document.querySelector("#loading");
const errorEl = document.querySelector("#error");
const searchInput = document.querySelector("#search");

// Modal
const modalOverlay = document.querySelector("#modal-overlay");
const modalTitle = document.querySelector("#modal-title");
const modalLoading = document.querySelector("#modal-loading");
const modalPosts = document.querySelector("#modal-posts");
const modalClose = document.querySelector("#modal-close");

// ========== Estado global ==========
let allUsers = [];

// ========== Ejercicio 1: Fetch con manejo de errores ==========
// Completar fetchUsers() usando try / catch
// Pasos:
//   1. Mostrar loading, ocultar error
//   2. Hacer fetch a API_URL
//   3. Verificar res.ok (si no, lanzar error)
//   4. Convertir respuesta a JSON
//   5. Guardar usuarios en allUsers
//   6. Llamar renderUsers()
//   catch: mostrar mensaje de error en errorEl
async function fetchUsers() {
  // TODO: tu código aquí
}

// ========== Render de usuarios (YA HECHO — no modificar) ==========
function renderUsers(users) {
  usersGrid.innerHTML = "";

  users.forEach(function (user) {
    const card = document.createElement("div");
    card.classList.add("user-card");

    card.innerHTML = `
      <h3>${user.name}</h3>
      <div class="detail">
        <span class="label">Email</span>
        <span>${user.email}</span>
      </div>
      <div class="detail">
        <span class="label">Tel</span>
        <span>${user.phone}</span>
      </div>
      <div class="detail">
        <span class="label">Web</span>
        <span>${user.website}</span>
      </div>
      <div class="company">
        🏢 ${user.company.name}
      </div>
      <button class="btn-delete">Eliminar</button>
    `;

    // Click en la card → abrir modal con posts
    card.addEventListener("click", function () {
      showUserPosts(user.id, user.name);
    });

    // Click en eliminar → borrar usuario (stopPropagation evita abrir el modal)
    const btnDelete = card.querySelector(".btn-delete");
    btnDelete.addEventListener("click", function (e) {
      e.stopPropagation();
      deleteUser(user.id, card);
    });

    usersGrid.appendChild(card);
  });
}

// ========== Ejercicio 2: Búsqueda con filter ==========
// Completar el listener del input de búsqueda
// Pasos:
//   1. Obtener el texto del input en minúsculas
//   2. Filtrar allUsers: quedarme solo con los que su name incluya el texto
//   3. Llamar renderUsers() con los usuarios filtrados
searchInput.addEventListener("input", function () {
  // TODO: tu código aquí
});

// ========== Ejercicio 3: Cargar posts de un usuario (segundo fetch) ==========
// Completar showUserPosts() — mismo patrón try/catch/finally
// La URL de posts es: API_URL + "/" + userId + "/posts"
// Pasos:
//   1. Mostrar el modal (modalOverlay.style.display = "flex")
//   2. Poner el título del modal (modalTitle.textContent)
//   3. Limpiar posts anteriores (modalPosts.innerHTML = "")
//   4. try: mostrar modalLoading, hacer fetch, verificar res.ok, llamar renderPosts()
//   5. catch: mostrar error dentro de modalPosts
//   6. finally: ocultar modalLoading
async function showUserPosts(userId, userName) {
  // TODO: tu código aquí
}

// ========== Render de posts (YA HECHO — no modificar) ==========
function renderPosts(posts) {
  posts.forEach(function (post) {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${post.title}</strong>
      <p>${post.body}</p>
    `;
    modalPosts.appendChild(li);
  });
}

// Cerrar modal
modalClose.addEventListener("click", function () {
  modalOverlay.style.display = "none";
});

modalOverlay.addEventListener("click", function (e) {
  if (e.target === modalOverlay) {
    modalOverlay.style.display = "none";
  }
});

// ========== Ejercicio 4: Eliminar usuario (fetch con DELETE) ==========
// Completar deleteUser()
// Pasos:
//   1. Pedir confirmación con confirm()
//   2. Si no confirma, return (no hacer nada)
//   3. try: hacer fetch a API_URL + "/" + userId con { method: "DELETE" }
//   4. Verificar res.ok
//   5. Remover la card del DOM con cardElement.remove()
//   6. Actualizar allUsers filtrando el usuario eliminado
//   catch: mostrar alert() con el error
async function deleteUser(userId, cardElement) {
  // TODO: tu código aquí
}

// ========== Iniciar ==========
fetchUsers();
