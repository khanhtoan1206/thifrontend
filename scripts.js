
const API_URL = "https://6922614b09df4a4923224e7e.mockapi.io/v1/students";

document.addEventListener("DOMContentLoaded", () => {
    fetchProducts();
});

const formatPrice = (price) => {
    return parseFloat(price).toLocaleString('vi-VN') + '₫';
};

const fetchProducts = () => {
    const productList = document.querySelector(".product-list-grid");

    productList.innerHTML = `
        <div class="loading-state">
            <div class="spinner-border text-primary" role="status"></div>
            <p class="mt-2">Đang tải sản phẩm...</p>
        </div>
    `;

    fetch(API_URL)
        .then(res => {
            if (!res.ok) {
                throw new Error(`HTTP error! status: ${res.status}`);
            }
            return res.json();
        })
        .then(data => {
            
            if (!data || data.length === 0) {
                 productList.innerHTML = `<p class="text-center p-5">Không tìm thấy sản phẩm nào.</p>`;
                 return;
            }

            productList.innerHTML = ""; 

            data.forEach(item => {
                const card = document.createElement("div");
                card.classList.add("product-card");

                card.innerHTML = `
                    <img src="${item.image}" alt="${item.name}">
                    <div class="product-info">
                        <div>
                            <h4 class="product-name">${item.name}</h4>
                            <p class="product-price">${formatPrice(item.price)}</p>
                        </div>
                        <div class="d-grid gap-2">
                            <button class="buy-btn" data-id="${item.id}">Thêm vào giỏ</button>
                            <button class="detail-btn" data-id="${item.id}">Xem chi tiết</button>
                        </div>
                    </div>
                `;

                productList.appendChild(card);
            });
        })
        .catch(err => {
            productList.innerHTML = `<p class="text-center text-danger p-5">Không thể tải dữ liệu từ API! Vui lòng kiểm tra console log.</p>`;
            console.error("Lỗi Fetch API:", err);
        });
};

document.addEventListener("click", e => {
    if (e.target.classList.contains("buy-btn")) {
        const cart = document.querySelector(".cart-count");
        cart.textContent = parseInt(cart.textContent) + 1;
    }
});