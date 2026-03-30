document.addEventListener('DOMContentLoaded', () => {
    const perfis = document.querySelectorAll('.perfil');

    perfis.forEach(perfil => {
        perfil.addEventListener('click', (event) => {
            const link = perfil.closest('a');
            if (link && link.href.includes('catalogo')) {
                event.preventDefault();
                const name = perfil.querySelector('.name').textContent;
                const imgSrc = perfil.querySelector('img').src;
                localStorage.setItem('perfilAtivoNome', name);
                localStorage.setItem('perfilAtivoImagem', imgSrc);
                window.location.href = link.href;
            }
        });
    });
});