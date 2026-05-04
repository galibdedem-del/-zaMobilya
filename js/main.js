function formatPrice(price) {
  return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(price);
}

function createProductCard(product) {
  let badgeHtml = '';
  let priceHtml = `<div class="product-price">${formatPrice(product.price)}</div>`;

  if (product.campaign) {
    if (product.oldPrice && product.oldPrice > product.price) {
      const discountPercent = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
      badgeHtml = `<div class="campaign-badge">%${discountPercent} İndirim</div>`;
      priceHtml = `
        <div style="display: flex; align-items: baseline;">
          <span class="old-price">${formatPrice(product.oldPrice)}</span>
          <div class="product-price">${formatPrice(product.price)}</div>
        </div>
      `;
    } else {
      badgeHtml = `<div class="campaign-badge">Kampanyalı</div>`;
    }
  }

  const conditionBadge = product.condition === "İkinci El" ? `<div class="condition-badge" style="background-color: #8e44ad;">İkinci El</div>` : '';

  return `
    <div class="product-card">
      ${badgeHtml}
      ${conditionBadge}
      <div class="product-img-container">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        ${product.brand ? `<span class="product-brand">${product.brand}</span>` : ''}
        <h3 class="product-title">${product.name}</h3>
        <p class="product-desc">${product.desc}</p>
        ${priceHtml}
      </div>
    </div>
  `;
}

function renderProducts(containerId, filterType = 'all') {
  const container = document.getElementById(containerId);
  if (!container) return;

  const products = getProducts();
  let filteredProducts = products;

  if (filterType === 'campaign') {
    filteredProducts = products.filter(p => p.campaign);
  } else if (filterType !== 'all') {
    filteredProducts = products.filter(p => p.category === filterType);
  }

  if (filteredProducts.length === 0) {
    container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-secondary);">Bu kategoride henüz ürün bulunmuyor.</p>';
    return;
  }

  container.innerHTML = filteredProducts.map(createProductCard).join('');
}

// Generate Category Filters for urunler.html
function renderCategoryFilters() {
  const filterBar = document.querySelector('.filter-bar');
  if (!filterBar) return;

  // We only replace innerHTML if we have the dynamic filter container
  // For safety, let's just make sure it exists and we're on the right page
  const categories = getCategories();
  
  // Start with default filters
  let html = `
    <button class="filter-btn active" onclick="filterProducts('all')">Tümü</button>
  `;
  
  categories.forEach(cat => {
    html += `<button class="filter-btn" onclick="filterProducts('${cat}')">${cat}</button>`;
  });
  
  html += `<button class="filter-btn" onclick="filterProducts('campaign')">🔥 Kampanyalı</button>`;
  filterBar.innerHTML = html;
}

// Generate Category Cards for index.html
function renderCategoryCards() {
  const categoriesContainer = document.getElementById('dynamic-categories');
  if (!categoriesContainer) return;

  const categories = getCategories();
  
  // Default images for some known categories
  const defaultImages = {
    "Kanepe": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "Oturma Odası Grupları": "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "Yatak": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "Masa": "https://images.unsplash.com/photo-1604578762246-41134e37f9cc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  };
  
  const fallbackImage = "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"; // General furniture

  categoriesContainer.innerHTML = categories.map(cat => {
    const imgUrl = defaultImages[cat] || fallbackImage;
    return `
      <div class="category-card" onclick="location.href='urunler.html?cat=${cat}'">
        <img src="${imgUrl}" alt="${cat}">
        <div class="category-overlay"><h3>${cat}</h3></div>
      </div>
    `;
  }).join('');
}


// Blog Logic
function renderBlogs() {
  const container = document.getElementById('blog-grid-container');
  if (!container) return;

  const blogs = getBlogs();
  if (blogs.length === 0) {
    container.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">Henüz makale eklenmemiş.</p>';
    return;
  }

  container.innerHTML = blogs.map(blog => `
    <div class="blog-card" onclick="openBlogModal(${blog.id})">
      <div class="blog-img-container">
        <img src="${blog.image}" alt="${blog.title}">
      </div>
      <div class="blog-info">
        <span class="blog-date">${blog.date}</span>
        <h3 class="blog-title">${blog.title}</h3>
        <p class="blog-excerpt">${blog.content}</p>
        <span style="color: var(--accent-color); font-weight: 500; font-size: 0.9rem; margin-top: auto; display: block;">Devamını Oku →</span>
      </div>
    </div>
  `).join('');
}

function openBlogModal(id) {
  const blogs = getBlogs();
  const blog = blogs.find(b => b.id === id);
  if (blog) {
    document.getElementById('modal-image').src = blog.image;
    document.getElementById('modal-title').textContent = blog.title;
    document.getElementById('modal-date').textContent = blog.date;
    document.getElementById('modal-text').textContent = blog.content;
    document.getElementById('blog-modal').classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  }
}

function closeBlogModal() {
  document.getElementById('blog-modal').classList.remove('active');
  document.body.style.overflow = 'auto';
}

// Reviews Logic
function renderReviews() {
  const container = document.getElementById('reviews-grid');
  if (!container) return;

  const reviews = getReviews();
  if (reviews.length === 0) {
    container.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">Henüz müşteri yorumu bulunmuyor.</p>';
    return;
  }

  container.innerHTML = reviews.map(review => {
    const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
    return `
      <div class="review-card">
        <i class="fas fa-quote-right review-quote-icon"></i>
        <div class="review-header">
          <img src="${review.photo || 'https://via.placeholder.com/60'}" alt="${review.name}" class="review-photo">
          <div class="review-author">
            <h4>${review.name}</h4>
            <span class="review-product">${review.product}</span>
          </div>
        </div>
        <div class="review-rating">${stars}</div>
        <p class="review-text">"${review.comment}"</p>
      </div>
    `;
  }).join('');
}

// Contact Info Logic
function renderContactInfo() {
  const info = getContactInfo();
  
  // Dynamic Elements (if they exist on the page with these IDs/Classes)
  const phoneEls = document.querySelectorAll('.dynamic-phone');
  const addressEls = document.querySelectorAll('.dynamic-address');
  const emailEls = document.querySelectorAll('.dynamic-email');
  const instaEls = document.querySelectorAll('.dynamic-instagram');
  const hoursEls = document.querySelectorAll('.dynamic-hours');
  const mapIframes = document.querySelectorAll('.dynamic-map-iframe');
  const mapLinks = document.querySelectorAll('.dynamic-map-link');
  const whatsappBtns = document.querySelectorAll('.whatsapp-float, .whatsapp-cta .btn');

  phoneEls.forEach(el => el.innerHTML = `<i class="fas fa-phone"></i> ${info.phone}`);
  addressEls.forEach(el => el.innerHTML = `<i class="fas fa-map-marker-alt"></i> ${info.address}`);
  emailEls.forEach(el => el.innerHTML = `<i class="fas fa-envelope"></i> ${info.email}`);
  
  instaEls.forEach(el => {
    el.href = info.instagramUrl;
    el.innerHTML = `<i class="fab fa-instagram"></i> @${info.instagramUrl.split('.com/')[1]?.replace(/\//g, '') || 'izamobilya'}`;
  });

  hoursEls.forEach(el => el.innerHTML = info.hours.replace(/\n/g, '<br>'));
  mapIframes.forEach(el => el.src = info.mapIframe);
  mapLinks.forEach(el => el.href = info.mapUrl);
  
  // Format phone for whatsapp link (remove spaces/plus)
  const waPhone = info.phone.replace(/[^0-9]/g, '');
  whatsappBtns.forEach(el => {
    if(el.tagName === 'A') el.href = `https://wa.me/${waPhone}`;
  });
  
  // Update tel links
  document.querySelectorAll('a[href^="tel:"]').forEach(el => {
    el.href = `tel:${info.phone.replace(/\s+/g, '')}`;
  });

  // Hero Image (if exists)
  const heroImg = document.getElementById('dynamic-hero-image');
  if (heroImg && info.heroImage) {
    heroImg.src = info.heroImage;
  }
}

// Mobile menu toggle & Active Link Highlighting
document.addEventListener('DOMContentLoaded', () => {
  renderCategoryFilters();
  renderCategoryCards();
  renderBlogs();
  renderReviews();
  renderContactInfo();

  const mobileBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }
  // Active link highlighting
  const currentPage = window.location.pathname.split("/").pop();
  const links = document.querySelectorAll('.nav-links a');
  links.forEach(link => {
    if (link.getAttribute('href') === currentPage || (currentPage === '' && link.getAttribute('href') === 'index.html')) {
      link.classList.add('active');
    }
  });
});
