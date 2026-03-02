document.addEventListener('DOMContentLoaded', function() {
    // 1. Atualizar valor do Filtro de Preço (Range)
    const range = document.getElementById('priceRange');
    const priceDisplay = document.getElementById('priceValue');

    range.addEventListener('input', function() {
        priceDisplay.textContent = `R$ ${this.value}`;
    });

    // 2. Lógica do Toast (Notificação ao adicionar ao carrinho)
    const btnCart = document.getElementById('btnAddToCart');
    const toastEl = document.getElementById('cartToast');
    
    // Inicializar o componente Toast do Bootstrap
    const cartToast = new bootstrap.Toast(toastEl);

    btnCart.addEventListener('click', function() {
        // Fechar o modal antes de mostrar o toast
        const modalEl = document.getElementById('modalProduto');
        const modal = bootstrap.Modal.getInstance(modalEl);
        modal.hide();

        // Mostrar o Toast
        cartToast.show();
    });
});