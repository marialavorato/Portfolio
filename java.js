document.addEventListener('DOMContentLoaded', () => {

    // --- 1. LÓGICA DO MODO CLARO/ESCURO ---
    
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Verificar preferência salva no localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
        updateToggleText(savedTheme);
    } else {
        // Se não houver, verificar preferência do SO
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (prefersDark) {
            setTheme('dark');
        } else {
            setTheme('light');
        }
    }

    // Adicionar evento de clique ao botão
    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    });

    function setTheme(theme) {
        htmlElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        updateToggleText(theme);
    }
    
    function updateToggleText(theme) {
        themeToggle.textContent = theme === 'dark' ? 'Modo Claro' : 'Modo Escuro';
    }

    // --- 2. LÓGICA DA ANIMAÇÃO DE SCROLL (Intersection Observer) ---
    
    // Seleciona todos os elementos que devem ser animados
    const elementsToReveal = document.querySelectorAll('.reveal');

    // Configura o "observador"
    const observerOptions = {
        root: null, // Observa em relação à viewport
        threshold: 0.1 // Ativa quando 10% do elemento está visível
    };

    // Cria o observador
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // Se o elemento entrou na tela
            if (entry.isIntersecting) {
                // Adiciona a classe 'visible' para ativar a animação CSS
                entry.target.classList.add('visible');
                
                // (Opcional) Deixa de observar o elemento para a animação não repetir
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Coloca o observador para "assistir" cada elemento
    elementsToReveal.forEach(el => {
        observer.observe(el);
    });

});