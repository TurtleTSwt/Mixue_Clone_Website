
function getCart() {
    // Sử dụng 'mixueCart' nhất quán
    return JSON.parse(localStorage.getItem('mixueCart')) || [];
}

function saveCart(cart) {
    // Sử dụng 'mixueCart' nhất quán
    localStorage.setItem('mixueCart', JSON.stringify(cart));
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
}

function addToCart(product, quantity = 1) {
    let cart = getCart();

    const existingItemIndex = cart.findIndex(item => item.id === product.id);

    if (existingItemIndex > -1) {
        cart[existingItemIndex].quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.numericalPrice,
            image: product.image,
            quantity: quantity
        });
    }

    saveCart(cart);
    alert(`🛒 Đã thêm ${quantity} "${product.name}" vào giỏ hàng!`);
    updateCartIconQuantity(); // Cập nhật số lượng trên icon ngay sau khi thêm
}

// HÀM MỚI ĐƯỢC THÊM: updateCartIconQuantity
function updateCartIconQuantity() {
    const cart = getCart(); // Lấy giỏ hàng hiện tại
    const cartCountElement = document.getElementById('cart-item-count'); // Lấy phần tử span hiển thị số lượng

    if (cartCountElement) {
        const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountElement.textContent = totalQuantity;
    }
}

// Tải giỏ hàng và cập nhật số lượng icon khi trang tải
document.addEventListener('DOMContentLoaded', updateCartIconQuantity);