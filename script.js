/* =========================================================
   WESLEY.DEV
   JavaScript do portfólio
   ========================================================= */


/* =========================================================
   1. MENU MOBILE
   ========================================================= */

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navMenu.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        const icon = menuToggle.querySelector("i");

        if (icon) {

            if (isOpen) {
                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");
            } else {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }

        }

    });

}


/* =========================================================
   2. FECHAR MENU AO CLICAR EM UM LINK
   ========================================================= */

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        if (!navMenu || !menuToggle) {
            return;
        }

        navMenu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        const icon = menuToggle.querySelector("i");

        if (icon) {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        }

    });

});


/* =========================================================
   3. DESTACAR SEÇÃO ATUAL NO MENU
   ========================================================= */

const sections = document.querySelectorAll("section[id]");

function updateActiveSection() {

    const scrollPosition = window.scrollY + 150;

    let currentSection = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;

        if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        const target = link.getAttribute("href");

        if (target === `#${currentSection}`) {
            link.classList.add("active");
        }

    });

}

window.addEventListener("scroll", updateActiveSection);

updateActiveSection();


/* =========================================================
   4. ANIMAÇÃO DAS SEÇÕES
   ========================================================= */

const animatedElements = document.querySelectorAll(
    ".section-heading, .about-text, .highlight-card, " +
    ".skill-card, .project-card, .timeline-item, " +
    ".career-box, .contact-item, .contact-form"
);


/*
   Adiciona uma classe inicial para que os elementos
   possam aparecer suavemente quando entrarem na tela.
*/

animatedElements.forEach((element) => {

    element.classList.add("reveal");

});


const revealObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("reveal-visible");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);


animatedElements.forEach((element) => {

    revealObserver.observe(element);

});


/* =========================================================
   5. EFEITO DE SOMBRA NA NAVBAR
   ========================================================= */

const header = document.querySelector(".header");

function updateHeader() {

    if (!header) {
        return;
    }

    if (window.scrollY > 30) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

}

window.addEventListener("scroll", updateHeader);

updateHeader();


/* =========================================================
   6. BOTÃO "VOLTAR AO TOPO"
   ========================================================= */


/*
   Criamos o botão dinamicamente para evitar
   colocar mais HTML no index.html.
*/

const backToTop = document.createElement("button");

backToTop.className = "back-to-top";

backToTop.setAttribute(
    "aria-label",
    "Voltar ao topo"
);

backToTop.innerHTML = `
    <i class="fa-solid fa-arrow-up"></i>
`;

document.body.appendChild(backToTop);


function updateBackToTop() {

    if (window.scrollY > 500) {

        backToTop.classList.add("visible");

    } else {

        backToTop.classList.remove("visible");

    }

}

window.addEventListener("scroll", updateBackToTop);

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =========================================================
   7. FORMULÁRIO DE CONTATO
   ========================================================= */

const contactForm = document.querySelector(".contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const name = document
            .getElementById("name")
            ?.value.trim();

        const email = document
            .getElementById("email")
            ?.value.trim();

        const message = document
            .getElementById("message")
            ?.value.trim();


        if (!name || !email || !message) {

            alert(
                "Por favor, preencha todos os campos."
            );

            return;

        }


        /*
           Por enquanto o formulário não envia
           mensagens para um servidor.

           Futuramente podemos conectar este formulário
           a um serviço como Formspree, Web3Forms
           ou outra solução.
        */

        alert(
            `Obrigado pela mensagem, ${name}!`
        );


        contactForm.reset();

    });

}


/* =========================================================
   8. LINKS DE PROJETOS
   ========================================================= */


/*
   Os projetos atualmente possuem href="#".

   Quando os links reais do GitHub estiverem definidos,
   esta parte não precisará ser alterada.
*/

const projectLinks = document.querySelectorAll(
    ".project-link"
);

projectLinks.forEach((link) => {

    link.addEventListener("click", (event) => {

        const destination = link.getAttribute("href");

        if (!destination || destination === "#") {

            event.preventDefault();

            console.info(
                "Este projeto ainda não possui um link definido."
            );

        }

    });

});


/* =========================================================
   9. ANO AUTOMÁTICO DO FOOTER
   ========================================================= */

const footerYear = document.querySelector(
    ".footer-bottom p"
);

if (footerYear) {

    const currentYear = new Date().getFullYear();

    footerYear.innerHTML =
        `© ${currentYear} Wesley Santos. Todos os direitos reservados.`;

}


/* =========================================================
   10. ACESSIBILIDADE
   ========================================================= */


/*
   Permite fechar o menu mobile pressionando ESC.
*/

document.addEventListener("keydown", (event) => {

    if (event.key !== "Escape") {
        return;
    }

    if (!navMenu || !menuToggle) {
        return;
    }

    navMenu.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

    const icon = menuToggle.querySelector("i");

    if (icon) {

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    }

});


/* =========================================================
   11. CONSOLE
   ========================================================= */

console.log(
    "%cWesley.dev",
    "font-size: 24px; font-weight: bold;"
);

console.log(
    "Portfólio carregado com sucesso."
);

```css
/* =========================================================
   ELEMENTOS CONTROLADOS PELO JAVASCRIPT
   ========================================================= */


/* Animação de entrada */

.reveal {
    opacity: 0;
    transform: translateY(30px);

    transition:
        opacity 0.7s ease,
        transform 0.7s ease;
}

.reveal-visible {
    opacity: 1;
    transform: translateY(0);
}


/* Navbar durante o scroll */

.header.scrolled {
    background: rgba(8, 11, 18, 0.94);

    box-shadow:
        0 10px 30px rgba(0, 0, 0, 0.18);
}


/* Botão voltar ao topo */

.back-to-top {
    position: fixed;

    right: 25px;
    bottom: 25px;

    width: 46px;
    height: 46px;

    display: flex;
    align-items: center;
    justify-content: center;

    z-index: 900;

    border: 1px solid var(--border);
    border-radius: 50%;

    background: var(--surface);

    color: var(--text-primary);

    opacity: 0;
    visibility: hidden;

    transform: translateY(15px);

    transition: var(--transition);

    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
}

.back-to-top.visible {
    opacity: 1;
    visibility: visible;

    transform: translateY(0);
}

.back-to-top:hover {
    background: var(--accent);

    border-color: var(--accent);

    transform: translateY(-3px);
}


/* Celular */

@media (max-width: 760px) {

    .back-to-top {
        right: 18px;
        bottom: 18px;

        width: 42px;
        height: 42px;
    }

}
```
