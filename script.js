const loginForm = document.getElementById('loginForm');
const loginCard = document.getElementById('loginCard');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const msgError = document.getElementById('msgError');

loginForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const emailValue = emailInput.value;
    const passwordValue = passwordInput.value;

    // Limpa msg de erro antiga para não acumular
    msgError.innerText = "";

    /* --- VALIDAÇÃO --- */
    // Se não tiver '@' OU a senha for menor que 6 dígitos
    if (!emailValue.includes('@') || passwordValue.length < 6) {

        // 1. FAXINA: Remove a classe de sucesso se ela estiver lá
        loginCard.classList.remove('success-border');

        // 2. Garante que o texto volte a ser VERMELHO (caso estivesse azul antes)
        msgError.style.color = "#ff0055";

        // 3. Adiciona a classe que Treme e fica Vermelho
        loginCard.classList.add('error-shake');

        // 4. Mostra a mensagem vermelha
        msgError.innerText = "⛔ ACESSO NEGADO: DADOS INVÁLIDOS";

        // 5. Remove o tremedeira depois de 0.5s
        setTimeout(() => {
            loginCard.classList.remove('error-shake');
        }, 500);

    } else {
        // --- SUCESSO! ---

        // 1. Remove qualquer erro antigo
        loginCard.classList.remove('error-shake');

        // 2. Adiciona a classe da Borda Azul Brilhante
        loginCard.classList.add('success-border');

        // 3. Muda texto para Ciano (Sucesso)
        msgError.style.color = "#03e9f4";
        msgError.innerText = "🔓 ACESSO AUTORIZADO...";
    }
});

particlesJS("particles-js", {
    "particles": {
        "number": { "value": 100 },
        "color": { "value": "#03e9f4" }, /* Partículas Ciano */
        "shape": { "type": "circle" },
        "opacity": { "value": 0.5, "random": true },
        "size": { "value": 3, "random": true },
        "line_linked": {
            "enable": true,
            "distance": 150,
            "color": "#03e9f4", /* Linhas Ciano */
            "opacity": 0.4,
            "width": 1
        },
        "move": { "enable": true, "speed": 2 }
    },
    "interactivity": {
        "detect_on": "window",
        "events": {
            "onhover": {
                "enable": true,
                "mode": "grab" /* Efeito de conectar (teia) */
            },
            "onclick": {
                "enable": true,
                "mode": "push"
            }
        }
    },
    "retina_detect": true
});

