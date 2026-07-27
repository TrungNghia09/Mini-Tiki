// ==========================================
// 1. DỮ LIỆU BANNER HERO & SẢN PHẨM (MOCK DATA)
// ==========================================
const heroBanners = [
  {
    id: 1,
    title: "Sale To Lương Về",
    image: "https://salt.tikicdn.com/cache/w750/ts/tikimsp/40/96/82/ae9c7d9028051752b4f170ee0793ce8f.png.webp",
    alt: "Ngày 25 - Sale To Lương Về"
  },
  {
    id: 2,
    title: "Quyền Lợi Độc Quyền Tiki VIP",
    image: "https://salt.tikicdn.com/cache/w1240/ts/brickv2og/05/03/6e/c9ac2822ea8b9909f9b876792dd9df51.png.webp",
    alt: "Thăng Hạng Tiki VIP"
  },
  {
    id: 3,
    title: "Thiết Bị Công Nghệ",
    image: "https://salt.tikicdn.com/cache/w1240/ts/brickv2og/93/6f/4e/ef2a8d2da77d8b2f5e7d42fb4b5a84c8.png.webp",
    alt: "Nâng Tầm Công Nghệ - Nâng Cấp Hiệu Suất"
  },
  {
    id: 4,
    title: "Sách Hay Mỗi Ngày",
    image: "https://salt.tikicdn.com/cache/w1240/ts/brickv2og/6a/15/8f/c06100471007d40475d7c0cf0e4e9f47.jpg.webp",
    alt: "Sách Hay Mỗi Ngày"
  },
  {
    id: 5,
    title: "Cùng Mẹ Chăm Bé",
    image: "https://salt.tikicdn.com/cache/w1240/ts/brickv2og/86/e4/d8/57d163540148fb00413953bd5f22392c.jpg.webp",
    alt: "Cùng Mẹ Chăm Bé"
  }
];

const products = [
  {
    id: 1,
    name: "Điện thoại Apple iPhone 15 Pro Max 256GB - Hàng Chính Hãng",
    price: 29590000,
    category: "tech",
    rating: 5,
    description: "Khung titan đẳng cấp, chip A17 Pro mạnh mẽ vượt trội, hệ thống camera chuyên nghiệp 48MP với zoom quang học 5x.",
    image: "https://salt.tikicdn.com/cache/750x750/ts/product/2e/c1/fe/c854257c0df9db15e96b2e3ddc88f59a.jpg.webp"
  },
  {
    id: 2,
    name: "Sách Đắc Nhân Tâm (Khổ Nhỏ) - NXB Tổng Hợp TPHCM",
    price: 76000,
    category: "books",
    rating: 5,
    description: "Đắc Nhân Tâm của Dale Carnegie là cuốn sách đưa ra các lời khuyên về cách ứng xử, ứng biến và giao tiếp trong cuộc sống.",
    image: "https://salt.tikicdn.com/cache/750x750/ts/product/db/09/a5/4892e37b77ddf3b9883e489a2151e7bf.jpg.webp"
  },
  {
    id: 3,
    name: "Áo Thun Nam Co Giãn Cổ Tròn Phong Cách Hàn Quốc",
    price: 129000,
    category: "fashion",
    rating: 4,
    description: "Chất liệu cotton cao cấp co giãn 4 chiều, thấm hút mồ hôi cực tốt, kiểu dáng trẻ trung thanh lịch.",
    image: "https://salt.tikicdn.com/cache/750x750/ts/product/7a/f1/0e/7ce9f20fee2f88d5afd8ac50328c0cae.jpg.webp"
  },
  {
    id: 4,
    name: "Tai nghe Bluetooth Chống Ồn Wireless TWS",
    price: 450000,
    category: "tech",
    rating: 4,
    description: "Âm thanh vòm chất lượng cao, dung lượng pin lên tới 24h kèm hộp sạc, chống nước IPX5.",
    image: "https://salt.tikicdn.com/cache/750x750/ts/product/8f/f1/58/b90693783157eb080792fe465c991011.png.webp"
  },
  {
    id: 5,
    name: "Sách Mắt Biếc - Nguyễn Nhật Ánh",
    price: 110000,
    category: "books", 
    rating: 5,
    description: "Câu chuyện tình yêu đầy cảm xúc của tuổi trẻ, được chuyển thể thành bộ phim nổi tiếng cùng tên.",
    image: "https://salt.tikicdn.com/cache/750x750/ts/product/e2/77/44/170fa32d7932b634a357b4585333582b.jpg.webp"
  },
  {
    id: 6,
    name: "Sách Tuổi Trẻ Đáng Giá Bao Nhiêu - Rosie Nguyễn",
    price: 88000,
    category: "books",
    rating: 5,
    description: "Cuốn sách truyền cảm hứng sống, học hỏi và trải nghiệm cho người trẻ Việt Nam.",
    image: "https://salt.tikicdn.com/cache/750x750/ts/product/56/ce/23/64b2eaa5b859d8ba1412f1b350c3e128.jpg.webp"
  },
  {
    id: 7,
    name: "Giày Thể Thao Nam Chạy Bộ Bitis Hunter Street",
    price: 699000,
    category: "fashion",
    rating: 4,
    description: "Đế LiteFlex siêu nhẹ, độ đàn hồi cao, thiết kế đậm chất đường phố hiện đại.",
    image: "https://salt.tikicdn.com/cache/750x750/ts/product/88/93/22/a2854733550715635d4b280f49c25b6c.jpg.webp"
  },
  {
    id: 8,
    name: "Laptop Dell Inspiron 15 3000 i5 1135G7",
    price: 21990000,
    category: "tech",
    rating: 4,
    description: "Màn hình 15.6 inch FHD sắc nét, chip Intel Core i5 thế hệ 11 xử lý công việc mượt mà.",
    image: "https://salt.tikicdn.com/cache/750x750/ts/product/77/df/b1/953cd2ca3bb2c6c4837103f8b3874494.jpg.webp"
  },
  {
    id: 9,
    name: "Bộ Quần áo Xếp Ly",
    price: 185000,
    category: "fashion",
    rating: 3,
    description: "Bộ thời trang xếp ly chất liệu lụa voan thoáng mát, thích hợp mặc nhà hoặc dạo phố.",
    image: "https://salt.tikicdn.com/cache/750x750/ts/product/52/20/e1/2e78215f22ffccc761f7e077a99e00b7.jpg.webp"
  },
  {
    id: 10,
    name: "Đồ chơi thông minh cho bé - Bộ xếp hình 3D",
    price: 195000,
    category: "mom-baby",
    rating: 5,
    description: "Kích thích tư duy sáng tạo và khả năng logic cho bé từ 3 tuổi trở lên.",
    image: "https://salt.tikicdn.com/cache/750x750/ts/product/05/a8/66/19aff706656d15ae287a6eaf183e713a.jpg.webp"
  },
  {
    id: 11,
    name: "Đồ chơi an toàn cho bé - Bộ lắp ráp bằng gỗ",
    price: 88000,
    category: "mom-baby",
    rating: 4,
    description: "Gỗ tự nhiên bo tròn góc cạnh, phủ sơn gốc nước an toàn tuyệt đối cho trẻ nhỏ.",
    image: "https://salt.tikicdn.com/cache/750x750/ts/product/66/73/4c/7d737b6b591f110de5c72f9d708b7586.jpg.webp"
  },
  {
    id: 12,
    name: "Đồ chơi thông minh cho bé - Bộ xếp hình từ tính",
    price: 195000,
    category: "mom-baby",
    rating: 4,
    description: "Lực hút nam châm chắc chắn, nhiều màu sắc sinh động thu hút sự chú ý của bé.",
    image: "https://salt.tikicdn.com/cache/750x750/ts/product/5c/fc/94/cdf77d0266035d8d9b358656e37bb649.jpg.webp"
  },
  {
    id: 13,
    name: "Đồ chơi an toàn cho bé - Bộ lắp ráp bằng nhựa",
    price: 88000,
    category: "mom-baby",
    rating: 3,
    description: "Nhựa ABS nguyên sinh không độc hại, độ bền cao, không sắc nhọn.",
    image: "https://salt.tikicdn.com/cache/750x750/ts/product/f4/f3/36/37f34b452f73ea2bf3e6f606375f8b62.jpg.webp"
  },
  {
    id: 14,
    name: "Bếp điện tử Elmich ICE 3879 - Hàng Chính Hãng",
    price: 1096000,
    category: "appliance",
    rating: 4,
    description: "Bếp điện tử Elmich ICE 3879 - Hàng Chính Hãng",
    image: "https://salt.tikicdn.com/cache/750x750/ts/product/95/53/9c/e8b28e2ba270ef2278ff065972d12916.jpg.webp"
  },
  {
    id: 15,
    name: "Nồi chiên không dầu Lock&Lock EJF351BLK - Hàng Chính Hãng",
    price: 2086000,
    category: "appliance",
    rating: 5,
    description: "Nồi chiên không dầu Lock&Lock EJF351BLK - Hàng Chính Hãng",
    image: "https://salt.tikicdn.com/cache/750x750/ts/product/f6/1a/e5/a74a03ec03cce80bfceb6be69af2820d.jpg.webp"
  },
  {
    id: 16,
    name: "Máy xay sinh tố Philips HR2041 - Hàng Chính Hãng",
    price: 1299000,
    category: "appliance",
    rating: 4,
    description: "Máy xay sinh tố Philips HR2041 - Hàng Chính Hãng",
    image: "https://salt.tikicdn.com/cache/750x750/ts/product/f1/7b/a5/aaed48860a50440959516426f3a1ac40.jpg.webp"
  }
];

// Quản lý trạng thái
let cart = [];
let currentCategory = 'all';
let productGrid, searchInput, cartBadge, categoryButtons;

// ==========================================
// 2. KHỞI TẠO DOM VÀ HÀM PHỤ TRỢ
// ==========================================
function initElements() {
  productGrid = document.getElementById('product-grid');
  searchInput = document.getElementById('search-input');
  cartBadge = document.getElementById('cart-count');
  categoryButtons = document.querySelectorAll('.cat-btn');
}

function formatCurrency(amount) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
}

// Xử lý Render & Slide tự động cho Banner Hero (2 ảnh / slide)
function renderHeroBanners() {
  const track = document.getElementById('slider-track');
  const prevBtn = document.getElementById('prev-slide');
  const nextBtn = document.getElementById('next-slide');
  const dotsContainer = document.getElementById('slider-dots');

  if (!track) return;

  // Ghép 2 banner vào 1 slide
  let slidesHTML = '';
  for (let i = 0; i < heroBanners.length; i += 2) {
    const b1 = heroBanners[i];
    const b2 = heroBanners[i + 1];

    slidesHTML += `<div class="slide">`;
    slidesHTML += `
      <div class="banner-item ${!b2 ? 'full-banner' : ''}">
        <a href="#"><img src="${b1.image}" alt="${b1.alt}"></a>
      </div>
    `;
    if (b2) {
      slidesHTML += `
        <div class="banner-item">
          <a href="#"><img src="${b2.image}" alt="${b2.alt}"></a>
        </div>
      `;
    }
    slidesHTML += `</div>`;
  }
  track.innerHTML = slidesHTML;

  const slides = track.querySelectorAll('.slide');
  if (slides.length === 0) return;

  let currentIndex = 0;
  const totalSlides = slides.length;
  let autoSlideInterval;

  // Tạo chấm tròn điều hướng
  if (dotsContainer) {
    dotsContainer.innerHTML = '';
    slides.forEach((_, i) => {
      const dot = document.createElement('div');
      dot.classList.add('dot');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    });
  }

  function updateSlider() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    if (dotsContainer) {
      const dots = dotsContainer.querySelectorAll('.dot');
      dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentIndex);
      });
    }
  }

  function goToSlide(index) {
    currentIndex = index;
    updateSlider();
    resetAutoSlide();
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % totalSlides;
    updateSlider();
  }

  function prevSlide() {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    updateSlider();
  }

  function startAutoSlide() {
    autoSlideInterval = setInterval(nextSlide, 3500);
  }

  function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    startAutoSlide();
  }

  if (nextBtn) nextBtn.onclick = () => { nextSlide(); resetAutoSlide(); };
  if (prevBtn) prevBtn.onclick = () => { prevSlide(); resetAutoSlide(); };

  startAutoSlide();
}

// ==========================================
// 3. RENDER SẢN PHẨM RENDER DOM
// ==========================================
function renderProducts(items) {
  if (!productGrid) return;
  productGrid.innerHTML = '';

  if (!items || items.length === 0) {
    productGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #808089; padding: 20px;">Không tìm thấy sản phẩm phù hợp.</p>';
    return;
  }

  items.forEach(product => {
    const card = document.createElement('div');
    card.classList.add('product-card');

    const img = document.createElement('img');
    img.className = 'product-img';
    img.alt = product.name;
    img.loading = 'lazy';
    img.src = product.image;
    img.style.cursor = 'pointer';
    img.onerror = () => {
      img.src = 'https://via.placeholder.com/250x170?text=No+Image';
    };
    img.addEventListener('click', () => openProductDetail(product.id));

    const title = document.createElement('div');
    title.className = 'product-title';
    title.textContent = product.name;
    title.style.cursor = 'pointer';
    title.addEventListener('click', () => openProductDetail(product.id));

    const price = document.createElement('div');
    price.className = 'product-price';
    price.textContent = formatCurrency(product.price);

    const button = document.createElement('button');
    button.className = 'add-to-cart-btn';
    button.textContent = 'Thêm vào giỏ';
    button.addEventListener('click', (e) => {
      e.stopPropagation();
      addToCart(product.id);
    });

    card.appendChild(img);
    card.appendChild(title);
    card.appendChild(price);
    card.appendChild(button);
    productGrid.appendChild(card);
  });
}

// ==========================================
// 4. QUẢN LÝ GIỎ HÀNG & THANH TOÁN
// ==========================================
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCartBadge();
  showDebugMessage(`Đã thêm "${product.name}" vào giỏ!`);
}

function updateCartBadge() {
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  if (cartBadge) cartBadge.textContent = totalCount;
}

function setupCartModal() {
  const cartBtn = document.getElementById("cart-btn");
  const modal = document.getElementById("cart-modal");
  if (!cartBtn || !modal) return;

  const closeBtn = modal.querySelector(".close-modal") || document.getElementById("close-cart-modal");

  cartBtn.addEventListener("click", () => {
    renderCartItems();
    modal.style.display = "flex";
    modal.classList.add("active");
  });

  if (closeBtn) closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
    modal.classList.remove("active");
  });

  const checkoutBtn = document.getElementById("btn-checkout");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", processCheckout);
  }
}

function renderCartItems() {
  const container = document.getElementById("cart-items-container");
  const totalElem = document.getElementById("cart-total-price");

  if (!container || !totalElem) return;

  if (cart.length === 0) {
    container.innerHTML = "<p style='padding: 20px; text-align: center; color:#808089;'>Giỏ hàng đang trống!</p>";
    totalElem.innerText = "0 ₫";
    return;
  }

  let total = 0;
  container.innerHTML = cart.map((item, index) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;
    return `
      <div class="cart-item-row" style="display: flex; align-items: center; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #eee;">
        <div class="cart-item-info" style="display: flex; align-items: center; gap: 12px; flex: 1;">
          <img src="${item.image}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: contain; border: 1px solid #f2f2f2; border-radius: 4px; flex-shrink: 0;">
          <div style="flex: 1;">
            <div style="font-size: 12px; font-weight: 500; color: #27272a; line-height: 1.3; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">${item.name}</div>
            <div style="color: #ff424e; font-size: 13px; font-weight: 600; margin-top: 4px;">
              ${formatCurrency(item.price)}
            </div>
          </div>
        </div>
        
        <div style="display: flex; align-items: center; gap: 10px; margin-left: 10px;">
          <div class="cart-qty-controls" style="display: flex; align-items: center; gap: 4px;">
            <button class="qty-btn" onclick="updateCartItemQty(${index}, -1)" style="width: 24px; height: 24px; border: 1px solid #ddd; background: #f8f8f8; border-radius: 4px; cursor: pointer; font-weight: bold;">-</button>
            <span style="font-size: 12px; font-weight: 600; min-width: 18px; text-align: center;">${item.quantity}</span>
            <button class="qty-btn" onclick="updateCartItemQty(${index}, 1)" style="width: 24px; height: 24px; border: 1px solid #ddd; background: #f8f8f8; border-radius: 4px; cursor: pointer; font-weight: bold;">+</button>
          </div>
          <span class="btn-remove-item" onclick="removeCartItem(${index})" style="color: #808089; cursor: pointer; font-size: 14px; padding: 4px; line-height: 1;" title="Xóa">✕</span>
        </div>
      </div>
    `;
  }).join('');

  totalElem.innerText = formatCurrency(total);
}

function updateCartItemQty(index, change) {
  if (cart[index]) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
      cart.splice(index, 1);
    }
    updateCartBadge();
    renderCartItems();
  }
}

function removeCartItem(index) {
  cart.splice(index, 1);
  updateCartBadge();
  renderCartItems();
}

function processCheckout() {
  if (cart.length === 0) {
    alert("Giỏ hàng của bạn đang trống!");
    return;
  }
  
  const selectedPayment = document.querySelector('input[name="payment_method"]:checked');
  let payMethodText = "Thanh toán tiền mặt (COD)";
  if (selectedPayment) {
    if (selectedPayment.value === 'card') payMethodText = "Thẻ Quốc tế Visa, Master, JCB";
    if (selectedPayment.value === 'momo') payMethodText = "Ví MoMo";
  }

  alert(`Đặt hàng thành công!\nPhương thức thanh toán: ${payMethodText}\nCảm ơn bạn đã mua sắm tại Tiki.`);
  cart = [];
  updateCartBadge();
  const modal = document.getElementById("cart-modal");
  if (modal) {
    modal.style.display = "none";
    modal.classList.remove("active");
  }
}

// ==========================================
// 5. SEARCH & FILTER
// ==========================================
function bindSearch() {
  if (!searchInput) return;
  searchInput.addEventListener('input', applyFilters);
  
  const searchBtn = document.getElementById('search-btn');
  if (searchBtn) {
    searchBtn.addEventListener('click', applyFilters);
  }
}

function bindCategories() {
  if (!categoryButtons) return;
  categoryButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      categoryButtons.forEach(b => b.classList.remove('active'));
      const target = e.currentTarget || e.target;
      target.classList.add('active');
      currentCategory = target.getAttribute('data-cat') || 'all';
      applyFilters();
    });
  });
}

function setupExtraFilters() {
  const btnApplyPrice = document.getElementById('btn-apply-price');
  if (btnApplyPrice) {
    btnApplyPrice.addEventListener('click', applyFilters);
  }

  const ratingCheckboxes = document.querySelectorAll('input[name="rating"]');
  ratingCheckboxes.forEach(chk => chk.addEventListener('change', applyFilters));
}

function applyFilters() {
  const keyword = searchInput ? searchInput.value.toLowerCase().trim() : '';
  const minPrice = parseFloat(document.getElementById('price-min')?.value) || 0;
  const maxPrice = parseFloat(document.getElementById('price-max')?.value) || Infinity;

  const checkedRatings = Array.from(document.querySelectorAll('input[name="rating"]:checked')).map(cb => parseInt(cb.value));

  const cCat = (currentCategory || 'all').toString().toLowerCase().trim();

  const filtered = products.filter(product => {
    const pCat = (product.category || '').toString().toLowerCase().trim();

    let matchCategory = false;
    if (cCat === 'all' || cCat === '' || pCat === cCat) {
      matchCategory = true;
    } else if (['baby', 'toys', 'do-choi', 'me-be', 'mom-baby'].includes(cCat) && ['mom-baby', 'baby', 'toys'].includes(pCat)) {
      matchCategory = true;
    } else if (['appliance', 'appliances', 'gia-dung', 'home'].includes(cCat) && ['appliance', 'home'].includes(pCat)) {
      matchCategory = true;
    }

    const matchName = !keyword || product.name.toLowerCase().includes(keyword);
    const matchPrice = product.price >= minPrice && product.price <= maxPrice;
    const matchRating = checkedRatings.length === 0 || checkedRatings.some(r => (product.rating || 5) >= r);

    return matchCategory && matchName && matchPrice && matchRating;
  });

  renderProducts(filtered);
}

// ==========================================
// 6. MODAL ĐỊA CHỈ & DROPDOWN
// ==========================================
function setupAddressModal() {
  const locTrigger = document.getElementById("location-trigger");
  const modal = document.getElementById("location-modal");
  const btnLoginFromAddress = document.getElementById("btn-login-from-address");

  if (!locTrigger || !modal) return;

  const closeBtn = modal.querySelector(".close-modal") || document.getElementById("close-location-modal");

  locTrigger.addEventListener("click", () => {
    modal.style.display = "flex";
    modal.classList.add("active");
  });

  if (closeBtn) closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
    modal.classList.remove("active");
  });

  if (btnLoginFromAddress) {
    btnLoginFromAddress.addEventListener("click", () => {
      modal.style.display = "none";
      modal.classList.remove("active");
      
      const accountModal = document.getElementById("account-modal");
      if (accountModal) {
        accountModal.style.display = "flex";
        accountModal.classList.add("active");
      }
    });
  }

  setupAddressDropdowns();

  const saveBtn = document.getElementById("btn-save-location");
  if (saveBtn) {
    saveBtn.addEventListener("click", confirmAddress);
  }
}

function setupAddressDropdowns() {
  const provinceSelect = document.getElementById("select-city");
  const districtSelect = document.getElementById("select-district");
  const wardSelect = document.getElementById("select-ward");

  if (!provinceSelect || !districtSelect || !wardSelect) return;

  const mockDistricts = {
    "Đồng Nai": ["Thành phố Biên Hòa", "Huyện Long Thành", "Thành phố Long Khánh"],
    "Hồ Chí Minh": ["Quận 1", "Thành phố Thủ Đức", "Quận 7"],
    "Hà Nội": ["Quận Hoàn Kiếm", "Quận Cầu Giấy", "Quận Hai Bà Trưng"]
  };

  provinceSelect.addEventListener("change", (e) => {
    const val = e.target.value;
    districtSelect.innerHTML = '<option value="">Vui lòng chọn quận/huyện</option>';
    wardSelect.innerHTML = '<option value="">Vui lòng chọn phường/xã</option>';

    if (val && mockDistricts[val]) {
      mockDistricts[val].forEach(d => {
        districtSelect.innerHTML += `<option value="${d}">${d}</option>`;
      });
    }
  });

  districtSelect.addEventListener("change", (e) => {
    const val = e.target.value;
    wardSelect.innerHTML = '<option value="">Vui lòng chọn phường/xã</option>';

    if (val) {
      wardSelect.innerHTML += `
        <option value="Phường Long Bình">Phường Long Bình</option>
        <option value="Phường Bến Nghé">Phường Bến Nghé</option>
        <option value="Phường Dịch Vọng">Phường Dịch Vọng</option>
      `;
    }
  });
}

function confirmAddress() {
  const selectedAddrOption = document.querySelector('input[name="address-option"]:checked');
  const currentLocText = document.getElementById("current-location-text");

  if (selectedAddrOption && selectedAddrOption.value === "saved") {
    if (currentLocText) currentLocText.textContent = "Phường Long Bình, Thành phố Biên Hòa, Đồng Nai";
    alert("Đã chọn địa chỉ mặc định!");
  } else {
    const p = document.getElementById("select-city")?.value;
    const d = document.getElementById("select-district")?.value;
    const w = document.getElementById("select-ward")?.value;

    if (!p || !d || !w) {
      alert("Vui lòng chọn đầy đủ Tỉnh/Thành phố, Quận/Huyện và Phường/Xã!");
      return;
    }

    if (currentLocText) {
      currentLocText.textContent = `${w}, ${d}, ${p}`;
    }
    alert("Đã cập nhật địa chỉ giao hàng thành công!");
  }

  const modal = document.getElementById("location-modal");
  if (modal) {
    modal.style.display = "none";
    modal.classList.remove("active");
  }
}

// ==========================================
// 7. QUẢN LÝ MODAL TÀI KHOẢN & ĐĂNG NHẬP
// ==========================================
function setupAccountModal() {
  const accountModal = document.getElementById('account-modal');
  const accountBtn = document.getElementById('account-btn');
  const newsBtn = document.querySelector('.news-btn');

  const phoneView = document.getElementById('auth-view-phone');
  const emailView = document.getElementById('auth-view-email');

  const btnSwitchEmail = document.getElementById('btn-switch-email');
  const btnBackPhone = document.getElementById('btn-back-phone');

  const btnSubmitLogin = document.getElementById('btn-submit-login');
  const btnSubmitEmailLogin = document.getElementById('btn-submit-email-login');
  const togglePwdBtn = document.getElementById('toggle-pwd');
  const passwordInput = document.getElementById('password-input');

  function showAuthView(viewName) {
    if (viewName === 'email') {
      if (phoneView) phoneView.style.display = 'none';
      if (emailView) emailView.style.display = 'block';
    } else {
      if (phoneView) phoneView.style.display = 'block';
      if (emailView) emailView.style.display = 'none';
    }
  }

  const openModal = () => {
    if (accountModal) {
      accountModal.style.display = 'flex';
      accountModal.classList.add('active');
      showAuthView('phone');
    }
  };

  if (accountBtn) accountBtn.addEventListener('click', openModal);
  if (newsBtn) newsBtn.addEventListener('click', openModal);

  if (btnSwitchEmail) btnSwitchEmail.addEventListener('click', () => showAuthView('email'));
  if (btnBackPhone) btnBackPhone.addEventListener('click', () => showAuthView('phone'));

  if (togglePwdBtn && passwordInput) {
    togglePwdBtn.addEventListener('click', () => {
      const isPassword = passwordInput.type === 'password';
      passwordInput.type = isPassword ? 'text' : 'password';
      togglePwdBtn.textContent = isPassword ? 'Ẩn' : 'Hiện';
    });
  }

  function updateUserHeader(name) {
    const userDisplay = document.getElementById('user-display-name');
    if (userDisplay) {
      userDisplay.textContent = name.length > 10 ? name.substring(0, 10) + '...' : name;
    }
  }

  if (btnSubmitLogin) {
    btnSubmitLogin.addEventListener('click', () => {
      const phoneInput = document.getElementById('login-phone-input');
      const phoneVal = phoneInput ? phoneInput.value.trim() : '';
      if (!phoneVal) {
        alert('Vui lòng nhập số điện thoại!');
        return;
      }
      alert(`Đăng nhập thành công với SĐT: ${phoneVal}`);
      accountModal.style.display = 'none';
      accountModal.classList.remove('active');
      updateUserHeader(phoneVal);
    });
  }

  if (btnSubmitEmailLogin) {
    btnSubmitEmailLogin.addEventListener('click', () => {
      const emailInput = document.getElementById('email-input');
      const emailVal = emailInput ? emailInput.value.trim() : '';
      const pwdVal = passwordInput ? passwordInput.value.trim() : '';

      if (!emailVal || !pwdVal) {
        alert('Vui lòng điền đầy đủ Email và Mật khẩu!');
        return;
      }
      alert(`Đăng nhập thành công với Email: ${emailVal}`);
      accountModal.style.display = 'none';
      accountModal.classList.remove('active');
      updateUserHeader(emailVal);
    });
  }
}

// ==========================================
// 8. CHATBOT AI TRỢ LÝ TIKI
// ==========================================
function setupAIChat() {
  const aiBtn = document.getElementById('ai-chat-btn');
  const chatBox = document.getElementById('ai-chat-box');
  const closeBtn = document.getElementById('close-ai-chat');
  const sendBtn = document.getElementById('send-chat-btn');
  const chatInput = document.getElementById('chat-input');
  const messagesContainer = document.getElementById('chat-messages');

  if (!aiBtn || !chatBox) return;

  aiBtn.addEventListener('click', () => {
    chatBox.style.display = chatBox.style.display === 'flex' ? 'none' : 'flex';
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      chatBox.style.display = 'none';
    });
  }

  function getAIResponse(userText) {
    const text = userText.toLowerCase();

    if (text.includes('chào') || text.includes('hi') || text.includes('hello')) {
      return 'Chào bồ nè! Chúc bồ một ngày mua sắm vui vẻ nha. Bồ cần mình hỗ trợ tìm món gì không?';
    }
    if (text.includes('sách') || text.includes('truyện') || text.includes('đắc nhân tâm')) {
      return 'Tiki có vô vàn sách hay luôn nha! Đặc biệt cuốn "Đắc Nhân Tâm" và "Tuổi Trẻ Đáng Giá Bao Nhiêu" đang sale bùng nổ đó bồ!';
    }
    if (text.includes('điện thoại') || text.includes('iphone') || text.includes('laptop') || text.includes('công nghệ')) {
      return 'Đồ công nghệ bên Tiki chuẩn chính hãng 100% nha! iPhone 15 Pro Max và Laptop Dell đang có mã giảm giá ngon lắm đó!';
    }
    if (text.includes('áo') || text.includes('quần') || text.includes('giày') || text.includes('thời trang')) {
      return 'Bồ tìm đồ thời trang hả? Giày Bitis Hunter với các mẫu Áo thun Hàn Quốc đang hot trend lắm nè!';
    }
    if (text.includes('mã giảm giá') || text.includes('vouchers') || text.includes('km') || text.includes('khuyến mãi')) {
      return 'Hôm nay đang có Sale To Lương Về nè! Bồ nhập thêm coupon ở giỏ hàng để được giảm tới 50k freeship nha.';
    }
    if (text.includes('giao hàng') || text.includes('ship') || text.includes('bao lâu')) {
      return 'TikiNow giao siêu tốc trong 2h nội thành nha bồ! Các tỉnh khác nhận hàng chỉ từ 1-3 ngày thôi ạ.';
    }
    if (text.includes('cảm ơn') || text.includes('thanks') || text.includes('ok')) {
      return 'Không có gì nè! Cần gì bồ cứ ới mình bất cứ lúc nào nha <3';
    }

    return `Dạ mình đã ghi nhận thông tin "${userText}". Bồ có thể tham khảo danh mục sản phẩm phía trên hoặc để lại yêu cầu cụ thể hơn để AI hỗ trợ bồ tốt nhất nha!`;
  }

  function handleSend() {
    const text = chatInput.value.trim();
    if (!text) return;

    const userMsg = document.createElement('div');
    userMsg.className = 'msg user-msg';
    userMsg.style.cssText = 'background: #0b74e5; color: #fff; padding: 8px 12px; border-radius: 12px 12px 0 12px; max-width: 80%; align-self: flex-end; font-size: 13px; margin-bottom: 8px; word-break: break-word;';
    userMsg.textContent = text;
    messagesContainer.appendChild(userMsg);

    chatInput.value = '';
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    const typingMsg = document.createElement('div');
    typingMsg.className = 'msg bot-msg typing';
    typingMsg.style.cssText = 'background: #f0f2f5; color: #65676b; padding: 8px 12px; border-radius: 12px 12px 12px 0; max-width: 80%; align-self: flex-start; font-size: 12px; font-style: italic; margin-bottom: 8px;';
    typingMsg.textContent = 'Trợ lý AI đang suy nghĩ...';
    messagesContainer.appendChild(typingMsg);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    setTimeout(() => {
      typingMsg.remove();

      const botMsg = document.createElement('div');
      botMsg.className = 'msg bot-msg';
      botMsg.style.cssText = 'background: #f0f2f5; color: #1c1e21; padding: 8px 12px; border-radius: 12px 12px 12px 0; max-width: 80%; align-self: flex-start; font-size: 13px; margin-bottom: 8px; line-height: 1.4; word-break: break-word;';
      botMsg.textContent = getAIResponse(text);

      messagesContainer.appendChild(botMsg);
      messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 800);
  }

  if (sendBtn) sendBtn.addEventListener('click', handleSend);
  if (chatInput) {
    chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') handleSend();
    });
  }
}

// ==========================================
// 9. MODAL XEM CHI TIẾT SẢN PHẨM & PHỤ TRỢ
// ==========================================
function openProductDetail(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  const modal = document.getElementById('product-detail-modal');
  if (!modal) return;

  const imgElem = document.getElementById('pd-image');
  const titleElem = document.getElementById('pd-title');
  const priceElem = document.getElementById('pd-price');
  const descElem = document.getElementById('pd-desc');

  if (imgElem) imgElem.src = product.image;
  if (titleElem) titleElem.textContent = product.name;
  if (priceElem) priceElem.textContent = formatCurrency(product.price);
  if (descElem) descElem.textContent = product.description || 'Sản phẩm chính hãng chất lượng cao đến từ Tiki Trading.';

  const addToCartBtn = document.getElementById('pd-add-to-cart-btn');
  if (addToCartBtn) {
    addToCartBtn.onclick = () => {
      addToCart(product.id);
      modal.style.display = 'none';
      modal.classList.remove('active');
    };
  }

  modal.style.display = 'flex';
  modal.classList.add('active');
}

function setupQRHover() {
  const appBtn = document.querySelector(".floating-widgets .app-btn");
  if (!appBtn) return;

  appBtn.style.position = "relative";

  const qrTooltip = document.createElement("div");
  qrTooltip.className = "qr-popover";
  qrTooltip.style.cssText = `
    display: none;
    position: absolute;
    right: 80px;
    bottom: 0;
    width: 220px;
    background: #fff;
    padding: 12px;
    border-radius: 8px;
    box-shadow: 0 4px 16px rgba(0,0,0,0.15);
    z-index: 10000;
  `;

  qrTooltip.innerHTML = `
    <div style="color:#0b74e5; font-size:12px; font-weight:bold; margin-bottom:4px; text-align:left;">Giảm 20% tối đa 50K + Freeship 50K</div>
    <div style="font-size:11px; color:#555; margin-bottom:8px; text-align:left;">Áp dụng đơn đầu tiên trên TikiApp</div>
    <div style="display:flex; gap:10px; align-items:center;">
      <img src="https://api.qrserver.com/v1/create-qr-code/?size=90x90&data=https://tiki.vn" width="70" height="70" style="border: 1px solid #ddd; padding: 2px; border-radius: 4px;">
      <div style="display:flex; flex-direction:column; gap:4px; font-size:10px; color:#333;">
        <span style="background:#000; color:#fff; padding:2px 6px; border-radius:4px;">App Store</span>
        <span style="background:#000; color:#fff; padding:2px 6px; border-radius:4px;">Google Play</span>
      </div>
    </div>
  `;

  appBtn.appendChild(qrTooltip);

  appBtn.addEventListener("mouseenter", () => {
    qrTooltip.style.display = "block";
  });
  appBtn.addEventListener("mouseleave", () => {
    qrTooltip.style.display = "none";
  });
}

function showDebugMessage(message) {
  const debug = document.createElement('div');
  debug.style.position = 'fixed';
  debug.style.bottom = '16px';
  debug.style.right = '16px';
  debug.style.padding = '10px 14px';
  debug.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
  debug.style.color = '#fff';
  debug.style.fontSize = '13px';
  debug.style.borderRadius = '8px';
  debug.style.zIndex = '99999';
  debug.textContent = message;
  document.body.appendChild(debug);
  setTimeout(() => debug.remove(), 2500);
}

// ==========================================
// 10. QUẢN LÝ ĐÓNG MODAL CHUNG
// ==========================================
function setupGlobalModalClose() {
  const closeModals = document.querySelectorAll('.close-modal');
  closeModals.forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal-overlay');
      if (modal) {
        modal.style.display = 'none';
        modal.classList.remove('active');
      }
    });
  });

  // Đóng modal khi click ra lớp nền mờ bên ngoài
  window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) {
      e.target.style.display = 'none';
      e.target.classList.remove('active');
    }
  });
}

// ==========================================
// 11. TỰ ĐỘNG KHỞI CHẠY KHI LẠI TRANG
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  initElements();
  renderHeroBanners();
  renderProducts(products);
  bindSearch();
  bindCategories();
  setupExtraFilters();
  setupCartModal();
  setupAddressModal();
  setupAccountModal();
  setupAIChat();
  setupQRHover();
  setupGlobalModalClose();
});