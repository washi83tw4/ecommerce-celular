const produtosPadrao = [

  {
    id: 1,
    nome: "iPhone 13 Seminovo",
    categoria: "Smartphones",
    marca: "Apple",
    preco: 3299,
    avaliacao: 5,
    imagem: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=900",
    descricao: "Celular revisado, com garantia e ótimo desempenho."
  },

  {
    id: 2,
    nome: "Samsung Galaxy S23",
    categoria: "Smartphones",
    marca: "Samsung",
    preco: 2899,
    avaliacao: 5,
    imagem: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=900",
    descricao: "Smartphone moderno com câmera de alta qualidade."
  },

  {
    id: 3,
    nome: "Motorola Edge 40",
    categoria: "Smartphones",
    marca: "Motorola",
    preco: 1899,
    avaliacao: 4,
    imagem: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=900",
    descricao: "Design elegante, bateria duradoura e tela fluida."
  },

  {
    id: 4,
    nome: "Xiaomi Redmi Note 13",
    categoria: "Smartphones",
    marca: "Xiaomi",
    preco: 1399,
    avaliacao: 4,
    imagem: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=900",
    descricao: "Ótimo custo-benefício para o dia a dia."
  }

];

const produtosAdmin =
  JSON.parse(localStorage.getItem("produtosAdmin")) || [];

const produtos = [
  ...produtosPadrao,
  ...produtosAdmin
];

const params = new URLSearchParams(window.location.search);

const produtoId = Number(params.get("id"));

const produto = produtos.find(
  (item) => item.id === produtoId
);

function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

if (produto) {

  document.title =
    `${produto.nome} - SmartFone`;

  const nomeProduto =
    document.getElementById("productName");

  const marcaProduto =
    document.getElementById("productBrand");

  const precoProduto =
    document.getElementById("productPrice");

  const descricaoProduto =
    document.getElementById("productDescription");

  const imagemProduto =
    document.getElementById("mainProductImage");

  if (nomeProduto) {
    nomeProduto.textContent = produto.nome;
  }

  if (marcaProduto) {
    marcaProduto.textContent = produto.marca;
  }

  if (precoProduto) {
    precoProduto.textContent =
      formatarPreco(produto.preco);
  }

  if (descricaoProduto) {
    descricaoProduto.textContent =
      produto.descricao;
  }

  if (imagemProduto) {
    imagemProduto.src = produto.imagem;
  }

}
const buyNowButton = document.querySelector(".buy-now");
const favoriteProductButton = document.querySelector(".favorite-product");
const shippingButton = document.querySelector(".shipping-form button");
const shippingInput = document.querySelector(".shipping-form input");
const thumbs = document.querySelectorAll(".thumb");
const mainImage = document.getElementById("mainProductImage");

if (buyNowButton && produto) {
  buyNowButton.addEventListener("click", () => {
    const carrinhoAtual =
      JSON.parse(localStorage.getItem("carrinhoSmartFone")) || [];

    carrinhoAtual.push(produto);

    localStorage.setItem(
      "carrinhoSmartFone",
      JSON.stringify(carrinhoAtual)
    );

    alert("Produto adicionado ao carrinho!");
    window.location.href = "index.html";
  });
}

if (favoriteProductButton && produto) {
  favoriteProductButton.addEventListener("click", () => {
    const favoritosAtual =
      JSON.parse(localStorage.getItem("favoritosSmartFone")) || [];

    const jaExiste = favoritosAtual.some((item) => item.id === produto.id);

    if (jaExiste) {
      alert("Esse produto já está nos favoritos.");
      return;
    }

    favoritosAtual.push(produto);

    localStorage.setItem(
      "favoritosSmartFone",
      JSON.stringify(favoritosAtual)
    );

    alert("Produto favoritado!");
  });
}

if (shippingButton && shippingInput) {
  shippingButton.addEventListener("click", () => {
    const cep = shippingInput.value.trim();

    if (cep.length < 8) {
      alert("Digite um CEP válido.");
      return;
    }

    alert("Frete estimado: R$ 19,90 - entrega em até 5 dias úteis.");
  });
}

thumbs.forEach((thumb) => {
  thumb.addEventListener("click", () => {
    if (!mainImage) return;

    mainImage.src = thumb.src;

    thumbs.forEach((item) => {
      item.classList.remove("active-thumb");
    });

    thumb.classList.add("active-thumb");
  });
});