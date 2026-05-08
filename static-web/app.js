/* app.js - Vanilla JavaScript for Long An Decor */

const INITIAL_PRODUCTS = [
    { id: '1', name: 'Bình hoa gốm tối giản', price: 350000, category: 'Phòng khách', image: 'https://images.unsplash.com/photo-1590736961644-04276900a246?auto=format&fit=crop&q=80&w=800' },
    { id: '2', name: 'Đèn bàn gỗ tinh tế', price: 850000, category: 'Bàn làm việc', image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&q=80&w=800' },
    { id: '3', name: 'Gối tựa nhung cao cấp', price: 180000, category: 'Phòng ngủ', image: 'https://images.unsplash.com/photo-1579656335342-5f3b0eaa730a?auto=format&fit=crop&q=80&w=800' }
];

let products = JSON.parse(localStorage.getItem('longan_products_static')) || INITIAL_PRODUCTS;

function renderProducts() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;
    
    grid.innerHTML = products.map(p => `
        <div class="bg-white p-4 rounded-[32px] shadow-sm hover:shadow-xl transition-all border border-sage-100 group">
            <div class="aspect-square bg-sage-50 rounded-[24px] mb-4 overflow-hidden relative">
                <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
            </div>
            <h4 class="text-sm font-bold mb-1 text-ocean-900">${p.name}</h4>
            <p class="text-[11px] text-ocean-900/40 mb-4 italic font-light">${p.category}</p>
            <div class="bg-highlight/30 p-2 rounded-2xl flex justify-between items-center">
                <span class="text-ocean-600 font-bold text-sm">${p.price.toLocaleString('vi-VN')}đ</span>
                <button class="w-8 h-8 rounded-full bg-ocean-600 text-white flex items-center justify-center shadow-md">+</button>
            </div>
        </div>
    `).join('');

    const status = document.querySelector('main p');
    if (status) status.textContent = `Hiện có ${products.length} sản phẩm độc bản`;
}

document.addEventListener('DOMContentLoaded', renderProducts);
