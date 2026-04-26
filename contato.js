// --- 5. SCROLL REVEAL (Intersection Observer) ---
    const revealElements = document.querySelectorAll('.scroll-reveal3');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active3');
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

(function() {
  emailjs.init("lS-jQGQXQ-7EFABjr"); // aqui
})();

function enviarEmail() {
  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
  const mensagem = document.getElementById("mensagem").value;

  const params = {
    title: "Nova mensagem",
    name: nome,
    email: email,
    message: mensagem
  };

  emailjs.send("service_jstw6zg", "template_6is7f6s", params)
    .then(() => {
      alert("Mensagem enviada com sucesso!");
    })
    .catch(() => {
      alert("Erro ao enviar. Tente novamente.");
    });
}