```javascript
/* =========================================================
   INVICTUS VIBES MUSIC
   SCRIPT.JS
   ========================================================= */

"use strict";

document.addEventListener("DOMContentLoaded", function () {

    /* 1. ELEMENTOS PRINCIPAIS */

    const header = document.getElementById("header");
    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.getElementById("main-navigation");
    const navigationLinks = document.querySelectorAll("#main-navigation a");
    const yearElement = document.getElementById("year");


    /* 2. ATUALIZAR O ANO DO RODAPÉ */

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    /* 3. EFEITO DO CABEÇALHO AO FAZER SCROLL */

    function updateHeader() {
        if (!header) return;

        header.classList.toggle("scrolled", window.scrollY > 40);
    }

    updateHeader();

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });


    /* 4. MENU PARA TELEMÓVEIS */

    function closeMenu() {
        if (!menuToggle || !navigation) return;

        navigation.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menu");

        document.body.classList.remove("menu-open");
    }

    function openMenu() {
        if (!menuToggle || !navigation) return;

        navigation.classList.add("open");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Fechar menu");

        document.body.classList.add("menu-open");
    }

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navigation.classList.contains("open");

            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        navigationLinks.forEach(function (link) {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", function (event) {

            const clickedInsideMenu =
                navigation.contains(event.target);

            const clickedToggle =
                menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedToggle) {
                closeMenu();
            }
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                closeMenu();
            }
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 850) {
                closeMenu();
            }
        });

        menuToggle.addEventListener("keydown", function (event) {

            if (event.key === "ArrowDown") {
                event.preventDefault();

                const firstLink = navigation.querySelector("a");

                if (firstLink) {
                    openMenu();
                    firstLink.focus();
                }
            }
        });
    }


    /* 5. NAVEGAÇÃO SUAVE ENTRE SECÇÕES */

    const internalLinks = document.querySelectorAll('a[href^="#"]');

    internalLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const href = link.getAttribute("href");

            if (!href || href === "#") return;

            let target;

            try {
                target = document.querySelector(href);
            } catch (error) {
                return;
            }

            if (!target) return;

            event.preventDefault();

            const headerHeight = header
                ? header.offsetHeight
                : 0;

            const targetPosition =
                target.getBoundingClientRect().top +
                window.scrollY -
                headerHeight;

            window.scrollTo({
                top: Math.max(0, targetPosition),
                behavior: "smooth"
            });
        });
    });


    /* 6. ANIMAÇÕES AO ENTRAR NAS SECÇÕES */

    const animatedElements = document.querySelectorAll(
        ".section-kicker, .intro-title, .intro-text, " +
        ".section-heading, .service-card, .studio-image, " +
        ".studio-copy, .project-card, .artists-content, " +
        ".artist-placeholder, .contact-intro, .contact-list, " +
        ".cta-content"
    );

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
        "IntersectionObserver" in window &&
        !prefersReducedMotion
    ) {

        const animationObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("is-visible");

                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -30px 0px"
            }
        );

        animatedElements.forEach(function (element) {

            element.classList.add("reveal");

            animationObserver.observe(element);
        });

    } else {

        animatedElements.forEach(function (element) {
            element.classList.add("is-visible");
        });
    }


    /* 7. LINKS PROVISÓRIOS DE CONTACTO */

    const placeholderLinks = document.querySelectorAll(
        "[data-placeholder]"
    );

    placeholderLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            event.preventDefault();

            const type = link.dataset.placeholder;

            const messages = {
                instagram:
                    "O Instagram do Invictus Vibes Music ainda não foi configurado.",

                email:
                    "O endereço de e-mail do Studio ainda não foi configurado.",

                location:
                    "O link do mapa ainda não foi configurado."
            };

            if (messages[type]) {
                window.alert(messages[type]);
            }
        });
    });


    /* 8. BOTÕES DAS PRODUÇÕES MUSICAIS */

    const playButtons = document.querySelectorAll(".play-button");

    playButtons.forEach(function (button, index) {

        button.addEventListener("click", function () {

            const projectCard = button.closest(".project-card");

            if (!projectCard) return;

            const projectTitle = projectCard.querySelector("h3");

            const title = projectTitle
                ? projectTitle.textContent.trim()
                : "Projeto musical " + (index + 1);

            window.alert(
                title +
                "\n\nEste projeto ainda não tem um ficheiro de áudio associado."
            );
        });
    });


    /* 9. BOTÃO VOLTAR AO TOPO */

    const backToTop = document.querySelector(
        'footer > a[href="#inicio"]'
    );

    if (backToTop) {

        backToTop.addEventListener("click", function (event) {

            const target = document.getElementById("inicio");

            if (!target) return;

            event.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }


    /* 10. CONFIRMAR QUE O JAVASCRIPT FOI CARREGADO */

    console.info(
        "Invictus Vibes Music: JavaScript carregado com sucesso."
    );

});
```
º```javascript
/* Movimento interativo das luzes douradas */
document.addEventListener("DOMContentLoaded", function () {
    const hero = document.querySelector(".hero");
    const fundo = document.querySelector(".cinematic-background");

    if (!hero || !fundo) {
        console.error("Nao foi encontrado o hero ou o fundo cinematografico.");
        return;
    }

    const movimentoReduzido = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    hero.addEventListener("pointermove", function (event) {
        if (movimentoReduzido.matches) return;

        const rect = hero.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        fundo.style.setProperty("--light-x", `${x * 60}px`);
        fundo.style.setProperty("--light-y", `${y * 40}px`);
    });

    hero.addEventListener("pointerleave", function () {
        fundo.style.setProperty("--light-x", "0px");
        fundo.style.setProperty("--light-y", "0px");
    });

    console.info("Interacao das luzes douradas ativada.");
});
```