// product.js (ĐÃ SỬA)

// Lấy tham số ID từ URL
const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');

// Lấy các phần tử DOM cần cập nhật
const productDetailPage = document.querySelector('.product-detail-page');
const noProductFoundMessage = document.getElementById('no-product-found-message');

const productImage = document.getElementById('product-image');
const productName = document.getElementById('product-name');
const productPrice = document.getElementById('product-price');
const productDescription = document.getElementById('product-description');
// Cần đảm bảo rằng productCategory là phần tử <span> thực sự
const productCategorySpan = document.getElementById('product-category');
const productQuantityInput = document.getElementById('product-quantity');
const addToCartButton = document.getElementById('add-to-cart-detail-btn');
const productDetailTitle = document.getElementById('product-detail-title'); // Tiêu đề trang
const reviewFormTitle = document.getElementById('review-form-title'); // Tiêu đề form review


let currentProduct = null; // Biến để lưu trữ sản phẩm hiện tại

if (productId) {
    // Tìm sản phẩm trong mảng products (từ data.js)
    // Đảm bảo mảng 'products' đã được định nghĩa và có thể truy cập (nếu data.js được load trước product.js)
    if (typeof products !== 'undefined' && products.length > 0) {
        currentProduct = products.find(p => p.id === productId);
    }


    if (currentProduct) {
        // Ẩn thông báo lỗi, hiện chi tiết sản phẩm
        if (noProductFoundMessage) noProductFoundMessage.style.display = 'none';
        if (productDetailPage) productDetailPage.style.display = 'flex'; // Đảm bảo hiển thị

        // Cập nhật nội dung cho các phần tử DOM
        if (productImage) {
            productImage.src = currentProduct.image;
            productImage.alt = currentProduct.name;
        }
        if (productName) productName.textContent = currentProduct.name;
        if (productPrice) productPrice.textContent = `${currentProduct.price}₫`;
        if (productDescription) productDescription.textContent = currentProduct.description;
        if (productCategorySpan) productCategorySpan.textContent = currentProduct.category; // Gán category vào span
        if (productDetailTitle) productDetailTitle.textContent = `Chi tiết sản phẩm ${currentProduct.name}`;
        if (reviewFormTitle) reviewFormTitle.textContent = `Be the first to review “${currentProduct.name}”`;

        // Gắn sự kiện cho nút "Add to Cart"
        if (addToCartButton) {
            addToCartButton.addEventListener('click', () => {
                const quantity = parseInt(productQuantityInput.value);
                if (isNaN(quantity) || quantity < 1) {
                    alert('Số lượng không hợp lệ. Vui lòng nhập số lớn hơn hoặc bằng 1.');
                    return;
                }
                // Gọi hàm addToCart từ cart-functions.js
                addToCart(currentProduct, quantity);
                // Bỏ alert này để tránh trùng lặp với alert trong addToCart
                // alert(`Đã thêm ${quantity} x ${currentProduct.name} vào giỏ hàng!`);
            });
        }

    } else {
        // Không tìm thấy sản phẩm
        if (noProductFoundMessage) {
            noProductFoundMessage.style.display = 'block';
        }
        if (productDetailPage) productDetailPage.style.display = 'none'; // Ẩn chi tiết sản phẩm
    }
} else {
    // Không có ID sản phẩm trong URL
    if (noProductFoundMessage) {
        noProductFoundMessage.style.display = 'block';
    }
    if (productDetailPage) productDetailPage.style.display = 'none'; // Ẩn chi tiết sản phẩm
}

