// Aguarda o documento HTML carregar completamente antes de rodar o script
document.addEventListener('DOMContentLoaded', () => {
    
    // Funcionalidade de Pesquisa
    const searchInput = document.getElementById('searchInput');
    const cards = document.querySelectorAll('.searchable-card');

    searchInput.addEventListener('input', (e) => {
        // Pega o texto digitado e transforma em minúsculo para facilitar a busca
        const searchTerm = e.target.value.toLowerCase();

        cards.forEach(card => {
            // Pega o nome do local salvo no atributo 'data-name'
            const placeName = card.getAttribute('data-name').toLowerCase();
            
            // Se o nome incluir o que foi digitado, mostra o card. Se não, esconde.
            if (placeName.includes(searchTerm)) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });
    });

    // Efeito visual ao clicar nos links do menu superior
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Previne o comportamento padrão de recarregar a página
            
            // Remove a cor de destaque de todos os links
            navLinks.forEach(l => {
                l.style.backgroundColor = 'var(--branco)';
                l.style.color = 'var(--preto)';
            });
            
            // Aplica a cor roxa (da sua paleta) apenas no link que foi clicado
            this.style.backgroundColor = 'var(--roxo)';
            this.style.color = 'var(--branco)';
        });
    });

});