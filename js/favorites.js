const favoriteButton = document.getElementById("favoriteButton");
const favoriteCount = document.getElementById("favoriteCount");
const favoritesPanel = document.getElementById("favoritesPanel");
const closeFavorites = document.getElementById("closeFavorites");
const favoritesList = document.getElementById("favoritesList");

let favoritos = JSON.parse(localStorage.getItem("favoritosSmartFone")) || [];

function salvarFavoritos() {
  localStorage.setItem("favoritosSmartFone", JSON.stringify(favoritos));
}

function favoritarProduto(id) {
  const produto = produtos.find((item) => item.id === id);

  const jaExiste = favoritos.some((item) => item.id === id);

  if (jaExiste) {
    favoritos = favoritos.filter((item) => item.id !== id);
    mostrarToast("Produto removido dos favoritos.");
  } else {
    favoritos.push(produto);
    mostrarToast("Produto adicionado aos favoritos.");
  }

  salvarFavoritos();
  atualizarFavoritos();
}

function atualizarFavoritos() {
  favoriteCount.textContent = favoritos.length;

  if (favoritos.length === 0) {
    favoritesList.innerHTML = `
      <p class="empty-cart">
        Nenhum produto favoritado.
      </p>
    `;
    return;
  }

  favoritesList.innerHTML = "";

  favoritos.forEach((produto) => {
    const div = document.createElement("div");
    div.className = "cart-product";

    div.innerHTML = `
      <div>
        <strong>${produto.nome}</strong>
        <p>${formatarPreco(produto.preco)}</p>
      </div>

      <button onclick="adicionarCarrinho(${produto.id})">
        Comprar
      </button>
    `;

    favoritesList.appendChild(div);
  });
}

function abrirFavoritos() {
  favoritesPanel.classList.add("active");
}

function fecharFavoritos() {
  favoritesPanel.classList.remove("active");
}

if (favoriteButton) {
  favoriteButton.addEventListener("click", abrirFavoritos);
}

if (closeFavorites) {
  closeFavorites.addEventListener("click", fecharFavoritos);
}

if (favoritesPanel) {
  favoritesPanel.addEventListener("click", (e) => {
    if (e.target === favoritesPanel) {
      fecharFavoritos();
    }
  });
}

atualizarFavoritos();