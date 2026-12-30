        const openBtn = document.getElementById('openModalBtn');
        const modalOverlay = document.getElementById('modalOverlay');
        const closeBtn = document.getElementById('closeModalBtn');
        const cancelBtn = document.getElementById('cancelBtn');
        const confirmBtn = document.getElementById('confirmBtn');

        // Função para abrir o modal
        function openModal() {
            modalOverlay.classList.add('active');
            document.body.style.overflow = 'hidden'; // Trava o scroll da página
            closeBtn.focus(); // Move o foco para o botão de fechar (acessibilidade)
        }

        // Função para fechar o modal
        function closeModal() {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = ''; // Libera o scroll
        }

        // Eventos de clique
        openBtn.addEventListener('click', openModal);
        closeBtn.addEventListener('click', closeModal);
        cancelBtn.addEventListener('click', closeModal);
        
        // Fecha ao clicar no fundo escuro (fora da caixa)
        modalOverlay.addEventListener('click', function(e) {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });

        // Fecha ao pressionar a tecla Esc
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
                closeModal();
            }
        });

        // Ação do botão confirmar
        confirmBtn.addEventListener('click', function() {
            alert('Ação confirmada!');
            closeModal();
        });