const cartButton = document.getElementById("cartButton");
const cartCount = document.getElementById("cartCount");
const cartPanel = document.getElementById("cartPanel");
const cartOverlay = document.getElementById("cartOverlay");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

const checkoutButton = document.getElementById("checkoutButton");
const checkoutModal = document.getElementById("checkoutModal");
const closeCheckout = document.getElementById("closeCheckout");
const checkoutItems = document.getElementById("checkoutItems");
const checkoutTotal = document.getElementById("checkoutTotal");
const checkoutForm = document.getElementById("checkoutForm");

let carrinho = JSON.parse(localStorage.getItem("carrinhoSmartFone")) || [];

function salvarCarrinho() {
  localStorage.setItem("carrinhoSmartFone", JSON.stringify(carrinho));
}

function abrirCarrinho() {
  cartPanel.classList.add("active");
  cartOverlay.classList.add("active");
}

function fecharCarrinho() {
  cartPanel.classList.remove("active");
  cartOverlay.classList.remove("active");
}

function mostrarToast(texto) {
  const toast = document.getElementById("toast");

  toast.textContent = texto;
  toast.classList.add("active");

  setTimeout(() => {
    toast.classList.remove("active");
  }, 2500);
}

function adicionarCarrinho(id) {
  const produto = produtos.find((item) => item.id === id);

  carrinho.push(produto);

  salvarCarrinho();
  atualizarCarrinho();
  abrirCarrinho();
  mostrarToast("Produto adicionado ao carrinho.");
}

function removerCarrinho(index) {
  carrinho.splice(index, 1);

  salvarCarrinho();
  atualizarCarrinho();
}

function atualizarCarrinho() {
  cartCount.textContent = carrinho.length;

  if (carrinho.length === 0) {
    cartItems.innerHTML = `
      <p class="empty-cart">
        Seu carrinho está vazio.
      </p>
    `;
  } else {
    cartItems.innerHTML = "";

    carrinho.forEach((item, index) => {
      const div = document.createElement("div");
      div.className = "cart-product";

      div.innerHTML = `
        <div>
          <strong>${item.nome}</strong>
          <p>${formatarPreco(item.preco)}</p>
        </div>

        <button onclick="removerCarrinho(${index})">
          Remover
        </button>
      `;

      cartItems.appendChild(div);
    });
  }

  const total = carrinho.reduce((soma, item) => soma + item.preco, 0);

  cartTotal.textContent = formatarPreco(total);
}

function abrirCheckout() {
  if (carrinho.length === 0) {
    alert("Adicione produtos no carrinho primeiro.");
    return;
  }

  atualizarCheckout();
  checkoutModal.classList.add("active");
}

function fecharCheckout() {
  checkoutModal.classList.remove("active");
}

function atualizarCheckout() {
  checkoutItems.innerHTML = "";

  carrinho.forEach((produto) => {
    const div = document.createElement("div");
    div.className = "checkout-item";

    div.innerHTML = `
      <div>
        <strong>${produto.nome}</strong>
        <p>${produto.categoria}</p>
      </div>

      <strong>${formatarPreco(produto.preco)}</strong>
    `;

    checkoutItems.appendChild(div);
  });

  const total = carrinho.reduce((soma, item) => soma + item.preco, 0);

  checkoutTotal.textContent = formatarPreco(total);
}

if (cartButton) {
  cartButton.addEventListener("click", abrirCarrinho);
}

if (closeCart) {
  closeCart.addEventListener("click", fecharCarrinho);
}

if (cartOverlay) {
  cartOverlay.addEventListener("click", fecharCarrinho);
}

if (checkoutButton) {
  checkoutButton.addEventListener("click", abrirCheckout);
}

if (closeCheckout) {
  closeCheckout.addEventListener("click", fecharCheckout);
}

if (checkoutModal) {
  checkoutModal.addEventListener("click", (e) => {
    if (e.target === checkoutModal) {
      fecharCheckout();
    }
  });
}

if (checkoutForm) {
  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const nome = document.getElementById("customerName").value;
    const telefone = document.getElementById("customerPhone").value;
    const endereco = document.getElementById("customerAddress").value;
    const pagamento = document.getElementById("paymentMethod").value;
    const observacao = document.getElementById("customerNote").value;

    let mensagem = `🛒 *NOVO PEDIDO - SMARTFONE STORE*%0A%0A`;

    mensagem += `👤 *Cliente:* ${nome}%0A`;
    mensagem += `📞 *Telefone:* ${telefone}%0A`;
    mensagem += `📍 *Endereço:* ${endereco}%0A`;
    mensagem += `💳 *Pagamento:* ${pagamento}%0A`;

    if (observacao.trim() !== "") {
      mensagem += `📝 *Observação:* ${observacao}%0A`;
    }

    mensagem += `%0A📦 *PRODUTOS:*%0A`;

    carrinho.forEach((produto) => {
      mensagem += `• ${produto.nome} - ${formatarPreco(produto.preco)}%0A`;
    });

    const total = carrinho.reduce((soma, item) => soma + item.preco, 0);

    mensagem += `%0A💰 *TOTAL:* ${formatarPreco(total)}`;

    const numero = "5551992686368";

    window.open(`https://wa.me/${numero}?text=${mensagem}`, "_blank");
  });
}

atualizarCarrinho();
const telefoneInput = document.getElementById("customerPhone");

if (telefoneInput) {
  telefoneInput.addEventListener("input", () => {
    let valor = telefoneInput.value.replace(/\D/g, "");

    if (valor.length > 11) {
      valor = valor.slice(0, 11);
    }

    if (valor.length <= 10) {
      telefoneInput.value = valor.replace(
        /(\d{2})(\d{4})(\d{0,4})/,
        "($1) $2-$3"
      );
    } else {
      telefoneInput.value = valor.replace(
        /(\d{2})(\d{5})(\d{0,4})/,
        "($1) $2-$3"
      );
    }
  });
}
const checkoutStages = document.querySelectorAll(".checkout-stage");
const checkoutSteps = document.querySelectorAll(".checkout-step");
const nextCheckoutButtons = document.querySelectorAll(".next-checkout");
const backCheckoutButtons = document.querySelectorAll(".back-checkout");

function trocarEtapaCheckout(etapa) {
  checkoutStages.forEach((stage) => {
    stage.classList.remove("active-checkout-stage");

    if (stage.dataset.stage === String(etapa)) {
      stage.classList.add("active-checkout-stage");
    }
  });

  checkoutSteps.forEach((step, index) => {
    step.classList.remove("active-step");

    if (index < etapa) {
      step.classList.add("active-step");
    }
  });
}

nextCheckoutButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const proximaEtapa = button.dataset.next;
    trocarEtapaCheckout(Number(proximaEtapa));
  });
});

backCheckoutButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const etapaAnterior = button.dataset.back;
    trocarEtapaCheckout(Number(etapaAnterior));
  });
});