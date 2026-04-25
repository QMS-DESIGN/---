const links = document.querySelectorAll('.nav-slider a');

links.forEach(link => {
    link.addEventListener('click', function(event) {
        event.preventDefault();
        links.forEach(item => item.classList.remove('active'));
        this.classList.add('active');
    });
});

function updateTotal() {
    let productTotal = 0;

    $('.cart-menu .cart-element').each(function() {
        const pricePerUnit = $(this).data('price');
        const count = parseInt($(this).find('.add-to-cart p').text());
        productTotal += pricePerUnit * count;
    });

    const deliveryCost = productTotal * 0.06;

    const total = productTotal + deliveryCost;

    const formattedProduct = productTotal.toLocaleString('ru-RU');
    const formattedDelivery = deliveryCost.toLocaleString('ru-RU');
    const formattedTotal = total.toLocaleString('ru-RU');

    $('.product-cost p').text(formattedProduct + ' ₽');
    $('.delivery-cost p').text(formattedDelivery + ' ₽');
    $('.buy-text h5').text(formattedTotal + ' ₽');
}

$('.card').on('click', 'button', function() {
    const $card = $(this).closest('.card');

    const imgSrc = $card.find('img').attr('src');
    const name = $card.find('h4').text().trim();
    const price = $card.find('button').text().trim();

    const $newElement = $(`
        <div class="cart-element" data-price="${parseFloat(price.replace(/[^\d]/g, ''))}">
            <img src="${imgSrc}" alt="">
            <div class="element-name">
                <h3 class="name">${name}</h3>
                <p class="price">${price}</p>
            </div>
            <div class="add-to-cart">
                <button class="remove">-</button>
                <p class="count">1</p>
                <button class="add">+</button>
            </div>
            <button class="remove-from-cart">
                <img src="/images/close.svg" alt="close">
            </button>
        </div>
    `);
    $('.cart-menu .elements').append($newElement);

    if (!name || !price || !imgSrc) {
        console.warn('Не хватает данных в .card');
        return;
    }
    const exists = $('.cart-menu .cart-element').filter(function() {
        return $(this).find('.name').text().trim() === name;
    }).length;

    if (exists) {
        $(this).prop('disabled', true).text('В КОРЗИНЕ').css('backgroundColor', '#D9D9D9').css('color', '#000');
    }

    updateTotal();
}); 

$(document).on('click', '.add', function() {
    const $cartElement = $(this).closest('.cart-element');
    const pricePerUnit = $cartElement.data('price');
    const $quantity = $cartElement.find('.count').first();
    let count = parseInt($quantity.text());

    count++;
    $quantity.text(count);

    updateTotal();
});

$(document).on('click', '.remove-from-cart', function() {
    $(this).closest('.cart-element').remove();
    updateTotal();
});

$(document).on('click', '.remove-from-cart', function() {
    const $cartElement = $(this).closest('.cart-element');
    const productName = $cartElement.find('.name').text().trim();

    $cartElement.remove();

    $('.card').each(function() {
        const cardName = $(this).find('h4').text().trim();
        if (cardName === productName) {
            const $button = $(this).find('button');
            $button.text(price).css('backgroundColor', '');
            return false;
        }
    });

    updateTotal();
});

$('.cart').on('click', function() {
    $('.cart-menu').css('transform', 'translateX(0)');
    $('.backdrop').show();
    $('body').addClass('no-scroll');
});

$('.backdrop, .close').on('click', function() {
    $('.cart-menu').css('transform', 'translateX(-100vw)');
    $('.backdrop').hide();
    $('body').removeClass('no-scroll');
});