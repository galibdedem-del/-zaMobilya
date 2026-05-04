document.addEventListener('DOMContentLoaded', () => {
  const loginSection = document.getElementById('login-section');
  const adminSection = document.getElementById('admin-section');
  const loginForm = document.getElementById('login-form');
  const logoutBtn = document.getElementById('logout-btn');
  const productForm = document.getElementById('product-form');
  const blogForm = document.getElementById('blog-form');
  
  // Check Login Status
  if (sessionStorage.getItem('iza_admin_logged_in') === 'true') {
    if(loginSection) loginSection.style.display = 'none';
    if(adminSection) {
      adminSection.style.display = 'block';
      renderAdminTable();
      populateCategorySelects();
      renderCategories();
      renderBlogTable();
    }
  }

  // Login
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const username = document.getElementById('username').value;
      const pass = document.getElementById('password').value;
      
      // Simple auth for demo
      if (username === 'admin' && pass === 'admin123') {
        sessionStorage.setItem('iza_admin_logged_in', 'true');
        loginSection.style.display = 'none';
        adminSection.style.display = 'block';
        renderAdminTable();
        populateCategorySelects();
        renderCategories();
        renderBlogTable();
      } else {
        alert('Hatalı kullanıcı adı veya şifre! (İpucu: admin / admin123)');
      }
    });
  }

  // Logout
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      sessionStorage.removeItem('iza_admin_logged_in');
      window.location.reload();
    });
  }

  // Handle Product Form Submit
  if (productForm) {
    productForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const idInput = document.getElementById('product-id').value;
      const name = document.getElementById('p-name').value;
      const category = document.getElementById('p-category').value;
      const brand = document.getElementById('p-brand').value;
      const condition = document.getElementById('p-condition').value;
      const price = parseFloat(document.getElementById('p-price').value);
      const oldPriceInput = document.getElementById('p-old-price').value;
      const oldPrice = oldPriceInput ? parseFloat(oldPriceInput) : null;
      const image = document.getElementById('p-image').value || "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"; // fallback image
      const campaign = document.getElementById('p-campaign').checked;
      const desc = document.getElementById('p-desc').value;

      let products = getProducts();

      if (idInput) {
        // Edit existing
        const index = products.findIndex(p => p.id == idInput);
        if (index !== -1) {
          products[index] = { id: parseInt(idInput), name, brand, condition, category, price, oldPrice, image, campaign, desc };
        }
      } else {
        // Add new
        const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
        products.push({ id: newId, name, brand, condition, category, price, oldPrice, image, campaign, desc });
      }

      saveProducts(products);
      cancelEdit(); // reset form
      renderAdminTable();
      alert('Ürün başarıyla kaydedildi!');
    });
  }

  // Handle Blog Form Submit
  if (blogForm) {
    blogForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const idInput = document.getElementById('blog-id').value;
      const title = document.getElementById('b-title').value;
      const image = document.getElementById('b-image').value;
      const content = document.getElementById('b-content').value;
      const date = new Date().toLocaleDateString('tr-TR');

      let blogs = getBlogs();

      if (idInput) {
        const index = blogs.findIndex(b => b.id == idInput);
        if (index !== -1) {
          blogs[index] = { id: parseInt(idInput), title, image, date: blogs[index].date, content }; // Keep original date
        }
      } else {
        const newId = blogs.length > 0 ? Math.max(...blogs.map(b => b.id)) + 1 : 1;
        blogs.push({ id: newId, title, image, date, content });
      }

      saveBlogs(blogs);
      cancelBlogEdit(); // reset form
      renderBlogTable();
      alert('Makale başarıyla kaydedildi!');
    });
  }

  // Handle Review Form Submit
  const reviewForm = document.getElementById('review-form');
  if (reviewForm) {
    reviewForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const idInput = document.getElementById('review-id').value;
      const review = {
        id: idInput ? parseInt(idInput) : Date.now(),
        name: document.getElementById('r-name').value,
        photo: document.getElementById('r-photo').value,
        product: document.getElementById('r-product').value,
        rating: parseInt(document.getElementById('r-rating').value),
        comment: document.getElementById('r-comment').value
      };

      let reviews = getReviews();
      if (idInput) {
        const index = reviews.findIndex(r => r.id == idInput);
        if (index !== -1) reviews[index] = review;
      } else {
        reviews.push(review);
      }

      saveReviews(reviews);
      alert('Yorum başarıyla kaydedildi!');
      cancelReviewEdit();
      renderReviewTable();
    });
  }

  // Handle Contact Form Submit
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const info = {
        heroImage: document.getElementById('c-hero-image').value,
        phone: document.getElementById('c-phone').value,
        email: document.getElementById('c-email').value,
        instagramUrl: document.getElementById('c-instagram').value,
        address: document.getElementById('c-address').value,
        mapUrl: document.getElementById('c-map-url').value,
        mapIframe: document.getElementById('c-map-iframe').value,
        hours: document.getElementById('c-hours').value
      };

      saveContactInfo(info);
      alert('İletişim ve Site bilgileri başarıyla güncellendi!');
    });
  }
});

function renderAdminTable() {
  const tbody = document.getElementById('admin-table-body');
  if (!tbody) return;

  const products = getProducts();
  tbody.innerHTML = '';

  products.forEach(p => {
    let priceHtml = `<strong>${p.price} TL</strong>`;
    if (p.oldPrice && p.oldPrice > p.price) {
      priceHtml += `<br><small style="text-decoration: line-through; color: #888;">${p.oldPrice} TL</small>`;
    }

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${p.id}</td>
      <td><img src="${p.image}" alt="${p.name}" style="width:50px; height:50px; object-fit:cover; border-radius:4px;"></td>
      <td>
        <strong>${p.name}</strong><br>
        <small style="color:var(--accent-color);">${p.brand || 'Markasız'}</small>
      </td>
      <td>${p.category}</td>
      <td>
        ${priceHtml}<br>
        <span style="font-size: 0.8rem; padding: 2px 6px; background: #eee; border-radius: 4px;">${p.condition || 'Yeni'}</span>
        ${p.campaign ? '<br><span style="color:#e63946; font-size: 0.8rem; font-weight:bold;">Kampanyalı</span>' : ''}
      </td>
      <td>
        <button class="action-btn btn-edit" onclick="editProduct(${p.id})">Düzenle</button>
        <button class="action-btn btn-delete" onclick="deleteProduct(${p.id})">Sil</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function editProduct(id) {
  const products = getProducts();
  const product = products.find(p => p.id === id);
  if (product) {
    document.getElementById('product-id').value = product.id;
    document.getElementById('p-name').value = product.name;
    document.getElementById('p-brand').value = product.brand || '';
    document.getElementById('p-condition').value = product.condition || 'Yeni';
    document.getElementById('p-category').value = product.category;
    document.getElementById('p-price').value = product.price;
    document.getElementById('p-old-price').value = product.oldPrice || '';
    document.getElementById('p-image').value = product.image;
    document.getElementById('p-campaign').checked = product.campaign;
    document.getElementById('p-desc').value = product.desc;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function deleteProduct(id) {
  if (confirm('Bu ürünü silmek istediğinize emin misiniz?')) {
    let products = getProducts();
    products = products.filter(p => p.id !== id);
    saveProducts(products);
    renderAdminTable();
  }
}

// Category Management
function populateCategorySelects() {
  const select = document.getElementById('p-category');
  if (!select) return;
  const categories = getCategories();
  select.innerHTML = '<option value="">Seçiniz...</option>';
  categories.forEach(cat => {
    select.innerHTML += `<option value="${cat}">${cat}</option>`;
  });
}

function renderCategories() {
  const container = document.getElementById('category-list-container');
  if (!container) return;
  const categories = getCategories();
  container.innerHTML = '';
  categories.forEach(cat => {
    container.innerHTML += `
      <div class="cat-item">
        <span>${cat}</span>
        <button class="action-btn btn-delete" onclick="deleteCategory('${cat}')" style="margin:0;"><i class="fas fa-trash"></i></button>
      </div>
    `;
  });
}

function addCategory() {
  const input = document.getElementById('new-category-name');
  const name = input.value.trim();
  if (!name) return alert('Kategori adı boş olamaz!');
  
  let categories = getCategories();
  if (categories.includes(name)) return alert('Bu kategori zaten mevcut!');
  
  categories.push(name);
  saveCategories(categories);
  input.value = '';
  renderCategories();
  populateCategorySelects();
  alert('Kategori eklendi!');
}

function deleteCategory(name) {
  const products = getProducts();
  const used = products.some(p => p.category === name);
  if (used) {
    return alert('Bu kategoriye ait ürünler var! Silmek için önce o ürünlerin kategorisini değiştirin veya silin.');
  }

  if (confirm(`'${name}' kategorisini silmek istediğinize emin misiniz?`)) {
    let categories = getCategories();
    categories = categories.filter(c => c !== name);
    saveCategories(categories);
    renderCategories();
    populateCategorySelects();
  }
}

// Blog Management
function renderBlogTable() {
  const tbody = document.getElementById('blog-table-body');
  if (!tbody) return;

  const blogs = getBlogs();
  tbody.innerHTML = '';

  blogs.forEach(b => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${b.id}</td>
      <td><img src="${b.image}" alt="${b.title}" style="width:60px; height:40px; object-fit:cover; border-radius:4px;"></td>
      <td>
        <strong>${b.title}</strong><br>
        <small style="color:var(--text-secondary);">${b.date}</small>
      </td>
      <td>
        <button class="action-btn btn-edit" onclick="editBlog(${b.id})">Düzenle</button>
        <button class="action-btn btn-delete" onclick="deleteBlog(${b.id})">Sil</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function editBlog(id) {
  const blogs = getBlogs();
  const blog = blogs.find(b => b.id === id);
  if (blog) {
    document.getElementById('blog-id').value = blog.id;
    document.getElementById('b-title').value = blog.title;
    document.getElementById('b-image').value = blog.image;
    document.getElementById('b-content').value = blog.content;
    
    document.getElementById('blog-form-title').textContent = 'Makaleyi Düzenle';
    document.getElementById('blog-submit-text').textContent = 'Güncelle';
    document.getElementById('blog-cancel-edit-btn').style.display = 'inline-block';
    previewBlogImage(blog.image);
    
    // Switch to blog form view
    switchTab('blog');
    window.scrollTo({ top: document.getElementById('blog-form').offsetTop - 100, behavior: 'smooth' });
  }
}

function deleteBlog(id) {
  if (confirm('Bu makaleyi silmek istediğinize emin misiniz?')) {
    let blogs = getBlogs();
    blogs = blogs.filter(b => b.id !== id);
    saveBlogs(blogs);
    renderBlogTable();
  }
}

// Review Management
function renderReviewTable() {
  const tbody = document.getElementById('review-table-body');
  if (!tbody) return;

  const reviews = getReviews();
  tbody.innerHTML = '';

  reviews.forEach(r => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>
        <div style="display:flex; align-items:center; gap:10px;">
          <img src="${r.photo || 'https://via.placeholder.com/40'}" alt="" style="width:40px; height:40px; object-fit:cover; border-radius:50%;">
          <span style="font-weight:500;">${r.name}</span>
        </div>
      </td>
      <td>${'★'.repeat(r.rating)}</td>
      <td>${r.product || '-'}</td>
      <td>
        <button class="action-btn btn-edit" onclick="editReview(${r.id})">Düzenle</button>
        <button class="action-btn btn-delete" onclick="deleteReview(${r.id})">Sil</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function editReview(id) {
  const reviews = getReviews();
  const review = reviews.find(r => r.id === id);
  if (review) {
    document.getElementById('review-id').value = review.id;
    document.getElementById('r-name').value = review.name;
    document.getElementById('r-photo').value = review.photo || '';
    document.getElementById('r-product').value = review.product || '';
    document.getElementById('r-rating').value = review.rating;
    document.getElementById('r-comment').value = review.comment;
    
    document.getElementById('review-form-title').textContent = 'Yorumu Düzenle';
    document.getElementById('review-submit-text').textContent = 'Güncelle';
    document.getElementById('review-cancel-edit-btn').style.display = 'inline-block';
    
    const preview = document.getElementById('review-img-preview');
    if(review.photo) {
      preview.src = review.photo;
      preview.style.display = 'block';
    } else {
      preview.style.display = 'none';
    }

    switchTab('reviews');
    window.scrollTo({ top: document.getElementById('review-form').offsetTop - 100, behavior: 'smooth' });
  }
}

function deleteReview(id) {
  if (confirm('Bu yorumu silmek istediğinize emin misiniz?')) {
    let reviews = getReviews();
    reviews = reviews.filter(r => r.id !== id);
    saveReviews(reviews);
    renderReviewTable();
  }
}

function cancelReviewEdit() {
  document.getElementById('review-form').reset();
  document.getElementById('review-id').value = '';
  document.getElementById('review-form-title').textContent = 'Yeni Yorum Ekle';
  document.getElementById('review-submit-text').textContent = 'Yorumu Kaydet';
  document.getElementById('review-cancel-edit-btn').style.display = 'none';
  document.getElementById('review-img-preview').style.display = 'none';
}

// Contact Info Management
function loadContactInfo() {
  const info = getContactInfo();
  document.getElementById('c-hero-image').value = info.heroImage || '';
  document.getElementById('c-phone').value = info.phone || '';
  document.getElementById('c-email').value = info.email || '';
  document.getElementById('c-instagram').value = info.instagramUrl || '';
  document.getElementById('c-address').value = info.address || '';
  document.getElementById('c-map-url').value = info.mapUrl || '';
  document.getElementById('c-map-iframe').value = info.mapIframe || '';
  document.getElementById('c-hours').value = info.hours || '';
}
