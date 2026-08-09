// ===================================================
// Portfólio - Marcos Vinicius de Oliveira
// Script único usado em todas as páginas
// ===================================================

// Espera o HTML carregar antes de mexer nos elementos
document.addEventListener("DOMContentLoaded", function () {
  configurarMenuMobile();
  configurarTema();
  configurarFormularioContato();
});

// ---------------------------------------------------
// Menu responsivo (aparece/some em telas pequenas)
// ---------------------------------------------------
function configurarMenuMobile() {
  var botaoMenu = document.getElementById("botao-menu");
  var menu = document.getElementById("menu-principal");

  if (!botaoMenu || !menu) {
    return;
  }

  botaoMenu.addEventListener("click", function () {
    menu.classList.toggle("aberto");
  });
}

// ---------------------------------------------------
// Tema claro / escuro (fica salvo no navegador)
// ---------------------------------------------------
function configurarTema() {
  var botaoTema = document.getElementById("botao-tema");
  var temaSalvo = localStorage.getItem("tema");

  if (temaSalvo === "escuro") {
    document.documentElement.setAttribute("data-tema", "escuro");
  }

  atualizarIconeTema();

  if (!botaoTema) {
    return;
  }

  botaoTema.addEventListener("click", function () {
    var temaAtual = document.documentElement.getAttribute("data-tema");

    if (temaAtual === "escuro") {
      document.documentElement.removeAttribute("data-tema");
      localStorage.setItem("tema", "claro");
    } else {
      document.documentElement.setAttribute("data-tema", "escuro");
      localStorage.setItem("tema", "escuro");
    }

    atualizarIconeTema();
  });
}

// Troca o ícone do botão conforme o tema ativo
function atualizarIconeTema() {
  var botaoTema = document.getElementById("botao-tema");

  if (!botaoTema) {
    return;
  }

  var temaAtual = document.documentElement.getAttribute("data-tema");
  botaoTema.textContent = temaAtual === "escuro" ? "☀️ Claro" : "🌙 Escuro";
}

// ---------------------------------------------------
// Formulário de contato: validação e envio simulado
// ---------------------------------------------------
function configurarFormularioContato() {
  var formulario = document.getElementById("formulario-contato");

  if (!formulario) {
    return;
  }

  var campoNome = document.getElementById("nome");
  var campoEmail = document.getElementById("email");
  var campoMensagem = document.getElementById("mensagem");
  var caixaStatus = document.getElementById("mensagem-status");

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    var nomeValido = validarCampoPreenchido(campoNome, "erro-nome", "Informe seu nome.");
    var emailValido = validarEmail(campoEmail, "erro-email");
    var mensagemValida = validarCampoPreenchido(campoMensagem, "erro-mensagem", "Escreva uma mensagem.");

    if (nomeValido && emailValido && mensagemValida) {
      exibirStatus("Mensagem enviada com sucesso! Em breve entro em contato.", "sucesso");
      formulario.reset();
    } else {
      exibirStatus("Verifique os campos destacados abaixo antes de enviar.", "erro");
    }
  });
}

// Verifica se um campo de texto foi preenchido
function validarCampoPreenchido(campo, idErro, textoErro) {
  var valor = campo.value.trim();
  var espacoErro = document.getElementById(idErro);

  if (valor === "") {
    espacoErro.textContent = textoErro;
    return false;
  }

  espacoErro.textContent = "";
  return true;
}

// Verifica se o e-mail foi preenchido e tem um formato válido
function validarEmail(campo, idErro) {
  var valor = campo.value.trim();
  var espacoErro = document.getElementById(idErro);
  var formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (valor === "") {
    espacoErro.textContent = "Informe seu e-mail.";
    return false;
  }

  if (!formatoEmail.test(valor)) {
    espacoErro.textContent = "Informe um e-mail válido (exemplo: usuario@dominio.com).";
    return false;
  }

  espacoErro.textContent = "";
  return true;
}

// Mostra a mensagem de sucesso ou erro abaixo do formulário
function exibirStatus(texto, tipo) {
  var caixaStatus = document.getElementById("mensagem-status");
  caixaStatus.textContent = texto;
  caixaStatus.className = "mensagem-status " + tipo;
}
