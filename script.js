window.onload = function () {
    renderAllProductCategories();
    // Ban đầu, đảm bảo chi tiết sản phẩm ẩn khi tải trang
};

const products = [
    {
        name: "Kem Chocolate Sundae Mixue",
        price: "50,000",
        numericalPrice: 50000,
        image: "image/sp1.png",
        description: "Kem Chocolate Sundae Mixue là sự kết hợp hoàn hảo giữa kem vani mềm mịn và sốt chocolate đậm đà. Hương vị ngọt ngào, mát lạnh, thích hợp cho những tín đồ của chocolate.",
        shortDescription: "Sự kết hợp hoàn hảo giữa kem vani mềm mịn và sốt chocolate đậm đà.",
        category:"Kem",
        id: "K001",
    },
    {
        name: "Sữa Kem Lắc Dâu Tây Mixue",
        price: "50,000",
        numericalPrice: 50000,
        image: "image/sp2.jpg",
        description: "Sữa Kem Lắc Dâu Tây Mixue mang đến hương vị dâu tây tươi mát và sữa kem béo ngậy. Một thức uống giải khát tuyệt vời với vị chua ngọt cân bằng.",
        shortDescription: "Hương vị dâu tây tươi mát và sữa kem béo ngậy.",
        category:"Kem",
        id: "K002",

    },
    {
        name: "Super Sundae Trân Châu Đường Đen Mixue",
        price: "50,000",
        numericalPrice: 50000,
        image: "image/sp3.jpg",
        description: "Super Sundae Trân Châu Đường Đen Mixue là món tráng miệng độc đáo với kem tươi, trân châu dai giòn và sốt đường đen thơm lừng. Sự kết hợp các lớp vị tạo nên trải nghiệm thú vị.",            shortDescription: "Món tráng miệng độc đáo với kem tươi, trân châu và sốt đường đen.",
        category:"Kem",
        id: "K003",
    },
    {
        name: "Hồng Trà Kem Mixue",
        price: "50,000",
        numericalPrice: 50000,
        image: "image/sp4.jpg",
        description: "Hồng Trà Kem Mixue là sự hòa quyện giữa vị chát nhẹ của hồng trà và lớp kem sữa béo ngậy, tạo nên một thức uống thanh mát và hấp dẫn.",
        shortDescription: "Sự hòa quyện giữa vị chát nhẹ của hồng trà và lớp kem sữa béo ngậy.",
        category:"Kem",
        id: "K004",
    },
    {
        name: "Super Sundae Socola Mixue",
        price: "50,000",
        numericalPrice: 50000,
        image: "image/sp5.jpg",
        description: "Super Sundae Socola Mixue là phiên bản sundae dành cho những ai yêu thích vị socola. Kem mềm mịn kết hợp với các topping và sốt socola phong phú.",
        shortDescription: "Phiên bản sundae dành cho những ai yêu thích vị socola.",
        category:"Kem",
        id: "K005",
    },
    {
        name: "Trà sữa Dương Chi Cam Lộ Mixue",
        price: "50,000",
        numericalPrice: 50000,
        image: "image/sp6.jpg",
        description: "Trà sữa Dương Chi Cam Lộ Mixue là thức uống độc đáo với sự kết hợp của trà sữa thơm lừng và topping cam thảo, mang lại hương vị mới lạ và thanh mát.",
        shortDescription: "Thức uống độc đáo với trà sữa thơm và topping cam thảo.",
        category:"Trà Sữa",
        id: "TS001",
    },
    {
        name: "Trà sữa trân châu Mixue",
        price: "50,000",
        numericalPrice: 50000,
        image: "image/sp7.png",
        description: "Trà sữa trân châu Mixue – Pearl Milk Tea là thức uống kinh điển với vị trà thơm và trân châu dai ngon, đậm đà, được yêu thích bởi mọi lứa tuổi.",
        shortDescription: "Thức uống kinh điển với vị trà thơm và trân châu dai ngon.",
        category:"Trà Sữa",
        id: "TS002",
    },
    {
        name: "Trà Sữa Thạch Dừa Mixue",
        price: "50,000",
        numericalPrice: 50000,
        image: "image/sp8.jpg",
        description: "Trà Sữa Thạch Dừa Mixue mang hương vị dừa tự nhiên, kết hợp cùng thạch dừa giòn sần sật, tạo cảm giác mới lạ và giải khát hiệu quả.",
        shortDescription: "Hương vị dừa tự nhiên, kết hợp cùng thạch dừa giòn sần sật.",
        category:"Trà Sữa",
        id: "TS003",
    },
    {
        name: "Trà Sữa Trân Châu Đường Đen Mixue",
        price: "50,000",
        numericalPrice: 50000,
        image: "image/sp9.jpg",
        description: "Trà Sữa Trân Châu Đường Đen Mixue là sự hòa quyện giữa vị trà sữa truyền thống và siro đường đen ngọt ngào, cùng trân châu dai giòn, tạo nên hương vị đặc trưng.",
        shortDescription: "Sự hòa quyện giữa trà sữa truyền thống và siro đường đen ngọt ngào.",
        category:"Trà Sữa",
        id: "TS004",
    },
    {
        name: "Trà Sữa 3Q Mixue",
        price: "50,000",
        numericalPrice: 50000,
        image: "image/sp10.jpg",
        description: "Trà Sữa 3Q Mixue với sự kết hợp của 3 loại topping yêu thích (trân châu, thạch dừa, pudding), mang đến trải nghiệm đa dạng và thú vị trong từng ngụm.",               shortDescription: "Kết hợp 3 loại topping yêu thích, mang đến trải nghiệm đa dạng.",
        category:"Trà Sữa",
        id: "TS005",
    },
];


function renderAllProductCategories() {
    const kemList = document.getElementById("kem-product-list");
    const trasuaList = document.getElementById("trasua-product-list");

    kemList.innerHTML = "";
    trasuaList.innerHTML = "";

    products.forEach((product) => {
        const productDIV = document.createElement("div");
        productDIV.classList.add("product");
        productDIV.innerHTML = `
            <a href="product-detail.html?id=${product.id}"><img src="${product.image}" width="90%" alt="${product.name}"></a>
            <p class="banquyen">${product.category}</p>
            <a href="product-detail.html?id=${product.id}"><p class="tensp">${product.name}</p></a>
            <p class="giasp">${product.price}<i class="fa-solid fa-dong-sign"></i></p>
        `;

        if (product.category === "Kem") {
            kemList.appendChild(productDIV);
        } else if (product.category === "Trà Sữa") {
            trasuaList.appendChild(productDIV);
        } 
         document.querySelectorAll('.add-to-cart-btn').forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.dataset.productId;
            const productToAdd = products.find(p => p.id === productId);
            if (productToAdd) {
                // Giả sử hàm addToCart(product, quantity) có sẵn từ file cart.js
                addToCart(productToAdd, 1); // Thêm 1 sản phẩm vào giỏ hàng
            }
        });
    });   
    });
}



