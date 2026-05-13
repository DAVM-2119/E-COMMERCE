// LuxuryCart E-commerce Website JavaScript
// Comprehensive e-commerce functionality with advanced features

// Global Variables
let currentUser = null;
let cart = JSON.parse(localStorage.getItem("luxuryCart")) || [];
let wishlist = JSON.parse(localStorage.getItem("luxuryWishlist")) || [];
let compareList = JSON.parse(localStorage.getItem("luxuryCompare")) || [];
let currentCurrency = localStorage.getItem("luxuryCurrency") || "USD";
let currentLanguage = localStorage.getItem("luxuryLanguage") || "en";
let darkMode = localStorage.getItem("luxuryDarkMode") === "true";
let notifications =
  JSON.parse(localStorage.getItem("luxuryNotifications")) || [];
let searchHistory =
  JSON.parse(localStorage.getItem("luxurySearchHistory")) || [];
let products = [];
let categories = [];
let currentSlide = 0;
let heroInterval;
let toastTimeout;
let notificationInterval;
let voiceRecognition;
let arSession;
let threeDScene;
let chatMessages = [];
let assistantActive = false;
let collaborativeSession = null;
let liveInventory = {};
let flashSaleEndTime;
let dynamicPrices = {};
let userPreferences = JSON.parse(localStorage.getItem("luxuryPreferences")) || {
  theme: "light",
  fontSize: "medium",
  contrast: "normal",
  reduceMotion: false,
  dataSaver: false,
};

// Currency Exchange Rates (Static - in production, fetch from API)
const exchangeRates = {
  USD: 1,
  EUR: 0.85,
  GBP: 0.73,
  JPY: 110.5,
  CAD: 1.25,
  AUD: 1.35,
  CNY: 6.45,
  INR: 74.5,
};

// Product Data (In production, fetch from API)
const productData = [
  {
    id: 1,
    name: 'MacBook Pro 16"',
    category: "electronics",
    subcategory: "laptops",
    price: 2499,
    oldPrice: 2999,
    discount: 17,
    rating: 4.8,
    reviewCount: 1245,
    stock: 45,
    tags: ["apple", "laptop", "premium", "new"],
    features: [
      "16-core GPU",
      "32GB Unified Memory",
      "1TB SSD Storage",
      "M2 Pro Chip",
    ],
    colors: ["Space Gray", "Silver"],
    sizes: [],
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Supercharged by M2 Pro and M2 Max. The ultimate laptop for professionals.",
    specifications: {
      processor: "Apple M2 Pro",
      memory: "32GB",
      storage: "1TB SSD",
      display: "16.2-inch Liquid Retina XDR",
      battery: "Up to 22 hours",
    },
    brand: "Apple",
    warranty: "1 Year",
    shipping: "Free Shipping",
    returnPolicy: "30 Days",
    sustainability: "Carbon Neutral",
  },
  {
    id: 2,
    name: "iPhone 15 Pro Max",
    category: "electronics",
    subcategory: "smartphones",
    price: 1199,
    oldPrice: 1399,
    discount: 14,
    rating: 4.9,
    reviewCount: 2548,
    stock: 120,
    tags: ["apple", "smartphone", "new", "5g"],
    features: [
      "48MP Main Camera",
      '6.7" Super Retina XDR',
      "256GB Storage",
      "A17 Pro Chip",
    ],
    colors: [
      "Black Titanium",
      "White Titanium",
      "Blue Titanium",
      "Natural Titanium",
    ],
    sizes: [],
    images: [
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1695048154886-b4e70d8d7b9e?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Titanium design. A17 Pro chip. The most powerful iPhone ever.",
    specifications: {
      processor: "A17 Pro",
      memory: "8GB",
      storage: "256GB",
      display: "6.7-inch Super Retina XDR",
      battery: "Up to 29 hours",
    },
    brand: "Apple",
    warranty: "1 Year",
    shipping: "Free Shipping",
    returnPolicy: "30 Days",
    sustainability: "Recycled Materials",
  },
  {
    id: 3,
    name: "Raptor G7 Gaming Laptop",
    category: "electronics",
    subcategory: "laptops",
    price: 1399,
    oldPrice: 1799,
    discount: 22,
    rating: 4.6,
    reviewCount: 842,
    stock: 25,
    tags: ["gaming", "laptop", "high-performance"],
    features: ["RTX 4070", "16GB RAM", "1TB NVMe", "165Hz Display"],
    colors: ["Black"],
    sizes: [],
    images: [
      "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=800&q=80",
    ],
    description: "High-performance gaming laptop built for modern AAA titles.",
    specifications: {
      processor: "Intel i7",
      memory: "16GB",
      storage: "1TB NVMe",
      display: "15.6-inch 165Hz",
    },
    brand: "Raptor",
    warranty: "2 Years",
    shipping: "Free Shipping",
    returnPolicy: "30 Days",
  },
  {
    id: 4,
    name: "AirRun Pro Running Shoes",
    category: "fashion",
    subcategory: "shoes",
    price: 89,
    oldPrice: 129,
    discount: 31,
    rating: 4.4,
    reviewCount: 412,
    stock: 200,
    tags: ["sports", "running", "new"],
    features: ["Breathable mesh", "Lightweight", "Cushioned sole"],
    colors: ["Blue", "Black", "White"],
    sizes: ["7", "8", "9", "10", "11"],
    images: [
      "https://images.unsplash.com/photo-1528701800489-4762b33b1d5a?auto=format&fit=crop&w=800&q=80",
    ],
    description: "Comfortable running shoes designed for distance and speed.",
    specifications: { material: "Mesh", weight: "220g", warranty: "6 Months" },
    brand: "AirRun",
    warranty: "6 Months",
    shipping: "Free Shipping",
    returnPolicy: "30 Days",
  },
  {
    id: 5,
    name: "Pulse X Smart Watch",
    category: "electronics",
    subcategory: "wearables",
    price: 199,
    oldPrice: 249,
    discount: 20,
    rating: 4.5,
    reviewCount: 980,
    stock: 75,
    tags: ["wearable", "smartwatch"],
    features: ["Heart rate", "GPS", "Waterproof"],
    colors: ["Black", "Silver"],
    sizes: [],
    images: [
      "https://images.unsplash.com/photo-1541534401786-0bf1f4aa9b2f?auto=format&fit=crop&w=800&q=80",
    ],
    description: "Feature-rich smart watch with long battery life.",
    specifications: { battery: "7 days", connectivity: "Bluetooth 5.2" },
    brand: "Pulse",
    warranty: "1 Year",
    shipping: "Free Shipping",
    returnPolicy: "30 Days",
  },
  {
    id: 6,
    name: "ProShot DSLR Camera",
    category: "electronics",
    subcategory: "cameras",
    price: 899,
    oldPrice: 1149,
    discount: 22,
    rating: 4.7,
    reviewCount: 631,
    stock: 30,
    tags: ["camera", "photography"],
    features: ["24MP", "4K Video", "Interchangeable Lens"],
    colors: ["Black"],
    sizes: [],
    images: [
      "https://images.unsplash.com/photo-1519183071298-a2962be54a92?auto=format&fit=crop&w=800&q=80",
    ],
    description: "Professional DSLR suitable for enthusiasts and pros.",
    specifications: { sensor: "24MP", video: "4K" },
    brand: "ProShot",
    warranty: "1 Year",
    shipping: "Free Shipping",
    returnPolicy: "30 Days",
  },
  {
    id: 7,
    name: "Aurora Wireless Headphones",
    category: "electronics",
    subcategory: "audio",
    price: 129,
    oldPrice: 149,
    discount: 13,
    rating: 4.3,
    reviewCount: 540,
    stock: 150,
    tags: ["audio", "headphones"],
    features: ["Active Noise Canceling", "30h Battery"],
    colors: ["Black", "White"],
    sizes: [],
    images: [
      "https://images.unsplash.com/photo-1518444027291-1a7e3a6e6bdb?auto=format&fit=crop&w=800&q=80",
    ],
    description: "Comfortable wireless headphones with premium sound.",
    specifications: { battery: "30h", connectivity: "Bluetooth 5.0" },
    brand: "Aurora",
    warranty: "1 Year",
    shipping: "Free Shipping",
    returnPolicy: "30 Days",
  },
  {
    id: 8,
    name: "BrewMaster Espresso Machine",
    category: "home",
    subcategory: "kitchen",
    price: 249,
    oldPrice: 349,
    discount: 29,
    rating: 4.6,
    reviewCount: 314,
    stock: 40,
    tags: ["kitchen", "coffee", "home"],
    features: ["15-bar Pump", "Milk Frother"],
    colors: ["Stainless"],
    sizes: [],
    images: [
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
    ],
    description: "Barista-quality espresso at home.",
    specifications: { pressure: "15 bar", capacity: "1.5L" },
    brand: "BrewMaster",
    warranty: "1 Year",
    shipping: "Free Shipping",
    returnPolicy: "30 Days",
  },
  {
    id: 9,
    name: "ErgoComfort Office Chair",
    category: "home",
    subcategory: "furniture",
    price: 199,
    oldPrice: 309,
    discount: 35,
    rating: 4.2,
    reviewCount: 220,
    stock: 80,
    tags: ["office", "furniture", "ergonomic"],
    features: ["Lumbar Support", "Adjustable Height"],
    colors: ["Gray", "Black"],
    sizes: [],
    images: [
      "https://images.unsplash.com/photo-1582582494704-0bdb0f2e6a77?auto=format&fit=crop&w=800&q=80",
    ],
    description: "Ergonomic chair for long work sessions.",
    specifications: { material: "Mesh", warranty: "2 Years" },
    brand: "ErgoComfort",
    warranty: "2 Years",
    shipping: "Free Shipping",
    returnPolicy: "30 Days",
  },
  {
    id: 10,
    name: "Cyclone Handheld Vacuum",
    category: "home",
    subcategory: "cleaning",
    price: 79,
    oldPrice: 99,
    discount: 20,
    rating: 4.1,
    reviewCount: 145,
    stock: 120,
    tags: ["home", "cleaning", "new"],
    features: ["Lightweight", "Powerful Suction"],
    colors: ["Red"],
    sizes: [],
    images: [
      "https://images.unsplash.com/photo-1581587312166-5c3e3d07d0f8?auto=format&fit=crop&w=800&q=80",
    ],
    description: "Compact vacuum for quick cleanups.",
    specifications: { battery: "30 min", capacity: "0.6L" },
    brand: "Cyclone",
    warranty: "1 Year",
    shipping: "Free Shipping",
    returnPolicy: "30 Days",
  },
  {
    id: 11,
    name: "Heritage Leather Jacket",
    category: "fashion",
    subcategory: "outerwear",
    price: 249,
    oldPrice: 349,
    discount: 28,
    rating: 4.5,
    reviewCount: 198,
    stock: 60,
    tags: ["fashion", "leather", "new"],
    features: ["Genuine Leather", "Classic Fit"],
    colors: ["Brown", "Black"],
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1520975665399-4b17b1a5a6d9?auto=format&fit=crop&w=800&q=80",
    ],
    description: "Timeless leather jacket crafted for durability and style.",
    specifications: { material: "Leather", care: "Dry clean" },
    brand: "Heritage",

    warranty: "6 Months",
    shipping: "Free Shipping",
    returnPolicy: "30 Days",
  },
  {
    id: 12,
    name: "SolarSound Bluetooth Speaker",
    category: "electronics",
    subcategory: "audio",
    price: 59,
    oldPrice: 79,
    discount: 25,
    rating: 4.0,
    reviewCount: 310,
    stock: 180,
    tags: ["audio", "portable", "outdoors"],
    features: ["Solar Charging", "Water Resistant"],
    colors: ["Green", "Black"],
    sizes: [],
    images: [
      "https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=800&q=80",
    ],
    description: "Portable speaker with solar charging for outdoor use.",
    specifications: { battery: "12h", waterproof: true },
    brand: "SolarSound",
    warranty: "1 Year",
    shipping: "Free Shipping",
    returnPolicy: "30 Days",
  },
  {
    id: 13,
    name: "SkyHawk 4K Drone",
    category: "electronics",
    subcategory: "drones",
    price: 899,
    oldPrice: 1125,
    discount: 20,
    rating: 4.8,
    reviewCount: 342,
    stock: 45,
    tags: ["electronics", "drone", "new", "hot"],
    features: ["4K 60fps Camera", "30min Flight Time", "Obstacle Avoidance"],
    colors: ["Matte Black"],
    sizes: [],
    images: [
      "https://images.unsplash.com/photo-1579829366248-204fe8413f31?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Capture the world from above with the SkyHawk 4K Drone. Professional grade aerial photography made easy.",
    specifications: { range: "10km", speed: "60mph", weight: "900g" },
    brand: "SkyHawk",
    warranty: "2 Years",
    shipping: "Free Shipping",
    returnPolicy: "30 Days",
  },
  {
    id: 14,
    name: "Oculus Rift 2",
    category: "electronics",
    subcategory: "vr",
    price: 399,
    oldPrice: 449,
    discount: 11,
    rating: 4.7,
    reviewCount: 890,
    stock: 120,
    tags: ["electronics", "vr", "new"],
    features: ["Wireless Freedom", "High-Res Display", "3D Cinematic Sound"],
    colors: ["White"],
    sizes: [],
    images: [
      "https://images.unsplash.com/photo-1622979135225-d2ba269fb1bd?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Step into new worlds with the Oculus Rift 2. The most immersive VR experience yet.",
    specifications: {
      resolution: "1832x1920 per eye",
      refresh_rate: "90Hz",
      storage: "128GB",
    },
    brand: "Meta",
    warranty: "1 Year",
    shipping: "Free Shipping",
    returnPolicy: "30 Days",
  },
  {
    id: 15,
    name: "LuxLeather Tote",
    category: "fashion",
    subcategory: "bags",
    price: 299,
    oldPrice: 350,
    discount: 15,
    rating: 4.9,
    reviewCount: 156,
    stock: 30,
    tags: ["fashion", "luxury", "new"],
    features: ["Genuine Leather", "Gold Hardware", "Spacious Interior"],
    colors: ["Beige", "Black"],
    sizes: [],
    images: [
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Elevate your style with the LuxLeather Tote. Handcrafted from the finest materials.",
    specifications: {
      material: "Calfskin Leather",
      dimensions: "14x10x5 inches",
    },
    brand: "LuxParis",
    warranty: "Lifetime",
    shipping: "Free Shipping",
    returnPolicy: "30 Days",
  },
  {
    id: 16,
    name: "HomeHub Element",
    category: "home",
    subcategory: "smart home",
    price: 129,
    oldPrice: 150,
    discount: 14,
    rating: 4.5,
    reviewCount: 420,
    stock: 200,
    tags: ["home", "smart", "new"],
    features: ["Voice Control", "Zigbee Hub", "Privacy Shield"],
    colors: ["Charcoal"],
    sizes: [],
    images: [
      "https://images.unsplash.com/photo-1558089687-f282ffcbc126?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "The center of your smart home. Control lights, locks, and more with your voice.",
    specifications: { connectivity: "WiFi, Bluetooth, Zigbee", power: "USBC" },
    brand: "HomeBase",
    warranty: "1 Year",
    shipping: "Free Shipping",
    returnPolicy: "30 Days",
  },
  {
    id: 17,
    name: "Viper Ultra Mouse",
    category: "electronics",
    subcategory: "gaming",
    price: 79,
    oldPrice: 105,
    discount: 25,
    rating: 4.8,
    reviewCount: 1200,
    stock: 80,
    tags: ["gaming", "accessories", "hot"],
    features: ["20k DPI Sensor", "Ultra Lightweight", "RGB Lighting"],
    colors: ["Black"],
    sizes: [],
    images: [
      "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Dominate the competition with the Viper Ultra. Precision and speed in the palm of your hand.",
    specifications: { dpi: "20,000", weight: "69g", buttons: "8" },
    brand: "Razr",
    warranty: "2 Years",
    shipping: "Free Shipping",
    returnPolicy: "30 Days",
  },
  {
    id: 18,
    name: "SonicBoom Soundbar",
    category: "electronics",
    subcategory: "audio",
    price: 199,
    oldPrice: 299,
    discount: 33,
    rating: 4.4,
    reviewCount: 310,
    stock: 55,
    tags: ["audio", "home theater", "hot"],
    features: ["Dolby Atmos", "Wireless Subwoofer", "HDMI eARC"],
    colors: ["Black"],
    sizes: [],
    images: [
      "https://images.unsplash.com/photo-1545459720-aac1e5b2d152?auto=format&fit=crop&w=800&q=80",
    ],
    description: "Cinema quality sound for your living room.",
    specifications: { channels: "5.1", power: "300W" },
    brand: "Sonic",
    warranty: "1 Year",
    shipping: "Free Shipping",
    returnPolicy: "30 Days",
  },
  {
    id: 19,
    name: "ZenithYoga Mat",
    category: "sports",
    subcategory: "fitness",
    price: 49,
    oldPrice: 70,
    discount: 30,
    rating: 4.9,
    reviewCount: 850,
    stock: 500,
    tags: ["sports", "fitness", "hot"],
    features: ["Non-Slip Surface", "Eco-Friendly Material", "Extra Thick 6mm"],
    colors: ["Purple", "Green", "Blue"],
    sizes: [],
    images: [
      "https://images.unsplash.com/photo-1599447712164-32386877c8e9?auto=format&fit=crop&w=800&q=80",
    ],
    description: "The perfect foundation for your yoga practice.",
    specifications: { material: "TPE", thickness: "6mm" },
    brand: "Zenith",
    warranty: "1 Year",
    shipping: "Free Shipping",
    returnPolicy: "30 Days",
  },
  {
    id: 20,
    name: "ChefPro Blender",
    category: "home",
    subcategory: "kitchen",
    price: 149,
    oldPrice: 199,
    discount: 25,
    rating: 4.6,
    reviewCount: 230,
    stock: 90,
    tags: ["home", "kitchen", "hot"],
    features: ["1200W Motor", "Glass Pitcher", "Smoothie Mode"],
    colors: ["Silver"],
    sizes: [],
    images: [
      "https://images.unsplash.com/photo-1570222094114-28a9d88a2e7e?auto=format&fit=crop&w=800&q=80",
    ],
    description: "Blend anything from smoothies to soups with ease.",
    specifications: { power: "1200W", capacity: "2L" },
    brand: "ChefPro",
    warranty: "3 Years",
    shipping: "Free Shipping",
    returnPolicy: "30 Days",
  },
];

// Categories Data
const categoriesData = [
  {
    id: 1,
    name: "Electronics",
    icon: "fas fa-laptop",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    count: 245,
    subcategories: ["Smartphones", "Laptops", "Tablets", "Cameras"],
  },
  {
    id: 2,
    name: "Fashion",
    icon: "fas fa-tshirt",
    image:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    count: 189,
    subcategories: [
      "Men's Clothing",
      "Women's Clothing",
      "Shoes",
      "Accessories",
    ],
  },
  // ... (More categories)
];

// Initialize Application
document.addEventListener("DOMContentLoaded", function () {
  initializeApp();
});

function initializeApp() {
  console.log("Initializing LuxuryCart E-commerce...");

  // Initialize components
  initPreloader();
  initAnnouncementBar();
  initHeader();
  initNavigation();
  initHeroSlider();
  initCategories();
  initProducts();
  initCart();
  initWishlist();
  initCompare();
  initUserMenu();
  initSearch();
  initFilters();
  initModals();
  initNotifications();
  initBackToTop();
  initTheme();
  initCurrency();
  initLanguage();
  initAccessibility();
  initPerformance();
  initARVR();
  initVoiceSearch();
  initLiveChat();
  initCollaborativeShopping();
  initDynamicPricing();
  initInventoryManagement();
  initFlashSale();
  initProductTour();
  initSocialSharing();
  initAnalytics();
  initServiceWorker();
  initOfflineSupport();
  initPaymentIntegration();
  initShippingCalculator();
  initTaxCalculator();
  initReviewSystem();
  initQASystem();
  initSizeGuide();
  initProductCustomizer();
  initAugmentedReality();
  initVirtualTryOn();
  initAIIntegration();
  initBlockchain();
  initGamification();
  initSustainability();
  initSmartNotifications();
  initContextualHelp();
  initPerformanceOptimizer();
  initDataSaver();
  initBatteryOptimizer();
  initPrintOptimization();
  initHighContrastMode();
  initReducedMotion();
  initTouchOptimizations();
  initHighDPISupport();
  initIEFallbacks();
  initEdgeSupport();
  initFirefoxSupport();
  initSafariSupport();
  initChromeSupport();
  initResponsiveEnhancements();
  initSecurity();
  initPrivacy();
  initCompliance();
  initTesting();
  initMonitoring();
  initMaintenance();

  // Load initial data
  loadProducts();
  loadCategories();
  loadUserData();
  loadCartFromStorage();
  loadWishlistFromStorage();
  loadCompareFromStorage();
  loadNotifications();
  loadSearchHistory();
  loadUserPreferences();

  // Start services
  startNotificationService();
  startInventoryUpdateService();
  startPriceUpdateService();
  startRecommendationEngine();
  startPersonalizationEngine();
  startAnalyticsService();
  startMaintenanceService();

  // Show welcome message
  showToast("Welcome to LuxuryCart!", "success");

  console.log("LuxuryCart initialization complete!");
}

// ============================================
// CORE FUNCTIONALITY
// ============================================

function initPreloader() {
  const preloader = document.querySelector(".preloader");
  if (preloader) {
    setTimeout(() => {
      preloader.classList.add("hidden");
      document.body.classList.add("loaded");
    }, 1000);
  }
}

function initAnnouncementBar() {
  const closeBtn = document.querySelector(".announcement-close");
  if (closeBtn) {
    closeBtn.addEventListener("click", function () {
      const bar = this.closest(".announcement-bar");
      bar.style.transform = "translateY(-100%)";
      bar.style.opacity = "0";
      setTimeout(() => bar.remove(), 300);
    });
  }
}

function initHeader() {
  // Currency selector
  const currencySelect = document.getElementById("currency");
  if (currencySelect) {
    currencySelect.value = currentCurrency;
    currencySelect.addEventListener("change", function () {
      currentCurrency = this.value;
      localStorage.setItem("luxuryCurrency", currentCurrency);
      updateCurrency();
      showToast(`Currency changed to ${this.value}`, "info");
    });
  }

  // Language selector
  const languageSelect = document.getElementById("language");
  if (languageSelect) {
    languageSelect.value = currentLanguage;
    languageSelect.addEventListener("change", function () {
      currentLanguage = this.value;
      localStorage.setItem("luxuryLanguage", currentLanguage);
      updateLanguage();
      showToast(
        `Language changed to ${this.options[this.selectedIndex].text}`,
        "info",
      );
    });
  }

  // Search functionality
  initSearch();

  // User menu
  initUserMenu();
}

function initNavigation() {
  // Mega menu
  const megaMenu = document.querySelector(".mega-menu");
  if (megaMenu) {
    megaMenu.addEventListener("mouseenter", function () {
      this.querySelector(".mega-menu-content").style.display = "grid";
    });

    megaMenu.addEventListener("mouseleave", function () {
      this.querySelector(".mega-menu-content").style.display = "none";
    });
  }

  // Mobile menu toggle
  const mobileMenuBtn = document.createElement("button");
  mobileMenuBtn.className = "mobile-menu-btn";
  mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
  mobileMenuBtn.style.display = "none";

  const nav = document.querySelector(".main-nav");
  if (nav) {
    nav.prepend(mobileMenuBtn);

    mobileMenuBtn.addEventListener("click", function () {
      const menu = document.querySelector(".nav-menu");
      menu.classList.toggle("active");
    });

    // Responsive check
    function checkMobileMenu() {
      if (window.innerWidth <= 768) {
        mobileMenuBtn.style.display = "block";
        document.querySelector(".nav-menu").classList.remove("active");
      } else {
        mobileMenuBtn.style.display = "none";
        document.querySelector(".nav-menu").classList.add("active");
      }
    }

    checkMobileMenu();
    window.addEventListener("resize", checkMobileMenu);
  }
}

function initHeroSlider() {
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".hero-dots .dot");
  const prevBtn = document.querySelector(".hero-prev");
  const nextBtn = document.querySelector(".hero-next");
  const miniProducts = document.querySelectorAll(".mini-product");

  if (slides.length === 0) return;

  // Auto slide
  function startAutoSlide() {
    heroInterval = setInterval(() => {
      currentSlide = (currentSlide + 1) % slides.length;
      updateSlider();
    }, 5000);
  }

  function stopAutoSlide() {
    clearInterval(heroInterval);
  }

  function updateSlider() {
    // Update slides
    slides.forEach((slide, index) => {
      slide.classList.toggle("active", index === currentSlide);
    });

    // Update dots
    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentSlide);
    });

    // Update mini products
    miniProducts.forEach((product, index) => {
      product.classList.toggle("active", index === currentSlide);
    });

    // Update product data
    updateHeroProductData();
  }

  function updateHeroProductData() {
    const currentProduct = productData.find(
      (p) => p.id === parseInt(slides[currentSlide].dataset.product),
    );
    if (currentProduct) {
      // Update countdown if exists
      const countdown = document.querySelector(".countdown-timer");
      if (countdown) {
        startCountdown(countdown, 48); // 48 hours countdown
      }
    }
  }

  // Event listeners
  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      stopAutoSlide();
      currentSlide = (currentSlide - 1 + slides.length) % slides.length;
      updateSlider();
      startAutoSlide();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      stopAutoSlide();
      currentSlide = (currentSlide + 1) % slides.length;
      updateSlider();
      startAutoSlide();
    });
  }

  dots.forEach((dot, index) => {
    dot.addEventListener("click", function () {
      stopAutoSlide();
      currentSlide = index;
      updateSlider();
      startAutoSlide();
    });
  });

  miniProducts.forEach((product, index) => {
    product.addEventListener("click", function () {
      stopAutoSlide();
      currentSlide = index;
      updateSlider();
      startAutoSlide();
    });
  });

  // Pause on hover
  const heroSection = document.querySelector(".hero-section");
  if (heroSection) {
    heroSection.addEventListener("mouseenter", stopAutoSlide);
    heroSection.addEventListener("mouseleave", startAutoSlide);
  }

  // Initialize
  updateSlider();
  startAutoSlide();
}

function initCategories() {
  const container = document.querySelector(".categories-grid");
  if (!container) return;

  categoriesData.forEach((category) => {
    const categoryCard = createCategoryCard(category);
    container.appendChild(categoryCard);
  });
}

function createCategoryCard(category) {
  const card = document.createElement("div");
  card.className = "category-card";
  card.innerHTML = `
        <img src="${category.image}" alt="${category.name}" class="category-image">
        <div class="category-overlay">
            <h3>${category.name}</h3>
            <p>${category.count} Products</p>
            <a href="#" class="btn-outline">Shop Now</a>
        </div>
    `;

  card.addEventListener("click", function (e) {
    e.preventDefault();
    filterProductsByCategory(category.id);
    showToast(`Showing ${category.name} products`, "info");
  });

  return card;
}

function initProducts() {
  // Featured products
  renderFeaturedProducts();

  // Flash sale products
  renderFlashSaleProducts();

  // New arrivals
  renderNewArrivals();

  // Initialize product interactions
  initProductInteractions();
}

function renderFeaturedProducts() {
  const container = document.querySelector(".featured-grid");
  if (!container) return;

  // Filter featured products
  const featuredProducts = productData.slice(0, 8);

  featuredProducts.forEach((product) => {
    const productCard = createProductCard(product);
    container.appendChild(productCard);
  });
}

function renderFlashSaleProducts() {
  const container = document.querySelector(".flash-products");
  if (!container) return;

  const flashProducts = productData.filter((p) => p.discount >= 20).slice(0, 8);

  flashProducts.forEach((product) => {
    const productCard = createProductCard(product, "flash");
    container.appendChild(productCard);
  });

  // Initialize flash sale countdown
  initFlashSaleCountdown();
}

function renderNewArrivals() {
  const container = document.querySelector(".new-products");
  if (!container) return;

  // Filter new arrivals
  const newProducts = productData
    .filter((p) => p.tags.includes("new"))
    .slice(0, 8);

  newProducts.forEach((product) => {
    const productCard = createProductCard(product, "new");
    container.appendChild(productCard);
  });
}

function createProductCard(product, type = "normal") {
  const card = document.createElement("div");
  card.className = "product-card";
  card.dataset.id = product.id;
  card.dataset.category = product.category;

  const badges = [];
  if (product.discount >= 20)
    badges.push('<span class="badge sale">-' + product.discount + "%</span>");
  if (product.tags.includes("new"))
    badges.push('<span class="badge new">New</span>');
  if (product.stock < 10)
    badges.push('<span class="badge hot">Low Stock</span>');

  card.innerHTML = `
        <div class="product-badges">
            ${badges.join("")}
        </div>
        <div class="product-image-container">
            <img src="${product.images[0]}" alt="${product.name}" class="product-image">
            <div class="product-actions">
                <button class="action-btn quick-view" title="Quick View">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="action-btn add-to-wishlist" title="Add to Wishlist">
                    <i class="far fa-heart"></i>
                </button>
                <button class="action-btn add-to-compare" title="Compare">
                    <i class="fas fa-balance-scale"></i>
                </button>
                <button class="action-btn add-to-cart" title="Add to Cart">
                    <i class="fas fa-shopping-cart"></i>
                </button>
            </div>
        </div>
        <div class="product-info">
            <span class="product-category">${product.category}</span>
            <h3 class="product-title">
                <a href="#" class="product-link">${product.name}</a>
            </h3>
            <div class="product-rating">
                <div class="stars">
                    ${generateStars(product.rating)}
                </div>
                <span class="rating-count">(${product.reviewCount})</span>
            </div>
            <div class="product-features-list">
                ${
                  product.features
                    ? product.features
                        .slice(0, 3)
                        .map(
                          (f) =>
                            `<span><i class="fas fa-check"></i> ${f}</span>`,
                        )
                        .join("")
                    : ""
                }
            </div>
            <div class="product-price">
                <span class="price-current">${formatPrice(product.price)}</span>
                ${product.oldPrice ? `<span class="price-old">${formatPrice(product.oldPrice)}</span>` : ""}
                ${product.discount ? `<span class="price-discount">-${product.discount}%</span>` : ""}
            </div>

            <div class="product-meta">
                <span><i class="fas fa-box"></i> ${product.stock} in stock</span>
                <span><i class="fas fa-shipping-fast"></i> Free shipping</span>
            </div>
        </div>
    `;

  return card;
}

function initProductInteractions() {
  // Quick view
  document.addEventListener("click", function (e) {
    if (e.target.closest(".quick-view")) {
      const productId = e.target.closest(".product-card").dataset.id;
      const product = productData.find((p) => p.id == productId);
      if (product) {
        openQuickView(product);
      }
      e.preventDefault();
    }
  });

  // Add to wishlist
  document.addEventListener("click", function (e) {
    if (e.target.closest(".add-to-wishlist")) {
      const productId = e.target.closest(".product-card").dataset.id;
      const product = productData.find((p) => p.id == productId);
      if (product) {
        addToWishlist(product);
      }
      e.preventDefault();
    }
  });

  // Add to compare
  document.addEventListener("click", function (e) {
    if (e.target.closest(".add-to-compare")) {
      const productId = e.target.closest(".product-card").dataset.id;
      const product = productData.find((p) => p.id == productId);
      if (product) {
        addToCompare(product);
      }
      e.preventDefault();
    }
  });

  // Add to cart
  document.addEventListener("click", function (e) {
    if (e.target.closest(".add-to-cart")) {
      const productId = e.target.closest(".product-card").dataset.id;
      const product = productData.find((p) => p.id == productId);
      if (product) {
        addToCart(product);
      }
      e.preventDefault();
    }
  });

  // Product link
  document.addEventListener("click", function (e) {
    if (e.target.closest(".product-link")) {
      const productId = e.target.closest(".product-card").dataset.id;
      const product = productData.find((p) => p.id == productId);
      if (product) {
        openProductPage(product);
      }
      e.preventDefault();
    }
  });
}

// ============================================
// CART FUNCTIONALITY
// ============================================

function initCart() {
  const cartIcon = document.getElementById("cartIcon");
  const cartSidebar = document.getElementById("cartSidebar");
  const cartClose = document.getElementById("cartClose");
  const cartOverlay = document.getElementById("cartOverlay");

  if (cartIcon) {
    cartIcon.addEventListener("click", function (e) {
      e.preventDefault();
      openCart();
    });
  }

  if (cartClose) {
    cartClose.addEventListener("click", closeCart);
  }

  if (cartOverlay) {
    cartOverlay.addEventListener("click", closeCart);
  }

  // Update cart count
  updateCartCount();
}

function openCart() {
  const cartSidebar = document.getElementById("cartSidebar");
  const cartOverlay = document.getElementById("cartOverlay");

  if (cartSidebar && cartOverlay) {
    cartSidebar.classList.add("active");
    cartOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
    renderCartItems();
  }
}

function closeCart() {
  const cartSidebar = document.getElementById("cartSidebar");
  const cartOverlay = document.getElementById("cartOverlay");

  if (cartSidebar && cartOverlay) {
    cartSidebar.classList.remove("active");
    cartOverlay.classList.remove("active");
    document.body.style.overflow = "";
  }
}

function addToCart(product, quantity = 1) {
  const existingItem = cart.find((item) => item.id === product.id);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      quantity: quantity,
      maxStock: product.stock,
    });
  }

  saveCartToStorage();
  updateCartCount();
  renderCartItems();
  showToast(`${product.name} added to cart`, "success");

  // Update inventory
  updateInventory(product.id, -quantity);
}

function removeFromCart(productId) {
  const itemIndex = cart.findIndex((item) => item.id === productId);
  if (itemIndex > -1) {
    const item = cart[itemIndex];
    cart.splice(itemIndex, 1);
    saveCartToStorage();
    updateCartCount();
    renderCartItems();

    // Restore inventory
    updateInventory(productId, item.quantity);

    showToast("Item removed from cart", "info");
  }
}

function updateCartItemQuantity(productId, newQuantity) {
  const item = cart.find((item) => item.id === productId);
  if (item) {
    const quantityDiff = newQuantity - item.quantity;
    item.quantity = newQuantity;

    // Update inventory
    updateInventory(productId, -quantityDiff);

    saveCartToStorage();
    updateCartCount();
    renderCartItems();
  }
}

function saveCartToStorage() {
  localStorage.setItem("luxuryCart", JSON.stringify(cart));
}

function loadCartFromStorage() {
  const savedCart = localStorage.getItem("luxuryCart");
  if (savedCart) {
    cart = JSON.parse(savedCart);
    updateCartCount();
  }
}

function updateCartCount() {
  const cartCounts = document.querySelectorAll(".action-count");
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  cartCounts.forEach((count) => {
    count.textContent = totalItems;
  });
}

function renderCartItems() {
  const container = document.querySelector(".cart-items");
  const emptyState = document.querySelector(".cart-empty");
  const cartTotal = document.querySelector(".cart-total");

  if (!container) return;

  container.innerHTML = "";

  if (cart.length === 0) {
    if (emptyState) emptyState.style.display = "block";
    if (cartTotal) cartTotal.textContent = formatPrice(0);
    return;
  }

  if (emptyState) emptyState.style.display = "none";

  let total = 0;

  cart.forEach((item) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;

    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";
    cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <h4 class="cart-item-title">${item.name}</h4>
                <div class="cart-item-price">${formatPrice(item.price)}</div>
                <div class="cart-item-actions">
                    <div class="quantity-control">
                        <button class="quantity-btn minus" data-id="${item.id}">-</button>
                        <input type="number" class="quantity-input" value="${item.quantity}" min="1" max="${item.maxStock}" data-id="${item.id}">
                        <button class="quantity-btn plus" data-id="${item.id}">+</button>
                    </div>
                    <button class="remove-item" data-id="${item.id}" title="Remove">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;

    container.appendChild(cartItem);
  });

  if (cartTotal) cartTotal.textContent = formatPrice(total);

  // Add event listeners
  container.querySelectorAll(".quantity-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      const productId = parseInt(this.dataset.id);
      const input = this.parentElement.querySelector(".quantity-input");
      let quantity = parseInt(input.value);

      if (this.classList.contains("minus")) {
        quantity = Math.max(1, quantity - 1);
      } else if (this.classList.contains("plus")) {
        const max = parseInt(input.max);
        quantity = Math.min(max, quantity + 1);
      }

      input.value = quantity;
      updateCartItemQuantity(productId, quantity);
    });
  });

  container.querySelectorAll(".quantity-input").forEach((input) => {
    input.addEventListener("change", function () {
      const productId = parseInt(this.dataset.id);
      const quantity = parseInt(this.value);
      const max = parseInt(this.max);

      if (quantity >= 1 && quantity <= max) {
        updateCartItemQuantity(productId, quantity);
      } else {
        this.value = Math.max(1, Math.min(max, quantity));
      }
    });
  });

  container.querySelectorAll(".remove-item").forEach((btn) => {
    btn.addEventListener("click", function () {
      const productId = parseInt(this.dataset.id);
      removeFromCart(productId);
    });
  });
}

// ============================================
// WISHLIST FUNCTIONALITY
// ============================================

function initWishlist() {
  updateWishlistCount();
}

function addToWishlist(product) {
  if (!wishlist.find((item) => item.id === product.id)) {
    wishlist.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      addedAt: new Date().toISOString(),
    });

    saveWishlistToStorage();
    updateWishlistCount();
    showToast(`${product.name} added to wishlist`, "success");
  } else {
    showToast(`${product.name} is already in your wishlist`, "info");
  }
}

function removeFromWishlist(productId) {
  const itemIndex = wishlist.findIndex((item) => item.id === productId);
  if (itemIndex > -1) {
    wishlist.splice(itemIndex, 1);
    saveWishlistToStorage();
    updateWishlistCount();
    showToast("Item removed from wishlist", "info");
  }
}

function saveWishlistToStorage() {
  localStorage.setItem("luxuryWishlist", JSON.stringify(wishlist));
}

function loadWishlistFromStorage() {
  const savedWishlist = localStorage.getItem("luxuryWishlist");
  if (savedWishlist) {
    wishlist = JSON.parse(savedWishlist);
    updateWishlistCount();
  }
}

function updateWishlistCount() {
  const wishlistCounts = document.querySelectorAll(".wishlist .action-count");
  wishlistCounts.forEach((count) => {
    count.textContent = wishlist.length;
  });
}

// ============================================
// COMPARE FUNCTIONALITY
// ============================================

function initCompare() {
  updateCompareCount();
}

function addToCompare(product) {
  if (compareList.length >= 4) {
    showToast("You can compare up to 4 products at a time", "warning");
    return;
  }

  if (!compareList.find((item) => item.id === product.id)) {
    compareList.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      category: product.category,
      specifications: product.specifications,
    });

    saveCompareToStorage();
    updateCompareCount();
    showToast(`${product.name} added to compare`, "success");
  } else {
    showToast(`${product.name} is already in compare list`, "info");
  }
}

function saveCompareToStorage() {
  localStorage.setItem("luxuryCompare", JSON.stringify(compareList));
}

function loadCompareFromStorage() {
  const savedCompare = localStorage.getItem("luxuryCompare");
  if (savedCompare) {
    compareList = JSON.parse(savedCompare);
    updateCompareCount();
  }
}

function updateCompareCount() {
  const compareCounts = document.querySelectorAll(".compare .action-count");
  compareCounts.forEach((count) => {
    count.textContent = compareList.length;
  });
}

// ============================================
// USER MANAGEMENT
// ============================================

function initUserMenu() {
  const userMenuBtn = document.getElementById("userMenuBtn");
  const userDropdown = document.querySelector(".user-dropdown");

  if (userMenuBtn && userDropdown) {
    userMenuBtn.addEventListener("click", function (e) {
      e.preventDefault();
      userDropdown.classList.toggle("active");
    });

    // Close dropdown when clicking outside
    document.addEventListener("click", function (e) {
      if (!userMenuBtn.contains(e.target) && !userDropdown.contains(e.target)) {
        userDropdown.classList.remove("active");
      }
    });
  }

  // Initialize login/register modals
  initAuthModals();
}

function initAuthModals() {
  const loginBtn = document.getElementById("loginBtn");
  const registerBtn = document.getElementById("registerBtn");
  const loginModal = document.getElementById("loginModal");
  const loginClose = document.getElementById("loginClose");
  const loginOverlay = document.getElementById("loginOverlay");
  const loginTabs = document.querySelectorAll(".login-tab");

  if (loginBtn) {
    loginBtn.addEventListener("click", function (e) {
      e.preventDefault();
      openModal(loginModal);
      switchLoginTab("login");
    });
  }

  if (registerBtn) {
    registerBtn.addEventListener("click", function (e) {
      e.preventDefault();
      openModal(loginModal);
      switchLoginTab("register");
    });
  }

  if (loginClose) {
    loginClose.addEventListener("click", function () {
      closeModal(loginModal);
    });
  }

  if (loginOverlay) {
    loginOverlay.addEventListener("click", function () {
      closeModal(loginModal);
    });
  }

  loginTabs.forEach((tab) => {
    tab.addEventListener("click", function () {
      const tabName = this.dataset.tab;
      switchLoginTab(tabName);
    });
  });

  // Login form submission
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      handleLogin(this);
    });
  }

  // Register form submission
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
      e.preventDefault();
      handleRegistration(this);
    });
  }

  // Social login
  const socialLoginBtns = document.querySelectorAll(".btn-social");
  socialLoginBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const provider = this.classList.contains("google")
        ? "google"
        : "facebook";
      handleSocialLogin(provider);
    });
  });
}

function switchLoginTab(tabName) {
  const tabs = document.querySelectorAll(".login-tab");
  const forms = document.querySelectorAll(".login-form, .register-form");

  tabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.tab === tabName);
  });

  forms.forEach((form) => {
    form.classList.toggle("active", form.id === tabName + "Form");
  });
}

function handleLogin(form) {
  const email = form.querySelector('input[type="email"]').value;
  const password = form.querySelector('input[type="password"]').value;

  // Simulate API call
  setTimeout(() => {
    currentUser = {
      id: 1,
      name: "John Doe",
      email: email,
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    };

    localStorage.setItem("luxuryUser", JSON.stringify(currentUser));
    updateUserDisplay();
    closeModal(document.getElementById("loginModal"));
    showToast("Successfully logged in!", "success");
  }, 1000);
}

function handleRegistration(form) {
  const name = form.querySelector('input[type="text"]').value;
  const email = form.querySelector('input[type="email"]').value;
  const password = form.querySelector('input[type="password"]').value;

  // Simulate API call
  setTimeout(() => {
    currentUser = {
      id: Date.now(),
      name: name,
      email: email,
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    };

    localStorage.setItem("luxuryUser", JSON.stringify(currentUser));
    updateUserDisplay();
    closeModal(document.getElementById("loginModal"));
    showToast("Account created successfully!", "success");
  }, 1000);
}

function handleSocialLogin(provider) {
  // Simulate social login
  setTimeout(() => {
    currentUser = {
      id: Date.now(),
      name: provider === "google" ? "Google User" : "Facebook User",
      email: `user@${provider}.com`,
      avatar: `https://randomuser.me/api/portraits/men/${Math.floor(Math.random() * 100)}.jpg`,
    };

    localStorage.setItem("luxuryUser", JSON.stringify(currentUser));
    updateUserDisplay();
    closeModal(document.getElementById("loginModal"));
    showToast(`Logged in with ${provider}`, "success");
  }, 1000);
}

function updateUserDisplay() {
  const userInfo = document.querySelector(".user-info");
  if (userInfo && currentUser) {
    userInfo.querySelector("img").src = currentUser.avatar;
    userInfo.querySelector("h4").textContent = currentUser.name;
    userInfo.querySelector("p").textContent = currentUser.email;
  }
}

function loadUserData() {
  const savedUser = localStorage.getItem("luxuryUser");
  if (savedUser) {
    currentUser = JSON.parse(savedUser);
    updateUserDisplay();
  }
}

// ============================================
// SEARCH FUNCTIONALITY
// ============================================

function initSearch() {
  const searchInput = document.querySelector(".search-input");
  const searchBtn = document.querySelector(".search-btn");
  const searchContainer = document.querySelector(".search-container");

  if (!searchInput) return;

  // Show suggestions on focus
  searchInput.addEventListener("focus", function () {
    searchContainer.classList.add("active");
    showSearchSuggestions(this.value);
  });

  // Hide suggestions on blur (with delay)
  searchInput.addEventListener("blur", function () {
    setTimeout(() => {
      searchContainer.classList.remove("active");
    }, 200);
  });

  // Real-time suggestions
  searchInput.addEventListener("input", function () {
    showSearchSuggestions(this.value);
  });

  // Search on enter
  searchInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      performSearch(this.value);
    }
  });

  // Search button
  if (searchBtn) {
    searchBtn.addEventListener("click", function () {
      performSearch(searchInput.value);
    });
  }

  // Voice search
  initVoiceSearch();

  // AI search suggestions
  initAISearch();
}

function showSearchSuggestions(query) {
  const suggestionsContainer = document.querySelector(
    ".search-suggestions-advanced",
  );
  if (!suggestionsContainer) return;

  if (!query.trim()) {
    suggestionsContainer.classList.remove("active");
    return;
  }

  // Show loading state
  suggestionsContainer.innerHTML =
    '<div class="loading">Loading suggestions...</div>';
  suggestionsContainer.classList.add("active");

  // Simulate API call
  setTimeout(() => {
    const suggestions = generateSearchSuggestions(query);
    renderSearchSuggestions(suggestions, query);

    // Add to search history
    if (query.length > 2) {
      addToSearchHistory(query);
    }
  }, 300);
}

function generateSearchSuggestions(query) {
  const lowerQuery = query.toLowerCase();

  // Product matches
  const productMatches = productData
    .filter(
      (product) =>
        product.name.toLowerCase().includes(lowerQuery) ||
        product.category.toLowerCase().includes(lowerQuery) ||
        product.tags.some((tag) => tag.toLowerCase().includes(lowerQuery)),
    )
    .slice(0, 6);

  // Category matches
  const categoryMatches = categoriesData
    .filter(
      (category) =>
        category.name.toLowerCase().includes(lowerQuery) ||
        category.subcategories.some((sub) =>
          sub.toLowerCase().includes(lowerQuery),
        ),
    )
    .slice(0, 4);

  // Trending searches
  const trendingMatches = searchHistory
    .filter((term) => term.toLowerCase().includes(lowerQuery))
    .slice(0, 5);

  return {
    products: productMatches,
    categories: categoryMatches,
    trending: trendingMatches,
  };
}

function renderSearchSuggestions(suggestions, query) {
  const container = document.querySelector(".search-suggestions-advanced");
  if (!container) return;

  let html = '<div class="suggestions-grid">';

  // Products column
  if (suggestions.products.length > 0) {
    html += '<div class="suggested-products">';
    suggestions.products.forEach((product) => {
      html += `
                <div class="suggested-product" data-id="${product.id}">
                    <img src="${product.images[0]}" alt="${product.name}">
                    <h5>${highlightText(product.name, query)}</h5>
                    <div class="price">${formatPrice(product.price)}</div>
                </div>
            `;
    });
    html += "</div>";
  }

  // Categories and trending column
  html += '<div class="suggestions-sidebar">';

  if (suggestions.categories.length > 0) {
    html += '<div class="search-categories">';
    html += "<h4>Categories</h4><ul>";
    suggestions.categories.forEach((category) => {
      html += `<li><a href="#">${highlightText(category.name, query)}</a></li>`;
    });
    html += "</ul></div>";
  }

  if (suggestions.trending.length > 0) {
    html += '<div class="search-trending">';
    html += "<h4>Trending Searches</h4><ul>";
    suggestions.trending.forEach((term) => {
      html += `<li><a href="#">${highlightText(term, query)}</a></li>`;
    });
    html += "</ul></div>";
  }

  // Recent searches
  if (searchHistory.length > 0) {
    html += '<div class="search-recent">';
    html += '<h4>Recent Searches</h4><div class="recent-searches">';
    searchHistory.slice(0, 5).forEach((term) => {
      html += `<span class="recent-search">${term}</span>`;
    });
    html += "</div></div>";
  }

  html += "</div></div>";

  // AI suggestions
  html += '<div class="ai-suggestions">';
  html +=
    '<div class="ai-suggestion-title"><i class="fas fa-robot"></i> AI Suggestions</div>';
  html += '<div class="ai-suggestion-list">';
  html +=
    '<div class="ai-suggestion-item"><i class="fas fa-lightbulb"></i> Try searching for "gaming laptops under $1000"</div>';
  html +=
    '<div class="ai-suggestion-item"><i class="fas fa-lightbulb"></i> Looking for gifts? Try "birthday gifts for him"</div>';
  html += "</div></div>";

  container.innerHTML = html;
  container.classList.add("active");

  // Add event listeners
  container.querySelectorAll(".suggested-product").forEach((item) => {
    item.addEventListener("click", function () {
      const productId = this.dataset.id;
      const product = productData.find((p) => p.id == productId);
      if (product) {
        openProductPage(product);
        container.classList.remove("active");
      }
    });
  });

  container.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const searchTerm = this.textContent;
      performSearch(searchTerm);
      container.classList.remove("active");
    });
  });

  container.querySelectorAll(".recent-search").forEach((item) => {
    item.addEventListener("click", function () {
      performSearch(this.textContent);
      container.classList.remove("active");
    });
  });
}

function performSearch(query) {
  if (!query.trim()) return;

  // Add to search history
  addToSearchHistory(query);

  // Show loading state
  showToast(`Searching for "${query}"...`, "info");

  // Simulate search
  setTimeout(() => {
    const results = productData.filter(
      (product) =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase()),
    );

    if (results.length > 0) {
      showSearchResults(results, query);
      showToast(`Found ${results.length} results for "${query}"`, "success");
    } else {
      showToast(`No results found for "${query}"`, "warning");
      showSearchResults([], query);
    }

    // Close suggestions
    const container = document.querySelector(".search-suggestions-advanced");
    if (container) container.classList.remove("active");
  }, 500);
}

function showSearchResults(results, query) {
  // In a real app, this would navigate to a search results page
  // For now, we'll filter the featured products grid
  const featuredGrid = document.querySelector(".featured-grid");
  if (featuredGrid) {
    featuredGrid.innerHTML = "";

    if (results.length === 0) {
      featuredGrid.innerHTML = `
                <div class="no-results">
                    <i class="fas fa-search"></i>
                    <h3>No products found for "${query}"</h3>
                    <p>Try different keywords or browse categories</p>
                </div>
            `;
      return;
    }

    results.forEach((product) => {
      const productCard = createProductCard(product);
      featuredGrid.appendChild(productCard);
    });

    // Scroll to results
    featuredGrid.scrollIntoView({ behavior: "smooth" });
  }
}

function addToSearchHistory(term) {
  // Remove if already exists
  searchHistory = searchHistory.filter(
    (t) => t.toLowerCase() !== term.toLowerCase(),
  );

  // Add to beginning
  searchHistory.unshift(term);

  // Keep only last 10
  searchHistory = searchHistory.slice(0, 10);

  // Save to storage
  localStorage.setItem("luxurySearchHistory", JSON.stringify(searchHistory));
}

function loadSearchHistory() {
  const savedHistory = localStorage.getItem("luxurySearchHistory");
  if (savedHistory) {
    searchHistory = JSON.parse(savedHistory);
  }
}

// ============================================
// FILTERS & SORTING
// ============================================

function initFilters() {
  const filterTabs = document.querySelectorAll(".filter-tab");
  const priceRange = document.querySelector(".price-range-slider");

  // Category filter tabs
  filterTabs.forEach((tab) => {
    tab.addEventListener("click", function () {
      const category = this.dataset.category;

      // Update active state
      filterTabs.forEach((t) => t.classList.remove("active"));
      this.classList.add("active");

      // Filter products
      filterProductsByCategory(category);
    });
  });

  // Price range filter
  if (priceRange) {
    initPriceRangeSlider();
  }

  // Sort functionality
  initSorting();
}

function filterProductsByCategory(category) {
  const container = document.querySelector(".featured-grid");
  if (!container) return;

  container.innerHTML = "";

  let filteredProducts;
  if (category === "all") {
    filteredProducts = productData.slice(0, 8);
  } else {
    filteredProducts = productData
      .filter((product) => product.category === category)
      .slice(0, 8);
  }

  filteredProducts.forEach((product) => {
    const productCard = createProductCard(product);
    container.appendChild(productCard);
  });

  // Reinitialize product interactions
  initProductInteractions();
}

function initPriceRangeSlider() {
  const rangeInput = document.querySelectorAll(".range-input input");
  const priceInput = document.querySelectorAll(".price-input input");
  const progress = document.querySelector(".range-slider .progress");

  if (!rangeInput.length || !priceInput.length || !progress) return;

  let priceGap = 1000;
  let minVal = parseInt(rangeInput[0].value);
  let maxVal = parseInt(rangeInput[1].value);

  // Update progress bar
  function updateProgress() {
    progress.style.left = (minVal / rangeInput[0].max) * 100 + "%";
    progress.style.right = 100 - (maxVal / rangeInput[1].max) * 100 + "%";
  }

  // Update price inputs
  function updatePriceInputs() {
    priceInput[0].value = minVal;
    priceInput[1].value = maxVal;
  }

  // Range input event
  rangeInput.forEach((input) => {
    input.addEventListener("input", function () {
      let minVal = parseInt(rangeInput[0].value);
      let maxVal = parseInt(rangeInput[1].value);

      if (maxVal - minVal < priceGap) {
        if (this === rangeInput[0]) {
          rangeInput[0].value = maxVal - priceGap;
        } else {
          rangeInput[1].value = minVal + priceGap;
        }
      } else {
        updateProgress();
        updatePriceInputs();
        filterByPrice(minVal, maxVal);
      }
    });
  });

  // Price input event
  priceInput.forEach((input) => {
    input.addEventListener("input", function () {
      let minVal = parseInt(priceInput[0].value);
      let maxVal = parseInt(priceInput[1].value);

      if (maxVal - minVal >= priceGap && maxVal <= 10000 && minVal >= 0) {
        if (this === priceInput[0]) {
          rangeInput[0].value = minVal;
        } else {
          rangeInput[1].value = maxVal;
        }
        updateProgress();
        filterByPrice(minVal, maxVal);
      }
    });
  });

  // Initialize
  updateProgress();
  updatePriceInputs();
}

function filterByPrice(minPrice, maxPrice) {
  const container = document.querySelector(".featured-grid");
  if (!container) return;

  const filteredProducts = productData
    .filter((product) => product.price >= minPrice && product.price <= maxPrice)
    .slice(0, 8);

  container.innerHTML = "";

  if (filteredProducts.length === 0) {
    container.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>No products in this price range</h3>
                <p>Try adjusting your price filters</p>
            </div>
        `;
    return;
  }

  filteredProducts.forEach((product) => {
    const productCard = createProductCard(product);
    container.appendChild(productCard);
  });

  // Reinitialize product interactions
  initProductInteractions();
}

function initSorting() {
  // This would be implemented on product listing pages
  // For now, we'll add a sort dropdown to featured products
  const sectionHeader = document.querySelector(
    ".featured-products .section-header",
  );
  if (sectionHeader) {
    const sortSelect = document.createElement("select");
    sortSelect.className = "sort-select";
    sortSelect.innerHTML = `
            <option value="default">Sort by: Default</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Rating</option>
            <option value="newest">Newest</option>
            <option value="discount">Discount</option>
        `;

    sectionHeader.appendChild(sortSelect);

    sortSelect.addEventListener("change", function () {
      sortProducts(this.value);
    });
  }
}

function sortProducts(sortBy) {
  const container = document.querySelector(".featured-grid");
  if (!container) return;

  let sortedProducts = [...productData];

  switch (sortBy) {
    case "price-low":
      sortedProducts.sort((a, b) => a.price - b.price);
      break;
    case "price-high":
      sortedProducts.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      sortedProducts.sort((a, b) => b.rating - a.rating);
      break;
    case "newest":
      sortedProducts.sort(
        (a, b) => b.tags.includes("new") - a.tags.includes("new"),
      );
      break;
    case "discount":
      sortedProducts.sort((a, b) => (b.discount || 0) - (a.discount || 0));
      break;
  }

  sortedProducts = sortedProducts.slice(0, 8);

  container.innerHTML = "";
  sortedProducts.forEach((product) => {
    const productCard = createProductCard(product);
    container.appendChild(productCard);
  });

  // Reinitialize product interactions
  initProductInteractions();
}

// ============================================
// MODALS & DIALOGS
// ============================================

function initModals() {
  // Quick view modal
  initQuickViewModal();

  // Product tour
  initProductTour();

  // Size guide
  initSizeGuide();

  // Product customizer
  initProductCustomizer();
}

function initQuickViewModal() {
  const modal = document.getElementById("quickViewModal");
  const overlay = document.getElementById("quickViewOverlay");

  if (!modal || !overlay) return;

  overlay.addEventListener("click", function () {
    closeQuickView();
  });
}

function openQuickView(product) {
  const modal = document.getElementById("quickViewModal");
  const content = document.querySelector(".quick-view-content");

  if (!modal || !content) return;

  // Generate quick view content
  content.innerHTML = generateQuickViewHTML(product);

  // Show modal
  modal.classList.add("active");
  document.body.style.overflow = "hidden";

  // Initialize quick view interactions
  initQuickViewInteractions(product);
}

function closeQuickView() {
  const modal = document.getElementById("quickViewModal");
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
}

function generateQuickViewHTML(product) {
  return `
        <div class="quick-view-container">
            <button class="modal-close" onclick="closeQuickView()">
                <i class="fas fa-times"></i>
            </button>
            <div class="quick-view-grid">
                <div class="product-gallery">
                    <div class="gallery-thumbs">
                        ${product.images
                          .map(
                            (img, index) => `
                            <img src="${img}" alt="${product.name} - ${index + 1}" 
                                 class="gallery-thumb ${index === 0 ? "active" : ""}"
                                 data-index="${index}">
                        `,
                          )
                          .join("")}
                    </div>
                    <div class="gallery-main">
                        <img src="${product.images[0]}" alt="${product.name}" class="gallery-main-image">
                        <button class="gallery-zoom">
                            <i class="fas fa-search-plus"></i>
                        </button>
                    </div>
                </div>
                <div class="product-details">
                    <h2 class="product-title">${product.name}</h2>
                    <div class="product-rating">
                        <div class="stars">
                            ${generateStars(product.rating)}
                        </div>
                        <span class="rating-count">${product.reviewCount} reviews</span>
                        <span class="inventory-status ${getInventoryStatus(product.stock)}">
                            ${getInventoryStatusText(product.stock)}
                        </span>
                    </div>
                    <div class="product-price">
                        <span class="price-current">${formatPrice(product.price)}</span>
                        ${product.oldPrice ? `<span class="price-old">${formatPrice(product.oldPrice)}</span>` : ""}
                        ${product.discount ? `<span class="price-discount">-${product.discount}%</span>` : ""}
                    </div>
                    <div class="product-description">
                        <p>${product.description}</p>
                    </div>
                    <div class="product-features">
                        <h4>Key Features</h4>
                        <ul>
                            ${product.features.map((f) => `<li><i class="fas fa-check"></i> ${f}</li>`).join("")}
                        </ul>
                    </div>
                    ${
                      product.colors.length > 0
                        ? `
                    <div class="product-colors">
                        <h4>Available Colors</h4>
                        <div class="color-options">
                            ${product.colors
                              .map(
                                (color, index) => `
                                <span class="color-option ${index === 0 ? "active" : ""}" 
                                      style="background-color: ${getColorHex(color)}"
                                      data-color="${color}"></span>
                            `,
                              )
                              .join("")}
                        </div>
                    </div>
                    `
                        : ""
                    }
                    ${
                      product.sizes.length > 0
                        ? `
                    <div class="product-sizes">
                        <h4>Select Size</h4>
                        <div class="size-selector">
                            ${product.sizes
                              .map(
                                (size) => `
                                <span class="size-option">${size}</span>
                            `,
                              )
                              .join("")}
                        </div>
                    </div>
                    `
                        : ""
                    }
                    <div class="product-quantity">
                        <h4>Quantity</h4>
                        <div class="quantity-input-group">
                            <button class="quantity-btn minus">-</button>
                            <input type="number" class="quantity-input" value="1" min="1" max="${product.stock}">
                            <button class="quantity-btn plus">+</button>
                        </div>
                        <span class="stock-info">${product.stock} items available</span>
                    </div>
                    <div class="product-actions">
                        <button class="btn-primary add-to-cart-quick" data-id="${product.id}">
                            <i class="fas fa-shopping-cart"></i> Add to Cart
                        </button>
                        <button class="btn-secondary add-to-wishlist-quick" data-id="${product.id}">
                            <i class="far fa-heart"></i> Add to Wishlist
                        </button>
                        <button class="btn-outline add-to-compare-quick" data-id="${product.id}">
                            <i class="fas fa-balance-scale"></i> Compare
                        </button>
                    </div>
                    <div class="product-meta">
                        <div class="meta-item">
                            <i class="fas fa-shipping-fast"></i>
                            <span>${product.shipping}</span>
                        </div>
                        <div class="meta-item">
                            <i class="fas fa-undo-alt"></i>
                            <span>${product.returnPolicy}</span>
                        </div>
                        <div class="meta-item">
                            <i class="fas fa-shield-alt"></i>
                            <span>${product.warranty}</span>
                        </div>
                        ${
                          product.sustainability
                            ? `
                        <div class="meta-item">
                            <i class="fas fa-leaf"></i>
                            <span>${product.sustainability}</span>
                        </div>
                        `
                            : ""
                        }
                    </div>
                </div>
            </div>
            <div class="product-tabs">
                <div class="tab-header">
                    <button class="tab-btn active" data-tab="description">Description</button>
                    <button class="tab-btn" data-tab="specifications">Specifications</button>
                    <button class="tab-btn" data-tab="reviews">Reviews</button>
                    <button class="tab-btn" data-tab="shipping">Shipping</button>
                </div>
                <div class="tab-content active" id="description">
                    <p>${product.description}</p>
                </div>
                <div class="tab-content" id="specifications">
                    <table class="specifications-table">
                        ${Object.entries(product.specifications || {})
                          .map(
                            ([key, value]) => `
                            <tr>
                                <th>${key}</th>
                                <td>${value}</td>
                            </tr>
                        `,
                          )
                          .join("")}
                    </table>
                </div>
                <div class="tab-content" id="reviews">
                    <div class="review-summary">
                        <div class="average-rating">
                            <span class="rating-value">${product.rating}</span>
                            <div class="stars">${generateStars(product.rating)}</div>
                            <span class="rating-count">${product.reviewCount} reviews</span>
                        </div>
                        <button class="btn-primary write-review">Write a Review</button>
                    </div>
                </div>
                <div class="tab-content" id="shipping">
                    <p>${product.shipping}</p>
                </div>
            </div>
        </div>
    `;
}

function initQuickViewInteractions(product) {
  // Gallery thumbnails
  const thumbs = document.querySelectorAll(".gallery-thumb");
  const mainImage = document.querySelector(".gallery-main-image");
  const zoomBtn = document.querySelector(".gallery-zoom");

  thumbs.forEach((thumb) => {
    thumb.addEventListener("click", function () {
      const index = this.dataset.index;
      mainImage.src = product.images[index];

      thumbs.forEach((t) => t.classList.remove("active"));
      this.classList.add("active");
    });
  });

  // Zoom functionality
  if (zoomBtn) {
    zoomBtn.addEventListener("click", function () {
      mainImage.classList.toggle("zoomed");
      this.innerHTML = mainImage.classList.contains("zoomed")
        ? '<i class="fas fa-search-minus"></i>'
        : '<i class="fas fa-search-plus"></i>';
    });
  }

  // Color options
  const colorOptions = document.querySelectorAll(".color-option");
  colorOptions.forEach((option) => {
    option.addEventListener("click", function () {
      colorOptions.forEach((opt) => opt.classList.remove("active"));
      this.classList.add("active");
      // In a real app, you would update the product images based on color
    });
  });

  // Size options
  const sizeOptions = document.querySelectorAll(".size-option");
  sizeOptions.forEach((option) => {
    option.addEventListener("click", function () {
      sizeOptions.forEach((opt) => opt.classList.remove("active"));
      this.classList.add("active");
    });
  });

  // Quantity control
  const quantityInput = document.querySelector(".quantity-input");
  const minusBtn = document.querySelector(".quantity-btn.minus");
  const plusBtn = document.querySelector(".quantity-btn.plus");

  minusBtn.addEventListener("click", function () {
    let value = parseInt(quantityInput.value);
    if (value > 1) {
      quantityInput.value = value - 1;
    }
  });

  plusBtn.addEventListener("click", function () {
    let value = parseInt(quantityInput.value);
    const max = parseInt(quantityInput.max);
    if (value < max) {
      quantityInput.value = value + 1;
    }
  });

  // Add to cart from quick view
  const addToCartBtn = document.querySelector(".add-to-cart-quick");
  addToCartBtn.addEventListener("click", function () {
    const quantity = parseInt(quantityInput.value);
    addToCart(product, quantity);
    closeQuickView();
  });

  // Add to wishlist from quick view
  const addToWishlistBtn = document.querySelector(".add-to-wishlist-quick");
  addToWishlistBtn.addEventListener("click", function () {
    addToWishlist(product);
  });

  // Add to compare from quick view
  const addToCompareBtn = document.querySelector(".add-to-compare-quick");
  addToCompareBtn.addEventListener("click", function () {
    addToCompare(product);
  });

  // Tab switching
  const tabBtns = document.querySelectorAll(".tab-btn");
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const tabName = this.dataset.tab;

      // Update active tab button
      tabBtns.forEach((b) => b.classList.remove("active"));
      this.classList.add("active");

      // Show corresponding content
      document.querySelectorAll(".tab-content").forEach((content) => {
        content.classList.remove("active");
      });
      document.getElementById(tabName).classList.add("active");
    });
  });

  // Write review
  const writeReviewBtn = document.querySelector(".write-review");
  if (writeReviewBtn) {
    writeReviewBtn.addEventListener("click", function () {
      openReviewModal(product);
    });
  }
}

// ============================================
// NOTIFICATIONS
// ============================================

function initNotifications() {
  // Load notifications from storage
  loadNotifications();

  // Initialize notification bell
  const notificationBell = document.querySelector(".notification-bell");
  const notificationPanel = document.querySelector(".notification-panel");

  if (notificationBell && notificationPanel) {
    notificationBell.addEventListener("click", function (e) {
      e.stopPropagation();
      notificationPanel.classList.toggle("active");
      markNotificationsAsRead();
    });

    // Close panel when clicking outside
    document.addEventListener("click", function (e) {
      if (
        !notificationBell.contains(e.target) &&
        !notificationPanel.contains(e.target)
      ) {
        notificationPanel.classList.remove("active");
      }
    });
  }

  // Start notification service
  startNotificationService();
}

function loadNotifications() {
  const savedNotifications = localStorage.getItem("luxuryNotifications");
  if (savedNotifications) {
    notifications = JSON.parse(savedNotifications);
    updateNotificationBadge();
    renderNotifications();
  }
}

function saveNotifications() {
  localStorage.setItem("luxuryNotifications", JSON.stringify(notifications));
}

function addNotification(title, message, type = "info", action = null) {
  const notification = {
    id: Date.now(),
    title,
    message,
    type,
    action,
    read: false,
    timestamp: new Date().toISOString(),
    date: new Date().toLocaleDateString(),
    time: new Date().toLocaleTimeString(),
  };

  notifications.unshift(notification);

  // Keep only last 50 notifications
  if (notifications.length > 50) {
    notifications = notifications.slice(0, 50);
  }

  saveNotifications();
  updateNotificationBadge();
  renderNotifications();

  // Show toast for important notifications
  if (type === "important") {
    showToast(message, "info");
  }

  return notification;
}

function markNotificationsAsRead() {
  let hasUnread = false;

  notifications.forEach((notification) => {
    if (!notification.read) {
      notification.read = true;
      hasUnread = true;
    }
  });

  if (hasUnread) {
    saveNotifications();
    updateNotificationBadge();
    renderNotifications();
  }
}

function updateNotificationBadge() {
  const bell = document.querySelector(".notification-bell");
  const unreadCount = notifications.filter((n) => !n.read).length;

  if (bell) {
    if (unreadCount > 0) {
      bell.classList.add("has-notifications");
      bell.setAttribute("data-count", unreadCount);
    } else {
      bell.classList.remove("has-notifications");
      bell.removeAttribute("data-count");
    }
  }
}

function renderNotifications() {
  const container = document.querySelector(".notification-body");
  if (!container) return;

  if (notifications.length === 0) {
    container.innerHTML = `
            <div class="notification-empty">
                <i class="fas fa-bell-slash"></i>
                <p>No notifications yet</p>
            </div>
        `;
    return;
  }

  container.innerHTML = notifications
    .map(
      (notification) => `
        <div class="notification-item ${notification.read ? "" : "unread"}" data-id="${notification.id}">
            <div class="notification-icon">
                <i class="fas fa-${getNotificationIcon(notification.type)}"></i>
            </div>
            <div class="notification-content">
                <div class="notification-title">${notification.title}</div>
                <div class="notification-message">${notification.message}</div>
                <div class="notification-time">
                    <i class="far fa-clock"></i>
                    ${notification.date} ${notification.time}
                </div>
            </div>
            ${!notification.read ? '<div class="notification-dot"></div>' : ""}
        </div>
    `,
    )
    .join("");

  // Add click handlers
  container.querySelectorAll(".notification-item").forEach((item) => {
    item.addEventListener("click", function () {
      const notificationId = parseInt(this.dataset.id);
      const notification = notifications.find((n) => n.id === notificationId);

      if (notification && notification.action) {
        handleNotificationAction(notification.action);
      }

      // Mark as read
      notification.read = true;
      saveNotifications();
      updateNotificationBadge();
      renderNotifications();
    });
  });
}

function getNotificationIcon(type) {
  const icons = {
    info: "info-circle",
    success: "check-circle",
    warning: "exclamation-triangle",
    error: "times-circle",
    important: "exclamation-circle",
    cart: "shopping-cart",
    wishlist: "heart",
    order: "box",
    shipping: "shipping-fast",
    promo: "tag",
  };

  return icons[type] || "bell";
}

function handleNotificationAction(action) {
  switch (action.type) {
    case "open_product":
      const product = productData.find((p) => p.id === action.productId);
      if (product) {
        openQuickView(product);
      }
      break;
    case "open_cart":
      openCart();
      break;
    case "open_wishlist":
      // Open wishlist page
      showToast("Opening wishlist...", "info");
      break;
    case "open_order":
      // Open order details
      showToast("Opening order details...", "info");
      break;
    case "apply_promo":
      // Apply promo code
      applyPromoCode(action.code);
      break;
  }
}

function startNotificationService() {
  // Simulate real-time notifications
  notificationInterval = setInterval(() => {
    // Random notifications
    if (Math.random() > 0.7) {
      const notificationTypes = [
        {
          title: "Flash Sale Alert",
          message: "New flash sale started! Up to 60% off on selected items.",
          type: "promo",
          action: {
            type: "open_product",
            productId: Math.floor(Math.random() * productData.length) + 1,
          },
        },
        {
          title: "Price Drop",
          message: "A product in your wishlist has dropped in price!",
          type: "wishlist",
          action: { type: "open_wishlist" },
        },
        {
          title: "Order Update",
          message:
            "Your order #ORD" +
            Math.floor(Math.random() * 10000) +
            " has been shipped.",
          type: "shipping",
          action: { type: "open_order" },
        },
      ];

      const randomNotification =
        notificationTypes[Math.floor(Math.random() * notificationTypes.length)];
      addNotification(
        randomNotification.title,
        randomNotification.message,
        randomNotification.type,
        randomNotification.action,
      );
    }
  }, 30000); // Every 30 seconds
}

// ============================================
// BACK TO TOP
// ============================================

function initBackToTop() {
  const backToTopBtn = document.getElementById("backToTop");

  if (!backToTopBtn) return;

  // Show/hide button based on scroll position
  function toggleBackToTop() {
    if (window.pageYOffset > 300) {
      backToTopBtn.classList.add("visible");
    } else {
      backToTopBtn.classList.remove("visible");
    }
  }

  // Scroll to top
  backToTopBtn.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  // Initial check
  toggleBackToTop();

  // Listen for scroll events
  window.addEventListener("scroll", toggleBackToTop);
}

// ============================================
// THEME MANAGEMENT
// ============================================

function initTheme() {
  const themeToggle = document.querySelector(".theme-toggle");

  // Load saved theme
  if (darkMode) {
    document.body.classList.add("dark-mode");
  }

  // Create theme toggle if it doesn't exist
  if (!themeToggle) {
    createThemeToggle();
  } else {
    themeToggle.addEventListener("click", toggleTheme);
  }

  // Listen for system theme changes
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  mediaQuery.addEventListener("change", handleSystemThemeChange);

  // Initialize theme-related components
  initThemeDependentComponents();
}

function createThemeToggle() {
  const toggle = document.createElement("button");
  toggle.className = "theme-toggle";
  toggle.innerHTML = '<i class="fas fa-moon"></i><i class="fas fa-sun"></i>';
  toggle.title = "Toggle dark mode";

  document.body.appendChild(toggle);

  toggle.addEventListener("click", toggleTheme);
}

function toggleTheme() {
  darkMode = !darkMode;
  document.body.classList.toggle("dark-mode", darkMode);
  localStorage.setItem("luxuryDarkMode", darkMode);

  // Update theme toggle icon
  const themeToggle = document.querySelector(".theme-toggle");
  if (themeToggle) {
    const moonIcon = themeToggle.querySelector(".fa-moon");
    const sunIcon = themeToggle.querySelector(".fa-sun");

    if (darkMode) {
      moonIcon.style.display = "none";
      sunIcon.style.display = "inline-block";
    } else {
      moonIcon.style.display = "inline-block";
      sunIcon.style.display = "none";
    }
  }

  // Show notification
  showToast(`${darkMode ? "Dark" : "Light"} mode activated`, "info");

  // Update theme-dependent components
  updateThemeDependentComponents();
}

function handleSystemThemeChange(e) {
  // If user hasn't set a preference, follow system
  if (!localStorage.getItem("luxuryDarkMode")) {
    darkMode = e.matches;
    document.body.classList.toggle("dark-mode", darkMode);
    updateThemeDependentComponents();
  }
}

function initThemeDependentComponents() {
  // Add theme-specific classes to elements
  document
    .querySelectorAll(".product-card, .testimonial-card, .faq-accordion")
    .forEach((element) => {
      element.classList.add("theme-dependent");
    });
}

function updateThemeDependentComponents() {
  // Update any components that need theme-specific adjustments
  const themeDependentElements = document.querySelectorAll(".theme-dependent");

  themeDependentElements.forEach((element) => {
    // Update styles or classes as needed
    if (darkMode) {
      element.classList.add("dark-theme");
      element.classList.remove("light-theme");
    } else {
      element.classList.add("light-theme");
      element.classList.remove("dark-theme");
    }
  });
}

// ============================================
// CURRENCY MANAGEMENT
// ============================================

function initCurrency() {
  // Update all prices on page
  updateCurrency();

  // Listen for currency changes
  const currencySelect = document.getElementById("currency");
  if (currencySelect) {
    currencySelect.addEventListener("change", function () {
      currentCurrency = this.value;
      localStorage.setItem("luxuryCurrency", currentCurrency);
      updateCurrency();
      showToast(`Currency changed to ${this.value}`, "info");
    });
  }
}

function updateCurrency() {
  // Update currency symbol in UI
  const currencySymbols = {
    USD: "$",
    EUR: "€",
    GBP: "£",
    JPY: "¥",
    CAD: "C$",
    AUD: "A$",
    CNY: "¥",
    INR: "₹",
  };

  const symbol = currencySymbols[currentCurrency] || "$";

  // Update currency displays
  document.querySelectorAll(".currency-symbol").forEach((element) => {
    element.textContent = symbol;
  });

  // Update product prices
  updateProductPrices();

  // Update cart total
  updateCartCurrency();
}

function updateProductPrices() {
  const rate = exchangeRates[currentCurrency] || 1;

  // Update product cards
  document.querySelectorAll(".product-card").forEach((card) => {
    const priceElement = card.querySelector(".price-current");
    const oldPriceElement = card.querySelector(".price-old");

    if (priceElement) {
      const basePrice =
        parseFloat(priceElement.dataset.basePrice) ||
        extractBasePrice(priceElement.textContent);
      const convertedPrice = basePrice * rate;
      priceElement.textContent = formatPrice(convertedPrice, currentCurrency);
    }

    if (oldPriceElement) {
      const baseOldPrice =
        parseFloat(oldPriceElement.dataset.basePrice) ||
        extractBasePrice(oldPriceElement.textContent);
      const convertedOldPrice = baseOldPrice * rate;
      oldPriceElement.textContent = formatPrice(
        convertedOldPrice,
        currentCurrency,
      );
    }
  });
}

function updateCartCurrency() {
  const rate = exchangeRates[currentCurrency] || 1;

  // Update cart items
  document.querySelectorAll(".cart-item-price").forEach((element) => {
    const basePrice =
      parseFloat(element.dataset.basePrice) ||
      extractBasePrice(element.textContent);
    const convertedPrice = basePrice * rate;
    element.textContent = formatPrice(convertedPrice, currentCurrency);
  });

  // Update cart total
  const cartTotal = document.querySelector(".cart-total");
  if (cartTotal) {
    const baseTotal =
      parseFloat(cartTotal.dataset.baseTotal) ||
      extractBasePrice(cartTotal.textContent);
    const convertedTotal = baseTotal * rate;
    cartTotal.textContent = formatPrice(convertedTotal, currentCurrency);
  }
}

function formatPrice(price, currency = currentCurrency) {
  const symbols = {
    USD: "$",
    EUR: "€",
    GBP: "£",
    JPY: "¥",
    CAD: "C$",
    AUD: "A$",
    CNY: "¥",
    INR: "₹",
  };

  const symbol = symbols[currency] || "$";
  const formattedPrice = new Intl.NumberFormat(
    getLocaleFromCurrency(currency),
    {
      style: "currency",
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    },
  ).format(price);

  return formattedPrice;
}

function getLocaleFromCurrency(currency) {
  const locales = {
    USD: "en-US",
    EUR: "de-DE",
    GBP: "en-GB",
    JPY: "ja-JP",
    CAD: "en-CA",
    AUD: "en-AU",
    CNY: "zh-CN",
    INR: "en-IN",
  };

  return locales[currency] || "en-US";
}

function extractBasePrice(priceString) {
  // Extract numeric value from price string
  const match = priceString.replace(/[^0-9.-]+/g, "");
  return parseFloat(match) || 0;
}

// ============================================
// LANGUAGE MANAGEMENT
// ============================================

function initLanguage() {
  // Load saved language
  const savedLanguage = localStorage.getItem("luxuryLanguage");
  if (savedLanguage) {
    currentLanguage = savedLanguage;
  }

  // Update language selector
  const languageSelect = document.getElementById("language");
  if (languageSelect) {
    languageSelect.value = currentLanguage;
    languageSelect.addEventListener("change", function () {
      currentLanguage = this.value;
      localStorage.setItem("luxuryLanguage", currentLanguage);
      updateLanguage();
      showToast(
        `Language changed to ${this.options[this.selectedIndex].text}`,
        "info",
      );
    });
  }

  // Create language switcher if it doesn't exist
  createLanguageSwitcher();

  // Initial language update
  updateLanguage();
}

function updateLanguage() {
  // Update text direction if needed
  if (currentLanguage === "ar") {
    document.body.dir = "rtl";
  } else {
    document.body.dir = "ltr";
  }

  // Update language-specific content
  updateTranslations();

  // Update language switcher button
  updateLanguageSwitcher();
}

function updateTranslations() {
  // This would typically involve fetching translation files
  // For now, we'll update some hardcoded strings
  const translations = {
    en: {
      cart: "Cart",
      wishlist: "Wishlist",
      search_placeholder: "Search for products...",
      add_to_cart: "Add to Cart",
      buy_now: "Buy Now",
    },
    es: {
      cart: "Carrito",
      wishlist: "Lista de deseos",
      search_placeholder: "Buscar productos...",
      add_to_cart: "Añadir al carrito",
      buy_now: "Comprar ahora",
    },
    fr: {
      cart: "Panier",
      wishlist: "Liste de souhaits",
      search_placeholder: "Rechercher des produits...",
      add_to_cart: "Ajouter au panier",
      buy_now: "Acheter maintenant",
    },
  };

  const langTranslations = translations[currentLanguage] || translations["en"];

  // Update elements with data-translate attribute
  document.querySelectorAll("[data-translate]").forEach((element) => {
    const key = element.dataset.translate;
    if (langTranslations[key]) {
      element.textContent = langTranslations[key];
    }
  });

  // Update placeholders
  const searchInput = document.querySelector(".search-input");
  if (searchInput && langTranslations["search_placeholder"]) {
    searchInput.placeholder = langTranslations["search_placeholder"];
  }
}

function createLanguageSwitcher() {
  const existingSwitcher = document.querySelector(".language-switcher");
  if (existingSwitcher) return;

  const switcher = document.createElement("div");
  switcher.className = "language-switcher";
  switcher.innerHTML = `
        <button class="language-btn">
            <i class="fas fa-globe"></i>
            <span class="language-text">${getLanguageName(currentLanguage)}</span>
        </button>
        <div class="language-dropdown">
            <div class="language-option" data-lang="en">English</div>
            <div class="language-option" data-lang="es">Español</div>
            <div class="language-option" data-lang="fr">Français</div>
            <div class="language-option" data-lang="de">Deutsch</div>
            <div class="language-option" data-lang="zh">中文</div>
            <div class="language-option" data-lang="ar">العربية</div>
        </div>
    `;

  document.body.appendChild(switcher);

  // Add event listeners
  const languageBtn = switcher.querySelector(".language-btn");
  const languageDropdown = switcher.querySelector(".language-dropdown");

  languageBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    languageDropdown.classList.toggle("active");
  });

  languageDropdown.querySelectorAll(".language-option").forEach((option) => {
    option.addEventListener("click", function () {
      const lang = this.dataset.lang;
      currentLanguage = lang;
      localStorage.setItem("luxuryLanguage", currentLanguage);
      updateLanguage();
      languageDropdown.classList.remove("active");
      showToast(`Language changed to ${this.textContent}`, "info");
    });
  });

  // Close dropdown when clicking outside
  document.addEventListener("click", function () {
    languageDropdown.classList.remove("active");
  });
}

function updateLanguageSwitcher() {
  const languageText = document.querySelector(".language-text");
  if (languageText) {
    languageText.textContent = getLanguageName(currentLanguage);
  }
}

function getLanguageName(code) {
  const languages = {
    en: "English",
    es: "Español",
    fr: "Français",
    de: "Deutsch",
    zh: "中文",
    ar: "العربية",
    ja: "日本語",
    ko: "한국어",
    ru: "Русский",
  };

  return languages[code] || "English";
}

// ============================================
// ACCESSIBILITY FEATURES
// ============================================

function initAccessibility() {
  // Load accessibility preferences
  loadAccessibilityPreferences();

  // Create accessibility toolbar
  createAccessibilityToolbar();

  // Initialize accessibility features
  initAccessibilityFeatures();

  // Add accessibility event listeners
  setupAccessibilityListeners();
}

function loadAccessibilityPreferences() {
  const savedPrefs = localStorage.getItem("luxuryAccessibility");
  if (savedPrefs) {
    userPreferences = { ...userPreferences, ...JSON.parse(savedPrefs) };
    applyAccessibilityPreferences();
  }
}

function saveAccessibilityPreferences() {
  localStorage.setItem("luxuryAccessibility", JSON.stringify(userPreferences));
}

function createAccessibilityToolbar() {
  const toolbar = document.createElement("div");
  toolbar.className = "accessibility-toolbar";
  toolbar.innerHTML = `
        <button class="accessibility-btn" id="increaseFont" title="Increase font size">
            <i class="fas fa-text-height"></i>
        </button>
        <button class="accessibility-btn" id="decreaseFont" title="Decrease font size">
            <i class="fas fa-text-width"></i>
        </button>
        <button class="accessibility-btn" id="highContrast" title="High contrast mode">
            <i class="fas fa-adjust"></i>
        </button>
        <button class="accessibility-btn" id="reduceMotion" title="Reduce motion">
            <i class="fas fa-running"></i>
        </button>
        <button class="accessibility-btn" id="readPage" title="Read page aloud">
            <i class="fas fa-volume-up"></i>
        </button>
    `;

  document.body.appendChild(toolbar);

  // Add event listeners
  document
    .getElementById("increaseFont")
    .addEventListener("click", increaseFontSize);
  document
    .getElementById("decreaseFont")
    .addEventListener("click", decreaseFontSize);
  document
    .getElementById("highContrast")
    .addEventListener("click", toggleHighContrast);
  document
    .getElementById("reduceMotion")
    .addEventListener("click", toggleReduceMotion);
  document.getElementById("readPage").addEventListener("click", readPageAloud);
}

function initAccessibilityFeatures() {
  // Add skip to content link
  createSkipToContentLink();

  // Add ARIA labels
  addAriaLabels();

  // Ensure keyboard navigation
  setupKeyboardNavigation();

  // Add focus visible styles
  setupFocusStyles();
}

function applyAccessibilityPreferences() {
  // Apply font size
  document.documentElement.style.fontSize = userPreferences.fontSize + "px";

  // Apply high contrast
  if (userPreferences.highContrast) {
    document.body.classList.add("high-contrast");
  }

  // Apply reduced motion
  if (userPreferences.reduceMotion) {
    document.body.classList.add("reduce-motion");
  }
}

function increaseFontSize() {
  userPreferences.fontSize = Math.min(userPreferences.fontSize + 2, 24);
  document.documentElement.style.fontSize = userPreferences.fontSize + "px";
  saveAccessibilityPreferences();
  showToast("Font size increased", "info");
}

function decreaseFontSize() {
  userPreferences.fontSize = Math.max(userPreferences.fontSize - 2, 12);
  document.documentElement.style.fontSize = userPreferences.fontSize + "px";
  saveAccessibilityPreferences();
  showToast("Font size decreased", "info");
}

function toggleHighContrast() {
  userPreferences.highContrast = !userPreferences.highContrast;
  document.body.classList.toggle("high-contrast", userPreferences.highContrast);
  saveAccessibilityPreferences();
  showToast(
    `High contrast ${userPreferences.highContrast ? "enabled" : "disabled"}`,
    "info",
  );
}

function toggleReduceMotion() {
  userPreferences.reduceMotion = !userPreferences.reduceMotion;
  document.body.classList.toggle("reduce-motion", userPreferences.reduceMotion);
  saveAccessibilityPreferences();
  showToast(
    `Motion ${userPreferences.reduceMotion ? "reduced" : "enabled"}`,
    "info",
  );
}

function readPageAloud() {
  // Text-to-speech functionality
  if ("speechSynthesis" in window) {
    const speech = new SpeechSynthesisUtterance();
    speech.text = getPageContentForSpeech();
    speech.rate = 0.9;
    speech.pitch = 1;
    speech.volume = 1;
    speech.lang = currentLanguage;

    window.speechSynthesis.speak(speech);
    showToast("Reading page content aloud", "info");
  } else {
    showToast("Text-to-speech not supported in your browser", "warning");
  }
}

function getPageContentForSpeech() {
  // Extract main content for speech
  const mainContent = document.querySelector("main") || document.body;
  const textContent = mainContent.textContent
    .replace(/\s+/g, " ")
    .trim()
    .substring(0, 1000); // Limit to 1000 characters

  return textContent;
}

function createSkipToContentLink() {
  const skipLink = document.createElement("a");
  skipLink.href = "#main-content";
  skipLink.className = "skip-to-content";
  skipLink.textContent = "Skip to main content";

  document.body.insertBefore(skipLink, document.body.firstChild);

  // Add main content id if it doesn't exist
  const mainContent = document.querySelector("main");
  if (mainContent && !mainContent.id) {
    mainContent.id = "main-content";
  }
}

function addAriaLabels() {
  // Add ARIA labels to interactive elements
  document.querySelectorAll("button, a, input, select").forEach((element) => {
    if (
      !element.hasAttribute("aria-label") &&
      !element.hasAttribute("aria-labelledby")
    ) {
      const text =
        element.textContent.trim() ||
        element.getAttribute("title") ||
        element.getAttribute("placeholder");
      if (text) {
        element.setAttribute("aria-label", text);
      }
    }
  });
}

function setupKeyboardNavigation() {
  // Ensure all interactive elements are keyboard accessible
  document.addEventListener("keydown", function (e) {
    // Tab key navigation
    if (e.key === "Tab") {
      document.body.classList.add("keyboard-navigation");
    }
  });

  // Remove keyboard navigation class on mouse click
  document.addEventListener("mousedown", function () {
    document.body.classList.remove("keyboard-navigation");
  });
}

function setupFocusStyles() {
  // Add focus-visible polyfill if needed
  if (!CSS.supports("selector(:focus-visible)")) {
    document.addEventListener("keydown", function (e) {
      if (e.key === "Tab") {
        document.body.classList.add("focus-visible");
      }
    });

    document.addEventListener("click", function () {
      document.body.classList.remove("focus-visible");
    });
  }
}

function setupAccessibilityListeners() {
  // Listen for accessibility shortcuts
  document.addEventListener("keydown", function (e) {
    // Alt + 1: Skip to main content
    if (e.altKey && e.key === "1") {
      e.preventDefault();
      document.querySelector(".skip-to-content").focus();
    }

    // Alt + 2: Navigate to search
    if (e.altKey && e.key === "2") {
      e.preventDefault();
      document.querySelector(".search-input").focus();
    }

    // Alt + 3: Navigate to cart
    if (e.altKey && e.key === "3") {
      e.preventDefault();
      document.querySelector(".cart a").focus();
    }
  });
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function generateStars(rating) {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  let stars = "";

  for (let i = 0; i < fullStars; i++) {
    stars += '<i class="fas fa-star"></i>';
  }

  if (halfStar) {
    stars += '<i class="fas fa-star-half-alt"></i>';
  }

  for (let i = 0; i < emptyStars; i++) {
    stars += '<i class="far fa-star"></i>';
  }

  return stars;
}

function getColorHex(colorName) {
  const colors = {
    "Space Gray": "#434343",
    Silver: "#C0C0C0",
    "Black Titanium": "#1A1A1A",
    "White Titanium": "#F5F5F7",
    "Blue Titanium": "#5E8AA8",
    "Natural Titanium": "#D4C8BE",
    Midnight: "#171E27",
    Starlight: "#F5F5F1",
    Red: "#FF3B30",
    Blue: "#007AFF",
    Green: "#34C759",
    Yellow: "#FFCC00",
    Purple: "#AF52DE",
    Pink: "#FF2D55",
  };

  return colors[colorName] || "#000000";
}

function getInventoryStatus(stock) {
  if (stock === 0) return "out-of-stock";
  if (stock < 10) return "low-stock";
  return "in-stock";
}

function getInventoryStatusText(stock) {
  if (stock === 0) return "Out of Stock";
  if (stock < 10) return `Only ${stock} left`;
  return "In Stock";
}

function highlightText(text, query) {
  if (!query.trim()) return text;

  const regex = new RegExp(`(${query})`, "gi");
  return text.replace(regex, "<mark>$1</mark>");
}

function openModal(modal) {
  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal(modal) {
  modal.classList.remove("active");
  document.body.style.overflow = "";
}

function openProductPage(product) {
  // In a real app, this would navigate to the product page
  showToast(`Opening ${product.name} page...`, "info");
  openQuickView(product);
}

function showToast(message, type = "info", duration = 3000) {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `
        <i class="fas fa-${getToastIcon(type)}"></i>
        <span class="toast-message">${message}</span>
    `;

  container.appendChild(toast);

  // Animate in
  setTimeout(() => {
    toast.classList.add("show");
  }, 10);

  // Remove after duration
  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, duration);

  // Click to dismiss
  toast.addEventListener("click", function () {
    clearTimeout(toastTimeout);
    toast.classList.remove("show");
    setTimeout(() => {
      toast.remove();
    }, 300);
  });
}

function getToastIcon(type) {
  const icons = {
    success: "check-circle",
    error: "times-circle",
    warning: "exclamation-triangle",
    info: "info-circle",
  };

  return icons[type] || "info-circle";
}

// ============================================
// FLASH SALE FUNCTIONALITY
// ============================================

function initFlashSale() {
  // Set flash sale end time (24 hours from now)
  flashSaleEndTime = new Date();
  flashSaleEndTime.setHours(flashSaleEndTime.getHours() + 24);

  // Initialize countdown
  initFlashSaleCountdown();

  // Update flash sale products
  updateFlashSaleProducts();

  // Start countdown timer
  startFlashSaleCountdown();
}

function initFlashSaleCountdown() {
  const countdownElement = document.querySelector(
    ".flash-countdown .countdown",
  );
  if (!countdownElement) return;

  updateFlashSaleCountdown(countdownElement);
}

function updateFlashSaleCountdown(element) {
  const now = new Date();
  const timeLeft = flashSaleEndTime - now;

  if (timeLeft <= 0) {
    element.innerHTML = '<span class="ended">Sale Ended</span>';
    return;
  }

  const hours = Math.floor(
    (timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
  );
  const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

  element.innerHTML = `
        <span class="hours">${hours.toString().padStart(2, "0")}</span>:
        <span class="minutes">${minutes.toString().padStart(2, "0")}</span>:
        <span class="seconds">${seconds.toString().padStart(2, "0")}</span>
    `;
}

function startFlashSaleCountdown() {
  const countdownElement = document.querySelector(
    ".flash-countdown .countdown",
  );
  if (!countdownElement) return;

  setInterval(() => {
    updateFlashSaleCountdown(countdownElement);
  }, 1000);
}

function updateFlashSaleProducts() {
  // Filter products with discount > 30%
  const flashProducts = productData.filter((p) => p.discount >= 30);

  // Update flash sale section
  const container = document.querySelector(".flash-products");
  if (!container) return;

  container.innerHTML = "";

  flashProducts.slice(0, 4).forEach((product) => {
    const productCard = createProductCard(product, "flash");
    container.appendChild(productCard);
  });

  // Reinitialize interactions
  initProductInteractions();
}

// ============================================
// INVENTORY MANAGEMENT
// ============================================

function initInventoryManagement() {
  // Initialize inventory from product data
  productData.forEach((product) => {
    liveInventory[product.id] = product.stock;
  });

  // Start inventory update service
  startInventoryUpdateService();
}

function updateInventory(productId, quantityChange) {
  if (liveInventory[productId] !== undefined) {
    liveInventory[productId] += quantityChange;

    // Update UI if product is displayed
    updateProductStockDisplay(productId, liveInventory[productId]);

    // Show notification if stock is low
    if (liveInventory[productId] < 10 && liveInventory[productId] > 0) {
      const product = productData.find((p) => p.id === productId);
      if (product) {
        addNotification(
          "Low Stock Alert",
          `Only ${liveInventory[productId]} ${product.name} left in stock!`,
          "warning",
          { type: "open_product", productId },
        );
      }
    }
  }
}

function updateProductStockDisplay(productId, stock) {
  // Update product cards
  document
    .querySelectorAll(`.product-card[data-id="${productId}"]`)
    .forEach((card) => {
      const stockElement = card.querySelector(".product-meta span:first-child");
      if (stockElement) {
        stockElement.innerHTML = `<i class="fas fa-box"></i> ${stock} in stock`;
      }

      // Update badges
      const badgesContainer = card.querySelector(".product-badges");
      const lowStockBadge = card.querySelector(".badge.hot");

      if (stock < 10 && stock > 0) {
        if (!lowStockBadge) {
          badgesContainer.innerHTML +=
            '<span class="badge hot">Low Stock</span>';
        }
      } else if (lowStockBadge) {
        lowStockBadge.remove();
      }

      // Update out of stock badge
      const outStockBadge = card.querySelector(".badge.out");
      if (stock === 0) {
        if (!outStockBadge) {
          badgesContainer.innerHTML +=
            '<span class="badge out">Out of Stock</span>';
        }

        // Disable add to cart button
        const addToCartBtn = card.querySelector(".add-to-cart");
        if (addToCartBtn) {
          addToCartBtn.disabled = true;
          addToCartBtn.title = "Out of Stock";
          addToCartBtn.innerHTML = '<i class="fas fa-ban"></i>';
        }
      } else if (outStockBadge) {
        outStockBadge.remove();

        // Re-enable add to cart button
        const addToCartBtn = card.querySelector(".add-to-cart");
        if (addToCartBtn) {
          addToCartBtn.disabled = false;
          addToCartBtn.title = "Add to Cart";
          addToCartBtn.innerHTML = '<i class="fas fa-shopping-cart"></i>';
        }
      }
    });

  // Update quick view if open
  const quickView = document.querySelector(".quick-view-modal.active");
  if (quickView) {
    const quickViewProductId =
      quickView.querySelector(".add-to-cart-quick")?.dataset.id;
    if (quickViewProductId && parseInt(quickViewProductId) === productId) {
      const stockInfo = quickView.querySelector(".stock-info");
      if (stockInfo) {
        stockInfo.textContent = `${stock} items available`;
      }

      const quantityInput = quickView.querySelector(".quantity-input");
      if (quantityInput) {
        quantityInput.max = stock;
      }

      const inventoryStatus = quickView.querySelector(".inventory-status");
      if (inventoryStatus) {
        inventoryStatus.className = `inventory-status ${getInventoryStatus(stock)}`;
        inventoryStatus.textContent = getInventoryStatusText(stock);
      }
    }
  }
}

function startInventoryUpdateService() {
  // Simulate real-time inventory updates
  setInterval(() => {
    // Randomly update some products
    if (Math.random() > 0.8) {
      const randomProduct =
        productData[Math.floor(Math.random() * productData.length)];
      const stockChange = Math.floor(Math.random() * 5) - 2; // -2 to +2

      if (liveInventory[randomProduct.id] !== undefined) {
        liveInventory[randomProduct.id] = Math.max(
          0,
          liveInventory[randomProduct.id] + stockChange,
        );
        updateProductStockDisplay(
          randomProduct.id,
          liveInventory[randomProduct.id],
        );
      }
    }
  }, 30000); // Every 30 seconds
}

// ============================================
// DYNAMIC PRICING
// ============================================

function initDynamicPricing() {
  // Initialize dynamic prices
  productData.forEach((product) => {
    dynamicPrices[product.id] = {
      basePrice: product.price,
      currentPrice: product.price,
      lastUpdate: new Date(),
    };
  });

  // Start price update service
  startPriceUpdateService();

  // Initialize dynamic pricing displays
  initDynamicPricingDisplays();
}

function startPriceUpdateService() {
  // Simulate real-time price changes
  setInterval(() => {
    // Randomly update some prices
    if (Math.random() > 0.7) {
      const randomProduct =
        productData[Math.floor(Math.random() * productData.length)];
      const priceChange = (Math.random() - 0.5) * 0.1; // -5% to +5%

      if (dynamicPrices[randomProduct.id]) {
        const newPrice = randomProduct.price * (1 + priceChange);
        dynamicPrices[randomProduct.id].currentPrice =
          Math.round(newPrice * 100) / 100;
        dynamicPrices[randomProduct.id].lastUpdate = new Date();

        updateProductPriceDisplay(
          randomProduct.id,
          dynamicPrices[randomProduct.id].currentPrice,
        );

        // Show notification for significant price drops
        if (priceChange < -0.03) {
          // More than 3% drop
          addNotification(
            "Price Drop!",
            `${randomProduct.name} price dropped by ${Math.round(-priceChange * 100)}%`,
            "promo",
            { type: "open_product", productId: randomProduct.id },
          );
        }
      }
    }
  }, 60000); // Every minute
}

function updateProductPriceDisplay(productId, price) {
  // Update product cards
  document
    .querySelectorAll(`.product-card[data-id="${productId}"]`)
    .forEach((card) => {
      const priceElement = card.querySelector(".price-current");
      if (priceElement) {
        priceElement.textContent = formatPrice(price);
        priceElement.classList.add("price-updated");

        // Add animation
        setTimeout(() => {
          priceElement.classList.remove("price-updated");
        }, 1000);
      }
    });

  // Update quick view if open
  const quickView = document.querySelector(".quick-view-modal.active");
  if (quickView) {
    const quickViewProductId =
      quickView.querySelector(".add-to-cart-quick")?.dataset.id;
    if (quickViewProductId && parseInt(quickViewProductId) === productId) {
      const priceElement = quickView.querySelector(".price-current");
      if (priceElement) {
        priceElement.textContent = formatPrice(price);
        priceElement.classList.add("price-updated");

        setTimeout(() => {
          priceElement.classList.remove("price-updated");
        }, 1000);
      }
    }
  }
}

function initDynamicPricingDisplays() {
  // Add dynamic pricing indicator to products
  productData.forEach((product) => {
    if (
      dynamicPrices[product.id] &&
      dynamicPrices[product.id].currentPrice !== product.price
    ) {
      const cards = document.querySelectorAll(
        `.product-card[data-id="${product.id}"]`,
      );
      cards.forEach((card) => {
        const priceContainer = card.querySelector(".product-price");
        if (priceContainer) {
          const dynamicIndicator = document.createElement("span");
          dynamicIndicator.className = "price-dynamic-indicator";
          dynamicIndicator.innerHTML =
            '<i class="fas fa-bolt"></i> Dynamic Pricing';
          priceContainer.appendChild(dynamicIndicator);
        }
      });
    }
  });
}

// ============================================
// PRODUCT TOUR
// ============================================

function initProductTour() {
  // Check if user has completed tour
  const tourCompleted = localStorage.getItem("luxuryTourCompleted");

  if (!tourCompleted && !currentUser) {
    // Start tour after a delay
    setTimeout(() => {
      startProductTour();
    }, 3000);
  }
}

function startProductTour() {
  const tour = document.createElement("div");
  tour.className = "product-tour";
  tour.innerHTML = `
        <div class="tour-step active" data-step="1">
            <div class="tour-indicator">1</div>
            <div class="tour-content">
                <h3>Welcome to LuxuryCart!</h3>
                <p>Let's take a quick tour to show you around our premium shopping experience.</p>
            </div>
            <div class="tour-navigation">
                <div class="tour-progress">Step 1 of 5</div>
                <div class="tour-buttons">
                    <button class="tour-btn skip">Skip Tour</button>
                    <button class="tour-btn next">Next <i class="fas fa-arrow-right"></i></button>
                </div>
            </div>
        </div>
    `;

  document.body.appendChild(tour);
  tour.classList.add("active");

  // Initialize tour steps
  const tourSteps = [
    {
      step: 1,
      title: "Welcome to LuxuryCart!",
      content:
        "Let's take a quick tour to show you around our premium shopping experience.",
      target: null,
    },
    {
      step: 2,
      title: "Product Categories",
      content:
        "Browse products by category. We have everything from electronics to fashion.",
      target: ".categories-section",
    },
    {
      step: 3,
      title: "Featured Products",
      content:
        "Check out our featured products with special discounts and offers.",
      target: ".featured-products",
    },
    {
      step: 4,
      title: "Shopping Cart",
      content:
        "Your cart is always accessible. Click here to view and manage your items.",
      target: ".cart",
    },
    {
      step: 5,
      title: "User Account",
      content: "Manage your account, view orders, and track your wishlist.",
      target: ".user-menu",
    },
  ];

  let currentStep = 0;

  // Add event listeners
  const skipBtn = tour.querySelector(".tour-btn.skip");
  const nextBtn = tour.querySelector(".tour-btn.next");

  skipBtn.addEventListener("click", function () {
    completeTour();
  });

  nextBtn.addEventListener("click", function () {
    currentStep++;

    if (currentStep >= tourSteps.length) {
      completeTour();
      return;
    }

    updateTourStep(tourSteps[currentStep]);
  });

  // Highlight target element
  function highlightElement(selector) {
    // Remove previous highlights
    document.querySelectorAll(".tour-highlight").forEach((el) => {
      el.classList.remove("tour-highlight");
    });

    if (selector) {
      const element = document.querySelector(selector);
      if (element) {
        element.classList.add("tour-highlight");

        // Scroll to element
        element.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }
    }
  }

  function updateTourStep(step) {
    const tourStep = tour.querySelector(".tour-step");
    const stepTarget = step.target;

    // Update content
    tourStep.querySelector(".tour-indicator").textContent = step.step;
    tourStep.querySelector(".tour-content h3").textContent = step.title;
    tourStep.querySelector(".tour-content p").textContent = step.content;
    tourStep.querySelector(".tour-progress").textContent =
      `Step ${step.step} of ${tourSteps.length}`;

    // Update button text for last step
    if (step.step === tourSteps.length) {
      nextBtn.innerHTML = 'Finish <i class="fas fa-check"></i>';
      nextBtn.classList.add("finish");
    } else {
      nextBtn.innerHTML = 'Next <i class="fas fa-arrow-right"></i>';
      nextBtn.classList.remove("finish");
    }

    // Highlight target element
    highlightElement(stepTarget);

    // Update data-step
    tourStep.dataset.step = step.step;
  }

  function completeTour() {
    localStorage.setItem("luxuryTourCompleted", "true");
    tour.classList.remove("active");

    setTimeout(() => {
      tour.remove();

      // Remove highlights
      document.querySelectorAll(".tour-highlight").forEach((el) => {
        el.classList.remove("tour-highlight");
      });
    }, 300);

    showToast("Tour completed! Happy shopping!", "success");
  }

  // Start with first step
  updateTourStep(tourSteps[0]);
}

// ============================================
// SOCIAL SHARING
// ============================================

function initSocialSharing() {
  // Add social sharing buttons to product cards
  document.addEventListener("click", function (e) {
    if (e.target.closest(".share-product")) {
      const productId = e.target.closest(".product-card").dataset.id;
      const product = productData.find((p) => p.id == productId);
      if (product) {
        openShareDialog(product);
      }
    }
  });

  // Initialize share buttons
  initShareButtons();
}

function openShareDialog(product) {
  const shareDialog = document.createElement("div");
  shareDialog.className = "share-dialog";
  shareDialog.innerHTML = `
        <div class="share-content">
            <h3>Share ${product.name}</h3>
            <div class="share-options">
                <button class="share-option facebook" data-platform="facebook">
                    <i class="fab fa-facebook-f"></i>
                    <span>Facebook</span>
                </button>
                <button class="share-option twitter" data-platform="twitter">
                    <i class="fab fa-twitter"></i>
                    <span>Twitter</span>
                </button>
                <button class="share-option pinterest" data-platform="pinterest">
                    <i class="fab fa-pinterest-p"></i>
                    <span>Pinterest</span>
                </button>
                <button class="share-option whatsapp" data-platform="whatsapp">
                    <i class="fab fa-whatsapp"></i>
                    <span>WhatsApp</span>
                </button>
                <button class="share-option email" data-platform="email">
                    <i class="fas fa-envelope"></i>
                    <span>Email</span>
                </button>
                <button class="share-option copy" data-platform="copy">
                    <i class="fas fa-copy"></i>
                    <span>Copy Link</span>
                </button>
            </div>
            <div class="share-link">
                <input type="text" readonly value="${window.location.origin}/product/${product.id}">
                <button class="copy-link">Copy</button>
            </div>
            <button class="share-close"><i class="fas fa-times"></i></button>
        </div>
    `;

  document.body.appendChild(shareDialog);
  shareDialog.classList.add("active");

  // Add event listeners
  shareDialog
    .querySelector(".share-close")
    .addEventListener("click", function () {
      shareDialog.classList.remove("active");
      setTimeout(() => shareDialog.remove(), 300);
    });

  shareDialog.querySelectorAll(".share-option").forEach((option) => {
    option.addEventListener("click", function () {
      const platform = this.dataset.platform;
      shareProduct(product, platform);
    });
  });

  shareDialog
    .querySelector(".copy-link")
    .addEventListener("click", function () {
      const linkInput = shareDialog.querySelector("input");
      linkInput.select();
      document.execCommand("copy");

      showToast("Link copied to clipboard!", "success");
    });
}

function shareProduct(product, platform) {
  const url = `${window.location.origin}/product/${product.id}`;
  const text = `Check out ${product.name} on LuxuryCart!`;
  const image = product.images[0];

  let shareUrl;

  switch (platform) {
    case "facebook":
      shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
      break;
    case "twitter":
      shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
      break;
    case "pinterest":
      shareUrl = `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&media=${encodeURIComponent(image)}&description=${encodeURIComponent(text)}`;
      break;
    case "whatsapp":
      shareUrl = `https://wa.me/?text=${encodeURIComponent(text + " " + url)}`;
      break;
    case "email":
      shareUrl = `mailto:?subject=${encodeURIComponent(text)}&body=${encodeURIComponent(text + "\n\n" + url)}`;
      break;
    case "copy":
      navigator.clipboard.writeText(url);
      showToast("Link copied to clipboard!", "success");
      return;
  }

  window.open(shareUrl, "_blank", "width=600,height=400");
  showToast(`Sharing via ${platform}...`, "info");
}

function initShareButtons() {
  // Add share buttons to product cards
  const productCards = document.querySelectorAll(".product-card");
  productCards.forEach((card) => {
    const actions = card.querySelector(".product-actions");
    if (actions) {
      const shareBtn = document.createElement("button");
      shareBtn.className = "action-btn share-product";
      shareBtn.title = "Share";
      shareBtn.innerHTML = '<i class="fas fa-share-alt"></i>';
      actions.appendChild(shareBtn);
    }
  });
}

// ============================================
// ANALYTICS & TRACKING
// ============================================

function initAnalytics() {
  // Initialize analytics tracking
  if (typeof gtag !== "undefined") {
    gtag("config", "GA_MEASUREMENT_ID");
  }

  // Track page views
  trackPageView();

  // Track user interactions
  setupAnalyticsTracking();

  // Start analytics service
  startAnalyticsService();
}

function trackPageView() {
  const pageTitle = document.title;
  const pageUrl = window.location.href;

  // Send to analytics
  console.log("Page view:", { title: pageTitle, url: pageUrl });

  // In production, you would use:
  // gtag('event', 'page_view', {
  //     page_title: pageTitle,
  //     page_location: pageUrl
  // });
}

function trackEvent(category, action, label = null, value = null) {
  const eventData = {
    event_category: category,
    event_action: action,
  };

  if (label) eventData.event_label = label;
  if (value) eventData.value = value;

  console.log("Event:", eventData);

  // In production, you would use:
  // gtag('event', action, eventData);
}

function setupAnalyticsTracking() {
  // Track product views
  document.addEventListener("click", function (e) {
    if (e.target.closest(".product-link") || e.target.closest(".quick-view")) {
      const productId = e.target.closest(".product-card")?.dataset.id;
      if (productId) {
        const product = productData.find((p) => p.id == productId);
        if (product) {
          trackEvent("products", "view", product.name, product.price);
        }
      }
    }
  });

  // Track add to cart
  document.addEventListener("click", function (e) {
    if (e.target.closest(".add-to-cart")) {
      const productId = e.target.closest(".product-card")?.dataset.id;
      if (productId) {
        const product = productData.find((p) => p.id == productId);
        if (product) {
          trackEvent("cart", "add", product.name, product.price);
        }
      }
    }
  });

  // Track wishlist adds
  document.addEventListener("click", function (e) {
    if (e.target.closest(".add-to-wishlist")) {
      const productId = e.target.closest(".product-card")?.dataset.id;
      if (productId) {
        const product = productData.find((p) => p.id == productId);
        if (product) {
          trackEvent("wishlist", "add", product.name);
        }
      }
    }
  });

  // Track searches
  const searchInput = document.querySelector(".search-input");
  if (searchInput) {
    searchInput.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        trackEvent("search", "perform", this.value);
      }
    });
  }
}

function startAnalyticsService() {
  // Periodic analytics updates
  setInterval(() => {
    // Track user engagement
    const timeOnPage = Math.floor((Date.now() - window.pageLoadTime) / 1000);
    trackEvent("engagement", "time_on_page", null, timeOnPage);

    // Track scroll depth
    const scrollDepth = Math.round(
      ((window.scrollY + window.innerHeight) / document.body.scrollHeight) *
        100,
    );
    trackEvent("engagement", "scroll_depth", null, scrollDepth);
  }, 30000); // Every 30 seconds
}

// Store page load time
window.pageLoadTime = Date.now();

// ============================================
// SERVICE WORKER & OFFLINE SUPPORT
// ============================================

function initServiceWorker() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker
      .register("/sw.js")
      .then((registration) => {
        console.log("Service Worker registered:", registration);

        // Check for updates
        registration.addEventListener("updatefound", () => {
          const newWorker = registration.installing;
          console.log("New Service Worker found:", newWorker);

          newWorker.addEventListener("statechange", () => {
            if (
              newWorker.state === "installed" &&
              navigator.serviceWorker.controller
            ) {
              // New update available
              showUpdateNotification();
            }
          });
        });
      })
      .catch((error) => {
        console.error("Service Worker registration failed:", error);
      });

    // Listen for messages from service worker
    navigator.serviceWorker.addEventListener("message", (event) => {
      if (event.data.type === "CACHE_UPDATED") {
        showToast("New content available!", "info");
      }
    });
  }
}

function initOfflineSupport() {
  // Check online status
  window.addEventListener("online", () => {
    showToast("You are back online!", "success");
    document.body.classList.remove("offline");
  });

  window.addEventListener("offline", () => {
    showToast("You are offline. Some features may be limited.", "warning");
    document.body.classList.add("offline");
  });

  // Initial check
  if (!navigator.onLine) {
    document.body.classList.add("offline");
    showToast("You are offline. Some features may be limited.", "warning");
  }

  // Create offline indicator
  createOfflineIndicator();
}

function createOfflineIndicator() {
  const indicator = document.createElement("div");
  indicator.className = "offline-indicator";
  indicator.innerHTML = `
        <i class="fas fa-wifi-slash"></i>
        <span>You are currently offline</span>
    `;

  document.body.appendChild(indicator);

  // Show/hide based on online status
  function updateOfflineIndicator() {
    if (!navigator.onLine) {
      indicator.classList.add("visible");
    } else {
      indicator.classList.remove("visible");
    }
  }

  updateOfflineIndicator();
  window.addEventListener("online", updateOfflineIndicator);
  window.addEventListener("offline", updateOfflineIndicator);
}

function showUpdateNotification() {
  const updateNotification = document.createElement("div");
  updateNotification.className = "update-notification";
  updateNotification.innerHTML = `
        <div class="update-content">
            <i class="fas fa-sync-alt"></i>
            <div>
                <strong>New version available!</strong>
                <p>Refresh to update the application.</p>
            </div>
        </div>
        <button class="update-refresh">Refresh</button>
    `;

  document.body.appendChild(updateNotification);

  setTimeout(() => {
    updateNotification.classList.add("visible");
  }, 100);

  updateNotification
    .querySelector(".update-refresh")
    .addEventListener("click", () => {
      window.location.reload();
    });
}

// ============================================
// PAYMENT INTEGRATION
// ============================================

function initPaymentIntegration() {
  // Initialize payment methods
  const paymentMethods = document.querySelector(".payment-methods");
  if (paymentMethods) {
    // Add event listeners for payment method selection
    paymentMethods.querySelectorAll("i").forEach((method) => {
      method.addEventListener("click", function () {
        selectPaymentMethod(this.className.split("-")[2]);
      });
    });
  }

  // Initialize checkout functionality
  initCheckout();
}

function selectPaymentMethod(method) {
  // Store selected payment method
  localStorage.setItem("selectedPaymentMethod", method);

  // Update UI
  document.querySelectorAll(".payment-methods i").forEach((icon) => {
    icon.classList.remove("selected");
  });

  const selectedIcon = document.querySelector(`.fa-cc-${method}`);
  if (selectedIcon) {
    selectedIcon.classList.add("selected");
  }

  showToast(`${method.toUpperCase()} selected as payment method`, "info");
}

function initCheckout() {
  const checkoutBtn = document.querySelector(".cart-actions .btn-primary");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", function (e) {
      e.preventDefault();
      startCheckoutProcess();
    });
  }
}

function startCheckoutProcess() {
  if (cart.length === 0) {
    showToast("Your cart is empty!", "warning");
    return;
  }

  // Calculate total
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Create checkout modal
  const checkoutModal = document.createElement("div");
  checkoutModal.className = "checkout-modal";
  checkoutModal.innerHTML = `
        <div class="checkout-content">
            <button class="modal-close"><i class="fas fa-times"></i></button>
            <h2>Checkout</h2>
            
            <div class="checkout-steps">
                <div class="checkout-step active" data-step="1">
                    <div class="step-header">
                        <span class="step-number">1</span>
                        <h3>Shipping Address</h3>
                    </div>
                    <div class="step-content">
                        <form class="shipping-form">
                            <div class="form-row">
                                <div class="form-group">
                                    <label>First Name</label>
                                    <input type="text" required>
                                </div>
                                <div class="form-group">
                                    <label>Last Name</label>
                                    <input type="text" required>
                                </div>
                            </div>
                            <div class="form-group">
                                <label>Address</label>
                                <input type="text" required>
                            </div>
                            <div class="form-row">
                                <div class="form-group">
                                    <label>City</label>
                                    <input type="text" required>
                                </div>
                                <div class="form-group">
                                    <label>Zip Code</label>
                                    <input type="text" required>
                                </div>
                            </div>
                            <div class="form-group">
                                <label>Country</label>
                                <select required>
                                    <option value="">Select Country</option>
                                    <option value="US">United States</option>
                                    <option value="UK">United Kingdom</option>
                                    <option value="CA">Canada</option>
                                    <option value="AU">Australia</option>
                                </select>
                            </div>
                        </form>
                    </div>
                </div>
                
                <div class="checkout-step" data-step="2">
                    <div class="step-header">
                        <span class="step-number">2</span>
                        <h3>Payment Method</h3>
                    </div>
                    <div class="step-content">
                        <div class="payment-options">
                            <label class="payment-option">
                                <input type="radio" name="payment" value="card" checked>
                                <i class="fas fa-credit-card"></i>
                                <span>Credit/Debit Card</span>
                            </label>
                            <label class="payment-option">
                                <input type="radio" name="payment" value="paypal">
                                <i class="fab fa-paypal"></i>
                                <span>PayPal</span>
                            </label>
                            <label class="payment-option">
                                <input type="radio" name="payment" value="applepay">
                                <i class="fab fa-apple-pay"></i>
                                <span>Apple Pay</span>
                            </label>
                        </div>
                    </div>
                </div>
                
                <div class="checkout-step" data-step="3">
                    <div class="step-header">
                        <span class="step-number">3</span>
                        <h3>Order Review</h3>
                    </div>
                    <div class="step-content">
                        <div class="order-summary">
                            <h4>Order Summary</h4>
                            <div class="order-items">
                                ${cart
                                  .map(
                                    (item) => `
                                    <div class="order-item">
                                        <span>${item.name} x ${item.quantity}</span>
                                        <span>${formatPrice(item.price * item.quantity)}</span>
                                    </div>
                                `,
                                  )
                                  .join("")}
                            </div>
                            <div class="order-total">
                                <span>Total</span>
                                <span>${formatPrice(total)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="checkout-actions">
                <button class="btn-secondary prev-step">Previous</button>
                <button class="btn-primary next-step">Next Step</button>
                <button class="btn-primary place-order" style="display: none;">Place Order</button>
            </div>
        </div>
    `;

  document.body.appendChild(checkoutModal);
  checkoutModal.classList.add("active");
  document.body.style.overflow = "hidden";

  // Add event listeners
  const closeBtn = checkoutModal.querySelector(".modal-close");
  closeBtn.addEventListener("click", function () {
    checkoutModal.classList.remove("active");
    setTimeout(() => checkoutModal.remove(), 300);
    document.body.style.overflow = "";
  });

  const steps = checkoutModal.querySelectorAll(".checkout-step");
  const nextBtn = checkoutModal.querySelector(".next-step");
  const prevBtn = checkoutModal.querySelector(".prev-step");
  const placeOrderBtn = checkoutModal.querySelector(".place-order");

  let currentStep = 0;

  nextBtn.addEventListener("click", function () {
    if (validateStep(currentStep)) {
      steps[currentStep].classList.remove("active");
      currentStep++;

      if (currentStep >= steps.length) {
        currentStep = steps.length - 1;
      } else {
        steps[currentStep].classList.add("active");
        updateNavigationButtons();
      }
    }
  });

  prevBtn.addEventListener("click", function () {
    steps[currentStep].classList.remove("active");
    currentStep--;

    if (currentStep < 0) {
      currentStep = 0;
    } else {
      steps[currentStep].classList.add("active");
      updateNavigationButtons();
    }
  });

  placeOrderBtn.addEventListener("click", function () {
    placeOrder();
  });

  function validateStep(step) {
    switch (step) {
      case 0: // Shipping address
        const form = checkoutModal.querySelector(".shipping-form");
        return form.checkValidity();
      case 1: // Payment method
        return true; // Always valid as we have default selection
      case 2: // Order review
        return true;
      default:
        return false;
    }
  }

  function updateNavigationButtons() {
    prevBtn.style.display = currentStep === 0 ? "none" : "block";
    nextBtn.style.display = currentStep === steps.length - 1 ? "none" : "block";
    placeOrderBtn.style.display =
      currentStep === steps.length - 1 ? "block" : "none";
  }

  updateNavigationButtons();
}

function placeOrder() {
  // Simulate order processing
  showToast("Processing your order...", "info");

  setTimeout(() => {
    // Generate order number
    const orderNumber = "ORD" + Date.now().toString().slice(-8);

    // Create order object
    const order = {
      id: orderNumber,
      date: new Date().toISOString(),
      items: [...cart],
      total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
      status: "processing",
      trackingNumber:
        "TRK" + Math.random().toString(36).substr(2, 9).toUpperCase(),
    };

    // Save order to localStorage (in real app, send to server)
    const orders = JSON.parse(localStorage.getItem("luxuryOrders") || "[]");
    orders.unshift(order);
    localStorage.setItem("luxuryOrders", JSON.stringify(orders));

    // Clear cart
    cart = [];
    saveCartToStorage();
    updateCartCount();
    renderCartItems();

    // Close checkout modal
    const checkoutModal = document.querySelector(".checkout-modal");
    if (checkoutModal) {
      checkoutModal.classList.remove("active");
      setTimeout(() => checkoutModal.remove(), 300);
      document.body.style.overflow = "";
    }

    // Show success message
    showOrderConfirmation(order);

    // Track order
    trackEvent("purchase", "order_placed", orderNumber, order.total);
  }, 2000);
}

function showOrderConfirmation(order) {
  const confirmation = document.createElement("div");
  confirmation.className = "order-confirmation";
  confirmation.innerHTML = `
        <div class="confirmation-content">
            <div class="confirmation-header">
                <i class="fas fa-check-circle"></i>
                <h2>Order Confirmed!</h2>
                <p>Thank you for your purchase</p>
            </div>
            
            <div class="confirmation-details">
                <div class="detail-item">
                    <span>Order Number</span>
                    <strong>${order.id}</strong>
                </div>
                <div class="detail-item">
                    <span>Order Date</span>
                    <strong>${new Date(order.date).toLocaleDateString()}</strong>
                </div>
                <div class="detail-item">
                    <span>Total Amount</span>
                    <strong>${formatPrice(order.total)}</strong>
                </div>
                <div class="detail-item">
                    <span>Status</span>
                    <strong class="status-${order.status}">${order.status.charAt(0).toUpperCase() + order.status.slice(1)}</strong>
                </div>
                ${
                  order.trackingNumber
                    ? `
                <div class="detail-item">
                    <span>Tracking Number</span>
                    <strong>${order.trackingNumber}</strong>
                </div>
                `
                    : ""
                }
            </div>
            
            <div class="confirmation-actions">
                <button class="btn-secondary view-orders">View My Orders</button>
                <button class="btn-primary continue-shopping">Continue Shopping</button>
            </div>
        </div>
    `;

  document.body.appendChild(confirmation);
  confirmation.classList.add("active");

  // Add event listeners
  confirmation
    .querySelector(".view-orders")
    .addEventListener("click", function () {
      // In a real app, navigate to orders page
      showToast("Opening orders page...", "info");
      confirmation.classList.remove("active");
      setTimeout(() => confirmation.remove(), 300);
    });

  confirmation
    .querySelector(".continue-shopping")
    .addEventListener("click", function () {
      confirmation.classList.remove("active");
      setTimeout(() => confirmation.remove(), 300);
    });

  // Add notification
  addNotification(
    "Order Confirmed!",
    `Your order ${order.id} has been placed successfully.`,
    "success",
    { type: "open_order" },
  );
}

// ============================================
// SHIPPING CALCULATOR
// ============================================

function initShippingCalculator() {
  // Add shipping calculator to cart
  const cartFooter = document.querySelector(".cart-footer");
  if (cartFooter) {
    const shippingCalculator = document.createElement("div");
    shippingCalculator.className = "shipping-calculator";
    shippingCalculator.innerHTML = `
            <h4>Estimate Shipping</h4>
            <div class="calculator-form">
                <div class="form-group">
                    <select class="country-select">
                        <option value="">Select Country</option>
                        <option value="US">United States</option>
                        <option value="UK">United Kingdom</option>
                        <option value="CA">Canada</option>
                        <option value="AU">Australia</option>
                    </select>
                </div>
                <div class="form-group">
                    <input type="text" class="zip-code" placeholder="Zip/Postal Code">
                </div>
                <button class="btn-secondary calculate-shipping">Calculate</button>
            </div>
            <div class="shipping-results" style="display: none;">
                <div class="shipping-option">
                    <span>Standard Shipping</span>
                    <span class="shipping-price">$9.99</span>
                </div>
                <div class="shipping-option">
                    <span>Express Shipping</span>
                    <span class="shipping-price">$19.99</span>
                </div>
                <div class="shipping-option">
                    <span>Next Day Delivery</span>
                    <span class="shipping-price">$29.99</span>
                </div>
            </div>
        `;

    cartFooter.insertBefore(
      shippingCalculator,
      cartFooter.querySelector(".cart-actions"),
    );

    // Add event listener
    const calculateBtn = shippingCalculator.querySelector(
      ".calculate-shipping",
    );
    calculateBtn.addEventListener("click", calculateShipping);
  }
}

function calculateShipping() {
  const calculator = document.querySelector(".shipping-calculator");
  const country = calculator.querySelector(".country-select").value;
  const zipCode = calculator.querySelector(".zip-code").value;

  if (!country || !zipCode) {
    showToast("Please select country and enter zip code", "warning");
    return;
  }

  // Simulate API call
  showToast("Calculating shipping costs...", "info");

  setTimeout(() => {
    // Mock shipping rates
    const rates = {
      standard: 9.99,
      express: 19.99,
      nextDay: 29.99,
    };

    // Apply discounts for certain countries
    if (["US", "CA"].includes(country)) {
      rates.standard = 5.99;
    }

    // Update display
    const results = calculator.querySelector(".shipping-results");
    results.querySelector(
      ".shipping-option:nth-child(1) .shipping-price",
    ).textContent = formatPrice(rates.standard);
    results.querySelector(
      ".shipping-option:nth-child(2) .shipping-price",
    ).textContent = formatPrice(rates.express);
    results.querySelector(
      ".shipping-option:nth-child(3) .shipping-price",
    ).textContent = formatPrice(rates.nextDay);

    results.style.display = "block";

    // Add selection functionality
    results.querySelectorAll(".shipping-option").forEach((option) => {
      option.addEventListener("click", function () {
        results.querySelectorAll(".shipping-option").forEach((opt) => {
          opt.classList.remove("selected");
        });
        this.classList.add("selected");

        const price = parseFloat(
          this.querySelector(".shipping-price").textContent.replace(
            /[^0-9.-]+/g,
            "",
          ),
        );
        applyShippingCost(price);
      });
    });

    showToast("Shipping costs calculated", "success");
  }, 1000);
}

function applyShippingCost(amount) {
  // Update cart total with shipping
  const cartTotal = document.querySelector(".cart-total");
  if (cartTotal) {
    const currentTotal = extractBasePrice(cartTotal.textContent);
    const newTotal = currentTotal + amount;
    cartTotal.textContent = formatPrice(newTotal);

    // Add shipping line item
    const cartItems = document.querySelector(".cart-items");
    const shippingItem = document.createElement("div");
    shippingItem.className = "cart-item shipping-item";
    shippingItem.innerHTML = `
            <div class="cart-item-info">
                <h4 class="cart-item-title">Shipping</h4>
                <div class="cart-item-price">${formatPrice(amount)}</div>
            </div>
        `;

    // Remove existing shipping item if any
    const existingShipping = document.querySelector(".shipping-item");
    if (existingShipping) {
      existingShipping.remove();
    }

    cartItems.appendChild(shippingItem);

    showToast("Shipping cost added to order", "info");
  }
}

// ============================================
// TAX CALCULATOR
// ============================================

function initTaxCalculator() {
  // Tax rates by country/state
  const taxRates = {
    US: {
      default: 0.08,
      states: {
        CA: 0.0925,
        NY: 0.08875,
        TX: 0.0825,
      },
    },
    CA: 0.13,
    UK: 0.2,
    AU: 0.1,
  };

  // Store tax rates globally
  window.taxRates = taxRates;
}

function calculateTax(subtotal, country, state = null) {
  if (!window.taxRates) initTaxCalculator();

  const rates = window.taxRates;

  if (!rates[country]) {
    return 0; // No tax for unknown countries
  }

  let taxRate;

  if (typeof rates[country] === "object" && rates[country].states) {
    // Country with state-based rates
    taxRate =
      state && rates[country].states[state]
        ? rates[country].states[state]
        : rates[country].default;
  } else {
    // Flat rate for country
    taxRate = rates[country];
  }

  return subtotal * taxRate;
}

// ============================================
// REVIEW SYSTEM
// ============================================

function initReviewSystem() {
  // Load reviews from localStorage
  loadReviews();

  // Initialize review submission
  initReviewSubmission();
}

function loadReviews() {
  const savedReviews = localStorage.getItem("luxuryReviews");
  if (savedReviews) {
    window.productReviews = JSON.parse(savedReviews);
  } else {
    window.productReviews = {};
  }
}

function saveReviews() {
  localStorage.setItem("luxuryReviews", JSON.stringify(window.productReviews));
}

function initReviewSubmission() {
  // This would be connected to the review form in quick view
  // For now, we'll create a sample review modal
}

function openReviewModal(product) {
  const modal = document.createElement("div");
  modal.className = "review-modal";
  modal.innerHTML = `
        <div class="review-content">
            <button class="modal-close"><i class="fas fa-times"></i></button>
            <h2>Write a Review for ${product.name}</h2>
            
            <form class="review-form">
                <div class="form-group">
                    <label>Overall Rating</label>
                    <div class="rating-input">
                        <input type="radio" id="star5" name="rating" value="5">
                        <label for="star5"><i class="fas fa-star"></i></label>
                        
                        <input type="radio" id="star4" name="rating" value="4">
                        <label for="star4"><i class="fas fa-star"></i></label>
                        
                        <input type="radio" id="star3" name="rating" value="3">
                        <label for="star3"><i class="fas fa-star"></i></label>
                        
                        <input type="radio" id="star2" name="rating" value="2">
                        <label for="star2"><i class="fas fa-star"></i></label>
                        
                        <input type="radio" id="star1" name="rating" value="1">
                        <label for="star1"><i class="fas fa-star"></i></label>
                    </div>
                </div>
                
                <div class="form-group">
                    <label>Review Title</label>
                    <input type="text" placeholder="Summarize your experience" required>
                </div>
                
                <div class="form-group">
                    <label>Your Review</label>
                    <textarea placeholder="Share details of your experience with this product" rows="5" required></textarea>
                </div>
                
                <div class="form-group">
                    <label>Your Name</label>
                    <input type="text" value="${currentUser ? currentUser.name : ""}" required>
                </div>
                
                <div class="form-check">
                    <input type="checkbox" id="recommend" checked>
                    <label for="recommend">I recommend this product</label>
                </div>
                
                <button type="submit" class="btn-primary submit-review">Submit Review</button>
            </form>
        </div>
    `;

  document.body.appendChild(modal);
  modal.classList.add("active");
  document.body.style.overflow = "hidden";

  // Add event listeners
  const closeBtn = modal.querySelector(".modal-close");
  closeBtn.addEventListener("click", function () {
    modal.classList.remove("active");
    setTimeout(() => modal.remove(), 300);
    document.body.style.overflow = "";
  });

  const form = modal.querySelector(".review-form");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    submitReview(product.id, this);
  });

  // Rating stars interaction
  const stars = modal.querySelectorAll(".rating-input label");
  stars.forEach((star) => {
    star.addEventListener("click", function () {
      const rating = this.previousElementSibling.value;
      highlightStars(rating);
    });
  });
}

function highlightStars(rating) {
  const stars = document.querySelectorAll(".rating-input label i");
  stars.forEach((star, index) => {
    if (index < rating) {
      star.classList.remove("far");
      star.classList.add("fas");
    } else {
      star.classList.remove("fas");
      star.classList.add("far");
    }
  });
}

function submitReview(productId, form) {
  const rating = form.querySelector('input[name="rating"]:checked')?.value;
  const title = form.querySelector('input[type="text"]').value;
  const review = form.querySelector("textarea").value;
  const reviewer = form.querySelectorAll('input[type="text"]')[1]?.value;
  const recommend = form.querySelector("#recommend")?.checked;

  if (!rating) {
    showToast("Please select a rating", "warning");
    return;
  }

  // Create review object
  const reviewObj = {
    id: Date.now(),
    productId: parseInt(productId),
    rating: parseInt(rating),
    title,
    review,
    reviewer,
    recommend,
    date: new Date().toISOString(),
    verified: currentUser !== null,
  };

  // Save review
  if (!window.productReviews[productId]) {
    window.productReviews[productId] = [];
  }
  window.productReviews[productId].push(reviewObj);
  saveReviews();

  // Update product rating
  updateProductRating(productId);

  // Close modal
  const modal = document.querySelector(".review-modal");
  modal.classList.remove("active");
  setTimeout(() => modal.remove(), 300);
  document.body.style.overflow = "";

  // Show success message
  showToast("Thank you for your review!", "success");

  // Track review submission
  trackEvent("reviews", "submit", `Product ${productId}`, rating);
}

function updateProductRating(productId) {
  const reviews = window.productReviews[productId] || [];
  if (reviews.length === 0) return;

  const averageRating =
    reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;

  // Update product data
  const product = productData.find((p) => p.id == productId);
  if (product) {
    product.rating = Math.round(averageRating * 10) / 10;
    product.reviewCount = reviews.length;

    // Update UI
    updateProductRatingDisplay(productId, product.rating, product.reviewCount);
  }
}

function updateProductRatingDisplay(productId, rating, reviewCount) {
  // Update product cards
  document
    .querySelectorAll(`.product-card[data-id="${productId}"]`)
    .forEach((card) => {
      const ratingElement = card.querySelector(".product-rating");
      if (ratingElement) {
        ratingElement.innerHTML = `
                <div class="stars">
                    ${generateStars(rating)}
                </div>
                <span class="rating-count">(${reviewCount})</span>
            `;
      }
    });

  // Update quick view if open
  const quickView = document.querySelector(".quick-view-modal.active");
  if (quickView) {
    const quickViewProductId =
      quickView.querySelector(".add-to-cart-quick")?.dataset.id;
    if (quickViewProductId && parseInt(quickViewProductId) === productId) {
      const ratingElement = quickView.querySelector(".product-rating");
      if (ratingElement) {
        ratingElement.innerHTML = `
                    <div class="stars">
                        ${generateStars(rating)}
                    </div>
                    <span class="rating-count">${reviewCount} reviews</span>
                `;
      }
    }
  }
}

// ============================================
// QA SYSTEM
// ============================================

function initQASystem() {
  // Load Q&A data
  loadQA();

  // Initialize Q&A functionality
  initQAInteraction();
}

function loadQA() {
  const savedQA = localStorage.getItem("luxuryQA");
  if (savedQA) {
    window.productQA = JSON.parse(savedQA);
  } else {
    window.productQA = {};

    // Add sample Q&A
    productData.forEach((product) => {
      if (Math.random() > 0.5) {
        window.productQA[product.id] = [
          {
            id: 1,
            question: "Is this product compatible with...?",
            answer: "Yes, it supports...",
            askedBy: "John D.",
            answeredBy: "Manufacturer",
            date: new Date().toISOString(),
            helpful: 5,
            notHelpful: 1,
          },
        ];
      }
    });

    saveQA();
  }
}

function saveQA() {
  localStorage.setItem("luxuryQA", JSON.stringify(window.productQA));
}

function initQAInteraction() {
  // This would be connected to a Q&A section in product pages
  // For now, we'll add a sample Q&A tab to quick view
}

// ============================================
// SIZE GUIDE
// ============================================

function initSizeGuide() {
  // Add size guide button to product cards with sizes
  document.addEventListener("click", function (e) {
    if (e.target.closest(".size-guide-btn")) {
      const productId = e.target.closest(".product-card")?.dataset.id;
      const product = productData.find((p) => p.id == productId);
      if (product && product.sizes.length > 0) {
        openSizeGuide(product);
      }
    }
  });

  // Create size guide data
  createSizeGuideData();
}

function createSizeGuideData() {
  window.sizeGuides = {
    clothing: {
      title: "Clothing Size Guide",
      measurements: ["Chest", "Waist", "Hip"],
      sizes: {
        XS: { chest: "34-36", waist: "28-30", hip: "36-38" },
        S: { chest: "36-38", waist: "30-32", hip: "38-40" },
        M: { chest: "38-40", waist: "32-34", hip: "40-42" },
        L: { chest: "40-42", waist: "34-36", hip: "42-44" },
        XL: { chest: "42-44", waist: "36-38", hip: "44-46" },
      },
    },
    shoes: {
      title: "Shoe Size Guide",
      measurements: ["US", "UK", "EU", "CM"],
      sizes: {
        7: { us: "7", uk: "6", eu: "40", cm: "25" },
        8: { us: "8", uk: "7", eu: "41", cm: "26" },
        9: { us: "9", uk: "8", eu: "42", cm: "27" },
        10: { us: "10", uk: "9", eu: "43", cm: "28" },
        11: { us: "11", uk: "10", eu: "44", cm: "29" },
      },
    },
  };
}

function openSizeGuide(product) {
  const guideType = product.category === "fashion" ? "clothing" : "shoes";
  const guide = window.sizeGuides[guideType];

  if (!guide) return;

  const modal = document.createElement("div");
  modal.className = "size-guide-modal";
  modal.innerHTML = `
        <div class="size-guide-content">
            <button class="modal-close"><i class="fas fa-times"></i></button>
            <h2>${guide.title}</h2>
            
            <div class="guide-tabs">
                <button class="guide-tab active" data-tab="chart">Size Chart</button>
                <button class="guide-tab" data-tab="measure">How to Measure</button>
            </div>
            
            <div class="tab-content active" id="chart">
                <table class="size-chart">
                    <thead>
                        <tr>
                            <th>Size</th>
                            ${guide.measurements.map((m) => `<th>${m}</th>`).join("")}
                        </tr>
                    </thead>
                    <tbody>
                        ${Object.entries(guide.sizes)
                          .map(
                            ([size, measurements]) => `
                            <tr>
                                <td>${size}</td>
                                ${guide.measurements.map((m) => `<td>${measurements[m.toLowerCase()]}</td>`).join("")}
                            </tr>
                        `,
                          )
                          .join("")}
                    </tbody>
                </table>
            </div>
            
            <div class="tab-content" id="measure">
                <div class="measurement-guide">
                    <div class="measure-step">
                        <h4><i class="fas fa-ruler-combined"></i> Chest</h4>
                        <p>Measure around the fullest part of your chest</p>
                    </div>
                    <div class="measure-step">
                        <h4><i class="fas fa-ruler-combined"></i> Waist</h4>
                        <p>Measure around your natural waistline</p>
                    </div>
                    <div class="measure-step">
                        <h4><i class="fas fa-ruler-combined"></i> Hip</h4>
                        <p>Measure around the fullest part of your hips</p>
                    </div>
                </div>
            </div>
            
            <div class="size-note">
                <p><i class="fas fa-info-circle"></i> If you're between sizes, we recommend sizing up.</p>
            </div>
        </div>
    `;

  document.body.appendChild(modal);
  modal.classList.add("active");
  document.body.style.overflow = "hidden";

  // Add event listeners
  const closeBtn = modal.querySelector(".modal-close");
  closeBtn.addEventListener("click", function () {
    modal.classList.remove("active");
    setTimeout(() => modal.remove(), 300);
    document.body.style.overflow = "";
  });

  // Tab switching
  const tabs = modal.querySelectorAll(".guide-tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", function () {
      const tabName = this.dataset.tab;

      tabs.forEach((t) => t.classList.remove("active"));
      this.classList.add("active");

      modal.querySelectorAll(".tab-content").forEach((content) => {
        content.classList.remove("active");
      });
      modal.getElementById(tabName).classList.add("active");
    });
  });
}

// ============================================
// PRODUCT CUSTOMIZER
// ============================================

function initProductCustomizer() {
  // This would be connected to customizable products
  // For now, we'll add a customizer button to specific products

  productData.forEach((product) => {
    if (product.tags.includes("customizable")) {
      addCustomizerButton(product.id);
    }
  });
}

function addCustomizerButton(productId) {
  const productCards = document.querySelectorAll(
    `.product-card[data-id="${productId}"]`,
  );
  productCards.forEach((card) => {
    const actions = card.querySelector(".product-actions");
    if (actions) {
      const customizerBtn = document.createElement("button");
      customizerBtn.className = "action-btn customize-product";
      customizerBtn.title = "Customize";
      customizerBtn.innerHTML = '<i class="fas fa-palette"></i>';
      actions.appendChild(customizerBtn);

      customizerBtn.addEventListener("click", function (e) {
        e.preventDefault();
        const product = productData.find((p) => p.id == productId);
        if (product) {
          openProductCustomizer(product);
        }
      });
    }
  });
}

function openProductCustomizer(product) {
  const modal = document.createElement("div");
  modal.className = "customizer-modal";
  modal.innerHTML = `
        <div class="customizer-content">
            <button class="modal-close"><i class="fas fa-times"></i></button>
            <h2>Customize ${product.name}</h2>
            
            <div class="customizer-container">
                <div class="customizer-preview">
                    <div class="preview-canvas">
                        <img src="${product.images[0]}" alt="${product.name}" id="customizer-image">
                    </div>
                    <div class="preview-controls">
                        <button class="preview-control" id="rotate-left"><i class="fas fa-undo"></i></button>
                        <button class="preview-control" id="rotate-right"><i class="fas fa-redo"></i></button>
                        <button class="preview-control" id="reset-view"><i class="fas fa-sync"></i></button>
                        <button class="preview-control" id="zoom-in"><i class="fas fa-search-plus"></i></button>
                        <button class="preview-control" id="zoom-out"><i class="fas fa-search-minus"></i></button>
                    </div>
                </div>
                
                <div class="customizer-options">
                    <div class="option-group">
                        <h4>Color Options</h4>
                        <div class="color-options">
                            <div class="color-option active" style="background-color: #000000;" data-color="#000000"></div>
                            <div class="color-option" style="background-color: #2F4F4F;" data-color="#2F4F4F"></div>
                            <div class="color-option" style="background-color: #8B4513;" data-color="#8B4513"></div>
                            <div class="color-option" style="background-color: #C0C0C0;" data-color="#C0C0C0"></div>
                            <div class="color-option" style="background-color: #DAA520;" data-color="#DAA520"></div>
                        </div>
                    </div>
                    
                    <div class="option-group">
                        <h4>Material Finish</h4>
                        <div class="material-options">
                            <label class="material-option active">
                                <input type="radio" name="material" value="matte" checked>
                                <span>Matte</span>
                            </label>
                            <label class="material-option">
                                <input type="radio" name="material" value="glossy">
                                <span>Glossy</span>
                            </label>
                            <label class="material-option">
                                <input type="radio" name="material" value="textured">
                                <span>Textured</span>
                            </label>
                        </div>
                    </div>
                    
                    <div class="option-group">
                        <h4>Engraving</h4>
                        <div class="engraving-options">
                            <input type="text" class="engraving-text" placeholder="Enter text (max 20 characters)" maxlength="20">
                            <select class="engraving-font">
                                <option value="arial">Arial</option>
                                <option value="times">Times New Roman</option>
                                <option value="cursive">Cursive</option>
                                <option value="monospace">Monospace</option>
                            </select>
                            <div class="engraving-preview">
                                <span id="engraving-preview-text">Preview</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="option-group">
                        <h4>Additional Features</h4>
                        <div class="feature-options">
                            <label class="feature-option">
                                <input type="checkbox" name="features" value="gift-box">
                                <span>Gift Box (+$15)</span>
                            </label>
                            <label class="feature-option">
                                <input type="checkbox" name="features" value="warranty">
                                <span>Extended Warranty (+$50)</span>
                            </label>
                            <label class="feature-option">
                                <input type="checkbox" name="features" value="installation">
                                <span>Professional Installation (+$75)</span>
                            </label>
                        </div>
                    </div>
                    
                    <div class="customizer-summary">
                        <div class="summary-item">
                            <span>Base Price</span>
                            <span>${formatPrice(product.price)}</span>
                        </div>
                        <div class="summary-item">
                            <span>Customization</span>
                            <span id="customization-cost">$0.00</span>
                        </div>
                        <div class="summary-total">
                            <span>Total</span>
                            <span id="customized-total">${formatPrice(product.price)}</span>
                        </div>
                    </div>
                    
                    <div class="customizer-actions">
                        <button class="btn-secondary save-design">Save Design</button>
                        <button class="btn-primary add-customized-to-cart">Add to Cart</button>
                    </div>
                </div>
            </div>
        </div>
    `;

  document.body.appendChild(modal);
  modal.classList.add("active");
  document.body.style.overflow = "hidden";

  // Add event listeners
  const closeBtn = modal.querySelector(".modal-close");
  closeBtn.addEventListener("click", function () {
    modal.classList.remove("active");
    setTimeout(() => modal.remove(), 300);
    document.body.style.overflow = "";
  });

  // Initialize customizer functionality
  initCustomizerFunctionality(modal, product);
}

function initCustomizerFunctionality(modal, product) {
  let customizationCost = 0;
  const basePrice = product.price;

  // Color options
  const colorOptions = modal.querySelectorAll(".color-option");
  colorOptions.forEach((option) => {
    option.addEventListener("click", function () {
      colorOptions.forEach((opt) => opt.classList.remove("active"));
      this.classList.add("active");

      // Update preview image color (in a real app, you would swap images)
      const image = modal.querySelector("#customizer-image");
      // This is a simplified example
      image.style.filter = `hue-rotate(${Math.random() * 360}deg)`;
    });
  });

  // Material options
  const materialOptions = modal.querySelectorAll(".material-option");
  materialOptions.forEach((option) => {
    option.addEventListener("click", function () {
      materialOptions.forEach((opt) => opt.classList.remove("active"));
      this.classList.add("active");

      // Update preview
      const image = modal.querySelector("#customizer-image");
      const material = this.querySelector("input").value;

      if (material === "matte") {
        image.style.filter = "contrast(0.9)";
      } else if (material === "glossy") {
        image.style.filter = "contrast(1.2) brightness(1.1)";
      } else if (material === "textured") {
        image.style.filter = "contrast(1.1)";
      }
    });
  });

  // Engraving
  const engravingText = modal.querySelector(".engraving-text");
  const engravingFont = modal.querySelector(".engraving-font");
  const engravingPreview = modal.querySelector("#engraving-preview-text");

  engravingText.addEventListener("input", function () {
    engravingPreview.textContent = this.value || "Preview";

    if (this.value.length > 0) {
      customizationCost += 25; // Engraving cost
      updateCustomizationCost();
    }
  });

  engravingFont.addEventListener("change", function () {
    engravingPreview.style.fontFamily = this.value;
  });

  // Additional features
  const featureOptions = modal.querySelectorAll(".feature-option input");
  featureOptions.forEach((option) => {
    option.addEventListener("change", function () {
      const priceMap = {
        "gift-box": 15,
        warranty: 50,
        installation: 75,
      };

      if (this.checked) {
        customizationCost += priceMap[this.value] || 0;
      } else {
        customizationCost -= priceMap[this.value] || 0;
      }

      updateCustomizationCost();
    });
  });

  // Preview controls
  const previewControls = {
    "rotate-left": () => rotateImage(-15),
    "rotate-right": () => rotateImage(15),
    "reset-view": () => resetImage(),
    "zoom-in": () => zoomImage(0.1),
    "zoom-out": () => zoomImage(-0.1),
  };

  Object.entries(previewControls).forEach(([id, action]) => {
    const button = modal.querySelector(`#${id}`);
    if (button) {
      button.addEventListener("click", action);
    }
  });

  let currentRotation = 0;
  let currentScale = 1;

  function rotateImage(degrees) {
    currentRotation += degrees;
    const image = modal.querySelector("#customizer-image");
    image.style.transform = `rotate(${currentRotation}deg) scale(${currentScale})`;
  }

  function resetImage() {
    currentRotation = 0;
    currentScale = 1;
    const image = modal.querySelector("#customizer-image");
    image.style.transform = "none";
  }

  function zoomImage(amount) {
    currentScale = Math.max(0.5, Math.min(3, currentScale + amount));
    const image = modal.querySelector("#customizer-image");
    image.style.transform = `rotate(${currentRotation}deg) scale(${currentScale})`;
  }

  // Update costs
  function updateCustomizationCost() {
    const customizationElement = modal.querySelector("#customization-cost");
    const totalElement = modal.querySelector("#customized-total");

    customizationElement.textContent = formatPrice(customizationCost);
    totalElement.textContent = formatPrice(basePrice + customizationCost);
  }

  // Save design
  const saveBtn = modal.querySelector(".save-design");
  saveBtn.addEventListener("click", function () {
    const design = {
      productId: product.id,
      color: modal.querySelector(".color-option.active").dataset.color,
      material: modal.querySelector(".material-option.active input").value,
      engraving: engravingText.value,
      features: Array.from(featureOptions)
        .filter((opt) => opt.checked)
        .map((opt) => opt.value),
      total: basePrice + customizationCost,
      savedAt: new Date().toISOString(),
    };

    // Save to localStorage
    const savedDesigns = JSON.parse(
      localStorage.getItem("luxuryDesigns") || "[]",
    );
    savedDesigns.push(design);
    localStorage.setItem("luxuryDesigns", JSON.stringify(savedDesigns));

    showToast("Design saved successfully!", "success");
  });

  // Add to cart
  const addToCartBtn = modal.querySelector(".add-customized-to-cart");
  addToCartBtn.addEventListener("click", function () {
    const customizedProduct = {
      ...product,
      name: `${product.name} (Customized)`,
      price: basePrice + customizationCost,
      customization: {
        color: modal.querySelector(".color-option.active").dataset.color,
        material: modal.querySelector(".material-option.active input").value,
        engraving: engravingText.value,
        features: Array.from(featureOptions)
          .filter((opt) => opt.checked)
          .map((opt) => opt.value),
      },
    };

    addToCart(customizedProduct);

    // Close modal
    modal.classList.remove("active");
    setTimeout(() => modal.remove(), 300);
    document.body.style.overflow = "";
  });
}

// ============================================
// AUGMENTED REALITY
// ============================================

function initAugmentedReality() {
  // Check for AR support
  if (!isARSupported()) {
    console.log("AR not supported on this device");
    return;
  }

  // Add AR buttons to product cards
  productData.forEach((product) => {
    if (product.tags.includes("ar-enabled")) {
      addARButton(product.id);
    }
  });
}

function isARSupported() {
  return (
    "xr" in navigator &&
    "isSessionSupported" in navigator.xr &&
    typeof navigator.xr.isSessionSupported === "function"
  );
}

function addARButton(productId) {
  const productCards = document.querySelectorAll(
    `.product-card[data-id="${productId}"]`,
  );
  productCards.forEach((card) => {
    const actions = card.querySelector(".product-actions");
    if (actions) {
      const arBtn = document.createElement("button");
      arBtn.className = "action-btn view-in-ar";
      arBtn.title = "View in AR";
      arBtn.innerHTML = '<i class="fas fa-cube"></i>';
      actions.appendChild(arBtn);

      arBtn.addEventListener("click", function (e) {
        e.preventDefault();
        const product = productData.find((p) => p.id == productId);
        if (product) {
          launchARViewer(product);
        }
      });
    }
  });
}

function launchARViewer(product) {
  // In a real app, this would launch WebXR or similar AR experience
  // For now, we'll show a simulated AR viewer

  const arViewer = document.createElement("div");
  arViewer.className = "ar-viewer";
  arViewer.innerHTML = `
        <div class="ar-container">
            <div class="ar-header">
                <div class="ar-title">
                    <i class="fas fa-cube"></i>
                    <h3>Viewing ${product.name} in AR</h3>
                </div>
                <button class="ar-close"><i class="fas fa-times"></i></button>
            </div>
            
            <div class="ar-canvas">
                <div class="ar-placeholder">
                    <i class="fas fa-cube"></i>
                    <p>AR Viewer</p>
                    <p>Move your device to place the product in your space</p>
                </div>
                <img src="${product.images[0]}" alt="${product.name}" class="ar-product">
            </div>
            
            <div class="ar-toolbar">
                <button class="ar-tool" id="ar-rotate"><i class="fas fa-undo"></i></button>
                <button class="ar-tool" id="ar-scale"><i class="fas fa-expand-alt"></i></button>
                <button class="ar-tool" id="ar-color"><i class="fas fa-palette"></i></button>
                <button class="ar-tool" id="ar-screenshot"><i class="fas fa-camera"></i></button>
                <button class="ar-tool" id="ar-share"><i class="fas fa-share-alt"></i></button>
            </div>
            
            <div class="ar-products">
                ${productData
                  .filter((p) => p.tags.includes("ar-enabled"))
                  .slice(0, 5)
                  .map(
                    (p) => `
                    <div class="ar-product-item ${p.id === product.id ? "active" : ""}" data-id="${p.id}">
                        <img src="${p.images[0]}" alt="${p.name}">
                    </div>
                `,
                  )
                  .join("")}
            </div>
        </div>
    `;

  document.body.appendChild(arViewer);
  arViewer.classList.add("active");

  // Add event listeners
  const closeBtn = arViewer.querySelector(".ar-close");
  closeBtn.addEventListener("click", function () {
    arViewer.classList.remove("active");
    setTimeout(() => arViewer.remove(), 300);
  });

  // AR tools
  const tools = {
    "ar-rotate": () => rotateARProduct(),
    "ar-scale": () => scaleARProduct(),
    "ar-color": () => changeARColor(),
    "ar-screenshot": () => takeARScreenshot(),
    "ar-share": () => shareARView(),
  };

  Object.entries(tools).forEach(([id, action]) => {
    const button = arViewer.querySelector(`#${id}`);
    if (button) {
      button.addEventListener("click", action);
    }
  });

  // Product switching
  arViewer.querySelectorAll(".ar-product-item").forEach((item) => {
    item.addEventListener("click", function () {
      const newProductId = this.dataset.id;
      const newProduct = productData.find((p) => p.id == newProductId);
      if (newProduct) {
        // Update active state
        arViewer.querySelectorAll(".ar-product-item").forEach((i) => {
          i.classList.remove("active");
        });
        this.classList.add("active");

        // Update product
        const arProduct = arViewer.querySelector(".ar-product");
        arProduct.src = newProduct.images[0];
        arProduct.alt = newProduct.name;

        arViewer.querySelector(".ar-title h3").textContent =
          `Viewing ${newProduct.name} in AR`;
      }
    });
  });

  // Track AR usage
  trackEvent("ar", "view", product.name);
}

function rotateARProduct() {
  const arProduct = document.querySelector(".ar-product");
  if (arProduct) {
    const currentRotation = parseInt(
      arProduct.style.transform?.replace(/[^0-9]/g, "") || "0",
    );
    arProduct.style.transform = `rotate(${currentRotation + 90}deg)`;
  }
}

function scaleARProduct() {
  const arProduct = document.querySelector(".ar-product");
  if (arProduct) {
    const currentScale = parseFloat(arProduct.dataset.scale) || 1;
    const newScale = currentScale === 1 ? 1.5 : 1;
    arProduct.style.transform = `scale(${newScale})`;
    arProduct.dataset.scale = newScale;
  }
}

function changeARColor() {
  const arProduct = document.querySelector(".ar-product");
  if (arProduct) {
    const colors = [
      "",
      "sepia(1)",
      "hue-rotate(90deg)",
      "hue-rotate(180deg)",
      "invert(1)",
    ];
    const currentFilter = arProduct.style.filter || "";
    const currentIndex = colors.indexOf(currentFilter);
    const nextIndex = (currentIndex + 1) % colors.length;
    arProduct.style.filter = colors[nextIndex];
  }
}

function takeARScreenshot() {
  // In a real app, you would capture the AR scene
  // For now, we'll show a simulated screenshot
  showToast("AR screenshot saved to gallery", "success");

  trackEvent("ar", "screenshot");
}

function shareARView() {
  showToast("Share AR view functionality", "info");

  trackEvent("ar", "share");
}

// ============================================
// VIRTUAL TRY-ON
// ============================================

function initVirtualTryOn() {
  // Add try-on buttons to fashion products
  productData.forEach((product) => {
    if (product.category === "fashion" && product.tags.includes("try-on")) {
      addTryOnButton(product.id);
    }
  });
}

function addTryOnButton(productId) {
  const productCards = document.querySelectorAll(
    `.product-card[data-id="${productId}"]`,
  );
  productCards.forEach((card) => {
    const actions = card.querySelector(".product-actions");
    if (actions) {
      const tryOnBtn = document.createElement("button");
      tryOnBtn.className = "action-btn virtual-tryon";
      tryOnBtn.title = "Virtual Try-On";
      tryOnBtn.innerHTML = '<i class="fas fa-user-check"></i>';
      actions.appendChild(tryOnBtn);

      tryOnBtn.addEventListener("click", function (e) {
        e.preventDefault();
        const product = productData.find((p) => p.id == productId);
        if (product) {
          launchVirtualTryOn(product);
        }
      });
    }
  });
}

function launchVirtualTryOn(product) {
  const tryOnViewer = document.createElement("div");
  tryOnViewer.className = "virtual-tryon-viewer";
  tryOnViewer.innerHTML = `
        <div class="tryon-container">
            <div class="tryon-header">
                <div class="tryon-title">
                    <i class="fas fa-user-check"></i>
                    <h3>Virtual Try-On: ${product.name}</h3>
                </div>
                <button class="tryon-close"><i class="fas fa-times"></i></button>
            </div>
            
            <div class="tryon-content">
                <div class="tryon-preview">
                    <div class="avatar-container">
                        <div class="avatar" id="tryon-avatar">
                            <div class="avatar-clothing" id="tryon-clothing"></div>
                        </div>
                    </div>
                    
                    <div class="tryon-controls">
                        <button class="tryon-control" id="tryon-front"><i class="fas fa-user"></i> Front</button>
                        <button class="tryon-control" id="tryon-side"><i class="fas fa-user"></i> Side</button>
                        <button class="tryon-control" id="tryon-back"><i class="fas fa-user"></i> Back</button>
                        <button class="tryon-control" id="tryon-rotate"><i class="fas fa-sync"></i> Rotate</button>
                    </div>
                </div>
                
                <div class="tryon-options">
                    <div class="tryon-option-group">
                        <h4>Body Type</h4>
                        <div class="body-type-options">
                            <label class="body-type-option active">
                                <input type="radio" name="body-type" value="slim" checked>
                                <span>Slim</span>
                            </label>
                            <label class="body-type-option">
                                <input type="radio" name="body-type" value="average">
                                <span>Average</span>
                            </label>
                            <label class="body-type-option">
                                <input type="radio" name="body-type" value="athletic">
                                <span>Athletic</span>
                            </label>
                        </div>
                    </div>
                    
                    <div class="tryon-option-group">
                        <h4>Size</h4>
                        <div class="size-options">
                            ${["XS", "S", "M", "L", "XL"]
                              .map(
                                (size) => `
                                <label class="size-option ${size === "M" ? "active" : ""}">
                                    <input type="radio" name="size" value="${size}" ${size === "M" ? "checked" : ""}>
                                    <span>${size}</span>
                                </label>
                            `,
                              )
                              .join("")}
                        </div>
                    </div>
                    
                    <div class="tryon-option-group">
                        <h4>Color</h4>
                        <div class="color-options">
                            <div class="color-option active" style="background-color: #000000;" data-color="black"></div>
                            <div class="color-option" style="background-color: #2F4F4F;" data-color="charcoal"></div>
                            <div class="color-option" style="background-color: #8B4513;" data-color="brown"></div>
                            <div class="color-option" style="background-color: #4169E1;" data-color="blue"></div>
                            <div class="color-option" style="background-color: #228B22;" data-color="green"></div>
                        </div>
                    </div>
                    
                    <div class="tryon-summary">
                        <p><i class="fas fa-info-circle"></i> This is a simulation. For accurate fit, please refer to the size guide.</p>
                    </div>
                    
                    <div class="tryon-actions">
                        <button class="btn-secondary" id="tryon-save">Save Outfit</button>
                        <button class="btn-primary" id="tryon-add-to-cart">Add to Cart</button>
                    </div>
                </div>
            </div>
        </div>
    `;

  document.body.appendChild(tryOnViewer);
  tryOnViewer.classList.add("active");

  // Add event listeners
  const closeBtn = tryOnViewer.querySelector(".tryon-close");
  closeBtn.addEventListener("click", function () {
    tryOnViewer.classList.remove("active");
    setTimeout(() => tryOnViewer.remove(), 300);
  });

  // Initialize try-on functionality
  initTryOnFunctionality(tryOnViewer, product);

  // Track try-on usage
  trackEvent("virtual_tryon", "view", product.name);
}

function initTryOnFunctionality(viewer, product) {
  let currentView = "front";
  let currentBodyType = "slim";
  let currentColor = "black";

  // View controls
  const viewControls = {
    "tryon-front": () => changeView("front"),
    "tryon-side": () => changeView("side"),
    "tryon-back": () => changeView("back"),
    "tryon-rotate": () => rotateAvatar(),
  };

  Object.entries(viewControls).forEach(([id, action]) => {
    const button = viewer.querySelector(`#${id}`);
    if (button) {
      button.addEventListener("click", action);
    }
  });

  // Body type options
  viewer.querySelectorAll('input[name="body-type"]').forEach((input) => {
    input.addEventListener("change", function () {
      currentBodyType = this.value;
      updateAvatar();
    });
  });

  // Size options
  viewer.querySelectorAll('input[name="size"]').forEach((input) => {
    input.addEventListener("change", function () {
      updateSizeDisplay(this.value);
    });
  });

  // Color options
  viewer.querySelectorAll(".color-option").forEach((option) => {
    option.addEventListener("click", function () {
      viewer.querySelectorAll(".color-option").forEach((opt) => {
        opt.classList.remove("active");
      });
      this.classList.add("active");
      currentColor = this.dataset.color;
      updateAvatar();
    });
  });

  // Save outfit
  const saveBtn = viewer.querySelector("#tryon-save");
  saveBtn.addEventListener("click", function () {
    const outfit = {
      productId: product.id,
      bodyType: currentBodyType,
      color: currentColor,
      savedAt: new Date().toISOString(),
    };

    // Save to localStorage
    const savedOutfits = JSON.parse(
      localStorage.getItem("luxuryOutfits") || "[]",
    );
    savedOutfits.push(outfit);
    localStorage.setItem("luxuryOutfits", JSON.stringify(savedOutfits));

    showToast("Outfit saved to your wardrobe!", "success");
    trackEvent("virtual_tryon", "save_outfit", product.name);
  });

  // Add to cart
  const addToCartBtn = viewer.querySelector("#tryon-add-to-cart");
  addToCartBtn.addEventListener("click", function () {
    addToCart(product);
    viewer.classList.remove("active");
    setTimeout(() => viewer.remove(), 300);
  });

  // Update functions
  function changeView(view) {
    currentView = view;
    updateAvatar();

    // Update button states
    viewer.querySelectorAll(".tryon-control").forEach((btn) => {
      btn.classList.remove("active");
    });
    viewer.querySelector(`#tryon-${view}`).classList.add("active");
  }

  function rotateAvatar() {
    const avatar = viewer.querySelector("#tryon-avatar");
    const currentRotation = parseInt(
      avatar.style.transform?.replace(/[^0-9-]/g, "") || "0",
    );
    avatar.style.transform = `rotateY(${currentRotation + 45}deg)`;
  }

  function updateAvatar() {
    const clothing = viewer.querySelector("#tryon-clothing");

    // Update clothing style based on product type
    if (
      product.name.toLowerCase().includes("shirt") ||
      product.name.toLowerCase().includes("top")
    ) {
      clothing.style.cssText = `
                width: ${currentBodyType === "slim" ? "60%" : currentBodyType === "average" ? "70%" : "80%"};
                height: 40%;
                background-color: ${currentColor};
                border-radius: 10px;
                position: absolute;
                top: 30%;
                left: 50%;
                transform: translateX(-50%);
            `;
    } else if (
      product.name.toLowerCase().includes("pant") ||
      product.name.toLowerCase().includes("jean")
    ) {
      clothing.style.cssText = `
                width: ${currentBodyType === "slim" ? "40%" : currentBodyType === "average" ? "50%" : "60%"};
                height: 30%;
                background-color: ${currentColor};
                border-radius: 5px;
                position: absolute;
                top: 70%;
                left: 50%;
                transform: translateX(-50%);
            `;
    }

    // Update view
    const avatar = viewer.querySelector("#tryon-avatar");
    if (currentView === "front") {
      avatar.style.transform = "rotateY(0deg)";
    } else if (currentView === "side") {
      avatar.style.transform = "rotateY(90deg)";
    } else if (currentView === "back") {
      avatar.style.transform = "rotateY(180deg)";
    }
  }

  function updateSizeDisplay(size) {
    // Update size indicator
    showToast(`Size ${size} selected`, "info");
  }

  // Initialize
  changeView("front");
}

// ============================================
// AI INTEGRATION
// ============================================

function initAIIntegration() {
  // Initialize AI search
  initAISearch();

  // Initialize AI recommendations
  initAIRecommendations();

  // Initialize AI personalization
  initAIPersonalization();

  // Initialize AI chatbot
  initAIChatbot();
}

function initAISearch() {
  const searchInput = document.querySelector(".search-input");
  if (searchInput) {
    // Add AI search button
    const searchBox = searchInput.parentElement;
    const aiSearchBtn = document.createElement("button");
    aiSearchBtn.className = "search-ai";
    aiSearchBtn.innerHTML = '<i class="fas fa-robot"></i>';
    aiSearchBtn.title = "AI Search Assistant";

    searchBox.appendChild(aiSearchBtn);

    aiSearchBtn.addEventListener("click", function () {
      openAISearchAssistant(searchInput.value);
    });
  }
}

function openAISearchAssistant(query = "") {
  const aiAssistant = document.createElement("div");
  aiAssistant.className = "ai-search-assistant";
  aiAssistant.innerHTML = `
        <div class="ai-assistant-content">
            <div class="ai-header">
                <i class="fas fa-robot"></i>
                <h3>AI Shopping Assistant</h3>
                <button class="ai-close"><i class="fas fa-times"></i></button>
            </div>
            
            <div class="ai-conversation">
                <div class="ai-message bot">
                    <div class="message-content">
                        Hello! I'm your AI shopping assistant. How can I help you find the perfect product today?
                    </div>
                </div>
                
                ${
                  query
                    ? `
                <div class="ai-message user">
                    <div class="message-content">
                        ${query}
                    </div>
                </div>
                
                <div class="ai-message bot">
                    <div class="message-content">
                        Looking for "${query}". Here are my recommendations...
                    </div>
                </div>
                `
                    : ""
                }
            </div>
            
            <div class="ai-input">
                <input type="text" placeholder="Ask me anything about products, recommendations, or help...">
                <button class="ai-send"><i class="fas fa-paper-plane"></i></button>
                <button class="ai-voice"><i class="fas fa-microphone"></i></button>
            </div>
            
            <div class="ai-suggestions">
                <div class="suggestion-title">Quick Suggestions:</div>
                <div class="suggestion-buttons">
                    <button class="suggestion-btn">Best laptop for programming</button>
                    <button class="suggestion-btn">Gifts under $100</button>
                    <button class="suggestion-btn">Eco-friendly products</button>
                    <button class="suggestion-btn">Compare smartphones</button>
                </div>
            </div>
        </div>
    `;

  document.body.appendChild(aiAssistant);
  aiAssistant.classList.add("active");

  // Add event listeners
  const closeBtn = aiAssistant.querySelector(".ai-close");
  closeBtn.addEventListener("click", function () {
    aiAssistant.classList.remove("active");
    setTimeout(() => aiAssistant.remove(), 300);
  });

  // Send message
  const sendBtn = aiAssistant.querySelector(".ai-send");
  const input = aiAssistant.querySelector("input");

  sendBtn.addEventListener("click", sendAIMessage);
  input.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      sendAIMessage();
    }
  });

  // Voice input
  const voiceBtn = aiAssistant.querySelector(".ai-voice");
  voiceBtn.addEventListener("click", startAIVoiceInput);

  // Suggestion buttons
  aiAssistant.querySelectorAll(".suggestion-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      input.value = this.textContent;
      sendAIMessage();
    });
  });

  // Auto-focus input
  setTimeout(() => input.focus(), 100);

  // Track AI assistant usage
  trackEvent("ai_assistant", "open");
}

function sendAIMessage() {
  const assistant = document.querySelector(".ai-search-assistant");
  const input = assistant.querySelector("input");
  const message = input.value.trim();

  if (!message) return;

  // Add user message
  const conversation = assistant.querySelector(".ai-conversation");
  const userMessage = document.createElement("div");
  userMessage.className = "ai-message user";
  userMessage.innerHTML = `<div class="message-content">${message}</div>`;
  conversation.appendChild(userMessage);

  // Clear input
  input.value = "";

  // Show typing indicator
  const typingIndicator = document.createElement("div");
  typingIndicator.className = "ai-message bot typing";
  typingIndicator.innerHTML = `
        <div class="message-content">
            <div class="typing-dots">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;
  conversation.appendChild(typingIndicator);

  // Scroll to bottom
  conversation.scrollTop = conversation.scrollHeight;

  // Simulate AI response
  setTimeout(() => {
    typingIndicator.remove();

    const aiResponse = generateAIResponse(message);
    const botMessage = document.createElement("div");
    botMessage.className = "ai-message bot";
    botMessage.innerHTML = `<div class="message-content">${aiResponse}</div>`;
    conversation.appendChild(botMessage);

    // Scroll to bottom
    conversation.scrollTop = conversation.scrollHeight;

    // Track AI query
    trackEvent("ai_assistant", "query", message.substring(0, 50));
  }, 1500);
}

function generateAIResponse(query) {
  const lowerQuery = query.toLowerCase();

  // Simple rule-based responses
  if (lowerQuery.includes("laptop") || lowerQuery.includes("computer")) {
    const laptops = productData
      .filter(
        (p) => p.category === "electronics" && p.subcategory === "laptops",
      )
      .slice(0, 3);

    let response =
      "Based on your query about laptops, here are my recommendations:\n\n";

    laptops.forEach((laptop) => {
      response += `• ${laptop.name} - ${formatPrice(laptop.price)}\n`;
      response += `  ${laptop.description.substring(0, 100)}...\n\n`;
    });

    response += "Would you like more details on any of these?";

    return response;
  } else if (lowerQuery.includes("gift") || lowerQuery.includes("present")) {
    const gifts = productData
      .filter((p) => p.price < 100 && p.tags.includes("gift"))
      .slice(0, 3);

    if (gifts.length > 0) {
      let response = "Great gift ideas:\n\n";

      gifts.forEach((gift) => {
        response += `• ${gift.name} - ${formatPrice(gift.price)}\n`;
        response += `  Perfect for: ${gift.description.substring(0, 80)}...\n\n`;
      });

      return response;
    }
  } else if (lowerQuery.includes("compare")) {
    return "I can help you compare products! Please tell me which specific products you'd like to compare, or I can suggest popular comparisons.";
  } else if (lowerQuery.includes("eco") || lowerQuery.includes("sustainable")) {
    const ecoProducts = productData
      .filter(
        (p) =>
          p.sustainability && p.sustainability.toLowerCase().includes("eco"),
      )
      .slice(0, 3);

    if (ecoProducts.length > 0) {
      let response = "Eco-friendly products I recommend:\n\n";

      ecoProducts.forEach((product) => {
        response += `• ${product.name} - ${product.sustainability}\n`;
        response += `  ${formatPrice(product.price)}\n\n`;
      });

      return response;
    }
  }

  // Default response
  const defaultResponses = [
    `I found several products related to "${query}". Would you like me to show you the best options based on price, rating, or popularity?`,
    `Great question! For "${query}", I recommend checking our featured products in that category. Is there a specific budget or feature you're looking for?`,
    `I understand you're looking for "${query}". Let me search our catalog for the best matches. In the meantime, would you like to browse similar categories?`,
    `Thanks for asking about "${query}"! I can help you find exactly what you need. Could you tell me more about your specific requirements?`,
  ];

  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

function startAIVoiceInput() {
  if (!("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) {
    showToast("Voice input not supported in your browser", "warning");
    return;
  }

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SpeechRecognition();

  recognition.lang = currentLanguage;
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  const assistant = document.querySelector(".ai-search-assistant");
  const input = assistant.querySelector("input");
  const voiceBtn = assistant.querySelector(".ai-voice");

  voiceBtn.classList.add("listening");

  recognition.start();

  recognition.onresult = function (event) {
    const transcript = event.results[0][0].transcript;
    input.value = transcript;
    voiceBtn.classList.remove("listening");

    // Auto-send if confidence is high
    if (event.results[0][0].confidence > 0.7) {
      sendAIMessage();
    }
  };

  recognition.onerror = function (event) {
    console.error("Speech recognition error", event.error);
    voiceBtn.classList.remove("listening");
    showToast("Voice input failed. Please try again.", "error");
  };

  recognition.onend = function () {
    voiceBtn.classList.remove("listening");
  };
}

function initAIRecommendations() {
  // Generate personalized recommendations
  generatePersonalizedRecommendations();

  // Update recommendations periodically
  setInterval(generatePersonalizedRecommendations, 300000); // Every 5 minutes
}

function generatePersonalizedRecommendations() {
  // This would use machine learning in a real app
  // For now, we'll use simple rules based on user behavior

  let recommendations = [];

  // Based on cart items
  if (cart.length > 0) {
    const cartCategories = cart
      .map((item) => {
        const product = productData.find((p) => p.id === item.id);
        return product?.category;
      })
      .filter(Boolean);

    const mostCommonCategory = getMostCommon(cartCategories);

    if (mostCommonCategory) {
      recommendations = productData
        .filter(
          (p) =>
            p.category === mostCommonCategory &&
            !cart.some((item) => item.id === p.id),
        )
        .slice(0, 3);
    }
  }

  // Based on wishlist
  if (recommendations.length < 3 && wishlist.length > 0) {
    const wishlistCategories = wishlist
      .map((item) => {
        const product = productData.find((p) => p.id === item.id);
        return product?.category;
      })
      .filter(Boolean);

    const wishlistCategory = getMostCommon(wishlistCategories);

    if (wishlistCategory) {
      const additionalRecs = productData
        .filter(
          (p) =>
            p.category === wishlistCategory &&
            !wishlist.some((item) => item.id === p.id) &&
            !recommendations.some((r) => r.id === p.id),
        )
        .slice(0, 3 - recommendations.length);

      recommendations = [...recommendations, ...additionalRecs];
    }
  }

  // Fill with popular products if needed
  if (recommendations.length < 3) {
    const popularProducts = productData
      .filter(
        (p) => p.rating >= 4.5 && !recommendations.some((r) => r.id === p.id),
      )
      .sort((a, b) => b.reviewCount - a.reviewCount)
      .slice(0, 3 - recommendations.length);

    recommendations = [...recommendations, ...popularProducts];
  }

  // Update AI recommendations section
  updateAIRecommendationsDisplay(recommendations);

  return recommendations;
}

function getMostCommon(array) {
  if (array.length === 0) return null;

  const frequency = {};
  let maxCount = 0;
  let mostCommon = null;

  array.forEach((item) => {
    frequency[item] = (frequency[item] || 0) + 1;

    if (frequency[item] > maxCount) {
      maxCount = frequency[item];
      mostCommon = item;
    }
  });

  return mostCommon;
}

function updateAIRecommendationsDisplay(recommendations) {
  const container = document.querySelector(".ai-recommendations .ai-products");
  if (!container) return;

  container.innerHTML = recommendations
    .map(
      (product) => `
        <div class="ai-product" data-id="${product.id}">
            <div class="ai-match">
                <i class="fas fa-robot"></i>
                Recommended for you
            </div>
            <img src="${product.images[0]}" alt="${product.name}">
            <div class="ai-product-info">
                <h4 class="ai-product-title">${product.name}</h4>
                <div class="ai-product-price">${formatPrice(product.price)}</div>
                <div class="ai-reason">
                    <i class="fas fa-lightbulb"></i>
                    ${getRecommendationReason(product)}
                </div>
                <button class="btn-outline view-product">View Details</button>
            </div>
        </div>
    `,
    )
    .join("");
}

// ==========================
// Implementations for optional features (safe, lightweight)
// These provide basic, useful behaviour without external services.

function startRecommendationEngine() {
  // Use existing logic to generate recommendations periodically
  try {
    generatePersonalizedRecommendations();
    // Refresh recommendations every 5 minutes
    setInterval(generatePersonalizedRecommendations, 5 * 60 * 1000);
    console.info("startRecommendationEngine: running");
  } catch (e) {
    console.warn("startRecommendationEngine: failed", e);
  }
}

function startPersonalizationEngine() {
  // Apply saved user preferences (theme, font size, contrast)
  try {
    const prefs = userPreferences || {};
    if (prefs.theme === "dark" || darkMode)
      document.body.classList.add("dark-mode");

    // Font size adjustments
    if (prefs.fontSize) {
      const sizes = { small: "14px", medium: "16px", large: "18px" };
      document.documentElement.style.fontSize =
        sizes[prefs.fontSize] || sizes.medium;
    }

    // Contrast
    if (prefs.contrast === "high") document.body.classList.add("high-contrast");

    // Reduced motion
    if (prefs.reduceMotion) document.body.classList.add("reduced-motion");

    // Periodically nudge personalization engine to refresh recommendations
    setInterval(
      () => {
        generatePersonalizedRecommendations();
      },
      10 * 60 * 1000,
    );

    console.info("startPersonalizationEngine: applied preferences");
  } catch (e) {
    console.warn("startPersonalizationEngine: error", e);
  }
}

function startMaintenanceService() {
  // Lightweight maintenance checker: shows banner if maintenance mode enabled
  try {
    function checkMaintenance() {
      const enabled = localStorage.getItem("luxuryMaintenanceMode") === "true";
      let banner = document.querySelector(".maintenance-banner");
      if (enabled) {
        if (!banner) {
          banner = document.createElement("div");
          banner.className = "maintenance-banner";
          banner.innerHTML =
            '<div class="container">Scheduled maintenance in progress. Some services may be limited.</div>';
          document.body.insertBefore(banner, document.body.firstChild);
        }
      } else if (banner) {
        banner.remove();
      }
    }

    checkMaintenance();
    setInterval(checkMaintenance, 60 * 1000);
    console.info("startMaintenanceService: running");
  } catch (e) {
    console.warn("startMaintenanceService: error", e);
  }
}

function initARVR() {
  // Minimal AR/VR feature detection and UI hint
  try {
    const supported = !!(
      navigator.xr ||
      navigator.getVRDisplays ||
      navigator.getVRDevices
    );
    if (supported) {
      document.body.classList.add("xr-supported");
      console.info("initARVR: XR/VR support detected");
    } else {
      console.info("initARVR: XR/VR not supported");
    }
  } catch (e) {
    console.warn("initARVR: error", e);
  }
}

function initLiveChat() {
  // Create a tiny live-chat widget that stores messages locally and simulates replies
  try {
    if (document.querySelector(".live-chat-widget")) return; // already initialized

    const widget = document.createElement("div");
    widget.className = "live-chat-widget";
    widget.innerHTML = `
            <button class="live-chat-toggle">Chat</button>
            <div class="live-chat-panel">
                <div class="live-chat-messages"></div>
                <div class="live-chat-input">
                    <input type="text" placeholder="Ask us anything...">
                    <button class="send">Send</button>
                </div>
            </div>
        `;

    document.body.appendChild(widget);

    const toggle = widget.querySelector(".live-chat-toggle");
    const panel = widget.querySelector(".live-chat-panel");
    const messages = widget.querySelector(".live-chat-messages");
    const input = widget.querySelector(".live-chat-input input");
    const sendBtn = widget.querySelector(".live-chat-input .send");

    toggle.addEventListener("click", () => panel.classList.toggle("open"));

    function renderMessages() {
      const convo = JSON.parse(localStorage.getItem("luxuryChat") || "[]");
      messages.innerHTML = convo
        .map(
          (m) =>
            `<div class="msg ${m.role}"><div class="text">${m.text}</div></div>`,
        )
        .join("");
      messages.scrollTop = messages.scrollHeight;
    }

    function addMessage(role, text) {
      const convo = JSON.parse(localStorage.getItem("luxuryChat") || "[]");
      convo.push({ role, text, time: new Date().toISOString() });
      localStorage.setItem("luxuryChat", JSON.stringify(convo));
      renderMessages();
    }

    sendBtn.addEventListener("click", () => {
      const t = input.value.trim();
      if (!t) return;
      addMessage("user", t);
      input.value = "";

      // Simulated bot reply
      setTimeout(() => {
        addMessage(
          "bot",
          "Thanks — we received your message and will reply shortly.",
        );
      }, 900);
    });

    renderMessages();
    console.info("initLiveChat: widget initialized");
  } catch (e) {
    console.warn("initLiveChat: error", e);
  }
}

function initCollaborativeShopping() {
  // Lightweight session sharing: create or read a session id and expose a copy-to-clipboard helper
  try {
    let sessionId = localStorage.getItem("luxuryCollabSession");
    if (!sessionId) {
      sessionId = "sess-" + Math.random().toString(36).slice(2, 10);
      localStorage.setItem("luxuryCollabSession", sessionId);
    }

    window.shareShoppingSession = function () {
      const url = `${location.origin}${location.pathname}?session=${sessionId}`;
      navigator.clipboard
        ?.writeText(url)
        .then(() => {
          showToast("Share link copied to clipboard", "success");
        })
        .catch(() => {
          showToast("Could not copy share link", "warning");
        });
    };

    console.info("initCollaborativeShopping: session", sessionId);
  } catch (e) {
    console.warn("initCollaborativeShopping: error", e);
  }
}

function initBlockchain() {
  // Minimal mock helpers for blockchain-related flows (non-production)
  try {
    window.verifyTransaction = function (txId) {
      return new Promise((resolve) => setTimeout(() => resolve(true), 800));
    };

    window.processCryptoPayment = function (amount) {
      return new Promise((resolve) => {
        // Simulate processing delay
        setTimeout(
          () => resolve({ success: true, txId: "tx_" + Date.now() }),
          1200,
        );
      });
    };

    console.info("initBlockchain: mock helpers registered");
  } catch (e) {
    console.warn("initBlockchain: error", e);
  }
}

function initGamification() {
  try {
    const key = "luxuryPoints";
    function getPoints() {
      return parseInt(localStorage.getItem(key) || "0", 10);
    }
    function setPoints(v) {
      localStorage.setItem(key, String(v));
    }

    function awardPoints(amount, reason) {
      const current = getPoints();
      setPoints(current + amount);
      showToast(`+${amount} points (${reason})`, "success");
    }

    // Expose API
    window.getLoyaltyPoints = getPoints;
    window.awardLoyaltyPoints = awardPoints;

    // Wrap existing addToCart to award points on add (safe wrapper)
    if (typeof addToCart === "function") {
      const _addToCart = addToCart;
      addToCart = function (product, quantity = 1) {
        _addToCart(product, quantity);
        try {
          awardPoints(
            Math.min(50, Math.max(5, Math.floor((product.price || 0) / 100))),
            "Added to cart",
          );
        } catch (e) {}
      };
    }

    console.info("initGamification: loyalty system initialized");
  } catch (e) {
    console.warn("initGamification: error", e);
  }
}

function initSmartNotifications() {
  // Ensure notification service is running and add basic filtering
  try {
    if (!notificationInterval) startNotificationService();

    // Simple smart filter: collapse similar promos
    function compactPromos() {
      const promos = notifications.filter((n) => n.type === "promo");
      if (promos.length > 5) {
        // keep only latest 5 promos
        const others = notifications.filter((n) => n.type !== "promo");
        notifications = [...others, ...promos.slice(0, 5)];
        saveNotifications();
        renderNotifications();
      }
    }

    setInterval(compactPromos, 60 * 1000);
    console.info("initSmartNotifications: running");
  } catch (e) {
    console.warn("initSmartNotifications: error", e);
  }
}

function initMaintenance() {
  // Alias for startMaintenanceService for compatibility
  startMaintenanceService();
}

function getRecommendationReason(product) {
  // Return a short, safe reason string for AI recommendation displays
  if (!product) return "Recommended based on your activity";
  if (product.tags && product.tags.length)
    return `Based on interest in ${product.tags[0]}`;
  if (product.category) return `Popular in ${product.category}`;
  return "Recommended for you";
}
