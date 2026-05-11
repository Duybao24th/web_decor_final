/* script.js - Pure JavaScript for Long An Decor */

const INITIAL_PRODUCTS = [
    { id: '1', name: 'Bình hoa gốm nghệ thuật', price: 420000, description: 'Thiết kế độc đáo, mang vẻ đẹp tối giản và sang trọng.', category: 'Phòng khách', image: 'https://pos.nvncdn.com/ccc5dd-37291/ps/20240802_EGJKpRMSzB.jpeg?v=1722593006' },
    { id: '2', name: 'Đèn bàn gỗ cao cấp', price: 890000, description: 'Ánh sáng ấm áp, phong cách hiện đại cho không gian làm việc.', category: 'Bàn làm việc', image: 'https://denngu.vn/uploads/DB09-001v1.jpg' },
    { id: '3', name: 'Gối tựa lưng Sofa nhung', price: 195000, description: 'Chất liệu nhung thêu cao cấp, mềm mại và bền bỉ.', category: 'Phòng ngủ', image: 'https://hd1.hotdeal.vn/images/uploads/2015/11/12/199768/199768-goi-tua-lung-ghe-sofa-nhung-theu-cao-cap-0-body%20%285%29.jpg' },
    { id: '4', name: 'Tranh Canvas Decor', price: 1250000, description: 'Tác phẩm nghệ thuật in trên nền canvas chất lượng cao.', category: 'Tường', image: 'https://printek.vn/media/3b3juasv/al2809142.jpg' },
    { id: '5', name: 'Cây Vạn Lộc để bàn', price: 150000, description: 'Mang lại may mắn và không gian xanh cho bàn làm việc.', category: 'Cây cảnh mini', image: 'https://vuoncayxinh.com/wp-content/uploads/2020/04/cay-van-loc-de-ban-dep.jpg' },
    { id: '6', name: 'Thảm tròn Boho Arabesque', price: 1650000, description: 'Họa tiết Arabesque tinh tế, phù hợp nhiều phong cách nội thất.', category: 'Phòng khách', image: 'https://flexhouse.vn/wp-content/uploads/2025/10/tham-tron-boho-hoa-tiet-arabesque-xf8036-15.jpg' },
    { id: '7', name: 'Đồng hồ gỗ treo tường', price: 580000, description: 'Đồng hồ gỗ Hương chạm khắc chữ Phúc tinh xảo.', category: 'Tường', image: 'https://khamtrai.com/wp-content/uploads/2018/06/dong-ho-go-treo-tuong-chu-phuc-go-huong001-600x600.jpg' },
    { id: '8', name: 'Nến thơm quà tặng Vintage', price: 280000, description: 'Hương thơm tự nhiên, thư giãn, đóng gói sang trọng.', category: 'Phòng ngủ', image: 'https://product.hstatic.net/200000666175/product/ch_tan_qua_tang_sinh_nhat_nguoi_yeu_ban_gai_dam_cuoi_thu_gian_vintage4_393f9b5ae3cd4c459461e1ba30761f0f_master.jpg' },
    { id: '9', name: 'Kệ gỗ treo tường lục giác', price: 180000, description: 'Kệ gỗ tổ ong độc đáo, dễ dàng lắp đặt và trang trí.', category: 'Tường', image: 'https://hungiota.com/wp-content/uploads/2021/08/ke-go-treo-tuong-decor-hinh-luc-giac-doc-dao.jpg' },
    { id: '10', name: 'Tượng decor trừu tượng 3D', price: 650000, description: 'Điêu khắc nhân vật trừu tượng, tạo điểm nhấn nghệ thuật.', category: 'Phòng khách', image: 'https://decopro.vn/wp-content/uploads/2021/05/Tuong-decor-nhan-vat-truu-tuong-3d-view1.jpg' },
    { id: '11', name: 'Ghế mây bập bênh', price: 2800000, description: 'Ghế bập bênh thủ công bằng mây tự nhiên.', category: 'Phòng khách', image: 'https://lzd-img-global.slatic.net/g/p/1d2e022d33032fb16d8772bdb39f7250.jpg_720x720q80.jpg' },
    { id: '12', name: 'Đèn ngủ mặt trăng 3D', price: 420000, description: 'Đèn 3D in hình bề mặt mặt trăng với 16 màu.', category: 'Phòng ngủ', image: 'https://www.cool-mania.net/mini/w-980/data/product/f4/f5dc406ceb46980564f4fe44dc8d63.jpg' },
    { id: '13', name: 'Bàn trà Oak tối giản', price: 3200000, description: 'Bàn gỗ sồi nhập khẩu, hoàn thiện sơn sáp dầu.', category: 'Phòng khách', image: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&q=80&w=800' },
    { id: '14', name: 'Gương tròn dây da', price: 780000, description: 'Gương decor treo tường phong cách hiện đại.', category: 'Tường', image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&q=80&w=800' },
    { id: '15', name: 'Kệ sách bậc thang', price: 1250000, description: 'Kệ gỗ thông tự nhiên đa năng.', category: 'Bàn làm việc', image: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&q=80&w=800' },
    { id: '16', name: 'Chậu cây Lưỡi hổ', price: 250000, description: 'Cây cảnh lọc không khí cực tốt.', category: 'Cây cảnh mini', image: 'https://giadinhnongdan.com/img/cay-luoi-ho-de-ban-4.jpg' },
    { id: '17', name: 'Khung lưới sắt Decor', price: 120000, description: 'Dùng để treo ảnh polaroid và ghi chú.', category: 'Tường', image: 'https://cf.shopee.vn/file/486f93a477401637032fb6a584976017' },
    { id: '18', name: 'Máy khuếch tán tinh dầu', price: 580000, description: 'Phun sương siêu âm kê hợp đèn LED đổi màu.', category: 'Phòng ngủ', image: 'https://scentstorevn.com/wp-content/uploads/2024/01/quality_restoration_20240909142807867-510x510.jpg' },
    { id: '19', name: 'Lọ hoa lụa cao cấp', price: 350000, description: 'Hoa lụa trang trí, bền đẹp theo thời gian.', category: 'Phòng khách', image: 'https://hoaluahh.com/wp-content/uploads/2021/08/SD87.jpg' },
    { id: '20', name: 'Lịch để bàn kèm giấy note', price: 120000, description: 'Thiết kế tiện lợi, vừa là lịch vừa ghi chú công việc.', category: 'Bàn làm việc', image: 'https://quatanggams.com/wp-content/uploads/2023/06/In-lich-de-ban-kem-giay-note.jpg' }
];

let products = JSON.parse(localStorage.getItem('longan_products')) || INITIAL_PRODUCTS;
let cart = JSON.parse(localStorage.getItem('longan_cart')) || [];
let members = JSON.parse(localStorage.getItem('longan_members')) || [];
let currentUser = JSON.parse(localStorage.getItem('longan_user')) || null;
let orders = JSON.parse(localStorage.getItem('longan_orders')) || [];
let contacts = JSON.parse(localStorage.getItem('longan_contacts')) || [];
let categories = JSON.parse(localStorage.getItem('longan_categories')) || [
    { id: 'cat1', name: 'Phòng khách', description: 'Trang trí không gian sinh hoạt chung' },
    { id: 'cat2', name: 'Phòng ngủ', description: 'Nội thất và decor cho giấc ngủ ngon' },
    { id: 'cat3', name: 'Bàn làm việc', description: 'Cảm hứng làm việc mỗi ngày' },
    { id: 'cat4', name: 'Tường', description: 'Để những bức tường không còn trống trải' },
    { id: 'cat5', name: 'Cây cảnh mini', description: 'Một chút xanh cho ngôi nhà' }
];
let authMode = 'login'; // 'login' or 'register'
let loginTarget = 'member'; // 'member' or 'admin'

// DOM Elements
const productGrid = document.getElementById('productGrid');
const cartCount = document.getElementById('cartCount');
const authSection = document.getElementById('auth-section');
const loginForm = document.getElementById('loginForm');

// Auth Logic
function toggleAuthMode() {
    const registerFields = document.getElementById('registerFields');
    const modalTitle = document.getElementById('modalTitle');
    const toggleText = document.getElementById('toggleText');
    const toggleAuthBtn = document.getElementById('toggleAuthBtn');
    const authSubmitBtn = document.getElementById('authSubmitBtn');

    if (authMode === 'login') {
        authMode = 'register';
        registerFields.classList.remove('hidden');
        modalTitle.innerText = 'Tạo tài khoản';
        toggleText.innerText = 'Đã có tài khoản?';
        toggleAuthBtn.innerText = 'Đăng nhập';
        authSubmitBtn.innerText = 'Đăng ký';
    } else {
        authMode = 'login';
        registerFields.classList.add('hidden');
        modalTitle.innerText = loginTarget === 'admin' ? 'Quản trị hệ thống' : 'Chào mừng trở lại';
        toggleText.innerText = 'Chưa có tài khoản?';
        toggleAuthBtn.innerText = 'Đăng ký ngay';
        authSubmitBtn.innerText = 'Xác nhận';
    }
}

function forgotPassword() {
    const email = document.getElementById('emailInput').value;
    if (!email) {
        showToast('Vui lòng nhập Email để khôi phục', 'info');
        return;
    }
    // Giả lập gửi mail
    showToast(`Liên kết đặt lại mật khẩu đã gửi tới: ${email}`, 'success');
}

if (loginForm) {
    loginForm.onsubmit = function(e) {
        e.preventDefault();
        const email = document.getElementById('emailInput').value.trim().toLowerCase();
        const pass = document.getElementById('passInput').value;
        const name = document.getElementById('regNameInput').value;
        const submitBtn = document.getElementById('authSubmitBtn');

        // Hiệu ứng loading đơn giản
        const originalText = submitBtn.innerText;
        submitBtn.innerText = 'Đang xử lý...';
        submitBtn.disabled = true;

        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.innerText = originalText;

            if (authMode === 'login') {
                // Kiểm tra Admin
                if (loginTarget === 'admin') {
                    if (email === 'admin' && pass === '123456') {
                        currentUser = { name: 'Quản trị viên', role: 'admin', email: 'admin' };
                        handleLoginSuccess();
                    } else {
                        showToast('Sai tài khoản hoặc mật khẩu Admin (Pass: 123456)', 'error');
                    }
                    return;
                }

                // Kiểm tra Member
                const user = members.find(m => m.email.toLowerCase() === email && m.password === pass);
                if (user) {
                    currentUser = user;
                    handleLoginSuccess();
                } else {
                    showToast('Tài khoản hoặc mật khẩu không chính xác', 'error');
                }
            } else {
                // Đăng ký Member
                if (!name || !email || !pass) {
                    showToast('Vui lòng điền đầy đủ thông tin', 'info');
                    return;
                }
                if (members.find(m => m.email.toLowerCase() === email)) {
                    showToast('Email này đã được sử dụng', 'error');
                    return;
                }

                const newUser = { name, email, password: pass, role: 'member', id: Date.now().toString() };
                members.push(newUser);
                localStorage.setItem('longan_members', JSON.stringify(members));
                
                currentUser = newUser;
                handleLoginSuccess();
                showToast('Đăng ký thành công!', 'success');
            }
        }, 500);
    };
}

function handleLoginSuccess() {
    localStorage.setItem('longan_user', JSON.stringify(currentUser));
    updateAuthUI();
    closeModal('loginModal');
    showToast(`Chào mừng trở lại, ${currentUser.name}!`, 'success');
    
    // Tự động chuyển sang trang quản trị nếu là Admin
    if (currentUser.role === 'admin') {
        toggleView('admin');
    }
}

function logout() {
    currentUser = null;
    localStorage.removeItem('longan_user');
    updateAuthUI();
    toggleView('shop'); // Quay lại shop khi logout
    showToast('Đã đăng xuất', 'info');
}

function updateAuthUI() {
    const adminControls = document.getElementById('admin-controls');
    if (currentUser) {
        authSection.innerHTML = `
            <div class="flex items-center gap-3 relative group">
                <div class="text-right hidden sm:block">
                    <p class="text-[10px] font-bold text-ocean-900 uppercase tracking-tighter leading-none mb-1">${currentUser.name}</p>
                    <p class="text-[8px] text-sage-400 uppercase tracking-widest">${currentUser.role === 'admin' ? 'Quản trị viên' : 'Thành viên'}</p>
                </div>
                <button class="w-10 h-10 bg-ocean-100 text-ocean-600 rounded-full flex items-center justify-center hover:bg-ocean-600 hover:text-white transition-all overflow-hidden border border-ocean-200">
                    <i data-lucide="user" class="w-4 h-4"></i>
                </button>
                
                <!-- Dropdown -->
                <div class="absolute top-full right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-sage-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-[60] overflow-hidden">
                    <div class="p-4 border-b border-sage-50 bg-sage-50/50">
                        <p class="text-[9px] font-bold text-ocean-600 uppercase tracking-widest">${currentUser.email}</p>
                    </div>
                    <button onclick="openProfileModal()" class="w-full px-5 py-3 text-left text-[10px] font-bold uppercase tracking-widest text-ocean-900 hover:bg-ocean-50 transition-colors flex items-center gap-3">
                        <i data-lucide="user-cog" class="w-3.5 h-3.5"></i> Hồ sơ cá nhân
                    </button>
                    ${currentUser.role !== 'admin' ? `
                        <button onclick="openOrdersModal()" class="w-full px-5 py-3 text-left text-[10px] font-bold uppercase tracking-widest text-ocean-900 hover:bg-ocean-50 transition-colors flex items-center gap-3">
                            <i data-lucide="package" class="w-3.5 h-3.5"></i> Đơn hàng của tôi
                        </button>
                    ` : ''}
                    <button onclick="logout()" class="w-full px-5 py-3 text-left text-[10px] font-bold uppercase tracking-widest text-red-500 hover:bg-red-50 transition-colors flex items-center gap-3 border-t border-sage-50">
                        <i data-lucide="log-out" class="w-3.5 h-3.5"></i> Đăng xuất
                    </button>
                </div>
            </div>
        `;
        if (currentUser.role === 'admin' && adminControls) {
            adminControls.classList.remove('hidden');
        } else if (adminControls) {
            adminControls.classList.add('hidden');
        }
    } else {
        authSection.innerHTML = `
            <button onclick="openLoginModal('member')" class="flex items-center gap-2 px-5 py-2.5 bg-ocean-100 text-ocean-600 rounded-full font-bold text-[10px] uppercase tracking-widest hover:bg-ocean-600 hover:text-white transition-all border border-ocean-200">
                <i data-lucide="user" class="w-3.5 h-3.5"></i> Đăng nhập
            </button>
            <button onclick="openLoginModal('admin')" class="hidden sm:flex items-center gap-2 px-5 py-2.5 bg-sage-100 text-sage-600 rounded-full font-bold text-[10px] uppercase tracking-widest hover:bg-sage-600 hover:text-white transition-all border border-sage-200">
                <i data-lucide="settings" class="w-3.5 h-3.5"></i> Quản trị
            </button>
        `;
        if (adminControls) adminControls.classList.add('hidden');
    }
    lucide.createIcons();
}

// Quản lý hồ sơ & Đơn hàng
function openProfileModal() {
    if (!currentUser) return;
    document.getElementById('profName').value = currentUser.name || '';
    document.getElementById('profDob').value = currentUser.dob || '';
    document.getElementById('profEmail').value = currentUser.email || '';
    document.getElementById('profPhone').value = currentUser.phone || '';
    document.getElementById('profAddress').value = currentUser.address || '';
    
    const modal = document.getElementById('profileModal');
    if (modal) modal.classList.replace('hidden', 'flex');
}

const profileFormEl = document.getElementById('profileForm');
if (profileFormEl) {
    profileFormEl.onsubmit = function(e) {
        e.preventDefault();
        currentUser.name = document.getElementById('profName').value;
        currentUser.dob = document.getElementById('profDob').value;
        currentUser.phone = document.getElementById('profPhone').value;
        currentUser.address = document.getElementById('profAddress').value;
        
        // Cập nhật trong danh sách members
        const idx = members.findIndex(m => m.email === currentUser.email);
        if (idx !== -1) {
            members[idx] = { ...members[idx], ...currentUser };
            localStorage.setItem('longan_members', JSON.stringify(members));
        }
        
        localStorage.setItem('longan_user', JSON.stringify(currentUser));
        updateAuthUI();
        closeModal('profileModal');
        showToast('Đã cập nhật thông tin cá nhân', 'success');
    };
}

function openOrdersModal() {
    if (!currentUser) return;
    renderOrders();
    const modal = document.getElementById('ordersModal');
    if (modal) modal.classList.replace('hidden', 'flex');
}

function renderOrders() {
    const list = document.getElementById('ordersList');
    if (!list) return;
    
    const userOrders = orders.filter(o => o.userEmail === currentUser.email);
    
    if (userOrders.length === 0) {
        list.innerHTML = '<p class="text-center text-ocean-900/30 italic py-10 uppercase text-[10px] tracking-widest">Bạn chưa có đơn hàng nào</p>';
        return;
    }
    
    list.innerHTML = userOrders.sort((a, b) => b.date - a.date).map(order => `
        <div class="bg-sage-50/50 rounded-3xl p-6 border border-sage-100">
            <div class="flex justify-between items-start mb-4">
                <div>
                    <p class="text-[10px] font-bold text-ocean-900 uppercase tracking-widest mb-1">Mã đơn: ${order.id}</p>
                    <p class="text-[9px] text-ocean-600 italic tracking-wider">${new Date(order.date).toLocaleString('vi-VN')}</p>
                </div>
                <span class="px-3 py-1 bg-green-100 text-green-600 rounded-full text-[9px] font-bold uppercase tracking-widest">Hoàn tất</span>
            </div>
            
            <div class="space-y-3">
                ${order.items.map(item => `
                    <div class="flex items-center gap-3">
                        <img src="${item.image}" class="w-10 h-10 object-cover rounded-lg" />
                        <div class="flex-1">
                            <p class="text-[10px] font-bold text-ocean-900 uppercase">${item.name}</p>
                            <p class="text-[9px] text-ocean-600">${item.price.toLocaleString('vi-VN')}đ</p>
                        </div>
                    </div>
                `).join('')}
            </div>
            
            <div class="mt-4 pt-4 border-t border-sage-200 flex justify-between items-center text-ocean-600 font-bold">
                <span class="text-[10px] uppercase tracking-widest">Tổng cộng</span>
                <span class="text-sm">${order.total.toLocaleString('vi-VN')}đ</span>
            </div>
        </div>
    `).join('');
}

// Chuyển đổi giao diện (Shop <=> Admin <=> Contact <=> Detail)
function toggleView(view) {
    const shopView = document.getElementById('shopView');
    const adminPanel = document.getElementById('adminPanel');
    const contactView = document.getElementById('contactView');
    const productDetailView = document.getElementById('productDetailView');
    
    // Update navigation styles
    const navItems = document.querySelectorAll('#mainNav .nav-item');
    navItems.forEach(item => {
        item.classList.remove('text-ocean-600', 'border-b-2', 'border-ocean-600');
        item.classList.add('text-ocean-900/60');
    });

    if (view === 'admin') {
        if (!currentUser || currentUser.role !== 'admin') {
            showToast('Bạn không có quyền truy cập', 'error');
            return;
        }
        if (shopView) shopView.classList.add('hidden');
        if (contactView) contactView.classList.add('hidden');
        if (adminPanel) adminPanel.classList.remove('hidden');
        if (productDetailView) productDetailView.classList.add('hidden');
        switchAdminTab('products'); // Default tab
    } else if (view === 'contact') {
        if (shopView) shopView.classList.add('hidden');
        if (adminPanel) adminPanel.classList.add('hidden');
        if (contactView) contactView.classList.remove('hidden');
        if (productDetailView) productDetailView.classList.add('hidden');
        
        // Highlight Contact nav
        const contactNav = Array.from(navItems).find(i => i.innerText.includes('Liên hệ'));
        if (contactNav) {
            contactNav.classList.add('text-ocean-600', 'border-b-2', 'border-ocean-600');
            contactNav.classList.remove('text-ocean-900/60');
        }
    } else if (view === 'productDetail') {
        if (shopView) shopView.classList.add('hidden');
        if (adminPanel) adminPanel.classList.add('hidden');
        if (contactView) contactView.classList.add('hidden');
        if (productDetailView) productDetailView.classList.remove('hidden');
    } else {
        if (shopView) shopView.classList.remove('hidden');
        if (adminPanel) adminPanel.classList.add('hidden');
        if (contactView) contactView.classList.add('hidden');
        if (productDetailView) productDetailView.classList.add('hidden');
        renderProducts();

        // Highlight Home nav
        const homeNav = Array.from(navItems).find(i => i.innerText.includes('Trang chủ'));
        if (homeNav) {
            homeNav.classList.add('text-ocean-600', 'border-b-2', 'border-ocean-600');
            homeNav.classList.remove('text-ocean-900/60');
        }
    }
}

// Quản lý Tab Admin
function switchAdminTab(tab) {
    const productTab = document.getElementById('tab-content-products');
    const orderTab = document.getElementById('tab-content-orders');
    const userTab = document.getElementById('tab-content-users');
    const contactTabAdmin = document.getElementById('tab-content-contacts');
    
    const productBtn = document.getElementById('tab-products');
    const orderBtn = document.getElementById('tab-orders');
    const userBtn = document.getElementById('tab-users');
    const contactBtnAdmin = document.getElementById('tab-contacts');
    const adminActionBtn = document.getElementById('adminActionBtn');

    // Reset Tabs
    [productTab, orderTab, userTab, contactTabAdmin].forEach(t => t?.classList.add('hidden'));
    [productBtn, orderBtn, userBtn, contactBtnAdmin].forEach(b => {
        b?.classList.remove('text-ocean-600', 'border-b-2', 'border-ocean-600');
        b?.classList.add('text-ocean-900/30');
    });

    if (tab === 'products') {
        productTab.classList.remove('hidden');
        productBtn.classList.add('text-ocean-600', 'border-b-2', 'border-ocean-600');
        productBtn.classList.remove('text-ocean-900/30');
        adminActionBtn.style.display = 'none'; // Buttons are now inside the sections
        renderAdminProducts();
        renderAdminCategories();
    } else if (tab === 'orders') {
        orderTab.classList.remove('hidden');
        orderBtn.classList.add('text-ocean-600', 'border-b-2', 'border-ocean-600');
        orderBtn.classList.remove('text-ocean-900/30');
        adminActionBtn.style.display = 'none';
        renderAdminOrders();
    } else if (tab === 'users') {
        userTab.classList.remove('hidden');
        userBtn.classList.add('text-ocean-600', 'border-b-2', 'border-ocean-600');
        userBtn.classList.remove('text-ocean-900/30');
        adminActionBtn.style.display = 'none';
        renderAdminUsers();
    } else {
        contactTabAdmin.classList.remove('hidden');
        contactBtnAdmin.classList.add('text-ocean-600', 'border-b-2', 'border-ocean-600');
        contactBtnAdmin.classList.remove('text-ocean-900/30');
        adminActionBtn.style.display = 'none';
        renderAdminContacts();
    }
    lucide.createIcons();
}

// Quản lý Góp ý (Admin)
function renderAdminContacts() {
    const list = document.getElementById('adminContactList');
    if (!list) return;

    if (contacts.length === 0) {
        list.innerHTML = '<tr><td colspan="4" class="py-12 text-center text-ocean-900/30 italic uppercase text-[10px] tracking-widest">Chưa có góp ý nào từ khách hàng</td></tr>';
        return;
    }

    list.innerHTML = contacts.sort((a, b) => b.date - a.date).map(c => `
        <tr class="group hover:bg-sage-50/50 transition-colors">
            <td class="px-8 py-5">
                <p class="text-sm font-bold text-ocean-900">${c.name}</p>
                <p class="text-[9px] text-ocean-600 italic font-medium">${c.email}</p>
            </td>
            <td class="px-6 py-5">
                <p class="text-[9px] text-ocean-900/40 uppercase tracking-widest">${new Date(c.date).toLocaleString('vi-VN')}</p>
            </td>
            <td class="px-6 py-5">
                <p class="text-xs text-ocean-900/60 leading-relaxed italic max-w-[300px]">"${c.message}"</p>
            </td>
            <td class="px-8 py-5 text-right">
                <button onclick="deleteContact('${c.id}')" class="w-8 h-8 rounded-full bg-white border border-sage-200 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all shadow-sm opacity-0 group-hover:opacity-100">
                    <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                </button>
            </td>
        </tr>
    `).join('');
    lucide.createIcons();
}

function deleteContact(id) {
    if (confirm('Bạn có chắc muốn xóa tin nhắn góp ý này?')) {
        contacts = contacts.filter(c => c.id !== id);
        localStorage.setItem('longan_contacts', JSON.stringify(contacts));
        renderAdminContacts();
        showToast('Đã xóa góp ý', 'info');
    }
}

// Quản lý người dùng (Admin)
function renderAdminUsers() {
    const list = document.getElementById('adminUserList');
    if (!list) return;

    if (members.length === 0) {
        list.innerHTML = '<tr><td colspan="5" class="py-12 text-center text-ocean-900/30 italic uppercase text-[10px] tracking-widest">Chưa có người dùng nào đăng ký</td></tr>';
        return;
    }

    list.innerHTML = members.map(user => `
        <tr class="group hover:bg-sage-50/50 transition-colors">
            <td class="px-8 py-5">
                <p class="text-sm font-bold text-ocean-900">${user.name}</p>
                <p class="text-[9px] text-ocean-600 italic font-medium">${user.email}</p>
            </td>
            <td class="px-6 py-5">
                <p class="text-xs font-medium text-ocean-900/60">${user.phone || 'Chưa cập nhật'}</p>
            </td>
            <td class="px-6 py-5">
                <p class="text-xs font-medium text-ocean-900/60 truncate max-w-[200px]" title="${user.address || ''}">${user.address || 'Chưa cập nhật'}</p>
            </td>
            <td class="px-6 py-5">
                <span class="px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest ${user.role === 'admin' ? 'bg-purple-100 text-purple-600' : 'bg-ocean-100 text-ocean-600'}">
                    ${user.role === 'admin' ? 'Admin' : 'Member'}
                </span>
            </td>
            <td class="px-8 py-5 text-right">
                ${user.email !== currentUser.email ? `
                    <button onclick="deleteUser('${user.email}')" class="w-8 h-8 rounded-full bg-white border border-sage-200 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all shadow-sm opacity-0 group-hover:opacity-100">
                        <i data-lucide="user-minus" class="w-3.5 h-3.5"></i>
                    </button>
                ` : '<span class="text-[8px] text-sage-400 italic">Bạn</span>'}
            </td>
        </tr>
    `).join('');
    lucide.createIcons();
}

function deleteUser(email) {
    if (confirm(`Bạn có chắc muốn xóa người dùng "${email}"? Hành động này không thể hoàn tác.`)) {
        members = members.filter(m => m.email !== email);
        localStorage.setItem('longan_members', JSON.stringify(members));
        renderAdminUsers();
        showToast('Đã xóa người dùng', 'info');
    }
}

// Quản lý đơn hàng (Admin)
function renderAdminOrders() {
    const list = document.getElementById('adminOrderList');
    if (!list) return;

    if (orders.length === 0) {
        list.innerHTML = '<tr><td colspan="5" class="py-12 text-center text-ocean-900/30 italic uppercase text-[10px] tracking-widest">Chưa có đơn hàng nào</td></tr>';
        return;
    }

    list.innerHTML = orders.sort((a, b) => b.date - a.date).map(order => `
        <tr class="group hover:bg-sage-50/50 transition-colors">
            <td class="px-8 py-5">
                <p class="text-[10px] font-bold text-ocean-900 uppercase tracking-widest mb-1">${order.id}</p>
                <p class="text-[9px] text-ocean-600 italic">${new Date(order.date).toLocaleString('vi-VN')}</p>
            </td>
            <td class="px-6 py-5">
                <p class="text-xs font-bold text-ocean-900">${order.shipping.name}</p>
                <p class="text-[9px] text-ocean-900/40 uppercase tracking-tighter">${order.shipping.phone}</p>
                <p class="text-[9px] text-ocean-900/40 truncate max-w-[150px]">${order.shipping.address}</p>
                <p class="text-[8px] text-sage-400 mt-1">${order.userEmail}</p>
            </td>
            <td class="px-6 py-5">
                <div class="flex -space-x-2">
                    ${order.items.slice(0, 3).map(item => `
                        <img src="${item.image}" class="w-8 h-8 rounded-full border-2 border-white object-cover" title="${item.name}">
                    `).join('')}
                    ${order.items.length > 3 ? `<div class="w-8 h-8 rounded-full bg-ocean-50 border-2 border-white flex items-center justify-center text-[8px] font-bold text-ocean-600">+${order.items.length - 3}</div>` : ''}
                </div>
                <p class="text-[9px] font-bold text-ocean-600 mt-2">${order.total.toLocaleString('vi-VN')}đ</p>
            </td>
            <td class="px-6 py-5">
                <select onchange="updateOrderStatus('${order.id}', this.value)" class="bg-sage-50 border border-sage-200 rounded-lg text-[9px] font-bold uppercase tracking-widest text-ocean-600 px-2 py-1 outline-none">
                    <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>Chờ xử lý</option>
                    <option value="shipping" ${order.status === 'shipping' ? 'selected' : ''}>Đang giao</option>
                    <option value="completed" ${order.status === 'completed' || !order.status ? 'selected' : ''}>Hoàn tất</option>
                    <option value="cancelled" ${order.status === 'cancelled' ? 'selected' : ''}>Đã hủy</option>
                </select>
            </td>
            <td class="px-8 py-5 text-right">
                <button onclick="deleteOrder('${order.id}')" class="w-8 h-8 rounded-full bg-white border border-sage-200 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all shadow-sm opacity-0 group-hover:opacity-100">
                    <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                </button>
            </td>
        </tr>
    `).join('');
    lucide.createIcons();
}

function updateOrderStatus(id, status) {
    const index = orders.findIndex(o => o.id === id);
    if (index !== -1) {
        orders[index].status = status;
        localStorage.setItem('longan_orders', JSON.stringify(orders));
        showToast('Đã cập nhật trạng thái đơn hàng', 'success');
    }
}

function deleteOrder(id) {
    if (confirm('Bạn có chắc muốn xóa đơn hàng này khỏi lịch sử hệ thống?')) {
        orders = orders.filter(o => o.id !== id);
        localStorage.setItem('longan_orders', JSON.stringify(orders));
        renderAdminOrders();
        showToast('Đã xóa đơn hàng', 'info');
    }
}

// Quản lý danh mục (Admin CRUD)
function renderAdminCategories() {
    const list = document.getElementById('adminCategoryList');
    if (!list) return;

    list.innerHTML = categories.map(cat => `
        <tr class="group hover:bg-sage-50/50 transition-colors">
            <td class="px-8 py-4">
                <p class="text-sm font-bold text-ocean-900">${cat.name}</p>
                <p class="text-[10px] text-ocean-900/40">${cat.id}</p>
            </td>
            <td class="px-6 py-4">
                <p class="text-xs text-ocean-900/60 font-light italic">${cat.description || 'Không có mô tả'}</p>
            </td>
            <td class="px-8 py-4 text-right">
                <div class="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onclick="editCategory('${cat.id}')" class="w-8 h-8 rounded-full bg-white border border-sage-200 text-ocean-600 flex items-center justify-center hover:bg-ocean-600 hover:text-white transition-all shadow-sm">
                        <i data-lucide="edit-3" class="w-3.5 h-3.5"></i>
                    </button>
                    <button onclick="deleteCategory('${cat.id}')" class="w-8 h-8 rounded-full bg-white border border-sage-200 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all shadow-sm">
                        <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
    lucide.createIcons();
}

function openCategoryModal(id = null) {
    const modal = document.getElementById('categoryModal');
    const title = document.getElementById('categoryModalTitle');
    const form = document.getElementById('categoryForm');
    
    if (form) form.reset();
    const editIdInput = document.getElementById('editCategoryId');
    if (editIdInput) editIdInput.value = id || '';
    
    if (id) {
        if (title) title.innerText = 'Chỉnh sửa danh mục';
        const cat = categories.find(c => c.id === id);
        if (cat) {
            document.getElementById('catName').value = cat.name;
            document.getElementById('catDesc').value = cat.description || '';
        }
    } else {
        if (title) title.innerText = 'Thêm danh mục mới';
    }
    
    if (modal) modal.classList.replace('hidden', 'flex');
}

const categoryFormEl = document.getElementById('categoryForm');
if (categoryFormEl) {
    categoryFormEl.onsubmit = function(e) {
        e.preventDefault();
        const id = document.getElementById('editCategoryId').value;
        const name = document.getElementById('catName').value;
        const description = document.getElementById('catDesc').value;

        if (id) {
            const index = categories.findIndex(c => c.id === id);
            if (index !== -1) {
                categories[index] = { ...categories[index], name, description };
                showToast('Đã cập nhật danh mục', 'success');
            }
        } else {
            const newCat = { id: 'cat' + Date.now(), name, description };
            categories.push(newCat);
            showToast('Đã thêm danh mục mới', 'success');
        }

        localStorage.setItem('longan_categories', JSON.stringify(categories));
        renderAdminCategories();
        updateDynamicCategorySelectors();
        closeModal('categoryModal');
    };
}

function deleteCategory(id) {
    // Kiểm tra xem có sản phẩm nào đang dùng danh mục này không
    const category = categories.find(c => c.id === id);
    const hasProducts = products.some(p => p.category === category.name);
    
    if (hasProducts) {
        showToast('Không thể xóa danh mục đang có sản phẩm!', 'error');
        return;
    }

    if (confirm('Bạn có chắc muốn xóa danh mục này?')) {
        categories = categories.filter(c => c.id !== id);
        localStorage.setItem('longan_categories', JSON.stringify(categories));
        renderAdminCategories();
        updateDynamicCategorySelectors();
        showToast('Đã xóa danh mục', 'info');
    }
}

function editCategory(id) {
    openCategoryModal(id);
}

function updateDynamicCategorySelectors() {
    // Update Shop Sidebar
    const sidebar = document.getElementById('categorySidebar');
    if (sidebar) {
        sidebar.innerHTML = `
            <li onclick="filterByCategory('all')" class="category-item cursor-pointer text-xs font-semibold hover:text-ocean-600 transition-colors uppercase tracking-widest text-ocean-600 border-l-2 border-ocean-600 pl-4">Tất cả</li>
            ${categories.map(cat => `
                <li onclick="filterByCategory('${cat.name}')" class="category-item cursor-pointer text-xs font-medium text-ocean-900/40 hover:text-ocean-600 transition-all uppercase tracking-widest pl-4">${cat.name}</li>
            `).join('')}
        `;
    }

    // Update Nav Dropdown
    const navDropdown = document.getElementById('navCategoryDropdown');
    if (navDropdown) {
        navDropdown.innerHTML = `
            <button onclick="toggleView('shop'); filterByCategory('all')" class="w-full px-6 py-3 text-left text-[10px] font-bold uppercase tracking-widest text-ocean-900 hover:bg-ocean-50 transition-colors">
                Tất cả sản phẩm
            </button>
            <div class="h-px bg-sage-50 mx-4 my-1"></div>
            ${categories.map(cat => `
                <button onclick="toggleView('shop'); filterByCategory('${cat.name}')" class="w-full px-6 py-3 text-left text-[10px] font-bold uppercase tracking-widest text-ocean-900 hover:bg-ocean-50 transition-colors">
                    ${cat.name}
                </button>
            `).join('')}
        `;
    }

    // Update Mobile Category List
    const mobileList = document.getElementById('mobileCategoryList');
    if (mobileList) {
        mobileList.innerHTML = `
            <button onclick="toggleView('shop'); filterByCategory('all'); toggleMobileMenu()" class="text-xs font-bold text-ocean-900 uppercase tracking-widest p-2 hover:bg-sage-50 rounded-xl transition-colors">
                Tất cả
            </button>
            ${categories.map(cat => `
                <button onclick="toggleView('shop'); filterByCategory('${cat.name}'); toggleMobileMenu()" class="text-xs font-medium text-ocean-900/60 uppercase tracking-widest p-2 hover:bg-sage-50 rounded-xl transition-colors">
                    ${cat.name}
                </button>
            `).join('')}
        `;
    }

    // Update Product Modal Select
    const select = document.getElementById('prodCategory');
    if (select) {
        select.innerHTML = categories.map(cat => `<option value="${cat.name}">${cat.name}</option>`).join('');
    }
}

// Modal handling
function openLoginModal(mode) {
    loginTarget = mode;
    authMode = 'login';
    const modal = document.getElementById('loginModal');
    const title = document.getElementById('modalTitle');
    const emailInput = document.getElementById('emailInput');
    const registerFields = document.getElementById('registerFields');
    const toggleBtn = document.getElementById('toggleAuthBtn').parentElement;

    if (modal) modal.classList.replace('hidden', 'flex');
    if (registerFields) registerFields.classList.add('hidden');

    if (mode === 'admin') {
        if (title) title.innerText = 'Quản trị hệ thống';
        if (emailInput) {
            emailInput.value = 'admin';
            emailInput.disabled = true;
        }
        if (toggleBtn) toggleBtn.classList.add('hidden');
    } else {
        if (title) title.innerText = 'Chào mừng trở lại';
        if (emailInput) {
            emailInput.value = '';
            emailInput.disabled = false;
        }
        if (toggleBtn) toggleBtn.classList.remove('hidden');
    }
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.replace('flex', 'hidden');
}

// Quản lý sản phẩm (Admin CRUD)
function renderAdminProducts() {
    const list = document.getElementById('adminProductList');
    if (!list) return;
    
    list.innerHTML = products.map(p => `
        <tr class="group hover:bg-sage-50/50 transition-colors">
            <td class="px-8 py-4">
                <div class="flex items-center gap-4">
                    <img src="${p.image}" class="w-10 h-10 object-cover rounded-lg shadow-sm" />
                    <div>
                        <p class="text-sm font-bold text-ocean-900">${p.name}</p>
                        <p class="text-[10px] text-ocean-900/40">${p.id}</p>
                    </div>
                </div>
            </td>
            <td class="px-6 py-4">
                <span class="text-[9px] font-bold uppercase tracking-widest bg-sage-100 px-3 py-1 rounded-full text-sage-600">${p.category}</span>
            </td>
            <td class="px-6 py-4">
                <p class="text-sm font-bold text-ocean-600">${p.price.toLocaleString('vi-VN')}đ</p>
            </td>
            <td class="px-8 py-4 text-right">
                <div class="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onclick="editProduct('${p.id}')" class="w-8 h-8 rounded-full bg-white border border-sage-200 text-ocean-600 flex items-center justify-center hover:bg-ocean-600 hover:text-white transition-all shadow-sm">
                        <i data-lucide="edit-3" class="w-3.5 h-3.5"></i>
                    </button>
                    <button onclick="deleteProduct('${p.id}')" class="w-8 h-8 rounded-full bg-white border border-sage-200 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all shadow-sm">
                        <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
    lucide.createIcons();
}

function openProductModal(id = null) {
    const modal = document.getElementById('productModal');
    const title = document.getElementById('productModalTitle');
    const form = document.getElementById('productForm');
    
    if (form) form.reset();
    const editIdInput = document.getElementById('editProductId');
    if (editIdInput) editIdInput.value = id || '';
    
    if (id) {
        if (title) title.innerText = 'Chỉnh sửa sản phẩm';
        const p = products.find(prod => prod.id === id);
        if (p) {
            document.getElementById('prodName').value = p.name;
            document.getElementById('prodPrice').value = p.price;
            document.getElementById('prodCategory').value = p.category;
            document.getElementById('prodImage').value = p.image;
            document.getElementById('prodDesc').value = p.description || '';
        }
    } else {
        if (title) title.innerText = 'Thêm sản phẩm mới';
    }
    
    if (modal) modal.classList.replace('hidden', 'flex');
}

const productFormEl = document.getElementById('productForm');
if (productFormEl) {
    productFormEl.onsubmit = async function(e) {
        e.preventDefault();
        const id = document.getElementById('editProductId').value;
        const name = document.getElementById('prodName').value;
        const price = Number(document.getElementById('prodPrice').value);
        const category = document.getElementById('prodCategory').value;
        const urlImage = document.getElementById('prodImage').value;
        const fileInput = document.getElementById('prodFile');
        const description = document.getElementById('prodDesc').value;

        let image = urlImage || 'https://images.unsplash.com/photo-1590736961644-04276900a246?auto=format&fit=crop&q=80&w=800';

        // Xử lý file local nếu có
        if (fileInput.files && fileInput.files[0]) {
            image = await new Promise((resolve) => {
                const reader = new FileReader();
                reader.onload = (e) => resolve(e.target.result);
                reader.readAsDataURL(fileInput.files[0]);
            });
        }

        if (id) {
            // Update
            const index = products.findIndex(p => p.id === id);
            if (index !== -1) {
                products[index] = { ...products[index], name, price, category, image, description };
                showToast('Đã cập nhật sản phẩm', 'success');
            }
        } else {
            // Create
            const newProd = { id: Date.now().toString(), name, price, category, image, description };
            products.unshift(newProd);
            showToast('Đã thêm sản phẩm mới', 'success');
        }

        localStorage.setItem('longan_products', JSON.stringify(products));
        renderAdminProducts();
        closeModal('productModal');
        // Reset file input label UI (since it's a static part of HTML)
    };
}

function deleteProduct(id) {
    if (confirm('Bạn có chắc muốn xóa sản phẩm này không?')) {
        products = products.filter(p => p.id !== id);
        localStorage.setItem('longan_products', JSON.stringify(products));
        renderAdminProducts();
        showToast('Đã xóa sản phẩm', 'info');
    }
}

function editProduct(id) {
    openProductModal(id);
}

// Xuất file Excel (CSV công thức)
function exportToExcel() {
    if (products.length === 0) {
        showToast('Không có dữ liệu để xuất', 'error');
        return;
    }
    
    // Thêm BOM để Excel hiển thị đúng tiếng Việt (UTF-8)
    let csvContent = "\uFEFF"; 
    csvContent += "ID,Tên sản phẩm,Giá,Danh mục,Mô tả\n";
    
    products.forEach(p => {
        const row = [
            p.id,
            `"${p.name}"`,
            p.price,
            `"${p.category}"`,
            `"${(p.description || '').replace(/"/g, '""')}"`
        ].join(",");
        csvContent += row + "\n";
    });
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `Danh-sach-san-pham-${new Date().getTime()}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showToast('Đã xuất file dữ liệu thành công', 'success');
}

// Render Products
function renderProducts(items = products) {
    productGrid.innerHTML = '';
    items.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card bg-white p-4 rounded-[32px] shadow-sm hover:shadow-xl transition-all border border-sage-100 group';
        card.innerHTML = `
            <div onclick="showProductDetail('${product.id}')" class="aspect-square bg-sage-50 rounded-[24px] mb-4 overflow-hidden relative cursor-pointer">
                <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                <div class="absolute inset-0 bg-ocean-900/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span class="bg-white/90 px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest text-ocean-600 scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300">Xem chi tiết</span>
                </div>
            </div>
            <h4 onclick="showProductDetail('${product.id}')" class="text-sm font-bold mb-1 text-ocean-900 cursor-pointer hover:text-ocean-600 transition-colors">${product.name}</h4>
            <p class="text-[11px] text-ocean-900/40 mb-4 italic font-light">${product.category}</p>
            <div class="bg-highlight/30 p-2 rounded-2xl flex justify-between items-center border border-sage-50">
                <span class="text-ocean-600 font-bold text-sm tracking-tight">${product.price.toLocaleString('vi-VN')}đ</span>
                <button onclick="addToCart('${product.id}')" class="w-8 h-8 rounded-full bg-ocean-600 text-white flex items-center justify-center shadow-lg shadow-ocean-600/20 hover:bg-sage-400 transition-all active:scale-90">
                    <i data-lucide="plus" class="w-4 h-4"></i>
                </button>
            </div>
        `;
        productGrid.appendChild(card);
    });
    lucide.createIcons();
}

function showProductDetail(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    toggleView('productDetail');
    const container = document.getElementById('productDetailContent');
    const reviewsContainer = document.getElementById('productReviews');

    container.innerHTML = `
        <div class="relative rounded-[40px] overflow-hidden bg-sage-50 aspect-square border border-sage-100 shadow-xl">
            <img src="${product.image}" class="w-full h-full object-cover" />
            <div class="absolute top-6 left-6">
                <span class="bg-white/90 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest text-ocean-600 shadow-sm border border-sage-100">Hot Item</span>
            </div>
        </div>
        <div class="space-y-10">
            <div>
                <span class="text-[10px] font-bold uppercase tracking-[0.2em] text-ocean-600 mb-3 block">${product.category}</span>
                <h2 class="text-5xl font-serif text-ocean-900 leading-tight mb-4">${product.name}</h2>
                <div class="flex items-center gap-6">
                    <span class="text-3xl font-bold text-ocean-600">${product.price.toLocaleString('vi-VN')}đ</span>
                    <div class="flex items-center gap-1 text-yellow-400">
                        <i data-lucide="star" class="w-4 h-4 fill-current"></i>
                        <i data-lucide="star" class="w-4 h-4 fill-current"></i>
                        <i data-lucide="star" class="w-4 h-4 fill-current"></i>
                        <i data-lucide="star" class="w-4 h-4 fill-current"></i>
                        <i data-lucide="star" class="w-4 h-4 fill-current"></i>
                        <span class="text-ocean-900/40 text-[10px] font-bold uppercase ml-2 tracking-widest">12 reviews</span>
                    </div>
                </div>
            </div>

            <div class="prose prose-ocean max-w-none">
                <p class="text-ocean-900/60 leading-relaxed text-sm italic">
                    ${product.description || 'Sản phẩm decor cao cấp với thiết kế tinh xảo, mang lại vẻ đẹp sang trọng và ấm cúng cho không gian sống của bạn. Được chế tác từ những chất liệu chọn lọc, đảm bảo độ bền và tính thẩm mỹ cao. Mỗi sản phẩm được hoàn thiện thủ công với sự tỉ mỉ trong từng đường nét.'}
                </p>
            </div>

            <div class="grid grid-cols-3 gap-4 py-8 border-y border-sage-100">
                <div class="text-center">
                    <i data-lucide="truck" class="w-5 h-5 text-ocean-600 mx-auto mb-2"></i>
                    <p class="text-[9px] font-bold uppercase tracking-widest text-ocean-900/40">Free Ship</p>
                </div>
                 <div class="text-center">
                    <i data-lucide="shield-check" class="w-5 h-5 text-ocean-600 mx-auto mb-2"></i>
                    <p class="text-[9px] font-bold uppercase tracking-widest text-ocean-900/40">Bảo hành 12th</p>
                </div>
                 <div class="text-center">
                    <i data-lucide="rotate-ccw" class="w-5 h-5 text-ocean-600 mx-auto mb-2"></i>
                    <p class="text-[9px] font-bold uppercase tracking-widest text-ocean-900/40">Đổi trả 7 ngày</p>
                </div>
            </div>

            <div class="flex gap-4 pt-4">
                <button onclick="addToCart('${product.id}')" class="flex-1 bg-ocean-600 text-white py-5 rounded-[24px] font-bold uppercase tracking-widest text-xs shadow-xl shadow-ocean-600/30 hover:bg-ocean-500 active:scale-95 transition-all flex items-center justify-center gap-3">
                    <i data-lucide="shopping-cart" class="w-4 h-4"></i> Thêm vào giỏ hàng
                </button>
                <button class="w-16 h-16 rounded-[24px] border border-sage-200 flex items-center justify-center text-ocean-600 hover:bg-ocean-50 transition-colors group">
                    <i data-lucide="heart" class="w-6 h-6 group-hover:scale-110 transition-transform"></i>
                </button>
            </div>
        </div>
    `;

    // Mock reviews
    const mockReviews = [
        { name: 'Hoàng Anh', date: '2 ngày trước', content: 'Sản phẩm rất đẹp, đóng gói cẩn thận. Rất đáng tiền!', rating: 5, avatar: 'HA' },
        { name: 'Minh Thúy', date: '1 tuần trước', content: 'Chất lượng tuyệt vời, thiết kế rất sang trọng. Tone màu nhẹ nhàng phù hợp phòng ngủ.', rating: 4, avatar: 'MT' },
        { name: 'Quốc Bảo', date: 'Tháng trước', content: 'Hàng giống hệt mô tả, giao hàng nhanh. Sẽ ủng hộ shop nhiều hơn.', rating: 5, avatar: 'QB' }
    ];

    reviewsContainer.innerHTML = mockReviews.map(rev => `
        <div class="bg-white p-8 rounded-[40px] border border-sage-100 shadow-sm hover:shadow-md transition-shadow">
            <div class="flex items-center gap-3 mb-6">
                <div class="w-8 h-8 rounded-full bg-ocean-100 flex items-center justify-center text-[10px] font-bold text-ocean-900/40">
                    ${rev.avatar}
                </div>
                <div>
                    <span class="text-[10px] font-bold uppercase tracking-widest text-ocean-600 block">${rev.name}</span>
                    <span class="text-[8px] text-ocean-900/30 italic">${rev.date}</span>
                </div>
            </div>
            <div class="flex gap-1 text-yellow-400 mb-4 scale-75 origin-left">
                ${Array(rev.rating).fill('<i data-lucide="star" class="w-4 h-4 fill-current"></i>').join('')}
            </div>
            <p class="text-sm font-medium text-ocean-900 leading-relaxed italic">"${rev.content}"</p>
        </div>
    `).join('');

    lucide.createIcons();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (product) {
        cart.push(product);
        localStorage.setItem('longan_cart', JSON.stringify(cart));
        updateCartUI();
        showToast(`Đã thêm ${product.name} vào giỏ hàng`, 'success');
    }
}

function updateCartUI() {
    if (cart.length > 0) {
        cartCount.classList.remove('hidden');
        cartCount.innerText = cart.length;
    } else {
        cartCount.classList.add('hidden');
    }
    renderCartItems();
}

function renderCartItems() {
    const container = document.getElementById('cartItems');
    const totalEl = document.getElementById('cartTotal');
    if (!container || !totalEl) return;

    if (cart.length === 0) {
        container.innerHTML = '<p class="text-center text-ocean-900/40 italic py-10">Giỏ hàng đang trống</p>';
        totalEl.innerText = '0đ';
        return;
    }

    let total = 0;
    container.innerHTML = cart.map((item, index) => {
        total += item.price;
        return `
            <div class="flex items-center gap-4 bg-sage-50/50 p-4 rounded-2xl border border-sage-100">
                <img src="${item.image}" class="w-16 h-16 object-cover rounded-xl shadow-sm" />
                <div class="flex-1">
                    <h4 class="text-xs font-bold text-ocean-900">${item.name}</h4>
                    <p class="text-[10px] text-ocean-600 font-bold mt-1">${item.price.toLocaleString('vi-VN')}đ</p>
                </div>
                <button onclick="removeFromCart(${index})" class="p-2 hover:bg-red-50 text-ocean-900/20 hover:text-red-500 rounded-full transition-colors">
                    <i data-lucide="trash-2" class="w-4 h-4"></i>
                </button>
            </div>
        `;
    }).join('');
    
    totalEl.innerText = total.toLocaleString('vi-VN') + 'đ';
    lucide.createIcons();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('longan_cart', JSON.stringify(cart));
    updateCartUI();
    showToast('Đã xóa sản phẩm khỏi giỏ hàng', 'info');
}

function toggleCart() {
    const drawer = document.getElementById('cartDrawer');
    if (drawer) {
        drawer.classList.toggle('translate-x-full');
    }
}

function checkout() {
    if (cart.length === 0) {
        showToast('Giỏ hàng trống!', 'info');
        return;
    }
    
    // Luôn yêu cầu thông tin để giao hàng
    const checkoutTotalEl = document.getElementById('checkoutTotal');
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    if (checkoutTotalEl) checkoutTotalEl.innerText = total.toLocaleString('vi-VN') + 'đ';
    
    // Tự động điền thông tin nếu đã đăng nhập
    if (currentUser) {
        document.getElementById('shipName').value = currentUser.name;
    }

    const modal = document.getElementById('checkoutModal');
    if (modal) modal.classList.replace('hidden', 'flex');
}

const checkoutFormEl = document.getElementById('checkoutForm');
if (checkoutFormEl) {
    checkoutFormEl.onsubmit = function(e) {
        e.preventDefault();
        const name = document.getElementById('shipName').value;
        const bank = document.querySelector('input[name="bank"]:checked').value;
        
        showToast('Đang kết nối hệ thống ngân hàng...', 'info');
        
        setTimeout(() => {
            showToast(`Thanh toán qua ${bank} thành công!`, 'success');
            showToast(`Đơn hàng của ${name} đang được chuẩn bị.`, 'success');
            
            // Lưu đơn hàng vào lịch sử (nếu là member)
            if (currentUser && currentUser.role !== 'admin') {
                const total = cart.reduce((sum, item) => sum + item.price, 0);
                const newOrder = {
                    id: 'ORD' + Date.now().toString().slice(-6),
                    userEmail: currentUser.email,
                    items: [...cart],
                    total: total,
                    date: Date.now(),
                    bank: bank,
                    shipping: {
                        name: name,
                        phone: document.getElementById('shipPhone').value,
                        address: document.getElementById('shipAddress').value
                    }
                };
                orders.push(newOrder);
                localStorage.setItem('longan_orders', JSON.stringify(orders));
            }

            // Xóa giỏ hàng
            cart = [];
            localStorage.setItem('longan_cart', JSON.stringify(cart));
            updateCartUI();
            
            closeModal('checkoutModal');
            toggleCart(); // Đóng drawer giỏ hàng
        }, 2000);
    };
}

const contactFormEl = document.getElementById('contactForm');
if (contactFormEl) {
    contactFormEl.onsubmit = function(e) {
        e.preventDefault();
        const name = document.getElementById('contactName').value;
        const email = document.getElementById('contactEmail').value;
        const message = document.getElementById('contactMessage').value;

        showToast(`Đang gửi ý kiến của ${name}...`, 'info');
        
        setTimeout(() => {
            const newContact = {
                id: 'CON' + Date.now().toString().slice(-6),
                name,
                email,
                message,
                date: Date.now()
            };
            contacts.push(newContact);
            localStorage.setItem('longan_contacts', JSON.stringify(contacts));

            showToast('Cảm ơn bạn! Thông tin đã được gửi đến ban quản trị.', 'success');
            contactFormEl.reset();
            // Quay về shop sau khi gửi thành công 
            setTimeout(() => toggleView('shop'), 1500);
        }, 1500);
    };
}

// Toast notifications
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `p-4 px-6 bg-white rounded-full shadow-2xl border border-sage-100 flex items-center gap-3 animate-bounce-in pointer-events-auto transition-all`;
    const colorClass = type === 'success' ? 'bg-green-500' : (type === 'error' ? 'bg-red-500' : 'bg-ocean-600');
    toast.innerHTML = `
        <div class="w-2 h-2 rounded-full ${colorClass}"></div>
        <span class="text-[10px] font-bold uppercase tracking-widest text-ocean-900">${message}</span>
    `;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-20px)';
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

// Phân loại sản phẩm
function filterByCategory(category) {
    if (category === 'all') {
        renderProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        renderProducts(filtered);
    }
    
    // Close mobile menu if open
    const menu = document.getElementById('mobileMenu');
    if (menu && !menu.classList.contains('hidden')) {
        toggleMobileMenu();
    }
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    if (menu) {
        if (menu.classList.contains('hidden')) {
            menu.classList.remove('hidden');
            menu.classList.add('flex');
            setTimeout(() => {
                menu.classList.remove('-translate-y-full');
                menu.classList.add('translate-y-0');
            }, 10);
        } else {
            menu.classList.remove('translate-y-0');
            menu.classList.add('-translate-y-full');
            setTimeout(() => {
                menu.classList.add('hidden');
                menu.classList.remove('flex');
            }, 300); // Duration match for smooth exit
        }
    }
}

// Initial Call
document.addEventListener('DOMContentLoaded', () => {
    updateDynamicCategorySelectors();
    renderProducts();
    updateCartUI();
    updateAuthUI();
    lucide.createIcons();
});
