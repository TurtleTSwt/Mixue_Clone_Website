
document.addEventListener('DOMContentLoaded', () => {
    renderCartItems(); // Gọi hàm hiển thị giỏ hàng khi DOM đã tải xong
    updateCartIconQuantity(); // Đảm bảo số lượng giỏ hàng trên icon được cập nhật khi trang giỏ hàng tải
});

function renderCartItems() {
    const cart = getCart(); // Lấy giỏ hàng từ localStorage (hàm từ cart-functions.js)
    const cartItemsBody = document.getElementById('cart-items'); // tbody của bảng
    const emptyCartMessage = document.getElementById('empty-cart-message');
    const cartSummary = document.getElementById('cart-summary');
    const cartTable = document.getElementById('cart-table'); // Lấy bảng giỏ hàng
    const totalPriceElement = document.getElementById('total-price');

    // Xóa nội dung cũ
    cartItemsBody.innerHTML = '';

    if (cart.length === 0) {
        if (emptyCartMessage) emptyCartMessage.style.display = 'block';
        if (cartSummary) cartSummary.style.display = 'none';
        if (cartTable) cartTable.style.display = 'none'; // Ẩn bảng nếu giỏ hàng trống
        return;
    } else {
        if (emptyCartMessage) emptyCartMessage.style.display = 'none';
        if (cartSummary) cartSummary.style.display = 'block';
        if (cartTable) cartTable.style.display = 'table'; // Hiển thị bảng nếu có sản phẩm
    }

    let totalCartPrice = 0;

    cart.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><img src="${item.image}" alt="${item.name}" width="80"></td>
            <td>${item.name}</td>
            <td>${formatCurrency(item.price)}</td>
            <td>
                <div class="quantity-control">
                    <button class="decrease-quantity-btn" data-id="${item.id}">-</button>
                    <span>${item.quantity}</span>
                    <button class="increase-quantity-btn" data-id="${item.id}">+</button>
                </div>
            </td>
            <td>${formatCurrency(item.price * item.quantity)}</td>
            <td><button class="remove-item-btn" data-id="${item.id}"><i class="fa-solid fa-trash-can"></i></button></td>
        `;
        cartItemsBody.appendChild(row);

        totalCartPrice += item.price * item.quantity;
    });

    if (totalPriceElement) {
        totalPriceElement.textContent = formatCurrency(totalCartPrice);
    }

    // Gắn sự kiện cho các nút sau khi các phần tử được render
    document.querySelectorAll('.increase-quantity-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const id = e.target.dataset.id;
            changeQuantity(id, 1);
        });
    });

    document.querySelectorAll('.decrease-quantity-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const id = e.target.dataset.id;
            changeQuantity(id, -1);
        });
    });

    document.querySelectorAll('.remove-item-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const id = e.target.dataset.id;
            removeItemFromCart(id);
        });
    });
}

function changeQuantity(id, delta) {
    let cart = getCart();
    const itemIndex = cart.findIndex(item => item.id === id);

    if (itemIndex > -1) {
        cart[itemIndex].quantity += delta;
        if (cart[itemIndex].quantity <= 0) {
            cart.splice(itemIndex, 1); // Xóa sản phẩm nếu số lượng về 0 hoặc âm
        }
        saveCart(cart); // Lưu thay đổi
        renderCartItems(); // Render lại giao diện
        updateCartIconQuantity(); // Cập nhật số lượng trên icon
    }
}

function removeItemFromCart(id) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== id); // Lọc bỏ sản phẩm có ID này
    saveCart(cart); // Lưu thay đổi
    renderCartItems(); // Render lại giao diện
    updateCartIconQuantity(); // Cập nhật số lượng trên icon
}
document.getElementById('thanhtoan')?.addEventListener('click', () => {
    const cart = getCart();
    if (cart.length === 0) {
        alert("Giỏ hàng trống. Vui lòng chọn sản phẩm trước khi thanh toán!");
    } else {
        window.location.href = "checkout.html";
    }
});
document.getElementById('thanhtoan')?.addEventListener('click', () => {
  const cart = getCart();
  if (cart.length === 0) {
    alert("Giỏ hàng trống. Vui lòng chọn sản phẩm trước khi thanh toán!");
  } else {
    window.location.href = "checkout.html";
  }
});