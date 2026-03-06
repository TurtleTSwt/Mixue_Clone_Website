
const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');

const productDetailPage = document.querySelector('.product-detail-page');
const noProductFoundMessage = document.getElementById('no-product-found-message');

const productImage = document.getElementById('product-image');
const productName = document.getElementById('product-name');
const productPrice = document.getElementById('product-price');
const productDescription = document.getElementById('product-description');
const productCategorySpan = document.getElementById('product-category');
const productQuantityInput = document.getElementById('product-quantity');
const addToCartButton = document.getElementById('add-to-cart-detail-btn');
const productDetailTitle = document.getElementById('product-detail-title');
const reviewFormTitle = document.getElementById('review-form-title');


let currentProduct = null;

if (productId) {

    if (typeof products !== 'undefined' && products.length > 0) {
        currentProduct = products.find(p => p.id === productId);
    }


    if (currentProduct) {
        if (noProductFoundMessage) noProductFoundMessage.style.display = 'none';
        if (productDetailPage) productDetailPage.style.display = 'flex';
        if (productImage) {
            productImage.src = currentProduct.image;
            productImage.alt = currentProduct.name;
        }
        if (productName) productName.textContent = currentProduct.name;
        if (productPrice) productPrice.textContent = `${currentProduct.price}₫`;
        if (productDescription) productDescription.textContent = currentProduct.description;
        if (productCategorySpan) productCategorySpan.textContent = currentProduct.category;
        if (productDetailTitle) productDetailTitle.textContent = `Chi tiết sản phẩm ${currentProduct.name}`;
        if (reviewFormTitle) reviewFormTitle.textContent = `Be the first to review “${currentProduct.name}”`;

        if (addToCartButton) {
            addToCartButton.addEventListener('click', () => {
                const quantity = parseInt(productQuantityInput.value);
                if (isNaN(quantity) || quantity < 1) {
                    alert('Số lượng không hợp lệ. Vui lòng nhập số lớn hơn hoặc bằng 1.');
                    return;
                }
                addToCart(currentProduct, quantity);
            });
        }

    } else {
        if (noProductFoundMessage) {
            noProductFoundMessage.style.display = 'block';
        }
        if (productDetailPage) productDetailPage.style.display = 'none';
    }
} else {
    if (noProductFoundMessage) {
        noProductFoundMessage.style.display = 'block';
    }
    if (productDetailPage) productDetailPage.style.display = 'none';
}

