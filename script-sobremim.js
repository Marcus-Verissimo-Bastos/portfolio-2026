// --- 5. SCROLL REVEAL (Intersection Observer) ---
    const revealElements = document.querySelectorAll('.scroll-reveal2');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active2');
                // Opcional: parar de observar após revelar
                // revealObserver.unobserve(entry.target);
            } else {
                // Opcional: remover classe ao sair da tela para re-animar
                // entry.target.classList.remove('active');
            }
        });
    }, {
        threshold: 0.15, // 15% do elemento visível
        rootMargin: "0px 0px -50px 0px" // Dispara um pouco antes
    });

    revealElements.forEach(el => revealObserver.observe(el));

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Atualizar link ativo baseado na seção
        updateActiveNavLink();
    });