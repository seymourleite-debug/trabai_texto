// app.js

document.addEventListener('DOMContentLoaded', () => {

    // Menu Mobile (Hamburger)
    const hamburger = document.getElementById('hamburger');
    const menu = document.getElementById('menu');

    hamburger.addEventListener('click', () => {
        menu.classList.toggle('active');

        // Animação do hamburger
        const spans = hamburger.querySelectorAll('span');
        if (menu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Smooth Scroll para os links
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            if (link.getAttribute('href') !== '#') {
                e.preventDefault();

                const targetId = link.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);

                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });

                    // Fecha menu mobile ao clicar
                    if (menu.classList.contains('active')) {
                        menu.classList.remove('active');
                    }
                }
            }
        });
    });

    // Botão "Ver o Menu" com feedback
    const btnMenu = document.getElementById('btn-menu');

    btnMenu.addEventListener('click', (e) => {
        e.preventDefault();

        const experienciaSection = document.getElementById('experiencia');

        experienciaSection.scrollIntoView({
            behavior: 'smooth'
        });

        // Efeito visual no botão
        btnMenu.style.transform = 'scale(0.95)';
        setTimeout(() => {
            btnMenu.style.transform = 'scale(1)';
        }, 200);
    });

    // Mensagem no console (para o professor ver que JS está funcionando)
    console.log('%c✅ Café Aroma - JavaScript carregado com sucesso!',
        'color: #6B3E2F; font-size: 14px; font-weight: bold');
});