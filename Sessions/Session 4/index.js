// ========== Constantes ==========
const API_URL = "https://jsonplaceholder.typicode.com/users";
const usersGrid = document.querySelector("#users-grid");
const loadingEl = document.querySelector("#loading");
const errorEl = document.querySelector("#error");

// ========== Fetch de usuarios ==========
async function fetchUsers() {

}

// ========== Render de usuarios ==========
function renderUsers(users) {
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
    `;

    usersGrid.appendChild(card);
  });
}

// ========== Iniciar ==========
fetchUsers();
