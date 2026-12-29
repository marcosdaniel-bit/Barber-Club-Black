
// Menu responsivo:
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");

        const aberto = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", String(aberto));
        menuToggle.innerHTML = aberto ? "&times;" : "☰";
    });
}

// Fechamento do menu ao clicar no link:
if (menuToggle && navLinks) {
    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.innerHTML = "☰";
        });
    });
}

// Ano automático no rodapé:
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Impedir datas passadas:
const campoData = document.getElementById("data");

function obterDataLocal() {
    const hoje = new Date();
    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, "0");
    const dia = String(hoje.getDate()).padStart(2, "0");

    return `${ano}-${mes}-${dia}`;
}

if (campoData) {
    campoData.min = obterDataLocal();
}

// Formulário de agendamento:
const formulario = document.getElementById("booking-form");
const mensagem = document.getElementById("mensagem");

function mostrarMensagem(texto, tipo) {
    if (!mensagem) return;

    mensagem.textContent = texto;
    mensagem.className = `mensagem ${tipo}`;

    mensagem.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

if (formulario) {
    formulario.addEventListener("submit", function(event) {

        // Impede o envio para o PHP:
        event.preventDefault();

        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const telefone = document.getElementById("telefone").value.trim();

        const servico = document.getElementById("servico").value;
        const data = campoData.value;
        const horario = document.getElementById("horario").value;

        // Validar nome:
        if (nome.length < 3) {
            mostrarMensagem("Por favor, informe seu nome completo.", "erro");
            return;
        }

        // Validar e-mail:
        const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (!emailValido) {
            mostrarMensagem("Por favor, informe um e-mail válido.", "erro");
            return;
        }

        // Validar telefone:
        const telefoneLimpo = telefone.replace(/\D/g, "");

        if (telefoneLimpo.length < 10 || telefoneLimpo.length > 11) {
            mostrarMensagem("Informe um telefone válido com DDD.", "erro");
            return;
        }

        // Validar serviço:
        if (!servico) {
            mostrarMensagem("Selecione o serviço desejado.", "erro");
            return;
        }

        // Validar data:
        if (!data || data < obterDataLocal()) {
            mostrarMensagem(
                "Escolha uma data válida. Não é possível selecionar dias passados.",
                "erro"
            );
            return;
        }

        // Validar horário:
        if (!horario) {
            mostrarMensagem("Selecione o horário desejado.", "erro");
            return;
        }

        // Confirmação visual:
        mostrarMensagem(
            "Solicitação de agendamento preenchida com sucesso! Obrigado pela preferência.",
            "sucesso"
        );

        // Limpar formulário:
        formulario.reset();

        // Manter a restrição de datas:
        if (campoData) {
            campoData.min = obterDataLocal();
        }
    });
}
