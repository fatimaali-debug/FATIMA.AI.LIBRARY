// UI Text Translations Dictionary
const TRANSLATIONS = {
  ar: {
    siteTitle: "كتيب أدوات الذكاء الاصطناعي المجانية",
    headerCredit: "من إعداد أ. فاطمة أحمد المعشني - الكلية المهنية بصلالة",
    langLabel: "English",
    heroBadge: "موسوعة رقمية شاملة",
    heroTitle: "دليلك الذكي لأبرز تطبيقات وحلول الذكاء الاصطناعي",
    heroSubtitle: "اكتشف أكثر من 70 أداة ذكاء اصطناعي مجانية ومصنفة لتسهيل التدريس، التصميم، البرمجة، والبحث العلمي في منصة واحدة متكاملة.",
    authorLabel: "رؤيتنا التعليمية:",
    authorStatement: "تمكين الدارسين والمعلمين في الكلية المهنية بصلالة وخارجها من مواكبة العصر الرقمي بأدوات عملية وموثوقة لتعزيز الابتكار.",
    statTools: "أداة ذكاء اصطناعي",
    statCats: "مجموعات مصنفة",
    statFree: "دخول مجاني / تجريبي",
    statFavs: "الأدوات المفضلة",
    searchPlaceholder: "ابحث عن أداة بالاسم أو الوظيفة أو الكلمات المفتاحية...",
    gridTitle: "قائمة الأدوات",
    resultsCount: (num) => `تم العثور على ${num} أداة`,
    emptyTitle: "لم نجد أي نتائج تطابق بحثك",
    emptyDesc: "جرّب استخدام كلمات مفتاحية أخرى أو تصفح الأقسام المختلفة.",
    emptyBtn: "إعادة ضبط التصفية",
    btnRandom: "اقترح أداة",
    modalLblDesc: "وصف الأداة:",
    modalLblFeatures: "الميزات الرئيسية للأداة:",
    modalFavTextAdd: "أضف للمفضلة",
    modalFavTextRemove: "إزالة من المفضلة",
    modalCopyText: "نسخ الرابط",
    modalCopyTextSuccess: "تم النسخ!",
    modalVisitText: "زيارة الموقع",
    stickyBanner: "📖 من إعداد أ. فاطمة أحمد المعشني - الكلية المهنية بصلالة",
    footerTitle: "كتيب أدوات الذكاء الاصطناعي المجانية",
    footerSubtitle: "منصة رقمية مساندة للتعلم الفعال والتصميم والابتكار الرقمي.",
    footerAuthor: "من إعداد: أ. فاطمة أحمد المعشني",
    footerOrg: "الكلية المهنية بصلالة - سلطنة عُمان",
    footerCopy: "© 2026 جميع الحقوق محفوظة.",
    catAll: "الكل",
    catFavs: "المفضلة",
    // Categories matching data categories
    cat_writing: "كتابة ومحتوى",
    cat_design: "تصميم وعروض",
    cat_education: "تعليم وتدريس",
    cat_research: "بحث وتحليل",
    cat_coding: "برمجة وتطوير",
    cat_video: "صوت وفيديو",
    cat_productivity: "إنتاجية وإبداع"
  },
  en: {
    siteTitle: "Free AI Tools Directory",
    headerCredit: "Prepared by Ms. Fatma Ahmed Al-Maashani - Salalah Vocational College",
    langLabel: "العربية",
    heroBadge: "Comprehensive Digital Booklet",
    heroTitle: "Your Smart Guide to AI Applications & Solutions",
    heroSubtitle: "Discover over 70 free and classified AI tools to enhance teaching, design, coding, and academic research in one integrated platform.",
    authorLabel: "Our Educational Vision:",
    authorStatement: "Empowering learners and educators in Salalah Vocational College and beyond to stay ahead in the digital era with practical tools.",
    statTools: "AI Tools Available",
    statCats: "Categorized Groups",
    statFree: "Free / Trial Access",
    statFavs: "Favorite Tools",
    searchPlaceholder: "Search for a tool by name, features, or keywords...",
    gridTitle: "AI Tools Catalog",
    resultsCount: (num) => `Found ${num} tools`,
    emptyTitle: "No tools match your search",
    emptyDesc: "Try using different keywords or browse other categories.",
    emptyBtn: "Reset Filters",
    btnRandom: "Suggest Tool",
    modalLblDesc: "Tool Description:",
    modalLblFeatures: "Key Features:",
    modalFavTextAdd: "Add to Favorites",
    modalFavTextRemove: "Remove Favorite",
    modalCopyText: "Copy Link",
    modalCopyTextSuccess: "Copied!",
    modalVisitText: "Visit Website",
    stickyBanner: "📖 Prepared by Ms. Fatma Ahmed Al-Maashani - Salalah Vocational College",
    footerTitle: "Free AI Tools Directory",
    footerSubtitle: "A digital support platform for active learning, design, and digital innovation.",
    footerAuthor: "Prepared by: Ms. Fatma Ahmed Al-Maashani",
    footerOrg: "Salalah Vocational College - Sultanate of Oman",
    footerCopy: "© 2026 All rights reserved.",
    catAll: "All",
    catFavs: "Favorites",
    cat_writing: "Writing & Content",
    cat_design: "Design & Slides",
    cat_education: "Education & Teaching",
    cat_research: "Research & Analysis",
    cat_coding: "Coding & Dev",
    cat_video: "Video & Audio",
    cat_productivity: "Productivity & Misc"
  }
};

// Application State
let currentLang = localStorage.getItem('ai_booklet_lang') || 'ar';
let activeCategory = 'all';
let searchQuery = '';
let favorites = JSON.parse(localStorage.getItem('ai_booklet_favs')) || [];

// DOM Elements
const bodyEl = document.body;
const htmlEl = document.documentElement;

// Header elements
const siteTitleEl = document.getElementById('site-title');
const headerCreditEl = document.getElementById('header-credit');
const btnRandomEl = document.getElementById('btn-random');
const txtRandomEl = document.getElementById('txt-random');
const btnLangEl = document.getElementById('btn-lang');
const langLabelEl = document.getElementById('lang-label');

// Hero elements
const heroBadgeEl = document.getElementById('hero-badge');
const heroTitleEl = document.getElementById('hero-title');
const heroSubtitleEl = document.getElementById('hero-subtitle');
const authorLabelEl = document.getElementById('author-label');
const authorStatementEl = document.getElementById('author-statement');

// Stat labels
const statToolsEl = document.getElementById('stat-lbl-tools');
const statCatsEl = document.getElementById('stat-lbl-cats');
const statFreeEl = document.getElementById('stat-lbl-free');
const statFavsEl = document.getElementById('stat-lbl-favs');
const statFavsCountEl = document.getElementById('stat-count-favs');
const statFavsBox = document.getElementById('stat-favs-box');

// Controls elements
const searchInputEl = document.getElementById('search-input');
const btnClearSearchEl = document.getElementById('btn-clear-search');
const categoriesContainer = document.getElementById('categories-container');
const gridTitleEl = document.getElementById('grid-title');
const resultsCountEl = document.getElementById('results-count');
const toolsGridEl = document.getElementById('tools-grid');

// Empty State elements
const emptyStateEl = document.getElementById('empty-state');
const emptyTitleEl = document.getElementById('empty-title');
const emptyDescEl = document.getElementById('empty-desc');
const btnResetFiltersEl = document.getElementById('btn-reset-filters');

// Modal elements
const detailModalEl = document.getElementById('detail-modal');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalToolIconEl = document.getElementById('modal-tool-icon');
const modalCatBadgeEl = document.getElementById('modal-cat-badge');
const modalToolTitleEl = document.getElementById('modal-tool-title');
const modalPricingTagEl = document.getElementById('modal-pricing-tag');
const modalLblDescEl = document.getElementById('modal-lbl-desc');
const modalDescriptionEl = document.getElementById('modal-description');
const modalLblFeaturesEl = document.getElementById('modal-lbl-features');
const modalFeaturesList = document.getElementById('modal-features-list');
const btnModalFavorite = document.getElementById('btn-modal-favorite');
const modalFavTextEl = document.getElementById('modal-fav-text');
const btnModalCopy = document.getElementById('btn-modal-copy');
const modalCopyTextEl = document.getElementById('modal-copy-text');
const btnModalVisit = document.getElementById('btn-modal-visit');
const modalVisitTextEl = document.getElementById('modal-visit-text');
const modalCreditDescEl = document.getElementById('modal-credit-desc');

// Sticky & Footer elements
const stickyBannerEl = document.getElementById('sticky-banner');
const footerTitleEl = document.getElementById('footer-title');
const footerSubtitleEl = document.getElementById('footer-subtitle');
const footerAuthorEl = document.getElementById('footer-author');
const footerOrgEl = document.getElementById('footer-org');

// Keep track of the currently opened tool in the modal
let currentOpenedTool = null;

// Category List Configuration
const CATEGORIES_LIST = [
  'all',
  'writing',
  'design',
  'education',
  'research',
  'coding',
  'video',
  'productivity',
  'favorites'
];

// Helper to determine the category gradient background
function getCategoryGradient(category) {
  const gradients = {
    writing: 'linear-gradient(135deg, #7b2cbf 0%, #3c096c 100%)',      // purple/indigo
    design: 'linear-gradient(135deg, #ff007f 0%, #7b003f 100%)',       // pink/rose
    education: 'linear-gradient(135deg, #e056fd 0%, #6807f9 100%)',    // violet/bright purple
    research: 'linear-gradient(135deg, #00f0ff 0%, #005f73 100%)',     // cyan/teal
    coding: 'linear-gradient(135deg, #00b4d8 0%, #0077b6 100%)',       // light blue/ocean blue
    video: 'linear-gradient(135deg, #00f5d4 0%, #00bbf9 100%)',        // neon green/cyan
    productivity: 'linear-gradient(135deg, #4a5568 0%, #1a202c 100%)'  // slate/dark slate
  };
  return gradients[category] || 'linear-gradient(135deg, #9d4edd 0%, #ff007f 100%)';
}

// Helper to extract tool initials for the placeholder icon
function getToolInitials(name) {
  const cleanName = name.replace('AI', '').replace(/[\(\)]/g, '').trim();
  const words = cleanName.split(/\s+/);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return cleanName.substring(0, 2).toUpperCase();
}

// 1. Initialize and Render UI based on Language
function initApp() {
  renderUI();
  renderCategories();
  renderGrid();
  setupEventListeners();
}

function renderUI() {
  const lang = currentLang;
  const data = TRANSLATIONS[lang];

  // Set document direction and language code
  if (lang === 'ar') {
    htmlEl.setAttribute('lang', 'ar');
    htmlEl.setAttribute('dir', 'rtl');
    bodyEl.classList.remove('lang-en');
  } else {
    htmlEl.setAttribute('lang', 'en');
    htmlEl.setAttribute('dir', 'ltr');
    bodyEl.classList.add('lang-en');
  }

  // Update header content
  siteTitleEl.textContent = data.siteTitle;
  headerCreditEl.textContent = data.headerCredit;
  langLabelEl.textContent = data.langLabel;
  txtRandomEl.textContent = data.btnRandom;

  // Update hero details
  heroBadgeEl.textContent = data.heroBadge;
  heroTitleEl.textContent = data.heroTitle;
  heroSubtitleEl.textContent = data.heroSubtitle;
  authorLabelEl.textContent = data.authorLabel;
  authorStatementEl.textContent = data.authorStatement;

  // Update stats tags
  statToolsEl.textContent = data.statTools;
  statCatsEl.textContent = data.statCats;
  statFreeEl.textContent = data.statFree;
  statFavsEl.textContent = data.statFavs;
  updateFavoritesCount();

  // Search Placeholder
  searchInputEl.placeholder = data.searchPlaceholder;

  // Grid title
  gridTitleEl.textContent = data.gridTitle;

  // Empty State texts
  emptyTitleEl.textContent = data.emptyTitle;
  emptyDescEl.textContent = data.emptyDesc;
  btnResetFiltersEl.textContent = data.emptyBtn;

  // Footer details
  stickyBannerEl.innerHTML = `<span>${data.stickyBanner}</span>`;
  footerTitleEl.textContent = data.footerTitle;
  footerSubtitleEl.textContent = data.footerSubtitle;
  footerAuthorEl.textContent = data.footerAuthor;
  footerOrgEl.textContent = data.footerOrg;

  // If modal is open, re-render its text labels
  if (currentOpenedTool) {
    populateModal(currentOpenedTool);
  }
}

// 2. Render Categories filter pills
function renderCategories() {
  const lang = currentLang;
  const data = TRANSLATIONS[lang];
  categoriesContainer.innerHTML = '';

  CATEGORIES_LIST.forEach(cat => {
    let count = 0;
    if (cat === 'all') {
      count = TOOLS_DATA.length;
    } else if (cat === 'favorites') {
      count = favorites.length;
    } else {
      count = TOOLS_DATA.filter(t => t.category === cat).length;
    }

    const isFav = cat === 'favorites';
    const isAct = activeCategory === cat;
    
    // Set text label
    let label = '';
    if (cat === 'all') label = data.catAll;
    else if (cat === 'favorites') label = data.catFavs;
    else label = data[`cat_${cat}`] || cat;

    const tabEl = document.createElement('button');
    tabEl.className = `cat-tab ${isFav ? 'cat-tab-fav' : ''} ${isAct ? 'active' : ''}`;
    tabEl.setAttribute('role', 'tab');
    tabEl.setAttribute('aria-selected', isAct ? 'true' : 'false');
    tabEl.dataset.category = cat;

    // Heart icon for favorites pill
    let iconSvg = '';
    if (isFav) {
      iconSvg = `
        <svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" style="width:14px;height:14px;color:${isAct ? '#fff' : '#ff007f'};">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
        </svg>
      `;
    }

    tabEl.innerHTML = `${iconSvg}<span>${label}</span><span class="cat-count">${count}</span>`;
    
    tabEl.addEventListener('click', () => {
      selectCategory(cat);
    });

    categoriesContainer.appendChild(tabEl);
  });
}

function selectCategory(cat) {
  activeCategory = cat;
  
  // Highlight active tab
  document.querySelectorAll('.cat-tab').forEach(btn => {
    const isMatched = btn.dataset.category === cat;
    btn.className = `cat-tab ${btn.dataset.category === 'favorites' ? 'cat-tab-fav' : ''} ${isMatched ? 'active' : ''}`;
    btn.setAttribute('aria-selected', isMatched ? 'true' : 'false');
  });

  renderGrid();
}

// 3. Render Tools Cards Grid based on current filters (Category, Search)
function renderGrid() {
  const lang = currentLang;
  const labels = TRANSLATIONS[lang];
  toolsGridEl.innerHTML = '';

  // Apply filters
  let filtered = TOOLS_DATA.filter(tool => {
    // Category match
    if (activeCategory === 'favorites') {
      if (!favorites.includes(tool.id)) return false;
    } else if (activeCategory !== 'all') {
      if (tool.category !== activeCategory) return false;
    }

    // Search query match
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      const matchNameEn = tool.nameEn.toLowerCase().includes(q);
      const matchNameAr = tool.nameAr.toLowerCase().includes(q);
      const matchDescEn = tool.descEn.toLowerCase().includes(q);
      const matchDescAr = tool.descAr.toLowerCase().includes(q);
      const matchFeaturesEn = tool.featuresEn.some(f => f.toLowerCase().includes(q));
      const matchFeaturesAr = tool.featuresAr.some(f => f.toLowerCase().includes(q));
      
      return matchNameEn || matchNameAr || matchDescEn || matchDescAr || matchFeaturesEn || matchFeaturesAr;
    }

    return true;
  });

  // Toggle empty state
  if (filtered.length === 0) {
    toolsGridEl.style.display = 'none';
    emptyStateEl.style.display = 'block';
    resultsCountEl.textContent = labels.resultsCount(0);
  } else {
    toolsGridEl.style.display = 'grid';
    emptyStateEl.style.display = 'none';
    resultsCountEl.textContent = labels.resultsCount(filtered.length);
    
    // Create card DOMs
    filtered.forEach(tool => {
      const cardEl = createToolCard(tool, lang);
      toolsGridEl.appendChild(cardEl);
    });
  }
}

// Helper to compile a single Tool Card element
function createToolCard(tool, lang) {
  const isFav = favorites.includes(tool.id);
  const cardEl = document.createElement('div');
  cardEl.className = 'tool-card';
  cardEl.dataset.id = tool.id;

  const toolName = lang === 'ar' ? tool.nameAr : tool.nameEn;
  const toolDesc = lang === 'ar' ? tool.descAr : tool.descEn;
  const pricingText = lang === 'ar' ? tool.freeStatusAr : tool.freeStatusEn;
  const categoryLabel = TRANSLATIONS[lang][`cat_${tool.category}`] || tool.category;
  
  const initials = getToolInitials(tool.nameEn);
  const gradient = getCategoryGradient(tool.category);

  cardEl.innerHTML = `
    <div>
      <div class="card-header-row">
        <div class="tool-icon-circle" style="background:${gradient}; color:#fff;">
          ${initials}
        </div>
        <div class="card-actions-area">
          <button class="btn-card-fav ${isFav ? 'is-favorite' : ''}" title="${isFav ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}" data-tool-id="${tool.id}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>
      </div>
      
      <div class="card-title-area">
        <span class="card-cat-badge">${categoryLabel}</span>
        <h4 class="card-tool-name">${toolName}</h4>
      </div>
      
      <p class="card-description">${toolDesc}</p>
    </div>
    
    <div class="card-footer-row">
      <span class="card-pricing-badge">${pricingText}</span>
      <button class="btn-card-explore">
        <span>${lang === 'ar' ? 'استكشف' : 'Explore'}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
          ${lang === 'ar' ? '<polyline points="15 18 9 12 15 6"></polyline>' : '<polyline points="9 18 15 12 9 6"></polyline>'}
        </svg>
      </button>
    </div>
  `;

  // Heart click handler inside the grid card
  const favBtn = cardEl.querySelector('.btn-card-fav');
  favBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleFavorite(tool.id);
  });

  // Card wrapper click handler (opens modal)
  cardEl.addEventListener('click', () => {
    openModal(tool);
  });

  return cardEl;
}

// 4. Favorites State Management
function toggleFavorite(toolId) {
  const idx = favorites.indexOf(toolId);
  if (idx > -1) {
    favorites.splice(idx, 1);
  } else {
    favorites.push(toolId);
  }

  // Update persistence
  localStorage.setItem('ai_booklet_favs', JSON.stringify(favorites));

  // Sync count on tabs and labels
  updateFavoritesCount();
  renderCategories();

  // If in favorites tab, re-filter/render the grid
  if (activeCategory === 'favorites') {
    renderGrid();
  } else {
    // If not in favorites, just update the target card class to avoid full grid re-render
    const card = document.querySelector(`.tool-card[data-id="${toolId}"]`);
    if (card) {
      const favBtn = card.querySelector('.btn-card-fav');
      const isFavNow = favorites.includes(toolId);
      favBtn.className = `btn-card-fav ${isFavNow ? 'is-favorite' : ''}`;
    }
  }

  // Update modal state if open for this specific tool
  if (currentOpenedTool && currentOpenedTool.id === toolId) {
    updateModalFavoriteButton(toolId);
  }
}

function updateFavoritesCount() {
  statFavsCountEl.textContent = favorites.length;
  if (favorites.length > 0) {
    statFavsBox.style.borderColor = 'rgba(255, 0, 127, 0.4)';
    statFavsBox.style.boxShadow = '0 0 20px rgba(255, 0, 127, 0.15)';
  } else {
    statFavsBox.style.borderColor = 'var(--card-border)';
    statFavsBox.style.boxShadow = 'var(--shadow-md)';
  }
}

// 5. Tool Detail Modal Logic
function openModal(tool) {
  currentOpenedTool = tool;
  populateModal(tool);
  detailModalEl.style.display = 'flex';
  bodyEl.style.overflow = 'hidden'; // prevent background scrolling
}

function closeModal() {
  currentOpenedTool = null;
  detailModalEl.style.display = 'none';
  bodyEl.style.overflow = '';
}

function populateModal(tool) {
  const lang = currentLang;
  const labels = TRANSLATIONS[lang];

  // Tool visual identifiers
  const gradient = getCategoryGradient(tool.category);
  const initials = getToolInitials(tool.nameEn);
  
  modalToolIconEl.style.background = gradient;
  modalToolIconEl.textContent = initials;
  
  // Titles and descriptions based on language
  modalCatBadgeEl.textContent = labels[`cat_${tool.category}`] || tool.category;
  modalToolTitleEl.textContent = lang === 'ar' ? tool.nameAr : tool.nameEn;
  modalPricingTagEl.textContent = lang === 'ar' ? tool.freeStatusAr : tool.freeStatusEn;
  
  modalLblDescEl.textContent = labels.modalLblDesc;
  modalDescriptionEl.textContent = lang === 'ar' ? tool.descAr : tool.descEn;
  modalLblFeaturesEl.textContent = labels.modalLblFeatures;

  // Features list
  modalFeaturesList.innerHTML = '';
  const features = lang === 'ar' ? tool.featuresAr : tool.featuresEn;
  features.forEach(feat => {
    const li = document.createElement('li');
    li.textContent = feat;
    modalFeaturesList.appendChild(li);
  });

  // Action Buttons text
  modalCopyTextEl.textContent = labels.modalCopyText;
  modalVisitTextEl.textContent = labels.modalVisitText;
  btnModalVisit.href = tool.url;

  // Sync Favorite button state
  updateModalFavoriteButton(tool.id);

  // Modal credit text
  modalCreditDescEl.textContent = labels.headerCredit;
}

function updateModalFavoriteButton(toolId) {
  const isFav = favorites.includes(toolId);
  const labels = TRANSLATIONS[currentLang];
  
  const heartSvg = `
    <svg viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" class="heart-icon" style="color: ${isFav ? '#ff007f' : 'inherit'};">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
    </svg>
  `;
  
  btnModalFavorite.innerHTML = `${heartSvg}<span>${isFav ? labels.modalFavTextRemove : labels.modalFavTextAdd}</span>`;
  if (isFav) {
    btnModalFavorite.classList.add('is-favorite');
    btnModalFavorite.style.borderColor = 'rgba(255, 0, 127, 0.4)';
  } else {
    btnModalFavorite.classList.remove('is-favorite');
    btnModalFavorite.style.borderColor = 'rgba(255, 255, 255, 0.08)';
  }
}

// 6. Interactive Suggestion (Pick Random Tool)
function suggestRandomTool() {
  if (TOOLS_DATA.length === 0) return;
  
  const randIndex = Math.floor(Math.random() * TOOLS_DATA.length);
  const tool = TOOLS_DATA[randIndex];
  
  // Open it in the detailed modal view
  openModal(tool);
}

// 7. Core Event Listeners & Event Wireup
function setupEventListeners() {
  // Language Toggle Click
  btnLangEl.addEventListener('click', () => {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    localStorage.setItem('ai_booklet_lang', currentLang);
    initApp(); // full reload
  });

  // Random Suggest button
  btnRandomEl.addEventListener('click', suggestRandomTool);

  // Search input change handler
  searchInputEl.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    
    // Toggle clear search button visibility
    if (searchQuery.trim() !== '') {
      btnClearSearchEl.style.display = 'block';
    } else {
      btnClearSearchEl.style.display = 'none';
    }

    renderGrid();
  });

  // Clear search input button click
  btnClearSearchEl.addEventListener('click', () => {
    searchInputEl.value = '';
    searchQuery = '';
    btnClearSearchEl.style.display = 'none';
    searchInputEl.focus();
    renderGrid();
  });

  // Reset Filters from Empty state button
  btnResetFiltersEl.addEventListener('click', () => {
    searchInputEl.value = '';
    searchQuery = '';
    btnClearSearchEl.style.display = 'none';
    selectCategory('all');
  });

  // Modal Close buttons
  modalCloseBtn.addEventListener('click', closeModal);
  detailModalEl.addEventListener('click', (e) => {
    if (e.target === detailModalEl) {
      closeModal();
    }
  });

  // Modal Favorite toggle button click
  btnModalFavorite.addEventListener('click', () => {
    if (currentOpenedTool) {
      toggleFavorite(currentOpenedTool.id);
    }
  });

  // Modal Copy Link to Clipboard button click
  btnModalCopy.addEventListener('click', () => {
    if (!currentOpenedTool) return;
    
    const url = currentOpenedTool.url;
    navigator.clipboard.writeText(url).then(() => {
      // Toggle button feedback success state
      btnModalCopy.classList.add('btn-copied');
      modalCopyTextEl.textContent = TRANSLATIONS[currentLang].modalCopyTextSuccess;
      
      // Reset after 2 seconds
      setTimeout(() => {
        btnModalCopy.classList.remove('btn-copied');
        modalCopyTextEl.textContent = TRANSLATIONS[currentLang].modalCopyText;
      }, 2000);
    }).catch(err => {
      console.error('Failed to copy text: ', err);
    });
  });

  // Keyboard navigation support for closing modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && detailModalEl.style.display === 'flex') {
      closeModal();
    }
  });
}

// 8. Bootstrap the Booklet Web App on load
document.addEventListener('DOMContentLoaded', () => {
  initApp();
});
// Execute immediately just in case scripts loaded after DOMContentLoaded
if (document.readyState === 'interactive' || document.readyState === 'complete') {
  initApp();
}
