'use strict';

// toggle pra abrir/fechar sidebar
const elementToggleFunc = (elem) => elem.classList.toggle("active");

// pegar sidebar e botão que abre/fecha ela
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// botão da sidebar, ao clicar, toggle nela
sidebarBtn.addEventListener("click", () => elementToggleFunc(sidebar));


// filtro select
const select = document.querySelector('[data-select]');
const selectItems = document.querySelectorAll('[data-select-item]');
const selectValue = document.querySelector('[data-select-value]');
const filterBtn = document.querySelectorAll('[data-filter-btn]');

// abre/fecha dropdown do select
select.addEventListener('click', () => elementToggleFunc(select));

// clicou em algum item do select -> fecha dropdown, atualiza texto, filtra os cards
for(let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener('click', function() {
    const selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    elementToggleFunc(select);
    filterFunc(selectedValue);
  });
}

// pega todos os cards que podem ser filtrados
const filterItems = document.querySelectorAll('[data-filter-item]');

// essa função mostra/esconde os cards de acordo com filtro
const filterFunc = (selectedValue) => {
  for(let i = 0; i < filterItems.length; i++) {
    if(selectedValue === "todos" || selectedValue === filterItems[i].dataset.category) {
      filterItems[i].classList.add('active');
    } else {
      filterItems[i].classList.remove('active');
    }
  }
}

// botões de filtro no desktop - pra deixar visual ativo no botão clicado
let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {
  filterBtn[i].addEventListener('click', function() {
    const selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    filterFunc(selectedValue);

    lastClickedBtn.classList.remove('active');
    this.classList.add('active');
    lastClickedBtn = this;
  })
}

// validação do form - só habilita botão quando o form tá válido
const form = document.querySelector('[data-form]');
const formInputs = document.querySelectorAll('[data-form-input]');
const formBtn = document.querySelector('[data-form-btn]');

for(let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener('input', () => {
    if(form.checkValidity()) {
      formBtn.removeAttribute('disabled');
    } else {
      formBtn.setAttribute('disabled', '');
    }
  })
}

// navegação entre páginas (single page style)
// pega todos os links e as páginas
const navigationLinks = document.querySelectorAll('[data-nav-link]');
const pages = document.querySelectorAll('[data-page]');

for(let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener('click', function() {
    // pega o texto do link clicado, normaliza pra evitar problemas com acentos
    const selectedPage = this.innerHTML.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "").trim();

    // ativa só a página selecionada, desativa as outras
    for(let j = 0; j < pages.length; j++) {
      if(selectedPage === pages[j].dataset.page) {
        pages[j].classList.add('active');
      } else {
        pages[j].classList.remove('active');
      }
    }

    // atualiza visual do link ativo também
    for(let k = 0; k < navigationLinks.length; k++) {
      const linkPage = navigationLinks[k].innerHTML.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, "").trim();
      if(linkPage === selectedPage) {
        navigationLinks[k].classList.add('active');
      } else {
        navigationLinks[k].classList.remove('active');
      }
    }

    // joga a tela pro topo quando troca a página
    window.scrollTo(0, 0);
  });
}


emailjs.init("jpmfTKFpsRqyY5ixL");

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const submitBtn = form.querySelector(".form-btn");
  const submitIcon = submitBtn.querySelector("ion-icon");
  const submitText = submitBtn.querySelector("span");

  if (!form) return;

  form.addEventListener("submit", function(event) {
    event.preventDefault();

    const formData = {
      name: document.getElementById("fullname").value,
      email: document.getElementById("email").value,
      message: document.getElementById("message").value
    };

    const serviceID = "service_lqtjou4";
    const templateID = "template_ogi4q6q";

    // UX: mudar texto, ícone e desabilitar botão
    submitBtn.disabled = true;
    submitText.textContent = "Enviando...";
    submitIcon.setAttribute("name", "sync-outline"); // ícone de envio

    emailjs.send(serviceID, templateID, formData)
      .then(response => {
        console.log("Mensagem enviada!", response.status, response.text);
        submitText.textContent = "Enviado";
        submitIcon.setAttribute("name", "checkmark"); // ícone de sucesso
        form.reset();

        setTimeout(() => {
          submitBtn.disabled = false;
          submitText.textContent = "Enviar mensagem";
          submitIcon.setAttribute("name", "paper-plane"); // ícone original
        }, 3000);
      })
      .catch(error => {
        console.error("Erro ao enviar:", error);
        submitText.textContent = "Erro!";
        submitIcon.setAttribute("name", "alert-circle-outline"); // ícone de erro
        submitBtn.disabled = false;
      });
  });
});


