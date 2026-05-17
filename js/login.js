const openLogin = document.getElementById("openLogin");
const loginModal = document.getElementById("loginModal");
const closeLogin = document.getElementById("closeLogin");
const loginForm = document.getElementById("loginForm");

function abrirLogin() {
  loginModal.classList.add("active");
}

function fecharLogin() {
  loginModal.classList.remove("active");
}

if (openLogin) {
  openLogin.addEventListener("click", abrirLogin);
}

if (closeLogin) {
  closeLogin.addEventListener("click", fecharLogin);
}

if (loginModal) {
  loginModal.addEventListener("click", (e) => {
    if (e.target === loginModal) {
      fecharLogin();
    }
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value;

    openLogin.innerHTML = `✅ Logado`;

    mostrarToast(`Login realizado com ${email}`);

    fecharLogin();
  });
}