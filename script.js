// Aguarda o carregamento completo do documento HTML
document.addEventListener("DOMContentLoaded", () => {

    // Seleção de elementos do DOM
    const formContato = document.getElementById("form-contato");
    const inputNome = document.getElementById("nome");
    const inputEmail = document.getElementById("email");
    const inputMensagem = document.getElementById("mensagem");
    const mensagemStatus = document.getElementById("mensagem-status");
    const btnTema = document.getElementById("btn-tema");

    // Funcionalidade 1: Alternância de Tema (Claro/Escuro)
    btnTema.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
    });

    // Função para validar formato de e-mail (Regex)
    function validarEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }

    // Funcionalidade 2: Validação e Simulação de Envio do Formulário
    formContato.addEventListener("submit", (event) => {
        // Impede o envio padrão do formulário
        event.preventDefault();

        // Limpa classes anteriores do status
        mensagemStatus.className = "status-oculto";

        // Captura os valores e remove espaços extras
        const nomeValor = inputNome.value.trim();
        const emailValor = inputEmail.value.trim();
        const mensagemValor = inputMensagem.value.trim();

        // Validação dos campos obrigatórios
        if (nomeValor === "" || emailValor === "" || mensagemValor === "") {
            exibirMensagem("Por favor, preencha todos os campos do formulário.", "erro");
            return;
        }

        // Validação da estrutura do e-mail
        if (!validarEmail(emailValor)) {
            exibirMensagem("Por favor, insira um e-mail válido (ex: nome@dominio.com).", "erro");
            return;
        }

        // Simulação de envio com sucesso
        exibirMensagem("Mensagem enviada com sucesso! Obrigada pelo contato.", "sucesso");

        // Exibe alerta visual 
        alert("Mensagem enviada com sucesso!");

        // Limpa os campos do formulário após envio
        formContato.reset();
    });

    // Função auxiliar para exibir feedback na tela
    function exibirMensagem(texto, tipo) {
        mensagemStatus.textContent = texto;
        if (tipo === "sucesso") {
            mensagemStatus.className = "status-sucesso";
        } else {
            mensagemStatus.className = "status-erro";
        }
    }

});