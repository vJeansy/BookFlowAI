// ==================== BookFlow AI — Application Logic ====================

// ---- State ----
let isDark = true;
let authMode = 'login';
let billingYearly = false;
let currentDashView = 'overview';
let whatsappOpen = false;
let whatsappMessages = [];
let bookingStep = 1;
let bookingSelections = { service: null, employee: null, date: null, time: null };
let charts = {};

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
  // Theme
  const savedTheme = localStorage.getItem('bf-theme');
  if (savedTheme === 'light') {
    document.documentElement.classList.remove('dark');
    isDark = false;
  }

  // Language
  const savedLang = localStorage.getItem('bf-lang');
  if (savedLang) currentLang = savedLang;

  // Render content
  applyTranslations();
  renderFeatures();
  renderPricing();
  renderTestimonials();
  renderIntegrations();
  renderFAQ();
  initWhatsApp();

  // Navbar scroll
  window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 20) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  });

  // Mobile menu
  document.getElementById('mobile-menu-btn').addEventListener('click', () => {
    document.getElementById('mobile-menu').classList.toggle('hidden');
  });
  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      document.getElementById('mobile-menu').classList.add('hidden');
    });
  });

  // Theme toggle
  document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
  document.getElementById('theme-toggle-dash')?.addEventListener('click', toggleTheme);

  // Language toggle
  document.getElementById('lang-toggle').addEventListener('click', toggleLanguage);

  // Billing toggle
  document.getElementById('billing-monthly').addEventListener('click', () => setBilling(false));
  document.getElementById('billing-yearly').addEventListener('click', () => setBilling(true));

  // Contact form
  document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('contact-success').classList.remove('hidden');
    e.target.reset();
    setTimeout(() => document.getElementById('contact-success').classList.add('hidden'), 4000);
  });

  // Re-create icons after dynamic content
  lucide.createIcons();

  // Intersection Observer for animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('section').forEach(s => observer.observe(s));
});

// ---- Theme ----
function toggleTheme() {
  document.documentElement.classList.toggle('dark');
  isDark = document.documentElement.classList.contains('dark');
  localStorage.setItem('bf-theme', isDark ? 'dark' : 'light');
  // Re-render charts
  if (!document.getElementById('dashboard-page').classList.contains('hidden')) {
    navigateDashboard(currentDashView);
  }
}

// ---- Language ----
function toggleLanguage() {
  currentLang = currentLang === 'en' ? 'es' : 'en';
  localStorage.setItem('bf-lang', currentLang);
  applyTranslations();
  lucide.createIcons();
}

// ---- Billing ----
function setBilling(yearly) {
  billingYearly = yearly;
  const monthlyBtn = document.getElementById('billing-monthly');
  const yearlyBtn = document.getElementById('billing-yearly');
  if (yearly) {
    yearlyBtn.classList.add('bg-white', 'dark:bg-slate-700', 'shadow-sm');
    yearlyBtn.classList.remove('text-slate-500');
    monthlyBtn.classList.remove('bg-white', 'dark:bg-slate-700', 'shadow-sm');
    monthlyBtn.classList.add('text-slate-500');
  } else {
    monthlyBtn.classList.add('bg-white', 'dark:bg-slate-700', 'shadow-sm');
    monthlyBtn.classList.remove('text-slate-500');
    yearlyBtn.classList.remove('bg-white', 'dark:bg-slate-700', 'shadow-sm');
    yearlyBtn.classList.add('text-slate-500');
  }
  renderPricing();
}

// ---- Render: Features ----
function renderFeatures() {
  const grid = document.getElementById('features-grid');
  const colorMap = {
    brand: 'bg-brand-50 dark:bg-brand-500/10 text-brand-600 dark:text-brand-400',
    green: 'bg-green-50 dark:bg-green-500/10 text-green-600 dark:text-green-400',
    violet: 'bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400',
    amber: 'bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400',
    blue: 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400',
    rose: 'bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400',
    cyan: 'bg-cyan-50 dark:bg-cyan-500/10 text-cyan-600 dark:text-cyan-400',
    emerald: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    orange: 'bg-orange-50 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400',
  };

  grid.innerHTML = FEATURES.map(f => `
    <div class="feature-card group p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:shadow-xl hover:shadow-brand-500/5">
      <div class="w-12 h-12 rounded-xl ${colorMap[f.color]} flex items-center justify-center mb-4 group-hover:scale-110 transition">
        <i data-lucide="${f.icon}" class="w-6 h-6"></i>
      </div>
      <h3 class="text-lg font-bold mb-2">${t(f.titleKey)}</h3>
      <p class="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">${t(f.descKey)}</p>
    </div>
  `).join('');
  lucide.createIcons();
}

// ---- Render: Pricing ----
function renderPricing() {
  const grid = document.getElementById('pricing-grid');
  grid.innerHTML = PRICING_PLANS.map(plan => {
    const price = billingYearly ? plan.yearly : plan.monthly;
    const priceDisplay = plan.customPrice
      ? t('pricing.custom')
      : `$${price}<span class="text-base font-normal text-slate-500">${t('pricing.perMonth')}</span>`;
    const period = plan.customPrice ? '' : (billingYearly ? `<p class="text-xs text-slate-500 mt-1">${t('pricing.perYear')}</p>` : '');
    const ctaText = plan.id === 'enterprise' ? t('pricing.ctaEnterprise') : (plan.popular ? t('pricing.ctaPro') : t('pricing.cta'));
    const onclick = plan.id === 'enterprise' ? "location.href='#contact'" : "openAuthModal('signup')";

    return `
      <div class="relative p-8 rounded-2xl ${plan.popular
        ? 'bg-gradient-to-b from-brand-50 to-white dark:from-brand-500/10 dark:to-slate-900 border-2 border-brand-500 shadow-2xl shadow-brand-500/10'
        : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'}">
        ${plan.popular ? `<div class="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-brand-600 to-accent-500 text-white text-xs font-bold flex items-center gap-1"><i data-lucide="star" class="w-3 h-3"></i>${t('pricing.mostPopular')}</div>` : ''}
        <h3 class="text-xl font-bold mb-1">${t(plan.nameKey)}</h3>
        <p class="text-sm text-slate-500 mb-6">${t(plan.descKey)}</p>
        <div class="mb-6">
          <p class="text-4xl font-extrabold">${priceDisplay}</p>
          ${period}
        </div>
        <button onclick="${onclick}" class="w-full px-6 py-3 rounded-xl text-sm font-semibold mb-6 transition ${plan.popular
          ? 'bg-gradient-to-r from-brand-600 to-brand-500 text-white shadow-lg shadow-brand-500/30 hover:shadow-brand-500/50 hover:-translate-y-0.5'
          : 'border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'}">
          ${ctaText}
        </button>
        <ul class="space-y-3">
          ${plan.features.map(feat => `
            <li class="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
              <i data-lucide="check" class="w-4 h-4 text-accent-500 mt-0.5 flex-shrink-0"></i>
              <span>${feat}</span>
            </li>
          `).join('')}
        </ul>
      </div>
    `;
  }).join('');
  lucide.createIcons();
}

// ---- Render: Testimonials ----
function renderTestimonials() {
  const grid = document.getElementById('testimonials-grid');
  grid.innerHTML = TESTIMONIALS.map(tm => `
    <div class="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
      <div class="flex gap-1 mb-4">
        ${Array(tm.rating).fill(0).map(() => '<i data-lucide="star" class="w-4 h-4 text-amber-400 fill-amber-400"></i>').join('')}
      </div>
      <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">"${tm.text}"</p>
      <div class="flex items-center gap-3">
        <img src="${tm.avatar}" alt="${tm.name}" class="w-12 h-12 rounded-full object-cover" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=\\'http://www.w3.org/2000/svg\\' viewBox=\\'0 0 100 100\\'%3E%3Crect width=\\'100\\' height=\\'100\\' fill=\\'%236366f1\\'/%3E%3Ctext x=\\'50\\' y=\\'60\\' text-anchor=\\'middle\\' fill=\\'white\\' font-size=\\'40\\'%3E${tm.name[0]}%3C/text%3E%3C/svg%3E'" />
        <div>
          <p class="font-semibold text-sm">${tm.name}</p>
          <p class="text-xs text-slate-500">${tm.role}</p>
        </div>
      </div>
    </div>
  `).join('');
  lucide.createIcons();
}

// ---- Render: Integrations ----
function renderIntegrations() {
  const grid = document.getElementById('integrations-grid');
  grid.innerHTML = INTEGRATIONS.map(int => `
    <div class="group p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:shadow-lg transition cursor-pointer text-center">
      <div class="w-12 h-12 mx-auto rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center mb-3 group-hover:scale-110 transition">
        <i data-lucide="${int.icon}" class="w-6 h-6 ${int.color}"></i>
      </div>
      <p class="text-sm font-semibold">${int.name}</p>
    </div>
  `).join('');
  lucide.createIcons();
}

// ---- Render: FAQ ----
function renderFAQ() {
  const list = document.getElementById('faq-list');
  list.innerHTML = FAQS.map((faq, i) => `
    <div class="faq-item border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-white dark:bg-slate-900">
      <button onclick="toggleFAQ(${i})" class="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
        <span class="font-semibold text-sm">${t(faq.qKey)}</span>
        <i data-lucide="chevron-down" class="w-5 h-5 text-slate-400 faq-icon-${i} transition-transform"></i>
      </button>
      <div id="faq-answer-${i}" class="hidden p-5 pt-0 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
        ${t(faq.aKey)}
      </div>
    </div>
  `).join('');
  lucide.createIcons();
}

function toggleFAQ(i) {
  const answer = document.getElementById(`faq-answer-${i}`);
  const icon = document.querySelector(`.faq-icon-${i}`);
  answer.classList.toggle('hidden');
  icon.style.transform = answer.classList.contains('hidden') ? '' : 'rotate(180deg)';
}

// ---- Auth Modal ----
function openAuthModal(mode) {
  authMode = mode;
  switchAuthMode(mode);
  document.getElementById('auth-modal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeAuthModal() {
  document.getElementById('auth-modal').classList.add('hidden');
  document.body.style.overflow = '';
}

function switchAuthMode(mode) {
  authMode = mode;
  const loginTab = document.getElementById('auth-tab-login');
  const signupTab = document.getElementById('auth-tab-signup');
  const signupFields = document.getElementById('signup-fields');
  const loginExtra = document.getElementById('login-extra');
  const title = document.getElementById('auth-title');
  const subtitle = document.getElementById('auth-subtitle');
  const btnText = document.getElementById('auth-button-text');

  if (mode === 'login') {
    loginTab.classList.add('active');
    signupTab.classList.remove('active');
    signupFields.classList.add('hidden');
    loginExtra.classList.remove('hidden');
    title.textContent = t('auth.welcomeBack');
    subtitle.textContent = t('auth.signinSubtitle');
    btnText.textContent = t('auth.signin');
  } else {
    signupTab.classList.add('active');
    loginTab.classList.remove('active');
    signupFields.classList.remove('hidden');
    loginExtra.classList.add('hidden');
    title.textContent = t('auth.welcomeCreate');
    subtitle.textContent = t('auth.signupSubtitle');
    btnText.textContent = t('auth.signupBtn');
  }
}

function handleAuth(e) {
  e.preventDefault();
  closeAuthModal();
  showDemoDashboard();
  showToast(currentLang === 'es' ? '¡Bienvenido a BookFlow AI!' : 'Welcome to BookFlow AI!', 'success');
}

// ---- Dashboard Navigation ----
function showDemoDashboard() {
  document.getElementById('landing-page').classList.add('hidden');
  document.getElementById('dashboard-page').classList.remove('hidden');
  window.scrollTo(0, 0);
  navigateDashboard('overview');
  document.getElementById('theme-toggle-dash')?.addEventListener('click', toggleTheme);
  lucide.createIcons();
}

function showLanding() {
  document.getElementById('dashboard-page').classList.add('hidden');
  document.getElementById('landing-page').classList.remove('hidden');
  window.scrollTo(0, 0);
  lucide.createIcons();
}

function logout() {
  showLanding();
  showToast(currentLang === 'es' ? 'Sesión cerrada' : 'Logged out successfully', 'info');
}

function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  sidebar.classList.toggle('-translate-x-full');
  overlay.classList.toggle('hidden');
}

function navigateDashboard(view) {
  currentDashView = view;
  document.querySelectorAll('.dash-nav-item').forEach(item => item.classList.remove('active'));
  event?.target?.closest('.dash-nav-item')?.classList.add('active');

  // Also update by view name
  const navItems = document.querySelectorAll('.dash-nav-item');
  navItems.forEach(item => {
    if (item.getAttribute('onclick')?.includes(`'${view}'`)) {
      item.classList.add('active');
    }
  });

  const titleEl = document.getElementById('dash-page-title');
  const titleMap = {
    overview: t('dash.overview'),
    appointments: t('dash.appointments'),
    customers: t('dash.customers'),
    services: t('dash.services'),
    employees: t('dash.employees'),
    'booking-page': t('dash.bookingPage'),
    whatsapp: t('dash.whatsapp'),
    reports: t('dash.reports'),
    payments: t('dash.payments'),
    settings: t('dash.settings'),
  };
  titleEl.textContent = titleMap[view] || view;

  // Close mobile sidebar
  if (window.innerWidth < 1024) {
    document.getElementById('sidebar').classList.add('-translate-x-full');
    document.getElementById('sidebar-overlay').classList.add('hidden');
  }

  // Destroy existing charts
  Object.values(charts).forEach(c => c?.destroy?.());
  charts = {};

  const content = document.getElementById('dashboard-content');
  const views = {
    overview: renderOverview,
    appointments: renderAppointments,
    customers: renderCustomers,
    services: renderServices,
    employees: renderEmployees,
    'booking-page': renderBookingPage,
    whatsapp: renderWhatsAppDashboard,
    reports: renderReports,
    payments: renderPayments,
    settings: renderSettings,
  };

  content.innerHTML = (views[view] || renderOverview)();
  lucide.createIcons();

  // Initialize charts after DOM update
  setTimeout(() => initCharts(view), 100);
}

// ---- Dashboard: Overview ----
function renderOverview() {
  const s = SEED_DATA.stats;
  const textColor = isDark ? '#e2e8f0' : '#475569';
  const gridColor = isDark ? '#1e293b' : '#e2e8f0';

  return `
    <div class="tab-content space-y-6">
      <!-- Stats Grid -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div class="flex items-center justify-between mb-3">
            <div class="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-500/10 flex items-center justify-center">
              <i data-lucide="calendar-check" class="w-5 h-5 text-brand-500"></i>
            </div>
            <span class="text-xs font-semibold text-green-500 flex items-center gap-1"><i data-lucide="trending-up" class="w-3 h-3"></i>+12%</span>
          </div>
          <p class="text-3xl font-extrabold">${s.todayAppointments}</p>
          <p class="text-sm text-slate-500">${t('dash.todayAppts')}</p>
        </div>
        <div class="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div class="flex items-center justify-between mb-3">
            <div class="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center">
              <i data-lucide="dollar-sign" class="w-5 h-5 text-emerald-500"></i>
            </div>
            <span class="text-xs font-semibold text-green-500 flex items-center gap-1"><i data-lucide="trending-up" class="w-3 h-3"></i>+8%</span>
          </div>
          <p class="text-3xl font-extrabold">$${s.revenueToday.toLocaleString()}</p>
          <p class="text-sm text-slate-500">${t('dash.revenue')}</p>
        </div>
        <div class="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div class="flex items-center justify-between mb-3">
            <div class="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-500/10 flex items-center justify-center">
              <i data-lucide="users" class="w-5 h-5 text-violet-500"></i>
            </div>
            <span class="text-xs font-semibold text-green-500 flex items-center gap-1"><i data-lucide="trending-up" class="w-3 h-3"></i>+5%</span>
          </div>
          <p class="text-3xl font-extrabold">${s.totalCustomers.toLocaleString()}</p>
          <p class="text-sm text-slate-500">${t('dash.totalCustomers')}</p>
        </div>
        <div class="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div class="flex items-center justify-between mb-3">
            <div class="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-500/10 flex items-center justify-center">
              <i data-lucide="trending-up" class="w-5 h-5 text-amber-500"></i>
            </div>
            <span class="text-xs font-semibold text-green-500 flex items-center gap-1"><i data-lucide="trending-up" class="w-3 h-3"></i>+3%</span>
          </div>
          <p class="text-3xl font-extrabold">${s.conversionRate}%</p>
          <p class="text-sm text-slate-500">${t('dash.conversionRate')}</p>
        </div>
      </div>
    </div>
  `;
}