function getCart() {
  return JSON.parse(localStorage.getItem('mixueCart')) || [];
}

function formatCurrency(amount) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
}

document.getElementById('checkout-form').addEventListener('submit', function (e) {
  e.preventDefault();

  const fullname = document.getElementById('fullname').value.trim();
  const email = document.getElementById('email').value.trim();
  const address = document.getElementById('address').value.trim();
  const phone = document.getElementById('phone').value.trim();

  if (!fullname || !email || !address || !phone) {
    alert("Vui lòng nhập đầy đủ thông tin!");
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^0\d{9}$/;

  if (!emailRegex.test(email)) {
    alert("Email không hợp lệ!");
    return;
  }

  if (!phoneRegex.test(phone)) {
    alert("Số điện thoại không hợp lệ!");
    return;
  }

  localStorage.removeItem('mixueCart');
  document.getElementById('checkout-form').style.display = 'none';
  document.getElementById('cart-summary').style.display = 'none';
  document.getElementById('thank-you').style.display = 'block';
});

window.addEventListener('DOMContentLoaded', () => {
  const cartItems = getCart();
  const cartList = document.getElementById('cart-items');
  const totalPriceElement = document.getElementById('total-price');
  let total = 0;

  

  cartItems.forEach(item => {
    const name = item.name || 'Không rõ';
    const quantity = item.quantity || 1;
    const price = item.price || 0;
    const li = document.createElement('li');
    li.textContent = `${name} - SL: ${quantity} - Giá: ${formatCurrency(price * quantity)}`;
    cartList.appendChild(li);
    total += price * quantity;
  });

  totalPriceElement.textContent = formatCurrency(total);
});