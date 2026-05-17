const adminForm = document.getElementById("adminForm");
const adminProductsList = document.getElementById("adminProductsList");

const adminLoginScreen = document.getElementById("adminLoginScreen");
const adminLayout = document.getElementById("adminLayout");
const adminLoginForm = document.getElementById("adminLoginForm");

const produtosPadrao = [
  {
    id: 1,
    nome: "iPhone 13 Seminovo",
    categoria: "Smartphones",
    marca: "Apple",
    preco: 3299,
    descricao: "Celular revisado, com garantia e ótimo desempenho.",
    imagem: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=400"
  },
  {
    id: 2,
    nome: "Samsung Galaxy S23",
    categoria: "Smartphones",
    marca: "Samsung",
    preco: 2899,
    descricao: "Smartphone moderno com câmera de alta qualidade.",
    imagem: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400"
  },
  {
    id: 3,
    nome: "Motorola Edge 40",
    categoria: "Smartphones",
    marca: "Motorola",
    preco: 1899,
    descricao: "Design elegante, bateria duradoura e tela fluida.",
    imagem: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400"
  },
  {
    id: 4,
    nome: "Xiaomi Redmi Note 13",
    categoria: "Smartphones",
    marca: "Xiaomi",
    preco: 1399,
    descricao: "Ótimo custo-benefício para o dia a dia.",
    imagem: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=400"
  },
  {
    id: 5,
    nome: "Fone Bluetooth Pro",
    categoria: "Fones",
    marca: "Samsung",
    preco: 199,
    descricao: "Som limpo, conexão rápida e estojo carregador.",
    imagem: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
  },
  {
    id: 6,
    nome: "Carregador Turbo 30W",
    categoria: "Carregadores",
    marca: "Xiaomi",
    preco: 89,
    descricao: "Carregamento rápido para celulares compatíveis.",
    imagem: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400"
  },
  {
    id: 7,
    nome: "Capinha Premium Anti-impacto",
    categoria: "Capinhas",
    marca: "Apple",
    preco: 59,
    descricao: "Proteção reforçada com acabamento moderno.",
    imagem: "https://images.unsplash.com/photo-1603313011101-320f26a4f6f6?w=400"
  },
  {
    id: 8,
    nome: "Smartwatch Fit Pro",
    categoria: "Smartwatch",
    marca: "Motorola",
    preco: 349,
    descricao: "Monitore exercícios, batimentos e notificações.",
    imagem: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
  }
];

let produtosSalvos = JSON.parse(localStorage.getItem("produtosAdmin")) || [];
let produtoEditandoId = null;

function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function salvarProdutos() {
  localStorage.setItem("produtosAdmin", JSON.stringify(produtosSalvos));
}

function pegarTodosProdutos() {
  return [...produtosPadrao, ...produtosSalvos];
}

function abrirPainel() {
  adminLoginScreen.style.display = "none";
  adminLayout.classList.remove("admin-hidden");
}

function verificarSessao() {
  const logado = localStorage.getItem("adminLogado");

  if (logado === "sim") {
    abrirPainel();
  }
}

if (adminLoginForm) {
  adminLoginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const usuario = document.getElementById("adminUser").value;
    const senha = document.getElementById("adminPassword").value;

    if (usuario === "admin" && senha === "1234") {
      localStorage.setItem("adminLogado", "sim");
      abrirPainel();
    } else {
      alert("Usuário ou senha incorretos.");
    }
  });
}

function mostrarProdutosAdmin() {
  if (!adminProductsList) return;

  adminProductsList.innerHTML = "";

  const todosProdutos = pegarTodosProdutos();

  todosProdutos.forEach((produto) => {
    const tr = document.createElement("tr");

    const produtoCriadoNoAdmin = produtosSalvos.some(
      (item) => item.id === produto.id
    );

    tr.innerHTML = `
      <td class="product-cell">
        <img src="${produto.imagem}" alt="">

        <div>
          <strong>${produto.nome}</strong>
          <p>${produto.marca}</p>
        </div>
      </td>

      <td>${produto.categoria}</td>

      <td>${formatarPreco(produto.preco)}</td>

      <td>
        <span class="status active-status">Ativo</span>
      </td>

      <td class="table-actions">
        <button onclick="editarProduto(${produto.id})">
          Editar
        </button>

        ${
          produtoCriadoNoAdmin
            ? `<button onclick="excluirProduto(${produto.id})">Excluir</button>`
            : `<button disabled>Fixo</button>`
        }
      </td>
    `;

    adminProductsList.appendChild(tr);
  });
}

function limparFormulario() {
  adminForm.reset();
  produtoEditandoId = null;

  const botao = adminForm.querySelector(".save-product-button");
  botao.textContent = "Salvar produto";
}

function excluirProduto(id) {
  const confirmar = confirm("Tem certeza que deseja excluir este produto?");

  if (!confirmar) return;

  produtosSalvos = produtosSalvos.filter((produto) => produto.id !== id);

  salvarProdutos();
  mostrarProdutosAdmin();
  limparFormulario();
}

function editarProduto(id) {
  const todosProdutos = pegarTodosProdutos();

  const produto = todosProdutos.find((item) => item.id === id);

  if (!produto) return;

  produtoEditandoId = id;

  document.getElementById("adminName").value = produto.nome;
  document.getElementById("adminCategory").value = produto.categoria;
  document.getElementById("adminBrand").value = produto.marca;
  document.getElementById("adminPrice").value = formatarPreco(produto.preco);
  document.getElementById("adminDescription").value = produto.descricao || "";
  document.getElementById("adminImage").value = produto.imagem;

  const botao = adminForm.querySelector(".save-product-button");
  botao.textContent = "Salvar edição";

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

if (adminForm) {
  adminForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const nome = document.getElementById("adminName").value;
    const categoria = document.getElementById("adminCategory").value;
    const marca = document.getElementById("adminBrand").value;
    const precoTexto = document.getElementById("adminPrice").value;
    const descricao = document.getElementById("adminDescription").value;
    const imagem = document.getElementById("adminImage").value;

    const preco = Number(precoTexto.replace(/\D/g, "")) / 100;

    if (produtoEditandoId) {
      const index = produtosSalvos.findIndex(
        (produto) => produto.id === produtoEditandoId
      );

      if (index !== -1) {
        produtosSalvos[index] = {
          ...produtosSalvos[index],
          nome,
          categoria,
          marca,
          preco,
          descricao,
          imagem
        };

        alert("Produto editado com sucesso!");
      } else {
        alert("Produtos fixos não podem ser editados de verdade. Eles só são demonstrativos.");
      }
    } else {
      const novoProduto = {
        id: Date.now(),
        nome,
        categoria,
        marca,
        preco,
        avaliacao: 5,
        imagem,
        descricao
      };

      produtosSalvos.push(novoProduto);

      alert("Produto cadastrado com sucesso!");
    }

    salvarProdutos();
    mostrarProdutosAdmin();
    limparFormulario();
  });
}

const adminPrice = document.getElementById("adminPrice");

if (adminPrice) {
  adminPrice.addEventListener("input", () => {
    let valor = adminPrice.value.replace(/\D/g, "");

    valor = (Number(valor) / 100).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });

    adminPrice.value = valor;
  });
}

verificarSessao();
mostrarProdutosAdmin();

const logoutAdmin = document.getElementById("logoutAdmin");

if (logoutAdmin) {
  logoutAdmin.addEventListener("click", () => {
    localStorage.removeItem("adminLogado");
    location.reload();
  });
}