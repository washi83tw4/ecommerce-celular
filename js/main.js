let produtos = [
  {
    id: 1,
    nome: "iPhone 13 Seminovo",
    categoria: "Smartphones",
    marca: "Apple",
    preco: 3299,
    avaliacao: 5,
    imagem: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=800",
    descricao: "Celular revisado, com garantia e ótimo desempenho."
  },
  {
    id: 2,
    nome: "Samsung Galaxy S23",
    categoria: "Smartphones",
    marca: "Samsung",
    preco: 2899,
    avaliacao: 5,
    imagem: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800",
    descricao: "Smartphone moderno com câmera de alta qualidade."
  },
  {
    id: 3,
    nome: "Motorola Edge 40",
    categoria: "Smartphones",
    marca: "Motorola",
    preco: 1899,
    avaliacao: 4,
    imagem: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800",
    descricao: "Design elegante, bateria duradoura e tela fluida."
  },
  {
    id: 4,
    nome: "Xiaomi Redmi Note 13",
    categoria: "Smartphones",
    marca: "Xiaomi",
    preco: 1399,
    avaliacao: 4,
    imagem: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=800",
    descricao: "Ótimo custo-benefício para o dia a dia."
  },
  {
    id: 5,
    nome: "Fone Bluetooth Pro",
    categoria: "Fones",
    marca: "Samsung",
    preco: 199,
    avaliacao: 5,
    imagem: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
    descricao: "Som limpo, conexão rápida e estojo carregador."
  },
  {
    id: 6,
    nome: "Carregador Turbo 30W",
    categoria: "Carregadores",
    marca: "Xiaomi",
    preco: 89,
    avaliacao: 4,
    imagem: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800",
    descricao: "Carregamento rápido para celulares compatíveis."
  },
  {
    id: 7,
    nome: "Capinha Premium Anti-impacto",
    categoria: "Capinhas",
    marca: "Apple",
    preco: 59,
    avaliacao: 5,
    imagem: "https://images.unsplash.com/photo-1603313011101-320f26a4f6f6?w=800",
    descricao: "Proteção reforçada com acabamento moderno."
  },
  {
    id: 8,
    nome: "Smartwatch Fit Pro",
    categoria: "Smartwatch",
    marca: "Motorola",
    preco: 349,
    avaliacao: 5,
    imagem: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
    descricao: "Monitore exercícios, batimentos e notificações."
  }
];

const produtosAdmin = JSON.parse(localStorage.getItem("produtosAdmin")) || [];
produtos = [...produtos, ...produtosAdmin];

const productsGrid = document.getElementById("productsGrid");
const productCount = document.getElementById("productCount");
const searchInput = document.getElementById("searchInput");
const orderSelect = document.getElementById("orderSelect");
const filtrosCheckbox = document.querySelectorAll(".filters input[type='checkbox']");
const clearFiltersButton = document.getElementById("clearFilters");

const openMobileMenu = document.getElementById("openMobileMenu");
const closeMobileMenu = document.getElementById("closeMobileMenu");
const mobileMenuPanel = document.getElementById("mobileMenuPanel");
const mobileMenuOverlay = document.getElementById("mobileMenuOverlay");
const mobileMenuLinks = document.querySelectorAll(".mobile-menu-links a[data-category]");

function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function criarEstrelas(nota) {
  let estrelas = "";

  for (let i = 0; i < 5; i++) {
    estrelas += i < nota ? "★" : "☆";
  }

  return estrelas;
}

function mostrarProdutos(lista) {
  if (!productsGrid) return;

  productsGrid.innerHTML = "";

  if (productCount) {
    productCount.textContent = lista.length;
  }

  if (lista.length === 0) {
    productsGrid.innerHTML = `
      <div class="no-products">
        <h3>Nenhum produto encontrado</h3>
        <p>Tente mudar os filtros.</p>
      </div>
    `;
    return;
  }

  lista.forEach((produto) => {
    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
      <div
        class="product-image"
        style="background-image:url('${produto.imagem}')"
      >
        <span class="badge">
          Cupom: SMART10
        </span>

        <button
          class="favorite-product-card"
          onclick="favoritarProduto(${produto.id})"
        >
          ❤️
        </button>
      </div>

      <div class="product-info">

        <p class="product-category">
          ${produto.categoria} • ${produto.marca}
        </p>

        <a href="produto.html?id=${produto.id}" class="product-link">
          <h3 class="product-title">
            ${produto.nome}
          </h3>
        </a>

        <div class="product-stars">
          ${criarEstrelas(produto.avaliacao)}
        </div>

        <p class="product-description">
          ${produto.descricao}
        </p>

        <div class="product-footer">

          <strong class="product-price">
            ${formatarPreco(produto.preco)}
          </strong>

          <button
            class="buy-button"
            onclick="adicionarCarrinho(${produto.id})"
          >
            Comprar
          </button>

        </div>

      </div>
    `;

    productsGrid.appendChild(card);
  });
}

function pegarFiltrosSelecionados() {
  const filtros = {
    categoria: [],
    marca: [],
    preco: []
  };

  filtrosCheckbox.forEach((checkbox) => {
    if (checkbox.checked) {
      const grupo = checkbox
        .closest(".filter-group")
        .querySelector("h4")
        .textContent;

      const valor = checkbox.parentElement.textContent.trim();

      if (grupo === "Categoria") {
        filtros.categoria.push(valor);
      }

      if (grupo === "Marca") {
        filtros.marca.push(valor);
      }

      if (grupo === "Preço") {
        filtros.preco.push(valor);
      }
    }
  });

  return filtros;
}

function produtoPassaNoPreco(produto, filtrosPreco) {
  if (filtrosPreco.length === 0) return true;

  return filtrosPreco.some((faixa) => {
    if (faixa === "Até R$ 500") {
      return produto.preco <= 500;
    }

    if (faixa === "R$ 500 a R$ 1500") {
      return produto.preco >= 500 && produto.preco <= 1500;
    }

    if (faixa === "Acima de R$ 1500") {
      return produto.preco > 1500;
    }

    return true;
  });
}

function aplicarFiltros() {
  const texto = searchInput ? searchInput.value.toLowerCase() : "";
  const filtros = pegarFiltrosSelecionados();

  let lista = produtos.filter((produto) => {
    const combinaBusca =
      produto.nome.toLowerCase().includes(texto) ||
      produto.categoria.toLowerCase().includes(texto) ||
      produto.marca.toLowerCase().includes(texto);

    const combinaCategoria =
      filtros.categoria.length === 0 ||
      filtros.categoria.includes(produto.categoria);

    const combinaMarca =
      filtros.marca.length === 0 ||
      filtros.marca.includes(produto.marca);

    const combinaPreco = produtoPassaNoPreco(produto, filtros.preco);

    return (
      combinaBusca &&
      combinaCategoria &&
      combinaMarca &&
      combinaPreco
    );
  });

  if (orderSelect && orderSelect.value === "Menor preço") {
    lista.sort((a, b) => a.preco - b.preco);
  }

  if (orderSelect && orderSelect.value === "Maior preço") {
    lista.sort((a, b) => b.preco - a.preco);
  }

  if (orderSelect && orderSelect.value === "Melhor avaliação") {
    lista.sort((a, b) => b.avaliacao - a.avaliacao);
  }

  mostrarProdutos(lista);
}

function limparTodosOsFiltros() {
  if (searchInput) {
    searchInput.value = "";
  }

  if (orderSelect) {
    orderSelect.value = "Relevância";
  }

  filtrosCheckbox.forEach((checkbox) => {
    checkbox.checked = false;
  });

  document.querySelectorAll(".menu a").forEach((link) => {
    link.classList.remove("active");
  });

  const maisVendidos = document.querySelector(".menu a[data-category='Todos']");
  if (maisVendidos) {
    maisVendidos.classList.add("active");
  }

  mostrarProdutos(produtos);
}

function rolarAteProdutos() {
  const sectionProdutos = document.querySelector(".products-section");

  if (sectionProdutos) {
    sectionProdutos.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
}

function filtrarPorCategoria(categoria) {
  limparTodosOsFiltros();

  let filtrados = produtos;

  if (categoria !== "Todos") {
    filtrados = produtos.filter((produto) => {
      if (categoria === "Acessórios") {
        return (
          produto.categoria === "Fones" ||
          produto.categoria === "Carregadores" ||
          produto.categoria === "Capinhas"
        );
      }

      return (
        produto.marca === categoria ||
        produto.categoria === categoria
      );
    });
  }

  mostrarProdutos(filtrados);
  rolarAteProdutos();
}

/* ===== MENU DO TOPO ===== */

const categoryButtons = document.querySelectorAll(".menu a");

categoryButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    e.preventDefault();

    categoryButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    filtrarPorCategoria(button.dataset.category);
  });
});

/* ===== MENU MOBILE ===== */

function abrirMenuMobile() {
  if (mobileMenuPanel) {
    mobileMenuPanel.classList.add("active-mobile-menu");
  }

  if (mobileMenuOverlay) {
    mobileMenuOverlay.classList.add("active-mobile-overlay");
  }

  document.body.classList.add("menu-mobile-open");
}

function fecharMenuMobile() {
  if (mobileMenuPanel) {
    mobileMenuPanel.classList.remove("active-mobile-menu");
  }

  if (mobileMenuOverlay) {
    mobileMenuOverlay.classList.remove("active-mobile-overlay");
  }

  document.body.classList.remove("menu-mobile-open");
}

if (openMobileMenu) {
  openMobileMenu.addEventListener("click", abrirMenuMobile);
}

if (closeMobileMenu) {
  closeMobileMenu.addEventListener("click", fecharMenuMobile);
}

if (mobileMenuOverlay) {
  mobileMenuOverlay.addEventListener("click", fecharMenuMobile);
}

mobileMenuLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    const categoria = link.dataset.category;

    fecharMenuMobile();
    filtrarPorCategoria(categoria);
  });
});

/* ===== CARDS RÁPIDOS ===== */

const quickCards = document.querySelectorAll(".quick-card");

quickCards.forEach((card) => {
  card.addEventListener("click", () => {
    filtrarPorCategoria(card.dataset.category);
  });
});

/* ===== BOTÃO LIMPAR FILTROS ===== */

if (clearFiltersButton) {
  clearFiltersButton.addEventListener("click", () => {
    limparTodosOsFiltros();
  });
}

/* ===== BUSCA, FILTROS E ORDEM ===== */

if (searchInput) {
  searchInput.addEventListener("input", aplicarFiltros);
}

filtrosCheckbox.forEach((checkbox) => {
  checkbox.addEventListener("change", aplicarFiltros);
});

if (orderSelect) {
  orderSelect.addEventListener("change", aplicarFiltros);
}

mostrarProdutos(produtos);

/* ===== LOADER ===== */

const siteLoader = document.getElementById("siteLoader");

window.addEventListener("load", () => {
  setTimeout(() => {
    if (siteLoader) {
      siteLoader.classList.add("hide-loader");
    }
  }, 700);
});