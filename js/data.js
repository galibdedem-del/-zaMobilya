const defaultCategories = ["Kanepe", "Oturma Odası Grupları", "Yatak", "Masa"];

const defaultProducts = [
  { id: 1, name: "Modern L Kanepe", brand: "İza Home", condition: "Yeni", category: "Kanepe", oldPrice: 18000, price: 14500, image: "https://images.unsplash.com/photo-1550226891-ef816a84c8ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", campaign: true, desc: "Rahat ve şık tasarımıyla salonunuza renk katacak modern L kanepe." },
  { id: 2, name: "Ahşap Yemek Masası", brand: "Doğa Ahşap", condition: "Yeni", category: "Masa", oldPrice: null, price: 8200, image: "https://images.unsplash.com/photo-1604578762246-41134e37f9cc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", campaign: false, desc: "Doğal ahşap dokusuyla uzun ömürlü ve şık yemek masası." },
  { id: 3, name: "Konforlu Çift Kişilik Yatak", brand: "Uyku Dünyası", condition: "Yeni", category: "Yatak", oldPrice: 15000, price: 12000, image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", campaign: true, desc: "Ortopedik özellikleri sayesinde derin ve rahat bir uyku deneyimi." },
  { id: 4, name: "Minimalist Oturma Grubu", brand: "İza Home", condition: "İkinci El", category: "Oturma Odası Grupları", oldPrice: null, price: 28000, image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", campaign: false, desc: "Sade çizgileri ve rahat minderleriyle modern bir oturma grubu." }
];

const defaultBlogs = [
  {
    id: 1,
    title: "Mobilya Pratik Temizliği ve Koruması İçin İpuçları",
    image: "https://images.unsplash.com/photo-1581539250439-c96689b516dd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    date: new Date().toLocaleDateString('tr-TR'),
    content: "Mobilyalarınızın ömrünü uzatmak ve her zaman ilk günkü gibi görünmelerini sağlamak için düzenli bakım şarttır. Ahşap yüzeyleri nemli bir bezle sildikten sonra mutlaka kurulamalısınız. Kumaş kaplı mobilyalarda ise leke oluştuğunda kimyasal kullanmadan önce karbonat ve sirkeli su karışımıyla doğal bir temizlik deneyebilirsiniz. Güneş ışığı mobilyaların rengini soldurabileceğinden, doğrudan güneş alan eşyalarınızın yerini belirli aralıklarla değiştirmeniz faydalı olacaktır."
  }
];

const defaultReviews = [
  {
    id: 1,
    name: "Ayşe Kaya",
    photo: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 5,
    comment: "Kanepeyi aldığımızda inanılmaz memnun kaldık! Kalitesi ve şıklığı tam aradığımız gibiydi. Montaj ekibi de çok profesyoneldi. Kesinlikle tavsiye ederim.",
    product: "Modern L Kanepe"
  },
  {
    id: 2,
    name: "Mehmet Demir",
    photo: "https://randomuser.me/api/portraits/men/32.jpg",
    rating: 5,
    comment: "Ahşap yemek masasını satın aldım, beklentilerimin çok üzerinde bir ürün. Fiyat/performans açısından harika bir tercih. Teşekkürler İza Mobilya!",
    product: "Ahşap Yemek Masası"
  },
  {
    id: 3,
    name: "Fatma Şahin",
    photo: "https://randomuser.me/api/portraits/women/68.jpg",
    rating: 5,
    comment: "Yıllardır bir mobilya mağazasından bu kadar memnun kalmamıştım. Hem kaliteli hem uygun fiyatlı. Salonumuza çok güzel bir hava kattı.",
    product: "Oturma Grubu"
  }
];

const defaultContactInfo = {
  phone: "+90 535 589 74 73",
  address: "İzmir, Türkiye",
  email: "iletisim@izamobilya.com",
  instagramUrl: "https://www.instagram.com/izamobilya/",
  mapUrl: "https://www.google.com/maps?q=38.400399,27.121552",
  mapIframe: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3125.8!2d27.121552!3d38.400399!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzjCsDI0JzAxLjQiTiAyN8KwMDcnMTcuNiJF!5e0!3m2!1str!2str!4v1680000000000!5m2!1str!2str",
  hours: "Pazartesi - Cumartesi: 09:00 - 19:00\nPazar: Kapalı",
  heroImage: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
};

function initData() {
  if (!localStorage.getItem("iza_products")) {
    localStorage.setItem("iza_products", JSON.stringify(defaultProducts));
  }
  if (!localStorage.getItem("iza_categories")) {
    localStorage.setItem("iza_categories", JSON.stringify(defaultCategories));
  }
  if (!localStorage.getItem("iza_blogs")) {
    localStorage.setItem("iza_blogs", JSON.stringify(defaultBlogs));
  }
  if (!localStorage.getItem("iza_reviews")) {
    localStorage.setItem("iza_reviews", JSON.stringify(defaultReviews));
  }
  if (!localStorage.getItem("iza_contact_info")) {
    localStorage.setItem("iza_contact_info", JSON.stringify(defaultContactInfo));
  }
}

// Products
function getProducts() {
  return JSON.parse(localStorage.getItem("iza_products")) || [];
}
function saveProducts(products) {
  localStorage.setItem("iza_products", JSON.stringify(products));
}

// Categories
function getCategories() {
  return JSON.parse(localStorage.getItem("iza_categories")) || [];
}
function saveCategories(categories) {
  localStorage.setItem("iza_categories", JSON.stringify(categories));
}

// Blogs
function getBlogs() {
  return JSON.parse(localStorage.getItem("iza_blogs")) || [];
}
function saveBlogs(blogs) {
  localStorage.setItem("iza_blogs", JSON.stringify(blogs));
}

// Reviews
function getReviews() {
  return JSON.parse(localStorage.getItem("iza_reviews")) || [];
}
function saveReviews(reviews) {
  localStorage.setItem("iza_reviews", JSON.stringify(reviews));
}

// Contact Info
function getContactInfo() {
  return JSON.parse(localStorage.getItem("iza_contact_info")) || defaultContactInfo;
}
function saveContactInfo(info) {
  localStorage.setItem("iza_contact_info", JSON.stringify(info));
}

// Initialize on load
initData();

