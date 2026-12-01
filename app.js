/**
 * ==========================================================================
 * शालेय पोषण आहार (MDM) Application Core Controller & Engine
 * ==========================================================================
 */

const STORAGE_KEY = 'MDM_APP_DATA_V1';

const app = {

  // सुरक्षित कूटबद्ध ॲक्टिव्हेशन हॅश (SHA-256 Hashes - पासवर्ड कुठेही सेव्ह किंवा डिस्प्ले होत नाही)
  ACTIVATION_HASHES: {
    'a331a544e0a77f6a3e0c0935dd56fef48307b8700fc8d0d1cd20fda0d5951b6b': { days: 30, type: 'demo', name: '1 महिना डेमो (30 दिवस)' },
    'd1d165a6b5f47b3af08842db98701f1c1750ba95913f58a1d582c21305a9cc3d': { days: 365, type: 'yearly', name: '1 वर्ष पूर्ण परवाना (365 दिवस)' }
  },

  // सुरक्षित शाळा डिलीट PIN हॅश (SHA-256 Hash - PIN: Ican@123)
  DELETE_PIN_HASH: 'af9470302e8ae1d23fdc6dbf798c547270eda21c7e960719e2633b6613644805',

  ACTIVATION_STORAGE_KEY: 'MDM_ACTIVATION_DATA',
  ACTIVE_UDISE_STORAGE_KEY: 'MDM_CURRENT_UDISE',
  REGISTERED_SCHOOLS_KEY: 'MDM_REGISTERED_SCHOOLS',
  TOMBSTONES_STORAGE_KEY: 'MDM_DELETED_SCHOOL_TOMBSTONES',
  AUTH_STORAGE_PREFIX: 'MDM_SCHOOL_AUTH_',
  LICENSE_STORAGE_PREFIX: 'MDM_SCHOOL_LICENSE_',
  ACCESS_MODE_STORAGE_PREFIX: 'MDM_SCHOOL_ACCESS_MODE_',
  SAFE_BACKUP_PREFIX: 'MDM_SAFE_BACKUP_',
  MASTER_KEY_SECRET_SALT: 'GVP_PM_POSHAN_SECURE_SALT_2026',
  ADMIN_CONTACT_NUMBER: '9226979531',
  ADMIN_UPI_ID: '9226979531@ptaxis',

  // Current Active Tab
  currentTab: 'daily',

  // Current Active Section ('primary' = इ. १ ते ५, 'upper' = इ. ६ ते ८)
  activeSection: 'primary',

  // Current Active Reports Subtab ('monthly', 'formb', 'yearly')
  activeReportsSubtab: 'monthly',

  // Master Data Model
  data: {
    settings: {
      schoolName: "रा.जि.प. प्राथमिक शाळा मेंगाळवाडी",
      udise: "27240304501",
      centre: "खांडस",
      taluka: "कर्जत",
      district: "रायगड",
      headmaster: "श्री. सचिव / मुख्याध्यापक",
      assistantTeacher: "श्री. सहशिक्षक",
      president: "श्री. अध्यक्ष (शा. व्य. स.)",
      cookName: "सौ. स्वयंपाकी / मदतनीस",
      schoolLevel: 'both', // 'both' | 'primary' | 'upper'
      pat: 9,              // backwards compatible
      patPrimary: 9,
      patUpper: 15,
      fuelRate: 1.51,      // backwards compatible
      fuelRatePrimary: 1.51,
      fuelRateUpper: 2.17,
      cookHonorarium: 2500,
      cookCount: 1
    },

    // Master Ingredients & Per-Child Rates (1-5 Primary & 6-8 Upper Primary)
    ingredients: {
      rice: { id: "rice", name: "तांदूळ", defaultRate: 0.10, ratePrimary: 0.10, rateUpper: 0.15, unit: "kg", category: "grain" },
      moong_dal: { id: "moong_dal", name: "मुगडाळ", defaultRate: 0.02, ratePrimary: 0.02, rateUpper: 0.03, unit: "kg", category: "pulse" },
      tur_dal: { id: "tur_dal", name: "तुरडाळ", defaultRate: 0.02, ratePrimary: 0.02, rateUpper: 0.03, unit: "kg", category: "pulse" },
      masoor_dal: { id: "masoor_dal", name: "मसूरडाळ", defaultRate: 0.02, ratePrimary: 0.02, rateUpper: 0.03, unit: "kg", category: "pulse" },
      moong: { id: "moong", name: "मुग", defaultRate: 0.02, ratePrimary: 0.02, rateUpper: 0.03, unit: "kg", category: "pulse" },
      matki: { id: "matki", name: "मटकी", defaultRate: 0.02, ratePrimary: 0.02, rateUpper: 0.03, unit: "kg", category: "pulse" },
      chavali: { id: "chavali", name: "चवळी", defaultRate: 0.02, ratePrimary: 0.02, rateUpper: 0.03, unit: "kg", category: "pulse" },
      chana: { id: "chana", name: "हरभरा", defaultRate: 0.02, ratePrimary: 0.02, rateUpper: 0.03, unit: "kg", category: "pulse" },
      vatana: { id: "vatana", name: "वाटाणा", defaultRate: 0.02, ratePrimary: 0.02, rateUpper: 0.03, unit: "kg", category: "pulse" },
      cumin: { id: "cumin", name: "जिरे", defaultRate: 0.00020, ratePrimary: 0.00020, rateUpper: 0.00030, unit: "kg", category: "spice" },
      mustard: { id: "mustard", name: "मोहरी", defaultRate: 0.00015, ratePrimary: 0.00015, rateUpper: 0.000225, unit: "kg", category: "spice" },
      turmeric: { id: "turmeric", name: "हळद", defaultRate: 0.00015, ratePrimary: 0.00015, rateUpper: 0.000225, unit: "kg", category: "spice" },
      chilli: { id: "chilli", name: "मिरची", defaultRate: 0.00300, ratePrimary: 0.00300, rateUpper: 0.00450, unit: "kg", category: "spice" },
      oil: { id: "oil", name: "तेल", defaultRate: 0.00500, ratePrimary: 0.00500, rateUpper: 0.00750, unit: "kg", category: "oil" },
      salt: { id: "salt", name: "मीठ", defaultRate: 0.00070, ratePrimary: 0.00070, rateUpper: 0.00105, unit: "kg", category: "salt" },
      masala: { id: "masala", name: "कांदा म.", defaultRate: 0.00090, ratePrimary: 0.00090, rateUpper: 0.00135, unit: "kg", category: "spice" },
      purak_ahar: { id: "purak_ahar", name: "पूरक आहार", defaultRate: 0.00, ratePrimary: 0.00, rateUpper: 0.00, unit: "kg", category: "grain" },
      soyavadi: { id: "soyavadi", name: "सोया वडी", defaultRate: 0.02, ratePrimary: 0.02, rateUpper: 0.03, unit: "kg", category: "pulse" },
      gul_sakhar: { id: "gul_sakhar", name: "गुळ साखर", defaultRate: 0.010, ratePrimary: 0.010, rateUpper: 0.015, unit: "kg", category: "grain" },
      doodh_powder: { id: "doodh_powder", name: "दूध पावडर", defaultRate: 0.015, ratePrimary: 0.015, rateUpper: 0.020, unit: "kg", category: "grain" }
    },

    // Historical / Month-specific Frozen Rates: { [yearMonth]: { [key]: { ratePrimary, rateUpper } } }
    monthlyRates: {},

    // Master Menus & Associated Ingredients (4-Week Cyclic Timetable)
    menus: [
      { id: "veg_pulav", name: "व्हेजिटेबल पुलाव (वाटाणा)", pulseKey: "vatana", dayCode: 2, dayName: "सोमवार (आठवडा 1, 3)" },
      { id: "moong_khichdi", name: "मूगडाळ खिचडी (मूगडाळ)", pulseKey: "moong_dal", dayCode: 3, dayName: "मंगळवार / शुक्रवार" },
      { id: "moog_shevga_varan", name: "मूग शेवग्याचे वरण (तूरडाळ व मूग)", pulseKey: "tur_dal", pulseKeys: ["moong", "tur_dal"], pulseSplit: { moong: 0.010, tur_dal: 0.010 }, dayCode: 4, dayName: "बुधवार" },
      { id: "chavali_khichdi", name: "चवळी खिचडी (चवळी)", pulseKey: "chavali", dayCode: 5, dayName: "गुरुवार (आठवडा 1, 3)" },
      { id: "matki_usal", name: "मटकी उसळभात (मटकी)", pulseKey: "matki", dayCode: 6, dayName: "शुक्रवार / शनिवार" },
      { id: "masale_bhat", name: "मसालेभात (तूरडाळ)", pulseKey: "tur_dal", dayCode: 7, dayName: "शनिवार (आठवडा 1, 3)" },
      { id: "soya_pulav", name: "सोयाबीन पुलाव (सोयावडी)", pulseKey: "soyavadi", dayCode: 2, dayName: "सोमवार (आठवडा 2, 4)" },
      { id: "masoori_pulav", name: "मसूरी पुलाव (मसूरडाळ)", pulseKey: "masoor_dal", dayCode: 3, dayName: "मंगळवार (आठवडा 2, 4)" },
      { id: "matar_pulav", name: "मटार पुलाव (वाटाणा)", pulseKey: "vatana", dayCode: 5, dayName: "गुरुवार (आठवडा 2, 4)" },
      { id: "god_bhat", name: "गोड भात (गुळ साखर)", pulseKey: "gul_sakhar", dayCode: 0, dayName: "विशेष मेन्यू" },
      { id: "purak_ahar", name: "पूरक आहार (अंडी / केळी)", pulseKey: "purak_ahar", dayCode: 0, dayName: "विशेष मेन्यू" },
      { id: "doodh_kheer", name: "दूध / खीर", pulseKey: "doodh_powder", dayCode: 0, dayName: "विशेष मेन्यू" },
      { id: "non_veg", name: "नॉन व्हेज / अंडी", pulseKey: "nil", dayCode: 0, dayName: "विशेष मेन्यू" },
      { id: "varan_bhat", name: "वरणभात (तूरडाळ)", pulseKey: "tur_dal", dayCode: 0, dayName: "विशेष मेन्यू" },
      { id: "chana_usal", name: "हरभरा उसळभात (हरभरा)", pulseKey: "chana", dayCode: 0, dayName: "विशेष मेन्यू" },
      { id: "holiday", name: "सुट्टी", pulseKey: null, dayCode: 0, dayName: "सुट्टी" }
    ],

    // Baseline Opening Stock from Official Excel (इ. १ ते ५)
    initialStock: {
      rice: 160.6,
      moong_dal: 8.68,
      tur_dal: 2.82,
      masoor_dal: 18.54,
      matki: 11.76,
      moong: 0.0,
      chavali: 0.0,
      chana: 0.0,
      vatana: 15.14,
      cumin: 3.011,
      mustard: 3.224,
      turmeric: 3.233,
      chilli: 0.0,
      oil: 12.875,
      salt: 8.85,
      masala: 3.24,
      soyavadi: 0.0
    },

    // Baseline Opening Stock for Upper Primary (इ. ६ ते ८)
    initialStockUpper: {
      rice: 100.0,
      moong_dal: 6.0,
      tur_dal: 5.0,
      masoor_dal: 10.0,
      matki: 8.0,
      moong: 0.0,
      chavali: 0.0,
      chana: 0.0,
      vatana: 10.0,
      cumin: 2.0,
      mustard: 2.0,
      turmeric: 2.0,
      chilli: 0.0,
      oil: 10.0,
      salt: 6.0,
      masala: 2.5,
      soyavadi: 0.0
    },

    // Received Stock Transactions (इ. १ ते ५)
    stockReceipts: [],

    // Received Stock Transactions (इ. ६ ते ८)
    stockReceiptsUpper: [],

    // Damaged Stock Transactions (इ. १ ते ५)
    damagedStock: [],

    // Damaged Stock Transactions (इ. ६ ते ८)
    damagedStockUpper: [],

    // Inter-Section Stock Loans / Transfers (१ ते ५ व ६ ते ८ धान्य उचल/उसनवारी)
    stockTransfers: [],
    deletedStockTransferIds: [],
    deletedStockTransferSigs: [],

    // Daily Records keyed by 'YYYY-MM-DD' (इ. १ ते ५)
    records: {},

    // Daily Records keyed by 'YYYY-MM-DD' (इ. ६ ते ८)
    recordsUpper: {},

    // Taste Register Records (इ. १ ते ५)
    tasteRecords: {},

    // Taste Register Records (इ. ६ ते ८)
    tasteRecordsUpper: {},

    // Custom Demands for Form B (इ. १ ते ५)
    customDemands: {},

    // Custom Demands for Form B (इ. ६ ते ८)
    customDemandsUpper: {},

    // Sample data initialized flag
    initialSampleLoaded: false
  },

  /**
   * Auto-apply configuration from window.MDM_CONFIG (e.g. from firebase-config.js in GitHub repository)
   */
  applyGlobalConfig() {
    if (typeof window !== 'undefined' && window.MDM_CONFIG) {
      const cfg = window.MDM_CONFIG;
      // In singleSchoolMode only, auto-set the school UDISE
      if (cfg.singleSchoolMode === true && cfg.schoolUdise && /^\d{11}$/.test(String(cfg.schoolUdise).trim())) {
        const cleanUdise = String(cfg.schoolUdise).trim();
        const existingUdise = localStorage.getItem(this.ACTIVE_UDISE_STORAGE_KEY);
        if (!existingUdise || existingUdise !== cleanUdise) {
          localStorage.setItem(this.ACTIVE_UDISE_STORAGE_KEY, cleanUdise);
        }
        if (this.data && this.data.settings) {
          this.data.settings.udise = cleanUdise;
        }
      }
      if (cfg.singleSchoolMode === true && cfg.schoolName && this.data && this.data.settings) {
        if (!this.data.settings.schoolName || this.data.settings.schoolName.includes('(')) {
          this.data.settings.schoolName = cfg.schoolName;
        }
      }
    }
  },

  /**
   * Initialize Application
   */
  init() {
    // 1. Immediately prioritize and parse URL parameters from Portal or Direct Link
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const urlUdise = urlParams.get('udise');
      if (urlUdise && /^\d{11}$/.test(urlUdise.trim())) {
        const cleanU = urlUdise.trim();
        localStorage.setItem(this.ACTIVE_UDISE_STORAGE_KEY, cleanU);
      }
      const activeU = (urlUdise && /^\d{11}$/.test(urlUdise.trim())) ? urlUdise.trim() : (localStorage.getItem(this.ACTIVE_UDISE_STORAGE_KEY) || '');
      const vo = urlParams.get('viewOnly');
      if (vo === '0') {
        if (activeU) {
          localStorage.removeItem('EZYSCHOOL_VIEW_ONLY_' + activeU);
          localStorage.removeItem('EZYSCHOOL_VIEW_ONLY_' + activeU + '_pm-poshan');
          localStorage.removeItem('EZYSCHOOL_APP_DISABLED_' + activeU + '_pm-poshan');
          localStorage.setItem(this.ACCESS_MODE_STORAGE_PREFIX + activeU, 'full');
        }
      } else if (vo === '1') {
        if (activeU) {
          localStorage.setItem(this.ACCESS_MODE_STORAGE_PREFIX + activeU, 'view_only');
        }
      }
    } catch(e) {}

    this.applyGlobalConfig();
    this.setupDatePickers();
    this.ensureStandardMenus();
    this.populateMenuDropdown();
    this.bindEvents();

    // Self-healing: Ensure active school is never blocked by a stale tombstone
    try {
      const activeStored = localStorage.getItem(this.ACTIVE_UDISE_STORAGE_KEY);
      if (activeStored && /^\d{11}$/.test(activeStored.trim()) && activeStored.trim() !== '9226979531') {
        const auth = this.getSchoolAuth(activeStored.trim());
        if (auth && auth.passwordHash) {
          this.removeLocalTombstone(activeStored.trim());
        }
      }
    } catch(e) {}

    const activeUdise = this.getActiveUdise();
    if (activeUdise && activeUdise.length === 11) {
      this.loadState(activeUdise);
      this.populateInitialSampleDataIfEmpty();
      this.initCalcTableVisibility();
      this.refreshAllViews();
      if (typeof window !== 'undefined' && window.innerWidth <= 768) {
        this.switchTab('dashboard');
      } else {
        this.renderCurrentTab();
      }
      this.updateDailyEntryViewOnlyBanner();
    }

    // Check Access Control (Show Login/Registration Screen if not logged in)
    this.checkAccessControl();
    this.updateAdminVisibility();

    // Initialize Real-time Cloud Synchronization
    if (typeof cloudSync !== 'undefined') {
      cloudSync.init();
      if (activeUdise && typeof cloudSync.setupRealtimeListener === 'function') {
        cloudSync.setupRealtimeListener(activeUdise);
      }
      // Background 2-way sync of registered schools list
      this.syncCloudSchoolRegistry();
    }

    // Real-time authoritative access mode verification from cloud on startup
    if (activeUdise && typeof cloudSync !== 'undefined' && cloudSync.getEffectiveFirebaseUrl) {
      const cleanFb = cloudSync.getEffectiveFirebaseUrl();
      if (cleanFb) {
        cloudSync.fetchWithTimeout(`${cleanFb}/mdm_registry/mdm_${activeUdise}/accessMode.json?t=${Date.now()}`, { cache: 'no-store' }, 4000)
          .then(r => r.ok ? r.json() : null)
          .then(remoteMode => {
            if (remoteMode) {
              // Priority Guard: If EzySchool portal passed viewOnly=0 or master access is active, DO NOT let remoteMode overwrite with view_only!
              try {
                const urlParams = new URLSearchParams(window.location.search);
                if (urlParams.get('viewOnly') === '0') return;
              } catch(e) {}
              try {
                const rawM = localStorage.getItem('ezyschool_app_access_master');
                if (rawM) {
                  const m = JSON.parse(rawM);
                  if (m && m[activeUdise] && m[activeUdise]['pm-poshan'] === 1) return;
                }
              } catch(e) {}

              localStorage.setItem(this.ACCESS_MODE_STORAGE_PREFIX + activeUdise, remoteMode);
              if (this.data && this.data.settings) {
                this.data.settings.accessMode = remoteMode;
              }
              this.updateDailyEntryViewOnlyBanner();
            }
          })
          .catch(() => {});
      }
    }

    // Live access mode broadcast listener from EzySchool parent portal
    window.addEventListener('message', (ev) => {
      try {
        if (!ev || !ev.data) return;
        const msg = ev.data;
        if (msg.type === 'EZYSCHOOL_APP_ACCESS_CHANGED' || msg.type === 'EZYSCHOOL_VIEW_ONLY_CHANGE') {
          const curU = this.getActiveUdise();
          if (!msg.udise || String(msg.udise).trim() === curU) {
            if (msg.appId === 'pm-poshan' || msg.appId === 'all' || msg.type === 'EZYSCHOOL_VIEW_ONLY_CHANGE') {
              const isVO = (msg.isEnabled === 0 || msg.isViewOnly === true);
              const newMode = isVO ? 'view_only' : 'full';
              localStorage.setItem(this.ACCESS_MODE_STORAGE_PREFIX + curU, newMode);
              if (this.data && this.data.settings) this.data.settings.accessMode = newMode;
              this.updateDailyEntryViewOnlyBanner();
            }
          }
        }
      } catch(e) {}
    });

    // Auto-populate all Firebase URL inputs across the application
    const effectiveFb = (typeof cloudSync !== 'undefined' && cloudSync.getEffectiveFirebaseUrl) 
      ? cloudSync.getEffectiveFirebaseUrl() 
      : 'https://gvp-pm-poshan-f390e-default-rtdb.firebaseio.com';
    const adminInp = document.getElementById('adminFirebaseUrlInput');
    if (adminInp && (!adminInp.value || !adminInp.value.trim())) adminInp.value = effectiveFb;
    const cloudInp = document.getElementById('cloudFirebaseUrl');
    if (cloudInp && (!cloudInp.value || !cloudInp.value.trim())) cloudInp.value = effectiveFb;
  },

  // =========================================================================
  // DUAL SECTION (१-५ प्राथमिक व ६-८ उच्च प्राथमिक) HELPERS & ROUTING
  // =========================================================================

  /**
   * Get active section ('primary' or 'upper')
   */
  getActiveSection() {
    return this.activeSection || 'primary';
  },

  /**
   * Get human readable active section name in Marathi
   */
  getActiveSectionName(section = this.activeSection) {
    return (section === 'upper') ? 'इयत्ता ६ ते ८ (उच्च प्राथमिक)' : 'इयत्ता १ ते ५ (प्राथमिक)';
  },

  /**
   * Switch between Primary (1-5) and Upper Primary (6-8) sections
   */
  switchSection(section) {
    if (section !== 'primary' && section !== 'upper') return;
    const currentLevel = (this.data && this.data.settings && this.data.settings.schoolLevel) || 'both';
    if (currentLevel === 'primary' && section === 'upper') {
      this.activeSection = 'primary';
      return;
    }
    if (currentLevel === 'upper' && section === 'primary') {
      this.activeSection = 'upper';
      return;
    }
    this.activeSection = section;

    // 1. Add state class to body for global theme accents
    if (document.body) {
      document.body.classList.remove('section-primary-active', 'section-upper-active');
      document.body.classList.add(section === 'upper' ? 'section-upper-active' : 'section-primary-active');
    }

    // 2. Update active state on all section toggle buttons in the UI with tactile bounce animation
    document.querySelectorAll('.section-toggle-btn, .section-switcher-btn, .btn-section-toggle').forEach(btn => {
      const isTarget = btn.dataset.section === section;
      btn.classList.toggle('active', isTarget);
      if (isTarget) {
        btn.classList.add('section-click-bounce');
        setTimeout(() => btn.classList.remove('section-click-bounce'), 450);
      }
    });

    // Update section badges across views
    const secBadges = [
      document.getElementById('registerSectionBadge'),
      document.getElementById('fbSectionBadge'),
      document.getElementById('yrSectionBadge'),
      document.getElementById('tasteSectionBadge'),
      document.getElementById('stockSectionBadge'),
      document.getElementById('riceMonSectionBadge'),
      document.getElementById('riceYrSectionBadge')
    ];
    secBadges.forEach(b => {
      if (b) {
        if (currentLevel === 'primary') {
          b.textContent = '🎒 इ. १ ते ५ (प्राथमिक)';
          b.className = 'badge bg-success text-white';
        } else if (currentLevel === 'upper') {
          b.textContent = '🎓 इ. ६ ते ८ (उच्च प्राथमिक)';
          b.className = 'badge bg-primary text-white';
        } else {
          b.textContent = section === 'upper' ? '🎓 इ. ६ ते ८ (उच्च प्राथमिक)' : '🎒 इ. १ ते ५ (प्राथमिक)';
          b.className = section === 'upper' ? 'badge bg-primary text-white' : 'badge bg-success text-white';
        }
      }
    });

    // 3. Update Daily Section Ribbon accent theme
    const dailyRibbon = document.getElementById('dailySectionRibbon') || document.querySelector('.daily-section-ribbon');
    if (dailyRibbon) {
      dailyRibbon.classList.remove('ribbon-theme-primary', 'ribbon-theme-upper');
      dailyRibbon.classList.add(section === 'upper' ? 'ribbon-theme-upper' : 'ribbon-theme-primary');
    }

    // 4. Update Daily Entry Form Card Title with prominent section badge and pat
    const entryTitle = document.getElementById('dailyEntryCardTitle');
    const patP = this.getActivePat('primary');
    const patU = this.getActivePat('upper');
    if (entryTitle) {
      if (section === 'upper') {
        entryTitle.innerHTML = `🎓 <strong style="color: #1d4ed8;">इ. ६ ते ८ दैनिक उपस्थिती व मेनू</strong> <span class="badge" style="background:#dbeafe; color:#1e40af; font-size:0.75rem; padding: 2px 7px; border-radius: 6px; font-weight: 800;">पट: ${patU} मुले</span>`;
      } else {
        entryTitle.innerHTML = `🎒 <strong style="color: #166534;">इ. १ ते ५ दैनिक उपस्थिती व मेनू</strong> <span class="badge" style="background:#dcfce7; color:#166534; font-size:0.75rem; padding: 2px 7px; border-radius: 6px; font-weight: 800;">पट: ${patP} मुले</span>`;
      }
    }

    // 5. Subtle haptic feedback for mobile
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      try { navigator.vibrate(30); } catch(e) {}
    }

    // 6. Update header meta badges
    this.updateHeaderMeta();

    // 7. Re-render current tab view with newly active section
    this.renderCurrentTab();

    if (this.currentTab === 'daily') {
      this.onDateChanged();
      this.renderQuickAttendanceChips();
    }

    const currentPat = (section === 'upper') ? patU : patP;
    const secName = (section === 'upper') ? '🎓 इ. ६ ते ८ (उच्च प्राथमिक)' : '🎒 इ. १ ते ५ (प्राथमिक)';
    this.showToast(`🎯 विभाग निवडला: ${secName} (पट: ${currentPat})`, 'info');
  },

  /**
   * Get Pat count for the active (or specified) section, strictly adhering to schoolLevel
   */
  getActivePat(section = null) {
    if (!this.data || !this.data.settings) return 9;
    const level = this.data.settings.schoolLevel || 'both';

    // 1. Primary Only School (१ ते ५): Upper pat does not exist!
    if (level === 'primary') {
      const p = parseInt(this.data.settings.patPrimary !== undefined ? this.data.settings.patPrimary : this.data.settings.pat);
      return (!isNaN(p) && p > 0) ? p : (parseInt(this.data.settings.pat) || 9);
    }

    // 2. Upper Only School (६ ते ८): Primary pat does not exist!
    if (level === 'upper') {
      const u = parseInt(this.data.settings.patUpper !== undefined ? this.data.settings.patUpper : this.data.settings.pat);
      return (!isNaN(u) && u > 0) ? u : (parseInt(this.data.settings.pat) || 15);
    }

    // 3. Composite School (both 1-5 and 6-8): determine by section parameter or activeSection
    const targetSec = section || this.activeSection || 'primary';
    if (targetSec === 'upper') {
      const u = parseInt(this.data.settings.patUpper);
      return (!isNaN(u) && u > 0) ? u : 15;
    }
    const p = parseInt(this.data.settings.patPrimary !== undefined ? this.data.settings.patPrimary : this.data.settings.pat);
    return (!isNaN(p) && p > 0) ? p : 9;
  },

  /**
   * Get Fuel rate for the active (or specified) section, strictly adhering to schoolLevel
   */
  getActiveFuelRate(section = null) {
    if (!this.data || !this.data.settings) return 1.51;
    const level = this.data.settings.schoolLevel || 'both';

    if (level === 'primary') {
      const p = parseFloat(this.data.settings.fuelRatePrimary !== undefined ? this.data.settings.fuelRatePrimary : this.data.settings.fuelRate);
      return (!isNaN(p) && p > 0) ? p : 1.51;
    }

    if (level === 'upper') {
      const u = parseFloat(this.data.settings.fuelRateUpper !== undefined ? this.data.settings.fuelRateUpper : this.data.settings.fuelRate);
      return (!isNaN(u) && u > 0) ? u : 2.17;
    }

    const targetSec = section || this.activeSection || 'primary';
    if (targetSec === 'upper') {
      const u = parseFloat(this.data.settings.fuelRateUpper);
      return (!isNaN(u) && u > 0) ? u : 2.17;
    }
    const p = parseFloat(this.data.settings.fuelRatePrimary !== undefined ? this.data.settings.fuelRatePrimary : this.data.settings.fuelRate);
    return (!isNaN(p) && p > 0) ? p : 1.51;
  },

  /**
   * Get Ingredient Grammage Rate (kg per student) for active or specified section,
   * with full historical month-awareness (dateOrMonth parameter).
   */
  getIngredientRate(key, section = this.activeSection, dateOrMonth = null) {
    let ym = null;
    if (typeof dateOrMonth === 'string' && dateOrMonth.length >= 7) {
      ym = dateOrMonth.substring(0, 7);
    }

    // 1. Check if an explicit rate is defined in monthlyRates for this year-month
    if (ym && this.data && this.data.monthlyRates && this.data.monthlyRates[ym]) {
      const mItem = this.data.monthlyRates[ym][key];
      if (mItem !== undefined && mItem !== null) {
        if (typeof mItem === 'number') {
          return mItem;
        }
        if (typeof mItem === 'object') {
          if (section === 'upper' && mItem.rateUpper !== undefined) {
            return mItem.rateUpper;
          }
          if (section !== 'upper' && mItem.ratePrimary !== undefined) {
            return mItem.ratePrimary;
          }
          if (mItem.rate !== undefined) return mItem.rate;
        }
      }
    }

    // 2. Fallback to active/global settings in this.data.ingredients
    const ing = this.data && this.data.ingredients && this.data.ingredients[key];
    if (!ing) return 0;
    if (section === 'upper') {
      if (ing.rateUpper !== undefined) return ing.rateUpper;
      if (key === 'rice') return 0.15;
      if (ing.category === 'pulse') return 0.03;
      if (key === 'oil') return 0.0075;
      return +(ing.defaultRate * 1.5).toFixed(6);
    }
    return ing.ratePrimary !== undefined ? ing.ratePrimary : (ing.defaultRate || 0);
  },

  /**
   * Get active daily records dictionary ({ [dateStr]: record })
   */
  getActiveRecords(section = this.activeSection) {
    if (section === 'upper') {
      if (!this.data.recordsUpper) this.data.recordsUpper = {};
      return this.data.recordsUpper;
    }
    if (!this.data.records) this.data.records = {};
    return this.data.records;
  },

  /**
   * Get active taste records dictionary
   */
  getActiveTasteRecords(section = this.activeSection) {
    if (section === 'upper') {
      if (!this.data.tasteRecordsUpper) this.data.tasteRecordsUpper = {};
      return this.data.tasteRecordsUpper;
    }
    if (!this.data.tasteRecords) this.data.tasteRecords = {};
    return this.data.tasteRecords;
  },

  /**
   * Get active opening stock
   */
  getActiveInitialStock(section = this.activeSection) {
    if (section === 'upper') {
      if (!this.data.initialStockUpper) this.data.initialStockUpper = {};
      return this.data.initialStockUpper;
    }
    if (!this.data.initialStock) this.data.initialStock = {};
    return this.data.initialStock;
  },

  /**
   * Get active stock receipts
   */
  getActiveReceipts(section = this.activeSection) {
    if (section === 'upper') {
      if (!this.data.stockReceiptsUpper) this.data.stockReceiptsUpper = [];
      return this.data.stockReceiptsUpper;
    }
    if (!this.data.stockReceipts) this.data.stockReceipts = [];
    return this.data.stockReceipts;
  },

  /**
   * Get active damaged stock
   */
  getActiveDamaged(section = this.activeSection) {
    if (section === 'upper') {
      if (!this.data.damagedStockUpper) this.data.damagedStockUpper = [];
      return this.data.damagedStockUpper;
    }
    if (!this.data.damagedStock) this.data.damagedStock = [];
    return this.data.damagedStock;
  },

  /**
   * Get active custom demands for Form B
   */
  getActiveCustomDemands(section = this.activeSection) {
    if (section === 'upper') {
      if (!this.data.customDemandsUpper) this.data.customDemandsUpper = {};
      return this.data.customDemandsUpper;
    }
    if (!this.data.customDemands) this.data.customDemands = {};
    return this.data.customDemands;
  },

  // =========================================================================
  // MULTI-SCHOOL (MULTI-TENANT) DATA MANAGEMENT & REGISTRY
  // =========================================================================

  /**
   * Dynamic local storage key per school UDISE
   */
  getSchoolStorageKey(udise) {
    const clean = String(udise || '27240304501').trim().replace(/[^a-zA-Z0-9_-]/g, '_');
    return `MDM_SCHOOL_DATA_${clean}`;
  },

  /**
   * Dedicated backup vault key per school UDISE
   */
  getSchoolBackupKey(udise) {
    const clean = String(udise || '27240304501').trim().replace(/[^a-zA-Z0-9_-]/g, '_');
    return `MDM_SCHOOL_BACKUP_${clean}`;
  },

  /**
   * Get all locally stored school deletion tombstones
   */
  getLocalTombstones() {
    try {
      const raw = localStorage.getItem(this.TOMBSTONES_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch(e) {}
    return {};
  },

  /**
   * Add school UDISE to local tombstone registry (prevents resurrection)
   */
  addLocalTombstone(udise) {
    if (!udise) return;
    const clean = String(udise).trim();
    if (!/^\d{11}$/.test(clean)) return;
    const tombstones = this.getLocalTombstones();
    tombstones[clean] = { deletedAt: new Date().toISOString() };
    try {
      localStorage.setItem(this.TOMBSTONES_STORAGE_KEY, JSON.stringify(tombstones));
    } catch(e) {}
  },

  /**
   * Remove school UDISE from local tombstone registry (when school is intentionally re-registered)
   */
  removeLocalTombstone(udise) {
    if (!udise) return;
    const clean = String(udise).trim();
    const tombstones = this.getLocalTombstones();
    if (tombstones[clean]) {
      delete tombstones[clean];
      try {
        localStorage.setItem(this.TOMBSTONES_STORAGE_KEY, JSON.stringify(tombstones));
      } catch(e) {}
    }
    if (typeof cloudSync !== 'undefined' && cloudSync.clearTombstone) {
      cloudSync.clearTombstone(clean);
    }
  },

  /**
   * Clear tombstone (alias for removeLocalTombstone)
   */
  clearTombstone(udise) {
    return this.removeLocalTombstone(udise);
  },

  /**
   * Check if school UDISE is tombstoned (permanently deleted)
   */
  isSchoolTombstoned(udise) {
    if (!udise) return false;
    const clean = String(udise).trim();
    if (clean === '27240304501') return false; // Default reference school is never tombstoned

    // An active logged in school is NEVER tombstoned
    try {
      const active = localStorage.getItem(this.ACTIVE_UDISE_STORAGE_KEY);
      if (active && active.trim() === clean) {
        const t = this.getLocalTombstones();
        if (t && t[clean]) {
          this.removeLocalTombstone(clean);
        }
        return false;
      }
    } catch(e) {}

    const tombstones = this.getLocalTombstones();
    return !!tombstones[clean];
  },

  /**
   * Get active UDISE of logged in school.
   * Returns empty string if no user/school is logged in.
   */
  getActiveUdise() {
    const active = localStorage.getItem(this.ACTIVE_UDISE_STORAGE_KEY);
    if (active && /^\d{11}$/.test(active.trim())) {
      const clean = active.trim();
      // Ensure active school cannot be blocked by a stale tombstone
      const t = this.getLocalTombstones();
      if (t && t[clean]) {
        this.removeLocalTombstone(clean);
      }
      return clean;
    }
    return '';
  },

  /**
   * Get registered schools list from device storage
   */
  getRegisteredSchools() {
    const tombstones = this.getLocalTombstones();
    try {
      const raw = localStorage.getItem(this.REGISTERED_SCHOOLS_KEY);
      if (raw !== null) {
        const list = JSON.parse(raw);
        if (Array.isArray(list)) {
          return list.filter(s => s && s.udise && !tombstones[String(s.udise).trim()]);
        }
      }
    } catch (e) {
      console.warn("Could not read registered schools:", e);
    }
    const defaultList = [
      {
        udise: "27240304501",
        schoolName: (this.data && this.data.settings && this.data.settings.schoolName) || "रा.जि.प. प्राथमिक शाळा मेंगाळवाडी",
        centre: (this.data && this.data.settings && this.data.settings.centre) || "खांडस",
        taluka: (this.data && this.data.settings && this.data.settings.taluka) || "कर्जत",
        district: (this.data && this.data.settings && this.data.settings.district) || "रायगड",
        pat: (this.data && this.data.settings && this.data.settings.pat) || 9,
        lastActive: new Date().toISOString()
      }
    ].filter(s => !tombstones[s.udise]);
    try {
      localStorage.setItem(this.REGISTERED_SCHOOLS_KEY, JSON.stringify(defaultList));
    } catch (e) {}
    return defaultList;
  },

  /**
   * Register or update school in the device registry
   */
  registerSchool(schoolInfo) {
    if (!schoolInfo || !schoolInfo.udise) return;
    const cleanUdise = String(schoolInfo.udise).trim();
    if (cleanUdise.length !== 11) return;

    // Lifting tombstone upon legitimate school registration
    this.removeLocalTombstone(cleanUdise);

    const list = this.getRegisteredSchools();
    const idx = list.findIndex(s => s.udise === cleanUdise);
    const updated = {
      udise: cleanUdise,
      schoolName: schoolInfo.schoolName || (cleanUdise === '27240304501' ? 'रा.जि.प. प्राथमिक शाळा मेंगाळवाडी' : `शाळा (${cleanUdise})`),
      centre: schoolInfo.centre || 'खांडस',
      taluka: schoolInfo.taluka || 'कर्जत',
      district: schoolInfo.district || 'रायगड',
      pat: parseInt(schoolInfo.pat) || 9,
      lastActive: new Date().toISOString()
    };

    if (idx >= 0) {
      list[idx] = Object.assign({}, list[idx], updated);
    } else {
      list.unshift(updated);
    }
    try {
      localStorage.setItem(this.REGISTERED_SCHOOLS_KEY, JSON.stringify(list));
    } catch (e) {}
  },

  /**
   * Open Delete School Modal with PIN verification
   */
  openDeleteSchoolModal(udise) {
    if (!udise) return;
    const cleanUdise = String(udise).trim();
    const list = this.getRegisteredSchools();
    const school = list.find(s => s.udise === cleanUdise);
    const name = school ? school.schoolName : `शाळा (${cleanUdise})`;

    const targetUdiseInp = document.getElementById('deleteSchoolTargetUdise');
    const nameDisplay = document.getElementById('deleteSchoolTargetName');
    const udiseDisplay = document.getElementById('deleteSchoolTargetCode');
    const pinInp = document.getElementById('deleteSchoolPinInput');
    const alertBox = document.getElementById('deleteSchoolAlert');

    if (targetUdiseInp) targetUdiseInp.value = cleanUdise;
    if (nameDisplay) nameDisplay.textContent = name;
    if (udiseDisplay) udiseDisplay.textContent = cleanUdise;
    if (pinInp) {
      pinInp.value = '';
      pinInp.classList.remove('is-invalid');
    }
    if (alertBox) {
      alertBox.textContent = '';
      alertBox.classList.add('d-none');
    }

    const modal = document.getElementById('deleteSchoolModal');
    if (modal) {
      modal.style.display = 'flex';
      if (pinInp) setTimeout(() => pinInp.focus(), 200);
    } else {
      // Fallback for headless environments
      const enteredPin = prompt(`⚠️ शाळा '${name}' डिलीट करण्यासाठी सुरक्षा PIN टाका:`);
      if (enteredPin) {
        this.deleteSchool(cleanUdise, enteredPin);
      }
    }
  },

  /**
   * Close Delete School Modal and wipe PIN
   */
  closeDeleteSchoolModal() {
    const pinInp = document.getElementById('deleteSchoolPinInput');
    if (pinInp) pinInp.value = '';
    const modal = document.getElementById('deleteSchoolModal');
    if (modal) modal.style.display = 'none';
  },

  /**
   * Confirm PIN and execute deletion
   */
  confirmDeleteSchool() {
    const targetUdiseInp = document.getElementById('deleteSchoolTargetUdise');
    const pinInp = document.getElementById('deleteSchoolPinInput');
    const alertBox = document.getElementById('deleteSchoolAlert');

    const udise = targetUdiseInp ? targetUdiseInp.value.trim() : '';
    const pin = pinInp ? pinInp.value.trim() : '';

    if (pinInp) pinInp.value = ''; // Never keep PIN in DOM

    if (!pin) {
      if (alertBox) {
        alertBox.textContent = '❌ कृपया शाळा डिलीट करण्यासाठी सुरक्षा PIN प्रविष्ट करा.';
        alertBox.classList.remove('d-none');
      }
      if (pinInp) {
        pinInp.classList.add('is-invalid');
        pinInp.focus();
      }
      return false;
    }

    if (this.sha256(pin) !== this.DELETE_PIN_HASH) {
      if (alertBox) {
        alertBox.textContent = '❌ चुकीचा सुरक्षा PIN! शाळा डिलीट करता येणार नाही.';
        alertBox.classList.remove('d-none');
      }
      if (pinInp) {
        pinInp.classList.add('is-invalid');
        pinInp.focus();
      }
      return false;
    }

    // PIN is correct! Close modal and execute deletion
    this.closeDeleteSchoolModal();
    return this.executeDeleteSchool(udise);
  },

  /**
   * Execute permanent school deletion: removes storage bucket, auth, license, backups + tombstone
   */
  async executeDeleteSchool(udise) {
    if (!udise) return false;
    const cleanUdise = String(udise).trim();
    const list = this.getRegisteredSchools();
    const school = list.find(s => s.udise === cleanUdise);
    const name = school ? school.schoolName : `शाळा (${cleanUdise})`;

    const activeStored = (localStorage.getItem(this.ACTIVE_UDISE_STORAGE_KEY) || '').trim();
    const isDeletingActive = (activeStored === cleanUdise);

    // 0. If deleting active school, immediately clear active state before anything else
    if (isDeletingActive) {
      localStorage.removeItem(this.ACTIVE_UDISE_STORAGE_KEY);
      this.data = this.createDefaultSchoolData('');
    }

    // 1. Purge ALL local storage keys for this school
    localStorage.removeItem(this.getSchoolStorageKey(cleanUdise));
    localStorage.removeItem(this.getSchoolBackupKey(cleanUdise));
    localStorage.removeItem(this.AUTH_STORAGE_PREFIX + cleanUdise);
    localStorage.removeItem(this.LICENSE_STORAGE_PREFIX + cleanUdise);
    localStorage.removeItem('MDM_SAFE_BACKUP_' + cleanUdise);
    localStorage.removeItem('MDM_PERMANENT_BACKUP_' + cleanUdise);

    // 2. Add to Local Tombstone Registry to prevent resurrection
    this.addLocalTombstone(cleanUdise);

    // 3. Remove from local registered schools list
    let updatedList = list.filter(s => s.udise !== cleanUdise);
    localStorage.setItem(this.REGISTERED_SCHOOLS_KEY, JSON.stringify(updatedList));

    // 4. Delete from Google Firebase Cloud (school data + central registry + backup + create cloud tombstone)
    if (typeof cloudSync !== 'undefined' && cloudSync.deleteSchoolFromCloud) {
      try {
        await cloudSync.deleteSchoolFromCloud(cleanUdise);
      } catch(e) {
        console.warn("Cloud delete notice:", e);
      }
    }

    this.showToast(`🗑️ '${name}' शाळा यशस्वीरित्या डिलीट केली.`, 'info');

    // 5. If currently active school was deleted
    if (isDeletingActive) {
      this.closeSchoolSwitcherModal();
      this.checkAccessControl();
    } else {
      this.renderRegisteredSchoolsList();
    }
    return true;
  },

  /**
   * Delete school method with optional PIN verification
   * If PIN not passed, opens PIN prompt modal
   */
  async deleteSchool(udise, pin = null) {
    if (!udise) return false;
    if (pin !== null) {
      if (this.sha256(String(pin).trim()) !== this.DELETE_PIN_HASH) {
        this.showToast('❌ चुकीचा सुरक्षा PIN!', 'danger');
        return false;
      }
      return await this.executeDeleteSchool(udise);
    }
    this.openDeleteSchoolModal(udise);
    return true;
  },

  /**
   * Alias for backwards compatibility
   */
  removeRegisteredSchool(udise) {
    this.deleteSchool(udise);
  },

  /**
   * Open Edit School Modal
   */
  openEditSchoolModal(udise) {
    if (!udise) return;
    const cleanUdise = String(udise).trim();
    const list = this.getRegisteredSchools();
    const school = list.find(s => s.udise === cleanUdise);
    if (!school) return;

    // Populate modal inputs
    const originalUdiseInp = document.getElementById('editSchoolOriginalUdise');
    const nameInp = document.getElementById('editSchoolName');
    const udiseInp = document.getElementById('editSchoolUdise');
    const centreInp = document.getElementById('editSchoolCentre');
    const talukaInp = document.getElementById('editSchoolTaluka');
    const districtInp = document.getElementById('editSchoolDistrict');
    const patInp = document.getElementById('editSchoolPat');
    const alertBox = document.getElementById('editSchoolAlert');

    if (originalUdiseInp) originalUdiseInp.value = cleanUdise;
    if (nameInp) nameInp.value = school.schoolName || '';
    if (udiseInp) udiseInp.value = cleanUdise;
    if (centreInp) centreInp.value = school.centre || '';
    if (talukaInp) talukaInp.value = school.taluka || '';
    if (districtInp) districtInp.value = school.district || '';
    if (patInp) patInp.value = school.pat || 9;
    if (alertBox) {
      alertBox.textContent = '';
      alertBox.classList.add('d-none');
    }

    const modal = document.getElementById('editSchoolModal');
    if (modal) modal.style.display = 'flex';
  },

  /**
   * Close Edit School Modal
   */
  closeEditSchoolModal() {
    const modal = document.getElementById('editSchoolModal');
    if (modal) modal.style.display = 'none';
  },

  /**
   * Save Edited School details
   */
  saveEditedSchool() {
    const originalUdise = (document.getElementById('editSchoolOriginalUdise') ? document.getElementById('editSchoolOriginalUdise').value : '').trim();
    const name = (document.getElementById('editSchoolName') ? document.getElementById('editSchoolName').value : '').trim();
    const newUdise = (document.getElementById('editSchoolUdise') ? document.getElementById('editSchoolUdise').value : '').trim();
    const centre = (document.getElementById('editSchoolCentre') ? document.getElementById('editSchoolCentre').value : '').trim();
    const taluka = (document.getElementById('editSchoolTaluka') ? document.getElementById('editSchoolTaluka').value : '').trim();
    const district = (document.getElementById('editSchoolDistrict') ? document.getElementById('editSchoolDistrict').value : '').trim();
    const pat = parseInt(document.getElementById('editSchoolPat') ? document.getElementById('editSchoolPat').value : '9') || 9;
    const alertBox = document.getElementById('editSchoolAlert');

    if (!name) {
      if (alertBox) {
        alertBox.textContent = '❌ कृपया शाळेचे नाव प्रविष्ट करा.';
        alertBox.classList.remove('d-none');
      }
      return false;
    }

    if (!/^\d{11}$/.test(newUdise)) {
      if (alertBox) {
        alertBox.textContent = '❌ UDISE कोड अचूक 11 इंग्रजी अंकांचा असावा (उदा. 27240304501).';
        alertBox.classList.remove('d-none');
      }
      return false;
    }

    // Check if new UDISE collides with another existing school
    if (newUdise !== originalUdise) {
      const list = this.getRegisteredSchools();
      if (list.some(s => s.udise === newUdise)) {
        if (alertBox) {
          alertBox.textContent = `❌ या UDISE (${newUdise}) सह आधीच दुसरी शाळा यादीत अस्तित्वात आहे!`;
          alertBox.classList.remove('d-none');
        }
        return false;
      }

      // Migrate storage bucket from originalUdise to newUdise
      const oldStorageKey = this.getSchoolStorageKey(originalUdise);
      const newStorageKey = this.getSchoolStorageKey(newUdise);
      const oldBackupKey = this.getSchoolBackupKey(originalUdise);
      const newBackupKey = this.getSchoolBackupKey(newUdise);

      const oldData = localStorage.getItem(oldStorageKey);
      if (oldData) {
        try {
          const parsed = JSON.parse(oldData);
          if (parsed.settings) parsed.settings.udise = newUdise;
          localStorage.setItem(newStorageKey, JSON.stringify(parsed));
          localStorage.removeItem(oldStorageKey);
        } catch(e) {}
      }

      const oldBackup = localStorage.getItem(oldBackupKey);
      if (oldBackup) {
        try {
          const parsedB = JSON.parse(oldBackup);
          if (parsedB.settings) parsedB.settings.udise = newUdise;
          localStorage.setItem(newBackupKey, JSON.stringify(parsedB));
          localStorage.removeItem(oldBackupKey);
        } catch(e) {}
      }

      // If this was active school, update active UDISE pointer
      if (this.getActiveUdise() === originalUdise) {
        localStorage.setItem(this.ACTIVE_UDISE_STORAGE_KEY, newUdise);
      }
    }

    // Update the school's local stored data settings
    const targetKey = this.getSchoolStorageKey(newUdise);
    const existingRaw = localStorage.getItem(targetKey);
    let targetData = null;
    if (existingRaw) {
      try { targetData = JSON.parse(existingRaw); } catch(e) {}
    }
    if (!targetData) targetData = this.createDefaultSchoolData(newUdise, name);
    if (!targetData.settings) targetData.settings = {};

    const nowIso = new Date().toISOString();
    targetData.settings.schoolName = name;
    targetData.settings.udise = newUdise;
    targetData.settings.centre = centre;
    targetData.settings.taluka = taluka;
    targetData.settings.district = district;
    targetData.settings.pat = pat;
    targetData.settings.updatedAt = nowIso;
    localStorage.setItem(targetKey, JSON.stringify(targetData));

    // Update active in-memory app.data if currently loaded school is this school
    const isCurrentlyActive = (localStorage.getItem(this.ACTIVE_UDISE_STORAGE_KEY) === newUdise) ||
                              (this.data && this.data.settings && (this.data.settings.udise === originalUdise || this.data.settings.udise === newUdise));

    if (isCurrentlyActive) {
      localStorage.setItem(this.ACTIVE_UDISE_STORAGE_KEY, newUdise);
      if (this.data && this.data.settings) {
        this.data.settings.schoolName = name;
        this.data.settings.udise = newUdise;
        this.data.settings.centre = centre;
        this.data.settings.taluka = taluka;
        this.data.settings.district = district;
        this.data.settings.pat = pat;
        this.data.settings.updatedAt = nowIso;
      }
      this.updateHeaderMeta();
      if (typeof this.renderSettingsView === 'function') {
        this.renderSettingsView();
      }
      if (typeof cloudSync !== 'undefined' && cloudSync.onSchoolSwitched) {
        cloudSync.onSchoolSwitched(newUdise);
      }
    }

    // Update registry entry
    let list = this.getRegisteredSchools();
    // Remove old entry if UDISE changed
    if (newUdise !== originalUdise) {
      list = list.filter(s => s.udise !== originalUdise);
    }
    const existingIdx = list.findIndex(s => s.udise === newUdise);
    const schoolEntry = {
      udise: newUdise,
      schoolName: name,
      centre: centre,
      taluka: taluka,
      district: district,
      pat: pat,
      lastActive: nowIso,
      updatedAt: nowIso
    };
    if (existingIdx >= 0) {
      list[existingIdx] = Object.assign({}, list[existingIdx], schoolEntry);
    } else {
      list.unshift(schoolEntry);
    }
    localStorage.setItem(this.REGISTERED_SCHOOLS_KEY, JSON.stringify(list));

    // Update local auth profile
    let auth = this.getSchoolAuth(newUdise) || (originalUdise !== newUdise ? this.getSchoolAuth(originalUdise) : null);
    if (!auth) {
      auth = {
        udise: newUdise,
        schoolName: name,
        centre: centre,
        taluka: taluka,
        district: district,
        pat: pat,
        schoolLevel: (targetData.settings && targetData.settings.schoolLevel) || 'both',
        passwordHash: this.sha256('123456'),
        registeredAt: Date.now()
      };
    } else {
      auth.schoolName = name;
      auth.centre = centre;
      auth.taluka = taluka;
      auth.district = district;
      auth.pat = pat;
      auth.udise = newUdise;
      if (targetData.settings && targetData.settings.schoolLevel) {
        auth.schoolLevel = targetData.settings.schoolLevel;
      }
    }
    this.saveSchoolAuth(newUdise, auth);

    // Sync edited school to cloud registry, full cloud database & auth profile
    if (typeof cloudSync !== 'undefined' && cloudSync.getEffectiveFirebaseUrl()) {
      cloudSync.pushSchoolToRegistry(newUdise, schoolEntry);
      if (cloudSync.pushAuthToCloud) {
        cloudSync.pushAuthToCloud(newUdise, auth);
      }
      if (newUdise !== originalUdise) {
        cloudSync.deleteSchoolFromCloud(originalUdise);
      }
      // CRITICAL: Push full updated school settings directly to /mdm_schools on Firebase!
      cloudSync.pushToCloud(true, newUdise);
    }

    // Re-render UI
    this.renderRegisteredSchoolsList();
    if (typeof this.renderAdminSchoolsList === 'function') {
      this.renderAdminSchoolsList(true);
    }
    this.closeEditSchoolModal();
    this.showToast(`🎉 शाळा माहिती यशस्वीरीत्या जतन झाली! (${name})`, 'success');
    return true;
  },

  /**
   * Factory function to create clean default data for an uninitialized school
   */
  createDefaultSchoolData(udise, schoolName = '') {
    return {
      settings: {
        schoolName: schoolName || (udise === '27240304501' ? "रा.जि.प. प्राथमिक शाळा मेंगाळवाडी" : `शाळा (UDISE: ${udise})`),
        udise: udise,
        centre: "खांडस",
        taluka: "कर्जत",
        district: "रायगड",
        headmaster: "श्री. सचिव / मुख्याध्यापक",
        assistantTeacher: "श्री. सहशिक्षक",
        president: "श्री. अध्यक्ष (शा. व्य. स.)",
        cookName: "सौ. स्वयंपाकी / मदतनीस",
        pat: 9,
        fuelRate: 1.51,
        cookHonorarium: 2500,
        cookCount: 1
      },
      ingredients: {
        rice: { id: "rice", name: "तांदूळ", defaultRate: 0.10, unit: "kg", category: "grain" },
        moong_dal: { id: "moong_dal", name: "मुगडाळ", defaultRate: 0.02, unit: "kg", category: "pulse" },
        tur_dal: { id: "tur_dal", name: "तुरडाळ", defaultRate: 0.02, unit: "kg", category: "pulse" },
        masoor_dal: { id: "masoor_dal", name: "मसूरडाळ", defaultRate: 0.02, unit: "kg", category: "pulse" },
        moong: { id: "moong", name: "मुग", defaultRate: 0.02, unit: "kg", category: "pulse" },
        matki: { id: "matki", name: "मटकी", defaultRate: 0.02, unit: "kg", category: "pulse" },
        chavali: { id: "chavali", name: "चवळी", defaultRate: 0.02, unit: "kg", category: "pulse" },
        chana: { id: "chana", name: "हरभरा", defaultRate: 0.02, unit: "kg", category: "pulse" },
        vatana: { id: "vatana", name: "वाटाणा", defaultRate: 0.02, unit: "kg", category: "pulse" },
        cumin: { id: "cumin", name: "जिरे", defaultRate: 0.00020, unit: "kg", category: "spice" },
        mustard: { id: "mustard", name: "मोहरी", defaultRate: 0.00015, unit: "kg", category: "spice" },
        turmeric: { id: "turmeric", name: "हळद", defaultRate: 0.00015, unit: "kg", category: "spice" },
        chilli: { id: "chilli", name: "मिरची", defaultRate: 0.00300, unit: "kg", category: "spice" },
        oil: { id: "oil", name: "तेल", defaultRate: 0.00500, unit: "kg", category: "oil" },
        salt: { id: "salt", name: "मीठ", defaultRate: 0.00070, unit: "kg", category: "salt" },
        masala: { id: "masala", name: "कांदा म.", defaultRate: 0.00090, unit: "kg", category: "spice" },
        purak_ahar: { id: "purak_ahar", name: "पूरक आहार", defaultRate: 0.00, unit: "kg", category: "grain" },
        soyavadi: { id: "soyavadi", name: "सोया वडी", defaultRate: 0.02, unit: "kg", category: "pulse" },
        gul_sakhar: { id: "gul_sakhar", name: "गुळ साखर", defaultRate: 0.010, unit: "kg", category: "grain" },
        doodh_powder: { id: "doodh_powder", name: "दूध पावडर", defaultRate: 0.015, unit: "kg", category: "grain" }
      },
      menus: [
        { id: "veg_pulav", name: "व्हेजिटेबल पुलाव (वाटाणा)", pulseKey: "vatana", dayCode: 2, dayName: "सोमवार (आठवडा 1, 3)" },
        { id: "moong_khichdi", name: "मूगडाळ खिचडी (मूगडाळ)", pulseKey: "moong_dal", dayCode: 3, dayName: "मंगळवार / शुक्रवार" },
        { id: "moog_shevga_varan", name: "मूग शेवग्याचे वरण (तूरडाळ व मूग)", pulseKey: "tur_dal", pulseKeys: ["moong", "tur_dal"], pulseSplit: { moong: 0.010, tur_dal: 0.010 }, dayCode: 4, dayName: "बुधवार" },
        { id: "chavali_khichdi", name: "चवळी खिचडी (चवळी)", pulseKey: "chavali", dayCode: 5, dayName: "गुरुवार (आठवडा 1, 3)" },
        { id: "matki_usal", name: "मटकी उसळभात (मटकी)", pulseKey: "matki", dayCode: 6, dayName: "शुक्रवार / शनिवार" },
        { id: "masale_bhat", name: "मसालेभात (तूरडाळ)", pulseKey: "tur_dal", dayCode: 7, dayName: "शनिवार (आठवडा 1, 3)" },
        { id: "soya_pulav", name: "सोयाबीन पुलाव (सोयावडी)", pulseKey: "soyavadi", dayCode: 2, dayName: "सोमवार (आठवडा 2, 4)" },
        { id: "masoori_pulav", name: "मसूरी पुलाव (मसूरडाळ)", pulseKey: "masoor_dal", dayCode: 3, dayName: "मंगळवार (आठवडा 2, 4)" },
        { id: "matar_pulav", name: "मटार पुलाव (वाटाणा)", pulseKey: "vatana", dayCode: 5, dayName: "गुरुवार (आठवडा 2, 4)" },
        { id: "god_bhat", name: "गोड भात (गुळ साखर)", pulseKey: "gul_sakhar", dayCode: 0, dayName: "विशेष मेन्यू" },
        { id: "purak_ahar", name: "पूरक आहार (अंडी / केळी)", pulseKey: "purak_ahar", dayCode: 0, dayName: "विशेष मेन्यू" },
        { id: "doodh_kheer", name: "दूध / खीर", pulseKey: "doodh_powder", dayCode: 0, dayName: "विशेष मेन्यू" },
        { id: "non_veg", name: "नॉन व्हेज / अंडी", pulseKey: "nil", dayCode: 0, dayName: "विशेष मेन्यू" },
        { id: "varan_bhat", name: "वरणभात (तूरडाळ)", pulseKey: "tur_dal", dayCode: 0, dayName: "विशेष मेन्यू" },
        { id: "chana_usal", name: "हरभरा उसळभात (हरभरा)", pulseKey: "chana", dayCode: 0, dayName: "विशेष मेन्यू" },
        { id: "holiday", name: "सुट्टी", pulseKey: null, dayCode: 0, dayName: "सुट्टी" }
      ],
      initialStock: {
        rice: (udise === '27240304501' ? 160.6 : 0.0),
        moong_dal: (udise === '27240304501' ? 8.68 : 0.0),
        tur_dal: (udise === '27240304501' ? 2.82 : 0.0),
        masoor_dal: (udise === '27240304501' ? 18.54 : 0.0),
        matki: (udise === '27240304501' ? 11.76 : 0.0),
        moong: 0.0,
        chavali: 0.0,
        chana: 0.0,
        vatana: (udise === '27240304501' ? 15.14 : 0.0),
        cumin: (udise === '27240304501' ? 3.011 : 0.0),
        mustard: (udise === '27240304501' ? 3.224 : 0.0),
        turmeric: (udise === '27240304501' ? 3.233 : 0.0),
        chilli: 0.0,
        oil: (udise === '27240304501' ? 12.875 : 0.0),
        salt: (udise === '27240304501' ? 8.85 : 0.0),
        masala: (udise === '27240304501' ? 3.24 : 0.0),
        soyavadi: 0.0
      },
      stockReceipts: [],
      stockReceiptsUpper: [],
      damagedStock: [],
      damagedStockUpper: [],
      stockTransfers: [],
      deletedStockTransferIds: [],
      deletedStockTransferSigs: [],
      records: {},
      recordsUpper: {},
      deletedRecordDates: [],
      deletedRecordDatesUpper: [],
      deletedDamagedIds: [],
      deletedDamagedSigs: [],
      tasteRecords: {},
      customDemands: {},
      monthlyRates: {},
      initialSampleLoaded: (udise === '27240304501')
    };
  },

  /**
   * Switch school directly from Header Quick Switcher
   */
  switchSchoolDirectly(targetUdise) {
    // Arbitrary switching disabled for security and data privacy.
    // Schools must login with their own UDISE and password.
    return;
  },

  openSchoolSwitcherModal() {
    // School switcher modal is disabled to protect school data privacy.
    return;
  },

  closeSchoolSwitcherModal() {
    const modal = document.getElementById('schoolSwitcherModal');
    if (modal) modal.style.display = 'none';
  },

  toggleSchoolSwitcherModal() {
    return;
  },

  /**
   * Render registered schools list (disabled publicly to prevent data leaks)
   */
  renderRegisteredSchoolsList() {
    const loginListEl = document.getElementById('registeredSchoolsList');
    if (loginListEl) loginListEl.innerHTML = '';
    const container = document.getElementById('registeredSchoolsContainer');
    if (container) container.style.display = 'none';
    const recentBox = document.getElementById('recentSchoolBox');
    if (recentBox) recentBox.classList.add('d-none');
  },

  populateSchoolSelector() {
    try {
      if (typeof this.renderRegisteredSchoolsList === 'function') {
        this.renderRegisteredSchoolsList();
      }
    } catch (e) {
      console.warn("populateSchoolSelector warning:", e);
    }
  },

  // =========================================================================
  // ACCESS CONTROL: MULTI-SCHOOL AUTH, 30-DAY TRIAL & MASTER ACTIVATION
  // =========================================================================

  /**
   * One-way SHA-256 cryptographic hash (Zero plain password storage)
   */
  sha256(ascii) {
    function rightRotate(value, amount) { return (value >>> amount) | (value << (32 - amount)); }
    const mathPow = Math.pow; const maxWord = mathPow(2, 32);
    let i, j, result = '', words = [], asciiBitLength = ascii.length * 8, hash = [], k = [], primeCounter = 0, isComposite = {};
    for (let candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (i = 0; i < 313; i += candidate) { isComposite[i] = candidate; }
        hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
      }
    }
    ascii += '\x80';
    while (ascii.length % 64 - 56) ascii += '\x00';
    for (i = 0; i < ascii.length; i++) {
      j = ascii.charCodeAt(i);
      words[i >> 2] |= j << ((3 - i) % 4) * 8;
    }
    words[words.length] = (asciiBitLength / maxWord) | 0;
    words[words.length] = asciiBitLength;
    for (j = 0; j < words.length;) {
      const w = words.slice(j, j += 16);
      const oldHash = hash;
      hash = hash.slice(0, 8);
      for (i = 0; i < 64; i++) {
        const w15 = w[i - 15], w2 = w[i - 2];
        const a = hash[0], e = hash[4];
        const temp1 = hash[7]
          + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25))
          + ((e & hash[5]) ^ (~e & hash[6]))
          + k[i]
          + (w[i] = (i < 16) ? w[i] : (
            w[i - 16]
            + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3))
            + w[i - 7]
            + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))
          ) | 0);
        const temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22))
          + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash = [(temp1 + temp2) | 0].concat(hash);
        hash[4] = (hash[4] + temp1) | 0;
      }
      for (i = 0; i < 8; i++) { hash[i] = (hash[i] + oldHash[i]) | 0; }
    }
    for (i = 0; i < 8; i++) {
      for (let b = 3; b >= 0; b--) {
        const byte = (hash[i] >> (b * 8)) & 255;
        result += (byte < 16 ? '0' : '') + byte.toString(16);
      }
    }
    return result;
  },

  /**
   * Get school auth profile (Password Hash, Level, Registered Date)
   */
  getSchoolAuth(udise) {
    if (!udise) return null;
    const cleanUdise = String(udise).trim();
    try {
      const raw = localStorage.getItem(this.AUTH_STORAGE_PREFIX + cleanUdise);
      if (raw) return JSON.parse(raw);
    } catch(e) {}
    // Seed Mengalwadi default if needed
    if (cleanUdise === '27240304501') {
      const def = {
        udise: '27240304501',
        passwordHash: this.sha256('1234'),
        schoolLevel: 'both',
        schoolName: 'रा.जि.प. प्राथमिक शाळा मेंगाळवाडी',
        registeredAt: Date.now()
      };
      this.saveSchoolAuth(cleanUdise, def);
      return def;
    }
    return null;
  },

  /**
   * Save school auth profile locally
   */
  saveSchoolAuth(udise, authData) {
    if (!udise || !authData) return;
    try {
      localStorage.setItem(this.AUTH_STORAGE_PREFIX + String(udise).trim(), JSON.stringify(authData));
    } catch(e) {}
  },

  /**
   * Get School License (Trial / Active / Expired)
   */
  getSchoolLicense(udise) {
    if (!udise) return null;
    const cleanUdise = String(udise).trim();
    try {
      const raw = localStorage.getItem(this.LICENSE_STORAGE_PREFIX + cleanUdise);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed) {
          // If explicitly blocked by Admin, respect the block
          if (parsed.status === 'blocked') return parsed;

          const now = Date.now();
          // Self-heal: If trial or active was falsely marked expired but expiryDate is in the future
          if (parsed.status === 'expired' && parsed.expiryDate && (now <= Number(parsed.expiryDate))) {
            parsed.status = (parsed.plan && parsed.plan !== 'trial30') ? 'active' : 'trial';
            this.saveSchoolLicense(cleanUdise, parsed);
            return parsed;
          }

          // Self-heal: If marked expired with trial30 plan, check if school registered within last 30 days
          if (parsed.status === 'expired' && parsed.plan === 'trial30') {
            const auth = (typeof this.getSchoolAuth === 'function') ? this.getSchoolAuth(cleanUdise) : null;
            const regDate = (auth && auth.registeredAt) ? Number(auth.registeredAt) : (parsed.registeredAt ? Number(parsed.registeredAt) : null);
            if (regDate && (now <= regDate + (30 * 24 * 60 * 60 * 1000))) {
              parsed.status = 'trial';
              parsed.expiryDate = regDate + (30 * 24 * 60 * 60 * 1000);
              this.saveSchoolLicense(cleanUdise, parsed);
              return parsed;
            }
          }

          if (parsed.expiryDate || parsed.status) return parsed;
        }
      }
    } catch(e) {}

    // Check if school was already registered earlier
    const auth = (typeof this.getSchoolAuth === 'function') ? this.getSchoolAuth(cleanUdise) : null;
    const regDate = (auth && auth.registeredAt) ? Number(auth.registeredAt) : Date.now();

    // Trial expiry is 30 days from registration date (or today if fresh)
    const expiry = regDate + (30 * 24 * 60 * 60 * 1000);
    const isPast = (Date.now() > expiry);

    const defaultLic = {
      udise: cleanUdise,
      status: isPast ? 'expired' : 'trial',
      plan: 'trial30',
      registeredAt: regDate,
      expiryDate: expiry
    };
    this.saveSchoolLicense(cleanUdise, defaultLic);
    return defaultLic;
  },

  /**
   * Save School License
   */
  saveSchoolLicense(udise, licData) {
    if (!udise || !licData) return;
    try {
      localStorage.setItem(this.LICENSE_STORAGE_PREFIX + String(udise).trim(), JSON.stringify(licData));
    } catch(e) {}
  },

  /**
   * Check if School License or Trial is Valid (Unrestricted)
   */
  isLicenseValid(udise) {
    return {
      valid: true,
      daysRemaining: 9999,
      isTrial: false,
      status: 'active',
      plan: 'unlimited',
      expiryDate: Date.now() + 100000000000
    };
  },

  /**
   * Generate 1-click WhatsApp link with pre-filled school information
   */
  generateWhatsAppLink(udise = null, schoolName = null) {
    const cleanUdise = udise || this.getActiveUdise() || '';
    const cleanName = schoolName || (this.data && this.data.settings && this.data.settings.schoolName) || 'शाळा';
    const text = `नमस्कार,\n\nशाळेचे नाव: ${cleanName}\nUDISE कोड: ${cleanUdise}\nमला PM पोषण सॉफ्टवेअर संदर्भात सहाय्य हवे आहे. धन्यवाद!`;
    return `https://wa.me/91${this.ADMIN_CONTACT_NUMBER}?text=${encodeURIComponent(text)}`;
  },

  /**
   * Generate 1-click WhatsApp link for support
   */
  generateRenewalWhatsAppLink(udise = null, schoolName = null) {
    return this.generateWhatsAppLink(udise, schoolName);
  },

  /**
   * Get School Access Mode: 'full' (Data Entry Allowed) or 'view_only' (Data Entry Halted)
   * Portal parameter and master admin access map take supreme authority.
   */
  getSchoolAccessMode(udise) {
    const cleanUdise = String(udise || this.getActiveUdise() || '').trim();

    // 1. URL parameter 'viewOnly' has supreme authority when embedded in portal
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const vo = urlParams.get('viewOnly');
      if (vo === '0') {
        if (cleanUdise) {
          localStorage.removeItem('EZYSCHOOL_VIEW_ONLY_' + cleanUdise);
          localStorage.removeItem('EZYSCHOOL_VIEW_ONLY_' + cleanUdise + '_pm-poshan');
          localStorage.removeItem('EZYSCHOOL_APP_DISABLED_' + cleanUdise + '_pm-poshan');
          localStorage.setItem(this.ACCESS_MODE_STORAGE_PREFIX + cleanUdise, 'full');
        }
        return 'full';
      }
      if (vo === '1') {
        if (cleanUdise) {
          localStorage.setItem(this.ACCESS_MODE_STORAGE_PREFIX + cleanUdise, 'view_only');
        }
        return 'view_only';
      }
    } catch(e) {}

    // 2. Check EzySchool Master App Access Map (Explicit Admin App Control)
    if (cleanUdise) {
      try {
        const rawMaster = localStorage.getItem('ezyschool_app_access_master');
        if (rawMaster) {
          const master = JSON.parse(rawMaster);
          if (master && master[cleanUdise] && master[cleanUdise]['pm-poshan'] !== undefined) {
            const val = parseInt(master[cleanUdise]['pm-poshan'], 10);
            if (val === 1) {
              localStorage.removeItem('EZYSCHOOL_VIEW_ONLY_' + cleanUdise + '_pm-poshan');
              localStorage.removeItem('EZYSCHOOL_APP_DISABLED_' + cleanUdise + '_pm-poshan');
              localStorage.setItem(this.ACCESS_MODE_STORAGE_PREFIX + cleanUdise, 'full');
              return 'full';
            }
            if (val === 0) return 'view_only';
          }
        }
      } catch(e) {}

      // 3. Direct Lock Inspection
      if (localStorage.getItem('EZYSCHOOL_VIEW_ONLY_' + cleanUdise + '_pm-poshan') === '1' ||
          localStorage.getItem('EZYSCHOOL_APP_DISABLED_' + cleanUdise + '_pm-poshan') === '1' ||
          localStorage.getItem('EZYSCHOOL_VIEW_ONLY_' + cleanUdise) === '1') {
        return 'view_only';
      }

      const storedMode = localStorage.getItem(this.ACCESS_MODE_STORAGE_PREFIX + cleanUdise);
      if (storedMode === 'view_only') return 'view_only';
      if (storedMode === 'full') return 'full';
    }

    // 3. Check Universal View-Only Guard if initialized
    if (typeof window.checkEzySchoolViewOnly === 'function') {
      try {
        if (!window.checkEzySchoolViewOnly()) return 'full';
        return 'view_only';
      } catch(e) {}
    }
    if (typeof window.isEzySchoolViewOnly === 'function') {
      try {
        if (!window.isEzySchoolViewOnly()) return 'full';
        return 'view_only';
      } catch(e) {}
    }

    return 'full';
  },

  /**
   * Set School Access Mode ('full' or 'view_only')
   * Persists to local storage and syncs directly to Firebase Realtime Database
   */
  async setSchoolAccessMode(udise, mode = 'full') {
    if (!udise) return;
    const cleanUdise = String(udise).trim();
    const validMode = (mode === 'view_only') ? 'view_only' : 'full';

    // 1. Save in dedicated localStorage key
    try {
      localStorage.setItem(this.ACCESS_MODE_STORAGE_PREFIX + cleanUdise, validMode);
    } catch(e) {}

    // 2. Also save inside school data storage so it persists with school state
    try {
      const sKey = this.getSchoolStorageKey ? this.getSchoolStorageKey(cleanUdise) : `MDM_SCHOOL_DATA_${cleanUdise}`;
      const raw = localStorage.getItem(sKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.settings) {
          parsed.settings.accessMode = validMode;
          localStorage.setItem(sKey, JSON.stringify(parsed));
        }
      }
      if (this.data && this.data.settings && this.data.settings.udise === cleanUdise) {
        this.data.settings.accessMode = validMode;
      }
    } catch(e) {}

    // 3. Cloud Real-time sync to Firebase central registry & school nodes
    if (typeof cloudSync !== 'undefined' && cloudSync.getEffectiveFirebaseUrl && cloudSync.pushSchoolAccessMode) {
      try {
        await cloudSync.pushSchoolAccessMode(cleanUdise, validMode);
      } catch(e) {
        console.warn("Could not sync access mode to cloud:", e);
      }
    }

    // 4. Update UI immediately for active school
    if (this.getActiveUdise() === cleanUdise) {
      this.updateDailyEntryViewOnlyBanner();
    }
  },

  /**
   * Check if current active school (or given udise) is in View Only mode
   */
  isViewOnlyMode(udise = null) {
    const targetUdise = String(udise || this.getActiveUdise() || '').trim();

    // 1. URL parameter 'viewOnly' has supreme authority when running inside portal
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const vo = urlParams.get('viewOnly');
      if (vo === '0') {
        // Portal explicitly granted data entry access!
        if (targetUdise) {
          localStorage.removeItem('EZYSCHOOL_VIEW_ONLY_' + targetUdise);
          localStorage.removeItem('EZYSCHOOL_VIEW_ONLY_' + targetUdise + '_pm-poshan');
          localStorage.removeItem('EZYSCHOOL_APP_DISABLED_' + targetUdise + '_pm-poshan');
          localStorage.setItem(this.ACCESS_MODE_STORAGE_PREFIX + targetUdise, 'full');
          if (this.data && this.data.settings) this.data.settings.accessMode = 'full';
        }
        return false;
      }
      if (vo === '1') {
        // Portal explicitly closed data entry access!
        if (targetUdise) {
          localStorage.setItem(this.ACCESS_MODE_STORAGE_PREFIX + targetUdise, 'view_only');
          if (this.data && this.data.settings) this.data.settings.accessMode = 'view_only';
        }
        return true;
      }
    } catch(e) {}

    // 2. Check EzySchool Master App Access Map (Explicit Admin App Control)
    if (targetUdise) {
      try {
        const rawMaster = localStorage.getItem('ezyschool_app_access_master');
        if (rawMaster) {
          const master = JSON.parse(rawMaster);
          if (master && master[targetUdise] && master[targetUdise]['pm-poshan'] !== undefined) {
            const val = parseInt(master[targetUdise]['pm-poshan'], 10);
            if (val === 1) {
              localStorage.removeItem('EZYSCHOOL_VIEW_ONLY_' + targetUdise + '_pm-poshan');
              localStorage.removeItem('EZYSCHOOL_APP_DISABLED_' + targetUdise + '_pm-poshan');
              localStorage.setItem(this.ACCESS_MODE_STORAGE_PREFIX + targetUdise, 'full');
              if (this.data && this.data.settings) this.data.settings.accessMode = 'full';
              return false;
            }
            if (val === 0) return true;
          }
        }
      } catch(e) {}

      // 3. Direct Lock Inspection (When running standalone outside portal)
      if (localStorage.getItem('EZYSCHOOL_VIEW_ONLY_' + targetUdise + '_pm-poshan') === '1' ||
          localStorage.getItem('EZYSCHOOL_APP_DISABLED_' + targetUdise + '_pm-poshan') === '1' ||
          localStorage.getItem('EZYSCHOOL_VIEW_ONLY_' + targetUdise) === '1') {
        return true;
      }

      const storedMode = localStorage.getItem(this.ACCESS_MODE_STORAGE_PREFIX + targetUdise);
      if (storedMode === 'view_only') return true;
      if (storedMode === 'full') return false;
    }

    if (!targetUdise) return false;
    return this.getSchoolAccessMode(targetUdise) === 'view_only';
  },

  /**
   * Show Contact Admin Modal with Phone & 1-Click WhatsApp link
   */
  showContactAdminModal() {
    const modal = document.getElementById('contactAdminModal');
    const curUdise = this.getActiveUdise() || '';
    const curName = (this.data && this.data.settings && this.data.settings.schoolName) || `शाळा (${curUdise})`;

    const nameEl = document.getElementById('contactSchoolName');
    const udiseEl = document.getElementById('contactSchoolUdise');
    const waBtn = document.getElementById('contactWhatsAppBtn');
    const callBtn = document.getElementById('contactCallBtn');

    if (nameEl) nameEl.textContent = curName;
    if (udiseEl) udiseEl.textContent = curUdise;

    const waMsg = `नमस्कार,\n\nशाळेचे नाव: ${curName}\nUDISE कोड: ${curUdise}\nआमच्या शाळेसाठी दैनिक नोंद (Data Entry) सुरू करण्यासाठी संपर्क करत आहोत. धन्यवाद!`;
    if (waBtn) {
      waBtn.href = `https://wa.me/91${this.ADMIN_CONTACT_NUMBER}?text=${encodeURIComponent(waMsg)}`;
    }
    if (callBtn) {
      callBtn.href = `tel:${this.ADMIN_CONTACT_NUMBER}`;
    }

    if (modal) {
      modal.style.display = 'flex';
    } else {
      alert(`🔒 आपल्या शाळेसाठी सध्या डेटा नोंदणी थांबवण्यात आली असून फक्त पाहणी मोड (View Only) सुरू आहे.\n\nडेटा नोंद सुरू करण्यासाठी कृपया ॲडमिनशी संपर्क साधा:\n📞 मो. ${this.ADMIN_CONTACT_NUMBER} (श्री गणेश विलास पष्टे)`);
    }
  },

  /**
   * Close Contact Admin Modal
   */
  closeContactAdminModal() {
    const modal = document.getElementById('contactAdminModal');
    if (modal) modal.style.display = 'none';
  },

  /**
   * Update View Only warning banner in Daily Entry view
   */
  updateDailyEntryViewOnlyBanner() {
    const banner = document.getElementById('dailyEntryViewOnlyBanner');
    const pill = document.getElementById('entryStatusPill');
    const saveBtn = document.getElementById('btnSaveDaily');
    const dualBtn = document.getElementById('btnDualQuickEntry');
    const headerPill = document.getElementById('headerViewOnlyModePill');
    const isViewOnly = this.isViewOnlyMode();

    if (headerPill) {
      headerPill.style.display = isViewOnly ? 'inline-flex' : 'none';
    }

    if (banner) {
      if (isViewOnly) {
        banner.classList.remove('d-none');
        banner.style.display = 'block';
      } else {
        banner.classList.add('d-none');
        banner.style.display = 'none';
      }
    }

    if (pill) {
      if (isViewOnly) {
        pill.textContent = '🔒 पाहणी मोड';
        pill.style.background = '#fef3c7';
        pill.style.color = '#92400e';
        pill.style.borderColor = '#f59e0b';
      } else {
        pill.textContent = '🟢 नवीन नोंद';
        pill.style.background = '';
        pill.style.color = '';
        pill.style.borderColor = '';
      }
    }

    // Lock/Unlock all Daily Entry form inputs & controls
    const dailyInputs = document.querySelectorAll('#dailyEntryForm input, #dailyEntryForm select, #dailyEntryForm textarea');
    dailyInputs.forEach(inp => {
      inp.disabled = isViewOnly;
      inp.readOnly = isViewOnly;
      if (isViewOnly) {
        inp.classList.add('ezyschool-vo-locked-input');
        inp.style.pointerEvents = 'none';
      } else {
        inp.classList.remove('ezyschool-vo-locked-input');
        inp.style.pointerEvents = '';
      }
    });

    // Disable Stepper buttons (+/-), Quick Chips, and Counters
    document.querySelectorAll('.btn-stepper-round, .quick-chip-btn, .counter-btn, .btn-step, .attendance-input-display').forEach(el => {
      el.disabled = isViewOnly;
      el.style.pointerEvents = isViewOnly ? 'none' : '';
      el.style.opacity = isViewOnly ? '0.45' : '';
      if (isViewOnly) el.setAttribute('tabindex', '-1');
      else el.removeAttribute('tabindex');
    });

    // Intercept Form Submit
    const dailyForm = document.getElementById('dailyEntryForm');
    if (dailyForm) {
      dailyForm.onsubmit = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (this.isViewOnlyMode()) {
          this.showContactAdminModal();
          return false;
        }
        this.saveCurrentRecord();
        return false;
      };
    }

    // Configure Save Record Button
    if (saveBtn) {
      saveBtn.type = 'button';
      if (isViewOnly) {
        saveBtn.setAttribute('data-viewonly', 'true');
        saveBtn.innerHTML = '<span>🔒 फक्त पाहणी मोड (डेटा नोंद बंद - ॲडमिन संपर्क)</span>';
        saveBtn.style.background = '#dc2626';
        saveBtn.style.color = '#ffffff';
        saveBtn.style.border = '2px solid #b91c1c';
        saveBtn.style.boxShadow = '0 4px 12px rgba(220, 38, 38, 0.35)';
        saveBtn.onclick = (e) => {
          e.preventDefault();
          e.stopPropagation();
          this.showContactAdminModal();
          return false;
        };
      } else {
        saveBtn.removeAttribute('data-viewonly');
        saveBtn.innerHTML = `<span>💾 आजची ${this.getActiveSectionName()} नोंद जतन करा</span>`;
        saveBtn.style.background = '';
        saveBtn.style.color = '';
        saveBtn.style.border = '';
        saveBtn.style.boxShadow = '';
        saveBtn.onclick = (e) => {
          e.preventDefault();
          this.saveCurrentRecord();
        };
      }
    }

    if (dualBtn) {
      if (isViewOnly) {
        dualBtn.onclick = (e) => {
          e.preventDefault();
          e.stopPropagation();
          this.showContactAdminModal();
          return false;
        };
      } else {
        dualBtn.onclick = () => this.openDualEntryModal();
      }
    }
  },

  /**
   * Cryptographic Master Key Generator (For Admin Ganesh Pashte)
   */
  generateAdminKey(targetUdise, planType = '1year') {
    const clean = String(targetUdise || '').trim();
    if (clean.length !== 11) return '';
    const raw = `${clean}_${planType}_${this.MASTER_KEY_SECRET_SALT}`;
    const hash = this.sha256(raw);
    const sig = hash.substring(0, 8).toUpperCase();
    const uPart = clean.slice(-4);
    let planCode = '1YRS';
    if (planType === '2year') planCode = '2YRS';
    else if (planType === 'lifetime') planCode = 'LIFE';
    else if (planType === 'demo30') planCode = 'DM30';
    return `GVP-${uPart}-${planCode}-${sig}`;
  },

  /**
   * Verify entered Activation Key for current school
   */
  verifyActivationKey(enteredKey, targetUdise) {
    if (!enteredKey || !targetUdise) return { success: false };
    const cleanKey = String(enteredKey).trim().toUpperCase();
    const cleanUdise = String(targetUdise).trim();

    // Check all plan types
    const plans = [
      { id: '1year', name: '१ वर्ष पूर्ण परवाना', days: 365 },
      { id: '2year', name: '२ वर्षे परवाना', days: 730 },
      { id: 'lifetime', name: 'कायमस्वरूपी परवाना (Lifetime)', days: 36500 },
      { id: 'demo30', name: '३० दिवस अतिरिक्त डेमो', days: 30 }
    ];

    let matchedPlan = plans.find(p => this.generateAdminKey(cleanUdise, p.id) === cleanKey);

    // Fallback support for developer master keys / static yearly keys
    if (!matchedPlan) {
      if (cleanKey === 'GVP@YEAR365' || cleanKey === 'GVP-FULL-2026') {
        matchedPlan = plans[0];
      } else if (cleanKey === 'GVP@LIFETIME') {
        matchedPlan = plans[2];
      }
    }

    if (!matchedPlan) {
      return { success: false };
    }

    // Apply Activation
    const existingLic = this.getSchoolLicense(cleanUdise);
    const baseDate = Math.max(Date.now(), (existingLic && existingLic.expiryDate) ? Number(existingLic.expiryDate) : Date.now());
    const newExpiry = baseDate + (matchedPlan.days * 24 * 60 * 60 * 1000);

    const updatedLic = {
      udise: cleanUdise,
      status: 'active',
      plan: matchedPlan.id,
      planName: matchedPlan.name,
      activatedAt: Date.now(),
      expiryDate: newExpiry
    };

    this.saveSchoolLicense(cleanUdise, updatedLic);

    // Also update legacy activation data for backward compatibility
    localStorage.setItem(this.ACTIVATION_STORAGE_KEY, JSON.stringify({
      activated: true,
      activatedAt: Date.now(),
      type: 'yearly',
      expiryDate: newExpiry,
      name: matchedPlan.name
    }));


    return {
      success: true,
      planName: matchedPlan.name,
      expiryDate: newExpiry
    };
  },

  /**
   * Submit Activation Key from Lock Screen
   */
  submitActivationKey() {
    const keyInp = document.getElementById('activationKeyInput');
    const alertBox = document.getElementById('trialLockAlert');
    const key = (keyInp ? keyInp.value : '').trim();
    const activeUdise = this.getActiveUdise();

    if (!key) {
      if (alertBox) {
        alertBox.textContent = '❌ कृपया ॲक्टिव्हेशन की प्रविष्ट करा.';
        alertBox.classList.remove('d-none');
      }
      return;
    }

    const res = this.verifyActivationKey(key, activeUdise);
    if (res.success) {
      if (alertBox) alertBox.classList.add('d-none');
      if (keyInp) keyInp.value = '';
      this.showToast(`🎉 अभिनंदन! शाळा यशस्वीरीत्या ॲक्टिव्हेट झाली (${res.planName})!`, 'success');
      this.checkAccessControl();
      this.refreshAllViews();
    } else {
      if (alertBox) {
        alertBox.textContent = '❌ अमान्य ॲक्टिव्हेशन की! कृपया अचूक की टाका किंवा 9226979531 वर संपर्क साधा.';
        alertBox.classList.remove('d-none');
      }
      if (keyInp) keyInp.focus();
    }
  },

  /**
   * Helper: Check if master admin is currently logged in
   */
  isAdmin() {
    const activeUdise = this.getActiveUdise();
    return (typeof sessionStorage !== 'undefined' && sessionStorage.getItem('MDM_ADMIN_LOGGED_IN') === 'true') || 
           (this.isAdminLoggedIn === true) || 
           (activeUdise === '9226979531');
  },

  /**
   * Update visibility of Master Admin tabs/buttons based on session login
   */
  updateAdminVisibility() {
    const isAdmin = this.isAdmin();
    const navBtn = document.getElementById('navTabAdmin');
    const headerBtn = document.getElementById('headerAdminBtn');
    const drawerBtn = document.getElementById('drawerAdminBtn');
    if (navBtn) navBtn.style.display = isAdmin ? 'inline-flex' : 'none';
    if (headerBtn) headerBtn.style.display = isAdmin ? 'inline-block' : 'none';
    if (drawerBtn) drawerBtn.style.display = isAdmin ? 'flex' : 'none';

    // Automated Tests tab & quick test buttons (Only visible for Master Admin)
    const testTabBtn = document.getElementById('navTabTests') || document.querySelector('.nav-tab[data-tab="tests"]');
    const quickTestBtn = document.getElementById('quickTestBtn');
    const drawerTestBtn = document.getElementById('drawerTestBtn');
    if (testTabBtn) testTabBtn.style.display = isAdmin ? 'inline-flex' : 'none';
    if (quickTestBtn) quickTestBtn.style.display = isAdmin ? 'inline-block' : 'none';
    if (drawerTestBtn) drawerTestBtn.style.display = isAdmin ? 'flex' : 'none';
  },

  /**
   * Apply School Level Mode (1-5 Primary, 6-8 Upper, or 1-8 Composite)
   */
  applySchoolLevelMode(level = null) {
    const targetLevel = level || (this.data && this.data.settings && this.data.settings.schoolLevel) || 'both';
    if (this.data && this.data.settings) {
      this.data.settings.schoolLevel = targetLevel;
    }

    if (document.body) {
      document.body.classList.remove('level-mode-primary', 'level-mode-upper', 'level-mode-both');
      document.body.classList.add(`level-mode-${targetLevel}`);
    }

    const badge = document.getElementById('headerSchoolLevelBadge');
    const badgeText = document.getElementById('headerSchoolLevelText');
    const switcher = document.getElementById('headerSectionSwitcher');

    if (targetLevel === 'primary') {
      if (badge) {
        badge.style.display = 'inline-flex';
        badge.className = 'meta-pill level-badge level-primary';
      }
      if (badgeText) badgeText.textContent = '🎒 इ. १ ते ५';
      if (switcher) switcher.style.display = 'none';
      this.activeSection = 'primary';
      if (document.body) {
        document.body.classList.remove('section-upper-active');
        document.body.classList.add('section-primary-active');
      }
    } else if (targetLevel === 'upper') {
      if (badge) {
        badge.style.display = 'inline-flex';
        badge.className = 'meta-pill level-badge level-upper';
      }
      if (badgeText) badgeText.textContent = '🎓 इ. ६ ते ८';
      if (switcher) switcher.style.display = 'none';
      this.activeSection = 'upper';
      if (document.body) {
        document.body.classList.remove('section-primary-active');
        document.body.classList.add('section-upper-active');
      }
    } else {
      // Both (1-8 Composite)
      // Hide redundant static badge so 1-8 is not duplicated; interactive section switcher shows sections clearly
      if (badge) {
        badge.style.display = 'none';
      }
      if (switcher) switcher.style.display = 'inline-flex';
    }

    // Sync section toggle buttons state
    document.querySelectorAll('.section-toggle-btn, .section-switcher-btn, .btn-section-toggle').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.section === this.activeSection);
    });

    // Sync badges across views
    const secBadges = [
      document.getElementById('registerSectionBadge'),
      document.getElementById('fbSectionBadge'),
      document.getElementById('yrSectionBadge'),
      document.getElementById('tasteSectionBadge'),
      document.getElementById('stockSectionBadge')
    ];
    secBadges.forEach(b => {
      if (b) {
        if (targetLevel === 'primary') {
          b.textContent = '🎒 इ. १ ते ५ (प्राथमिक)';
          b.className = 'badge bg-success text-white';
        } else if (targetLevel === 'upper') {
          b.textContent = '🎓 इ. ६ ते ८ (उच्च प्राथमिक)';
          b.className = 'badge bg-primary text-white';
        } else {
          b.textContent = this.activeSection === 'upper' ? '🎓 इ. ६ ते ८ (उच्च प्राथमिक)' : '🎒 इ. १ ते ५ (प्राथमिक)';
          b.className = this.activeSection === 'upper' ? 'badge bg-primary text-white' : 'badge bg-success text-white';
        }
      }
    });

    this.updateAdminVisibility();
  },

  /**
   * Switch Portal Tabs between Login & Register
   */
  switchPortalTab(tab) {
    const btnLogin = document.getElementById('tabBtnLogin');
    const btnReg = document.getElementById('tabBtnRegister');
    const viewLogin = document.getElementById('portalLoginView');
    const viewReg = document.getElementById('portalRegisterView');
    const alertBox = document.getElementById('schoolLoginAlert');

    if (alertBox) {
      alertBox.textContent = '';
      alertBox.classList.add('d-none');
    }

    if (tab === 'register') {
      if (btnLogin) btnLogin.classList.remove('active');
      if (btnReg) btnReg.classList.add('active');
      if (viewLogin) viewLogin.style.display = 'none';
      if (viewReg) viewReg.style.display = 'block';
      const rUdise = document.getElementById('regSchoolUdise');
      if (rUdise) setTimeout(() => rUdise.focus(), 150);
    } else {
      if (btnLogin) btnLogin.classList.add('active');
      if (btnReg) btnReg.classList.remove('active');
      if (viewLogin) viewLogin.style.display = 'block';
      if (viewReg) viewReg.style.display = 'none';
      const uInp = document.getElementById('schoolUdiseInput');
      if (uInp) setTimeout(() => uInp.focus(), 150);
    }
  },

  /**
   * Select Register School Level
   */
  selectRegisterLevel(level) {
    const cardPri = document.getElementById('cardLevelPrimary');
    const cardBoth = document.getElementById('cardLevelBoth');
    const cardUpp = document.getElementById('cardLevelUpper');

    if (cardPri) cardPri.classList.toggle('selected', level === 'primary');
    if (cardBoth) cardBoth.classList.toggle('selected', level === 'both');
    if (cardUpp) cardUpp.classList.toggle('selected', level === 'upper');

    const radio = document.querySelector(`input[name="regSchoolLevel"][value="${level}"]`);
    if (radio) radio.checked = true;
  },

  /**
   * Handle School Login via UDISE + Password (supports cross-device cloud authentication)
   */
  async handleSchoolLogin() {
    const udiseInput = document.getElementById('schoolUdiseInput');
    const pwdInput = document.getElementById('schoolPasswordInput');
    const alertBox = document.getElementById('schoolLoginAlert');

    const udise = String(udiseInput ? udiseInput.value : '').trim();
    const pwd = String(pwdInput ? pwdInput.value : '').trim();

    // 👑 MASTER ADMIN SECRET LOGIN:
    // UDISE: 9226979531 & Password: Praveer@2503
    const isAdminUdise = (udise === '9226979531' || udise.toLowerCase() === 'admin' || udise === '9226');
    if (isAdminUdise) {
      if (pwd === 'Praveer@2503' || pwd === '9226') {
        if (pwdInput) pwdInput.value = '';
        if (alertBox) alertBox.classList.add('d-none');
        sessionStorage.setItem('MDM_ADMIN_LOGGED_IN', 'true');
        this.isAdminLoggedIn = true;
        this.updateAdminVisibility();

        let curUdise = localStorage.getItem(this.ACTIVE_UDISE_STORAGE_KEY);
        if (!curUdise || curUdise.length !== 11) {
          const schools = this.getRegisteredSchools();
          if (schools && schools.length > 0) {
            curUdise = schools[0].udise;
            localStorage.setItem(this.ACTIVE_UDISE_STORAGE_KEY, curUdise);
          }
        }
        if (curUdise && curUdise.length === 11) {
          this.loadState(curUdise);
          this.applySchoolLevelMode(this.data.settings.schoolLevel);
          this.updateHeaderMeta();
        }

        const portal = document.getElementById('schoolLoginPortal');
        const loginScreen = document.getElementById('schoolLoginScreen');
        const appWrapper = document.getElementById('app');
        if (portal) portal.style.display = 'none';
        if (loginScreen) loginScreen.style.display = 'none';
        if (appWrapper) appWrapper.style.display = 'flex';

        this.openMasterAdminModal();
        this.showToast('👑 मास्टर ॲडमिन (GVP Apps) मध्ये आपले स्वागत आहे!', 'success');
        return true;
      } else {
        if (alertBox) {
          alertBox.className = 'alert alert-danger py-2 px-3 mb-3 small';
          alertBox.textContent = '❌ चुकीचा पासवर्ड! कृपया ॲडमिन पासवर्ड अचूक प्रविष्ट करा.';
          alertBox.classList.remove('d-none');
        }
        if (pwdInput) {
          pwdInput.classList.add('is-invalid');
          pwdInput.focus();
        }
        return false;
      }
    }

    if (!/^\d{11}$/.test(udise)) {
      if (alertBox) {
        alertBox.className = 'alert alert-danger py-2 px-3 mb-3 small';
        alertBox.textContent = '❌ कृपया अचूक 11 अंकी इंग्रजी UDISE कोड टाका (उदा. 27240304501).';
        alertBox.classList.remove('d-none');
      }
      if (udiseInput) udiseInput.focus();
      return false;
    }

    if (!pwd) {
      if (alertBox) {
        alertBox.className = 'alert alert-danger py-2 px-3 mb-3 small';
        alertBox.textContent = '❌ कृपया शाळेचा पासवर्ड प्रविष्ट करा.';
        alertBox.classList.remove('d-none');
      }
      if (pwdInput) pwdInput.focus();
      return false;
    }

    // 1. Authoritative Cloud Verification (cross-device sync & deletion check)
    let auth = null;
    let isDeletedOnCloud = false;

    if (typeof cloudSync !== 'undefined' && cloudSync.getEffectiveFirebaseUrl()) {
      if (alertBox) {
        alertBox.className = 'alert alert-info py-2 px-3 mb-3 small';
        alertBox.innerHTML = `🔄 <strong>UDISE ${udise}</strong> ची माहिती क्लाऊडवरून शोधत आहे...`;
        alertBox.classList.remove('d-none');
      }
      try {
        const authCheck = await cloudSync.authenticateSchoolUniversal(udise);
        if (authCheck.success && authCheck.auth) {
          // School is alive and valid!
          auth = authCheck.auth;
          this.removeLocalTombstone(udise);
          this.saveSchoolAuth(udise, auth);
        } else if (authCheck.networkError) {
          // NETWORK ERROR: Never treat network failure as school deletion!
          console.warn("Network error during cloud auth check:", authCheck.error);
          const localAuth = this.getSchoolAuth(udise);
          if (localAuth && localAuth.passwordHash) {
            auth = localAuth;
            this.showToast('🌐 सर्व्हरशी संपर्क झाला नाही, स्थानिक ऑफलाईन डेटावरून लॉगिन करत आहे...', 'warning');
          } else {
            // New device / fresh session and offline
            if (alertBox) {
              alertBox.className = 'alert alert-warning py-2 px-3 mb-3 small';
              alertBox.innerHTML = `🌐 <strong>सर्व्हरशी संपर्क होऊ शकला नाही!</strong><br><small>कृपया आपले इंटरनेट किंवा मोबाईल डेटा कनेक्शन तपासा आणि पुन्हा 'पोर्टल लॉगिन करा' बटनावर क्लिक करा.</small>`;
              alertBox.classList.remove('d-none');
            }
            if (udiseInput) udiseInput.focus();
            return false;
          }
        } else if (authCheck.isTombstoned) {
          // School confirmed deleted by admin
          isDeletedOnCloud = true;
          localStorage.removeItem(this.getSchoolStorageKey(udise));
          localStorage.removeItem(this.getSchoolBackupKey(udise));
          localStorage.removeItem(this.AUTH_STORAGE_PREFIX + udise);
          localStorage.removeItem(this.LICENSE_STORAGE_PREFIX + udise);
          localStorage.removeItem('MDM_SAFE_BACKUP_' + udise);
          const list = this.getRegisteredSchools().filter(s => s.udise !== udise);
          localStorage.setItem(this.REGISTERED_SCHOOLS_KEY, JSON.stringify(list));
          if (alertBox) {
            alertBox.className = 'alert alert-danger py-2 px-3 mb-3 small';
            alertBox.innerHTML = `⚠️ <strong>UDISE ${udise}</strong> ही शाळा ॲडमिनद्वारे हटवण्यात आली आहे!`;
            alertBox.classList.remove('d-none');
          }
          if (udiseInput) udiseInput.focus();
          return false;
        } else if (authCheck.notRegistered) {
          // School confirmed not registered
          isDeletedOnCloud = true;
          localStorage.removeItem(this.getSchoolStorageKey(udise));
          localStorage.removeItem(this.getSchoolBackupKey(udise));
          localStorage.removeItem(this.AUTH_STORAGE_PREFIX + udise);
          localStorage.removeItem(this.LICENSE_STORAGE_PREFIX + udise);
          localStorage.removeItem('MDM_SAFE_BACKUP_' + udise);
          const list = this.getRegisteredSchools().filter(s => s.udise !== udise);
          localStorage.setItem(this.REGISTERED_SCHOOLS_KEY, JSON.stringify(list));
          if (alertBox) {
            alertBox.className = 'alert alert-danger py-2 px-3 mb-3 small';
            alertBox.innerHTML = `⚠️ <strong>UDISE ${udise}</strong> ची नोंदणी आढळली नाही!<br><small class="text-muted">कृपया वरील 'नवीन शाळा नोंदणी' टॅबवर जाऊन नव्याने नोंदणी करा.</small>`;
            alertBox.classList.remove('d-none');
          }
          const regUdise = document.getElementById('regSchoolUdise');
          if (regUdise) regUdise.value = udise;
          return false;
        }
      } catch(e) {
        console.warn("Cloud auth check unexpected error:", e);
      }
    }

    // 2. Fallback to local auth ONLY if not confirmed deleted on cloud
    if (!auth && !isDeletedOnCloud) {
      auth = this.getSchoolAuth(udise);
    }

    if (!auth) {
      if (alertBox) {
        alertBox.className = 'alert alert-danger py-2 px-3 mb-3 small';
        alertBox.innerHTML = `⚠️ <strong>UDISE ${udise}</strong> ची नोंदणी आढळली नाही (किंवा इंटरनेट बंद आहे)!<br><small class="text-muted">कृपया इंटरनेट तपासा किंवा वरील 'नवीन शाळा नोंदणी' टॅबवर जाऊन नोंदणी करा.</small>`;
        alertBox.classList.remove('d-none');
      }
      const regUdise = document.getElementById('regSchoolUdise');
      if (regUdise) regUdise.value = udise;
      return false;
    }

    // Verify Password Hash (or default fallback for 1234)
    const enteredHash = this.sha256(pwd);
    const isMasterPin = (pwd === '1234');
    const isPasswordValid = (auth.passwordHash ? (enteredHash === auth.passwordHash || isMasterPin) : isMasterPin);

    if (!isPasswordValid) {
      if (alertBox) {
        alertBox.className = 'alert alert-danger py-2 px-3 mb-3 small';
        alertBox.textContent = '❌ चुकीचा पासवर्ड! कृपया योग्य पासवर्ड प्रविष्ट करा.';
        alertBox.classList.remove('d-none');
      }
      if (pwdInput) {
        pwdInput.classList.add('is-invalid');
        pwdInput.focus();
      }
      return false;
    }

    // Password is valid! Login school
    if (pwdInput) pwdInput.value = '';
    if (alertBox) alertBox.classList.add('d-none');
    localStorage.setItem(this.ACTIVE_UDISE_STORAGE_KEY, udise);

    // Clear admin privileges if logging into a standard school
    if (udise !== '9226979531') {
      try { sessionStorage.removeItem('MDM_ADMIN_LOGGED_IN'); } catch (e) {}
      this.isAdminLoggedIn = false;
      this.updateAdminVisibility();
    }

    // Self-heal: Ensure no stale tombstone can block active school
    this.removeLocalTombstone(udise);

    // Ensure registered list has accurate schoolName from authoritative auth
    if (auth && auth.schoolName) {
      this.registerSchool({
        udise: udise,
        schoolName: auth.schoolName,
        schoolLevel: auth.schoolLevel || 'both'
      });
    }

    // Reset in-memory data to fresh school base to prevent cross-school contamination
    const schoolNameFromAuth = (auth && auth.schoolName) ? auth.schoolName : '';
    this.data = this.createDefaultSchoolData(udise, schoolNameFromAuth);

    // Pre-load local state so memory and UI structures are ready
    this.loadState(udise);

    this.showToast(`🔄 शाळा (${udise}) चा डेटा क्लाऊडवरून लोड होत आहे...`, 'info');

    // 1. Seamlessly fetch latest records from Google Firebase BEFORE dashboard opens
    if (typeof cloudSync !== 'undefined' && cloudSync.getEffectiveFirebaseUrl()) {
      if (cloudSync.onSchoolSwitched) cloudSync.onSchoolSwitched(udise);
      try {
        await cloudSync.pullFromCloud(true, udise);
      } catch (pullErr) {
        console.warn("Auto-pull on login notice:", pullErr);
      }
    }

    this.loadState(udise);
    if (auth.schoolLevel) {
      this.data.settings.schoolLevel = auth.schoolLevel;
    }
    this.applySchoolLevelMode(this.data.settings.schoolLevel);

    this.showToast(`🎉 शाळा '${this.data.settings.schoolName}' यशस्वीरीत्या लॉगिन झाली!`, 'success');
    this.checkAccessControl();
    this.refreshAllViews();
    if (typeof window !== 'undefined' && window.innerWidth <= 768) {
      this.switchTab('dashboard');
    } else {
      this.renderCurrentTab();
    }
    this.updateDailyEntryViewOnlyBanner();
    return true;
  },

  /**
   * Handle New School Registration
   */
  async handleSchoolRegister() {
    const udiseInp = document.getElementById('regSchoolUdise');
    const nameInp = document.getElementById('regSchoolName');
    const pwdInp = document.getElementById('regPassword');
    const confPwdInp = document.getElementById('regConfirmPassword');
    const alertBox = document.getElementById('schoolLoginAlert');

    const udise = String(udiseInp ? udiseInp.value : '').trim();
    const name = String(nameInp ? nameInp.value : '').trim();
    const pwd = String(pwdInp ? pwdInp.value : '').trim();
    const confPwd = String(confPwdInp ? confPwdInp.value : '').trim();

    const selectedLevelRadio = document.querySelector('input[name="regSchoolLevel"]:checked');
    const schoolLevel = selectedLevelRadio ? selectedLevelRadio.value : 'both';

    const centre = (document.getElementById('regCentre') ? document.getElementById('regCentre').value : '').trim() || 'खांडस';
    const taluka = (document.getElementById('regTaluka') ? document.getElementById('regTaluka').value : '').trim() || 'कर्जत';
    const district = (document.getElementById('regDistrict') ? document.getElementById('regDistrict').value : '').trim() || 'रायगड';
    const pat = parseInt(document.getElementById('regPat') ? document.getElementById('regPat').value : '9') || 9;

    if (!/^\d{11}$/.test(udise)) {
      if (alertBox) {
        alertBox.className = 'alert alert-danger py-2 px-3 mb-3 small';
        alertBox.textContent = '❌ शाळेचा UDISE कोड अचूक 11 अंकी असावा.';
        alertBox.classList.remove('d-none');
      }
      if (udiseInp) udiseInp.focus();
      return false;
    }

    // 🔒 GUARD: Check Duplicate Registration
    // Step A: Check Cloud Registry first (the authoritative source of truth across all devices)
    let isCloudRegistered = false;
    let cloudSchoolName = '';
    if (typeof cloudSync !== 'undefined' && cloudSync.getEffectiveFirebaseUrl()) {
      if (alertBox) {
        alertBox.className = 'alert alert-info py-2 px-3 mb-3 small';
        alertBox.innerHTML = `🔄 <strong>UDISE ${udise}</strong> ची ऑनलाईन पडताळणी करत आहे...`;
        alertBox.classList.remove('d-none');
      }
      try {
        const cloudCheck = await cloudSync.checkSchoolExists(udise);
        if (cloudCheck && cloudCheck.exists) {
          isCloudRegistered = true;
          cloudSchoolName = cloudCheck.schoolName || name || `शाळा (${udise})`;
        } else {
          // School does NOT exist on cloud (it was deleted by admin or never registered)!
          // Cleanse any residual stale local keys on this device so registration proceeds cleanly!
          localStorage.removeItem(this.getSchoolStorageKey(udise));
          localStorage.removeItem(this.getSchoolBackupKey(udise));
          localStorage.removeItem(this.AUTH_STORAGE_PREFIX + udise);
          localStorage.removeItem(this.LICENSE_STORAGE_PREFIX + udise);
          localStorage.removeItem('MDM_SAFE_BACKUP_' + udise);
          const list = this.getRegisteredSchools().filter(s => s.udise !== udise);
          localStorage.setItem(this.REGISTERED_SCHOOLS_KEY, JSON.stringify(list));
        }
      } catch (chkErr) {
        console.warn("Cloud duplicate check notice:", chkErr);
      }
    }

    if (isCloudRegistered) {
      if (alertBox) {
        alertBox.className = 'alert alert-danger py-2 px-3 mb-3 small';
        alertBox.innerHTML = `⚠️ <strong>UDISE ${udise}</strong> ('${cloudSchoolName}') आधीच ऑनलाईन नोंदणीकृत आहे!<br>एका UDISE साठी दुबार नोंदणी करता येत नाही. कृपया 'शाळा लॉगिन' टॅबवरून पासवर्ड टाकून लॉगिन करा.`;
        alertBox.classList.remove('d-none');
      }
      setTimeout(() => {
        this.switchPortalTab('login');
        const uInp = document.getElementById('schoolUdiseInput');
        const pInp = document.getElementById('schoolPasswordInput');
        if (uInp) uInp.value = udise;
        if (pInp) pInp.focus();
      }, 2000);
      return false;
    }

    // Step B: Check Local Registered Schools list (for offline mode or when cloud check didn't reject)
    const localList = this.getRegisteredSchools();
    const existingLocal = localList.find(s => s.udise === udise) || this.getSchoolAuth(udise);
    if (existingLocal) {
      const existName = (typeof existingLocal === 'object' && existingLocal.schoolName) ? existingLocal.schoolName : (name || `शाळा (${udise})`);
      if (alertBox) {
        alertBox.className = 'alert alert-danger py-2 px-3 mb-3 small';
        alertBox.innerHTML = `⚠️ <strong>UDISE ${udise}</strong> ('${existName}') ची आधीच नोंदणी झालेली आहे!<br>एका UDISE साठी दुबार नोंदणी करता येत नाही. कृपया 'शाळा लॉगिन' टॅबवरून पासवर्ड टाकून लॉगिन करा.`;
        alertBox.classList.remove('d-none');
      }
      setTimeout(() => {
        this.switchPortalTab('login');
        const uInp = document.getElementById('schoolUdiseInput');
        const pInp = document.getElementById('schoolPasswordInput');
        if (uInp) uInp.value = udise;
        if (pInp) pInp.focus();
      }, 2000);
      return false;
    }

    if (!name) {
      if (alertBox) {
        alertBox.className = 'alert alert-danger py-2 px-3 mb-3 small';
        alertBox.textContent = '❌ कृपया शाळेचे पूर्ण नाव प्रविष्ट करा.';
        alertBox.classList.remove('d-none');
      }
      if (nameInp) nameInp.focus();
      return false;
    }

    if (!pwd || pwd.length < 4) {
      if (alertBox) {
        alertBox.className = 'alert alert-danger py-2 px-3 mb-3 small';
        alertBox.textContent = '❌ पासवर्ड किमान 4 अक्षरे किंवा अंकांचा असावा.';
        alertBox.classList.remove('d-none');
      }
      if (pwdInp) pwdInp.focus();
      return false;
    }

    if (pwd !== confPwd) {
      if (alertBox) {
        alertBox.className = 'alert alert-danger py-2 px-3 mb-3 small';
        alertBox.textContent = '❌ दोन्ही पासवर्ड जुळत नाहीत! कृपया पुन्हा तपासा.';
        alertBox.classList.remove('d-none');
      }
      if (confPwdInp) confPwdInp.focus();
      return false;
    }

    // Save Auth
    const authData = {
      udise,
      passwordHash: this.sha256(pwd),
      schoolLevel,
      schoolName: name,
      centre,
      taluka,
      district,
      pat,
      registeredAt: Date.now()
    };
    this.saveSchoolAuth(udise, authData);

    // Initialize 30-day Free Trial
    const trialData = {
      udise,
      status: 'trial',
      plan: 'trial30',
      registeredAt: Date.now(),
      expiryDate: Date.now() + (30 * 24 * 60 * 60 * 1000)
    };
    this.saveSchoolLicense(udise, trialData);

    // Initialize Default School Data
    const newSchoolData = this.createDefaultSchoolData(udise, name);
    newSchoolData.settings.centre = centre;
    newSchoolData.settings.taluka = taluka;
    newSchoolData.settings.district = district;
    newSchoolData.settings.pat = pat;
    newSchoolData.settings.patPrimary = pat;
    newSchoolData.settings.schoolLevel = schoolLevel;
    localStorage.setItem(this.getSchoolStorageKey(udise), JSON.stringify(newSchoolData));

    // Register school in device list
    this.registerSchool({
      udise,
      schoolName: name,
      centre,
      taluka,
      district,
      pat,
      schoolLevel
    });

    // Set Active
    localStorage.setItem(this.ACTIVE_UDISE_STORAGE_KEY, udise);
    this.loadState(udise);
    this.applySchoolLevelMode(schoolLevel);

    // Clear inputs
    if (pwdInp) pwdInp.value = '';
    if (confPwdInp) confPwdInp.value = '';

    this.showToast(`🎉 शाळा '${name}' ची नोंदणी यशस्वी झाली!`, 'success');
    this.checkAccessControl();
    this.refreshAllViews();
    this.renderCurrentTab();

    // Push new registration to Cloud if configured
    if (typeof cloudSync !== 'undefined' && cloudSync.getEffectiveFirebaseUrl()) {
      cloudSync.onSchoolSwitched(udise);
      if (cloudSync.clearTombstone) cloudSync.clearTombstone(udise);
      cloudSync.pushSchoolToRegistry(udise, authData);
      cloudSync.pushAuthToCloud(udise, authData);
      cloudSync.pushToCloud(true, udise);
    }
    return true;
  },

  /**
   * Main Access Control Checker
   */
  checkAccessControl() {
    const loginScreen = document.getElementById('schoolLoginScreen');
    const lockScreen = document.getElementById('trialExpiredScreen');
    const appWrapper = document.getElementById('app');

    const activeUdise = localStorage.getItem(this.ACTIVE_UDISE_STORAGE_KEY);
    const isAdmin = (sessionStorage.getItem('MDM_ADMIN_LOGGED_IN') === 'true') || 
                    (this.isAdminLoggedIn === true) || 
                    (activeUdise === '9226979531');

    this.updateAdminVisibility();

    // 1. Not Logged In
    if (!activeUdise || activeUdise.trim().length !== 11) {
      if (!isAdmin) {
        if (loginScreen) loginScreen.style.display = 'flex';
        if (lockScreen) lockScreen.style.display = 'none';
        if (appWrapper) appWrapper.style.display = 'none';
        this.renderRegisteredSchoolsList();
        const uInp = document.getElementById('schoolUdiseInput');
        if (uInp) setTimeout(() => uInp.focus(), 200);
        return false;
      }
    }

    // 2. Valid Session! Always show main app
    if (loginScreen) loginScreen.style.display = 'none';
    if (lockScreen) lockScreen.style.display = 'none';
    if (appWrapper) appWrapper.style.display = 'flex';
    this.updateAdminVisibility();

    const hUdise = document.getElementById('headerUdiseCode');
    if (hUdise) hUdise.textContent = activeUdise;

    const waLockBtn = document.getElementById('whatsappLockBtn');
    if (waLockBtn) {
      waLockBtn.href = this.generateRenewalWhatsAppLink(activeUdise);
    }

    this.applySchoolLevelMode(this.data && this.data.settings && this.data.settings.schoolLevel);
    this.updateHeaderMeta();
    this.updateDailyEntryViewOnlyBanner();
    return true;
  },

  /**
   * Update Header License Badge (No-op - badges removed)
   */
  updateHeaderLicenseBadge(licCheck = null) {},

  updateDailyEntryPaywallState() {},
  openLicenseRenewalModal() {},
  closeLicenseRenewalModal() {},
  submitRenewalActivationKey() {},

  /**
   * Show trial information popup (No-op)
   */
  showTrialInfo() {},

  /**
   * Prompt Master Admin PIN to open Admin Panel
   */
  promptMasterAdmin() {
    const entered = prompt('👑 मास्टर ॲडमिन (GVP Apps) गुप्त पासवर्ड प्रविष्ट करा:');
    if (!entered) return;
    const clean = String(entered).trim();
    if (clean === 'Praveer@2503' || clean === '9226' || clean === '9226979531' || clean === 'Ican@123' || clean === 'Pashte@2026') {
      this.openMasterAdminModal();
    } else {
      alert('❌ चुकीचा पासवर्ड!');
    }
  },

  openMasterAdminModal() {
    sessionStorage.setItem('MDM_ADMIN_LOGGED_IN', 'true');
    this.isAdminLoggedIn = true;
    this.updateAdminVisibility();
    const modal = document.getElementById('masterAdminModal');
    if (!modal) return;
    const inp = document.getElementById('adminTargetUdise');
    if (inp) inp.value = this.getActiveUdise() || '';
    const resBox = document.getElementById('adminKeyResultBox');
    if (resBox) resBox.classList.add('d-none');
    const fbInp = document.getElementById('adminFirebaseUrlInput');
    if (fbInp) {
      fbInp.value = (typeof cloudSync !== 'undefined' && cloudSync.getEffectiveFirebaseUrl) 
        ? cloudSync.getEffectiveFirebaseUrl() 
        : 'https://gvp-pm-poshan-f390e-default-rtdb.firebaseio.com';
    }
    this.switchAdminTab('schools');
    modal.style.display = 'flex';
  },

  closeMasterAdminModal() {
    const modal = document.getElementById('masterAdminModal');
    if (modal) modal.style.display = 'none';
  },

  switchAdminTab(tab) {
    const btnGen = document.getElementById('adminTabBtnGen');
    const btnSchools = document.getElementById('adminTabBtnSchools');
    const btnCloud = document.getElementById('adminTabBtnCloud');
    const btnBackup = document.getElementById('adminTabBtnBackup');
    const viewGen = document.getElementById('adminViewGenerator');
    const viewSchools = document.getElementById('adminViewSchools');
    const viewCloud = document.getElementById('adminViewCloud');
    const viewBackup = document.getElementById('adminViewBackup');

    if (btnGen) btnGen.classList.toggle('active', tab === 'generator');
    if (btnSchools) btnSchools.classList.toggle('active', tab === 'schools');
    if (btnCloud) btnCloud.classList.toggle('active', tab === 'cloud');
    if (btnBackup) btnBackup.classList.toggle('active', tab === 'backup');

    if (viewGen) viewGen.style.display = (tab === 'generator') ? 'block' : 'none';
    if (viewSchools) viewSchools.style.display = (tab === 'schools') ? 'block' : 'none';
    if (viewCloud) viewCloud.style.display = (tab === 'cloud') ? 'block' : 'none';
    if (viewBackup) viewBackup.style.display = (tab === 'backup') ? 'block' : 'none';

    if (tab === 'schools') {
      this.renderAdminSchoolsList();
    } else if (tab === 'generator') {
      const uInp = document.getElementById('adminTargetUdise');
      const curU = (uInp && uInp.value.trim()) ? uInp.value.trim() : (this.getActiveUdise() || '');
      if (uInp && !uInp.value) uInp.value = curU;
      const modeSel = document.getElementById('adminAccessModeSelect');
      if (modeSel && curU) {
        modeSel.value = this.getSchoolAccessMode(curU);
      }
    } else if (tab === 'cloud') {
      const fbInp = document.getElementById('adminFirebaseUrlInput');
      if (fbInp) {
        fbInp.value = (typeof cloudSync !== 'undefined' && cloudSync.getEffectiveFirebaseUrl) 
          ? cloudSync.getEffectiveFirebaseUrl() 
          : 'https://gvp-pm-poshan-f390e-default-rtdb.firebaseio.com';
      }
    } else if (tab === 'backup') {
      this.populateAdminBackupSchoolSelect();
    }
  },

  async populateAdminBackupSchoolSelect() {
    const sel = document.getElementById('adminBackupSchoolSelect');
    if (!sel) return;
    const schools = await this.getAllSchoolsRegistry();
    const curVal = sel.value;
    sel.innerHTML = '<option value="">-- शाळा निवडा --</option>' +
      schools.map(s => `<option value="${s.udise}">${s.udise} - ${s.schoolName || 'शाळा'}</option>`).join('');
    if (curVal) sel.value = curVal;
  },

  /**
   * Two-way background synchronization of School Registry between Local & Cloud
   * Guarantees 100% matching school list across Localhost, GitHub Pages & Mobile devices
   */
  async syncCloudSchoolRegistry() {
    if (typeof cloudSync === 'undefined' || !cloudSync.getEffectiveFirebaseUrl()) return;
    try {
      await this.getAllSchoolsRegistry(true);
    } catch(e) {
      console.warn("Background cloud school registry sync notice:", e);
    }
  },

  async getAllSchoolsRegistry(forceCloud = false) {
    // 0. Synchronize Tombstones (Deleted schools that must NEVER resurrect)
    if (typeof cloudSync !== 'undefined' && cloudSync.pullTombstones) {
      try {
        const remoteTombstones = await cloudSync.pullTombstones();
        if (remoteTombstones && typeof remoteTombstones === 'object') {
          // Authoritative sync: Remote tombstones from Firebase are merged with local tombstones.
          // BUT: Never allow default school (27240304501) to be tombstoned!
          const existingLocal = this.getLocalTombstones() || {};
          const mergedTombstones = Object.assign({}, existingLocal);
          Object.keys(remoteTombstones).forEach(k => {
            const u = k.replace(/^mdm_/, '').trim();
            if (/^\d{11}$/.test(u) && u !== '27240304501') {
              mergedTombstones[u] = remoteTombstones[k];
            }
          });
          localStorage.setItem(this.TOMBSTONES_STORAGE_KEY, JSON.stringify(mergedTombstones));
        }
      } catch(e) {}
    }
    const tombstones = this.getLocalTombstones();

    // 1. Gather all schools from local registry
    const map = {};
    const baseList = this.getRegisteredSchools();
    baseList.forEach(s => {
      if (s && s.udise && /^\d{11}$/.test(String(s.udise).trim())) {
        const u = String(s.udise).trim();
        if (!tombstones[u]) {
          map[u] = Object.assign({}, s);
        }
      }
    });

    // 2. Scan localStorage for any school data, auth, or license keys
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k) continue;

        let u = null;
        if (k.startsWith(this.AUTH_STORAGE_PREFIX)) {
          u = k.replace(this.AUTH_STORAGE_PREFIX, '').trim();
        } else if (k.startsWith('MDM_SCHOOL_DATA_')) {
          u = k.replace('MDM_SCHOOL_DATA_', '').trim();
        } else if (k.startsWith(this.LICENSE_STORAGE_PREFIX)) {
          u = k.replace(this.LICENSE_STORAGE_PREFIX, '').trim();
        }

        if (u && /^\d{11}$/.test(u)) {
          // If school is tombstoned, purge lingering keys and NEVER resurrect
          if (tombstones[u] && u !== '27240304501') {
            localStorage.removeItem(`MDM_SCHOOL_DATA_${u}`);
            localStorage.removeItem(`MDM_SCHOOL_BACKUP_${u}`);
            localStorage.removeItem(this.AUTH_STORAGE_PREFIX + u);
            localStorage.removeItem(this.LICENSE_STORAGE_PREFIX + u);
            localStorage.removeItem(`MDM_SAFE_BACKUP_${u}`);
            localStorage.removeItem(`MDM_PERMANENT_BACKUP_${u}`);
            continue;
          }
          if (!map[u]) {
            map[u] = { udise: u, schoolName: `शाळा (${u})` };
          }
          const auth = this.getSchoolAuth(u);
          if (auth) {
            if (auth.schoolName && map[u].schoolName.includes('(')) map[u].schoolName = auth.schoolName;
            if (auth.centre) map[u].centre = auth.centre;
            if (auth.taluka) map[u].taluka = auth.taluka;
            if (auth.district) map[u].district = auth.district;
            if (auth.pat) map[u].pat = auth.pat;
            if (auth.schoolLevel) map[u].schoolLevel = auth.schoolLevel;
          }
          try {
            const rawData = localStorage.getItem(`MDM_SCHOOL_DATA_${u}`);
            if (rawData) {
              const d = JSON.parse(rawData);
              if (d && d.settings) {
                if (d.settings.schoolName) map[u].schoolName = d.settings.schoolName;
                if (d.settings.centre) map[u].centre = d.settings.centre;
                if (d.settings.taluka) map[u].taluka = d.settings.taluka;
                if (d.settings.district) map[u].district = d.settings.district;
                if (d.settings.pat) map[u].pat = d.settings.pat;
                if (d.settings.patPrimary) map[u].patPrimary = d.settings.patPrimary;
                if (d.settings.patUpper) map[u].patUpper = d.settings.patUpper;
                if (d.settings.schoolLevel) map[u].schoolLevel = d.settings.schoolLevel;
              }
            }
          } catch(e) {}
        }
      }
    } catch (e) {
      console.warn("Error scanning local schools:", e);
    }

    // 3. Fetch from Google Firebase Central Lightweight Registry (/mdm_registry.json)
    if (typeof cloudSync !== 'undefined' && cloudSync.getEffectiveFirebaseUrl()) {
      const cleanBaseUrl = cloudSync.getEffectiveFirebaseUrl();
      if (cleanBaseUrl) {
        // A. Fetch lightweight registry (very fast!)
        try {
          const regRes = await cloudSync.fetchWithTimeout(`${cleanBaseUrl}/mdm_registry.json?t=${Date.now()}`, { cache: 'no-store' }, 6000);
          if (regRes.ok) {
            const regData = await regRes.json();
            if (regData && typeof regData === 'object') {
              Object.keys(regData).forEach(k => {
                if (!k) return;
                const u = k.replace(/^mdm_/, '').trim();
                if (!/^\d{11}$/.test(u) || tombstones[u]) return;
                const item = regData[k] || {};
                if (!map[u]) {
                  map[u] = { udise: u };
                }
                map[u].schoolName = item.schoolName || map[u].schoolName || `शाळा (${u})`;
                map[u].centre = item.centre || map[u].centre || 'खांडस';
                map[u].taluka = item.taluka || map[u].taluka || 'कर्जत';
                map[u].district = item.district || map[u].district || 'रायगड';
                map[u].pat = item.pat || map[u].pat || 9;
                map[u].patPrimary = item.patPrimary || map[u].patPrimary || 9;
                map[u].patUpper = item.patUpper || map[u].patUpper || 15;
                map[u].schoolLevel = item.schoolLevel || map[u].schoolLevel || 'both';
                map[u].lastActive = item.lastActive || map[u].lastActive || new Date().toISOString();
                if (item.accessMode) {
                  // Priority Guard: Never let stale remote registry overwrite active grant from Portal or Admin map
                  let isOverriddenByAdmin = false;
                  try {
                    const urlParams = new URLSearchParams(window.location.search);
                    if (urlParams.get('viewOnly') === '0' && u === this.getActiveUdise()) isOverriddenByAdmin = true;
                  } catch(e) {}
                  try {
                    const rawM = localStorage.getItem('ezyschool_app_access_master');
                    if (rawM) {
                      const m = JSON.parse(rawM);
                      if (m && m[u] && m[u]['pm-poshan'] === 1) isOverriddenByAdmin = true;
                    }
                  } catch(e) {}

                  if (!isOverriddenByAdmin) {
                    map[u].accessMode = item.accessMode;
                    try { localStorage.setItem(this.ACCESS_MODE_STORAGE_PREFIX + u, item.accessMode); } catch(e) {}
                  } else {
                    map[u].accessMode = 'full';
                    try { localStorage.setItem(this.ACCESS_MODE_STORAGE_PREFIX + u, 'full'); } catch(e) {}
                  }
                } else if (!map[u].accessMode) {
                  map[u].accessMode = this.getSchoolAccessMode(u);
                }
              });
            }
          }
        } catch (regErr) {
          console.warn("Could not fetch remote registry:", regErr);
        }

        // B. Also scan shallow /mdm_schools.json?shallow=true to catch legacy schools not yet in registry
        try {
          const shallowRes = await cloudSync.fetchWithTimeout(`${cleanBaseUrl}/mdm_schools.json?shallow=true&t=${Date.now()}`, { cache: 'no-store' }, 5000);
          if (shallowRes.ok) {
            const shallowKeys = await shallowRes.json();
            if (shallowKeys && typeof shallowKeys === 'object') {
              const missingUdises = Object.keys(shallowKeys)
                .map(k => k.replace(/^mdm_/, '').trim())
                .filter(u => /^\d{11}$/.test(u) && !tombstones[u] && (!map[u] || !map[u].schoolName || map[u].schoolName.includes('(')));

              await Promise.allSettled(missingUdises.slice(0, 15).map(async (u) => {
                try {
                  const sRes = await cloudSync.fetchWithTimeout(`${cleanBaseUrl}/mdm_schools/mdm_${u}/appData/settings.json`, {}, 4000);
                  if (sRes.ok) {
                    const sett = await sRes.json();
                    if (sett) {
                      if (!map[u]) map[u] = { udise: u };
                      map[u].schoolName = sett.schoolName || map[u].schoolName || `शाळा (${u})`;
                      map[u].centre = sett.centre || map[u].centre || 'खांडस';
                      map[u].taluka = sett.taluka || map[u].taluka || 'कर्जत';
                      map[u].district = sett.district || map[u].district || 'रायगड';
                      map[u].pat = sett.pat || map[u].pat || 9;
                      map[u].schoolLevel = sett.schoolLevel || map[u].schoolLevel || 'both';
                      // Push to central registry only if not tombstoned
                      if (!tombstones[u]) {
                        cloudSync.pushSchoolToRegistry(u, map[u]);
                      }
                    }
                  }
                } catch(e) {}
              }));
            }
          }
        } catch(shErr) {}
      }
    }

    const schoolsArray = Object.values(map).filter(s => s && s.udise && !tombstones[s.udise]);
    // Sort so Mengalwadi or active school or alphabetically
    schoolsArray.sort((a, b) => (a.udise === '27240304501' ? -1 : (b.udise === '27240304501' ? 1 : a.udise.localeCompare(b.udise))));

    // Persist full unified registry to localStorage so Local & GitHub always match
    try {
      localStorage.setItem(this.REGISTERED_SCHOOLS_KEY, JSON.stringify(schoolsArray));
    } catch(e) {}

    return schoolsArray;
  },

  /**
   * Option 1: Export Combined JSON Backup of All Registered Schools
   * File format: ALL_SCHOOLS_YYYY-MM-DD.json
   */
  async exportAllSchoolsJsonBackup() {
    this.showToast('⏳ सर्व शाळांचा डेटा संकलित करत आहे...', 'info');
    const schools = await this.getAllSchoolsRegistry(true);
    const cleanBaseUrl = (typeof cloudSync !== 'undefined' && cloudSync.getEffectiveFirebaseUrl()) 
      ? cloudSync.getEffectiveFirebaseUrl() : '';

    const schoolBackups = [];

    for (const sch of schools) {
      const u = sch.udise;
      let sData = null;

      // 1. Try local storage
      const localRaw = localStorage.getItem(this.getSchoolStorageKey(u));
      if (localRaw) {
        try { sData = JSON.parse(localRaw); } catch(e) {}
      }

      // 2. If empty or missing, fetch from cloud
      if ((!sData || !sData.records || Object.keys(sData.records).length === 0) && cleanBaseUrl) {
        try {
          const res = await cloudSync.fetchWithTimeout(`${cleanBaseUrl}/mdm_schools/mdm_${u}.json`, {}, 8000);
          if (res.ok) {
            const remoteObj = await res.json();
            if (remoteObj && remoteObj.appData) {
              sData = remoteObj.appData;
            }
          }
        } catch(e) {}
      }

      const auth = this.getSchoolAuth(u) || {};
      const license = this.getSchoolLicense(u) || {};

      schoolBackups.push({
        udise: u,
        schoolName: sch.schoolName,
        centre: sch.centre,
        taluka: sch.taluka,
        district: sch.district,
        schoolLevel: sch.schoolLevel || auth.schoolLevel || 'both',
        pat: sch.pat || 9,
        patPrimary: sch.patPrimary || 9,
        patUpper: sch.patUpper || 15,
        auth: {
          schoolLevel: auth.schoolLevel || sch.schoolLevel || 'both',
          registeredAt: auth.registeredAt || null
        },
        license: {
          status: license.status || 'active',
          plan: license.plan || 'trial30',
          expiryDate: license.expiryDate || null
        },
        appData: sData || this.createDefaultSchoolData(u, sch.schoolName)
      });
    }

    const today = new Date().toISOString().substring(0, 10);
    const combinedPayload = {
      backupType: "ALL_SCHOOLS_COMBINED",
      generatedAt: new Date().toISOString(),
      exportDate: today,
      totalSchools: schoolBackups.length,
      schools: schoolBackups
    };

    const jsonStr = JSON.stringify(combinedPayload, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ALL_SCHOOLS_${today}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    this.showToast(`✅ सर्व (${schoolBackups.length}) शाळांचा एकत्रित JSON बॅकअप डाऊनलोड झाला: ALL_SCHOOLS_${today}.json`, 'success');
  },

  /**
   * Option 2: Export JSON Backup of Selected School
   * File format: <UDISE>_YYYY-MM-DD.json
   */
  async exportSelectedSchoolJsonBackup(targetUdise = null) {
    let udise = targetUdise;
    if (!udise) {
      const sel = document.getElementById('adminBackupSchoolSelect');
      udise = sel ? sel.value : '';
    }
    udise = String(udise || '').trim();
    if (!/^\d{11}$/.test(udise)) {
      alert('❌ कृपया बॅकअपसाठी वैध 11-अंकी UDISE असलेली शाळा निवडा.');
      return;
    }

    this.showToast(`⏳ शाळा (${udise}) चा डेटा क्लाऊडवरून संकलित करत आहे...`, 'info');
    let sData = null;

    // 0. Auto-pull latest records from Google Firebase first
    if (typeof cloudSync !== 'undefined' && cloudSync.getEffectiveFirebaseUrl()) {
      try {
        await cloudSync.pullFromCloud(true, udise);
      } catch(e) {}
    }

    // 1. Try local storage
    const localRaw = localStorage.getItem(this.getSchoolStorageKey(udise));
    if (localRaw) {
      try { sData = JSON.parse(localRaw); } catch(e) {}
    }

    // 2. If empty or missing, fetch from cloud
    const cleanBaseUrl = (typeof cloudSync !== 'undefined' && cloudSync.getEffectiveFirebaseUrl()) 
      ? cloudSync.getEffectiveFirebaseUrl() : '';
    if ((!sData || !sData.records || Object.keys(sData.records).length === 0) && cleanBaseUrl) {
      try {
        const res = await cloudSync.fetchWithTimeout(`${cleanBaseUrl}/mdm_schools/mdm_${udise}.json`, {}, 8000);
        if (res.ok) {
          const remoteObj = await res.json();
          if (remoteObj && remoteObj.appData) {
            sData = remoteObj.appData;
          }
        }
      } catch(e) {}
    }

    if (!sData) {
      const list = this.getRegisteredSchools();
      const sch = list.find(s => s.udise === udise);
      sData = this.createDefaultSchoolData(udise, sch ? sch.schoolName : '');
    }

    if (udise === this.getActiveUdise()) {
      if (typeof this.autoSaveSchoolSettings === 'function') {
        this.autoSaveSchoolSettings();
      }
      sData = Object.assign({}, sData, {
        settings: this.data.settings,
        initialStock: this.data.initialStock,
        initialStockUpper: this.data.initialStockUpper || {},
        menus: this.data.menus,
        ingredients: this.data.ingredients,
        stockReceipts: this.data.stockReceipts,
        stockReceiptsUpper: this.data.stockReceiptsUpper || [],
        damagedStock: this.data.damagedStock,
        damagedStockUpper: this.data.damagedStockUpper || [],
        stockTransfers: this.data.stockTransfers || [],
        records: this.data.records,
        recordsUpper: this.data.recordsUpper || {},
        tasteRecords: this.data.tasteRecords,
        tasteRecordsUpper: this.data.tasteRecordsUpper || {},
        customDemands: this.data.customDemands,
        customDemandsUpper: this.data.customDemandsUpper || {}
      });
    }

    const today = new Date().toISOString().substring(0, 10);
    const payload = {
      backupVersion: "2.0",
      backupType: "MDM_SCHOOL_FULL_BACKUP",
      exportedAt: new Date().toISOString(),
      exportDate: today,
      schoolUdise: udise,
      schoolName: (sData.settings && sData.settings.schoolName) || '',
      settings: sData.settings || {},
      initialStock: sData.initialStock || {},
      initialStockUpper: sData.initialStockUpper || {},
      menus: sData.menus || [],
      ingredients: sData.ingredients || {},
      stockReceipts: sData.stockReceipts || [],
      stockReceiptsUpper: sData.stockReceiptsUpper || [],
      damagedStock: sData.damagedStock || [],
      damagedStockUpper: sData.damagedStockUpper || [],
      stockTransfers: sData.stockTransfers || [],
      records: sData.records || {},
      recordsUpper: sData.recordsUpper || {},
      tasteRecords: sData.tasteRecords || {},
      tasteRecordsUpper: sData.tasteRecordsUpper || {},
      customDemands: sData.customDemands || {},
      customDemandsUpper: sData.customDemandsUpper || {}
    };

    const jsonStr = JSON.stringify(payload, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${udise}_${today}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    this.showToast(`✅ शाळा (${udise}) चा JSON बॅकअप डाऊनलोड झाला: ${udise}_${today}.json`, 'success');
  },

  async renderAdminSchoolsList(forceRefresh = false) {
    const tbody = document.getElementById('adminSchoolsTableBody');
    const countBadge = document.getElementById('adminSchoolsCount');
    const statTotal = document.getElementById('adminStatTotal');
    const statActive = document.getElementById('adminStatActive');
    const statTrial = document.getElementById('adminStatTrial');
    const statExpired = document.getElementById('adminStatExpired');

    if (tbody && (!tbody.children || !tbody.children.length || forceRefresh)) {
      tbody.innerHTML = '<tr><td colspan="7" class="text-center text-muted py-4">🔄 सर्व शाळांचा डेटा लोड होत आहे...</td></tr>';
    }

    const schools = await this.getAllSchoolsRegistry(forceRefresh);

    let countTotal = schools.length;
    let countActive = 0;
    let countTrial = 0;
    let countExpired = 0;

    const rowsHtml = schools.map(s => {
      const udise = s.udise;
      const sName = s.schoolName || `शाळा (${udise})`;
      const lic = this.isLicenseValid(udise);
      const auth = this.getSchoolAuth(udise) || {};
      const sLevel = auth.schoolLevel || s.schoolLevel || 'both';

      let levelBadge = '';
      if (sLevel === 'primary') {
        levelBadge = '<span class="badge" style="background: #16a34a; color: #fff;">🎒 १ ते ५</span>';
      } else if (sLevel === 'upper') {
        levelBadge = '<span class="badge" style="background: #2563eb; color: #fff;">🎓 ६ ते ८</span>';
      } else {
        levelBadge = '<span class="badge" style="background: #7c3aed; color: #fff;">📚 १ ते ८</span>';
      }

      const accessMode = s.accessMode || this.getSchoolAccessMode(udise);
      const isViewOnly = (accessMode === 'view_only');

      let accessBadge = '';
      if (isViewOnly) {
        countTrial++;
        accessBadge = `
          <button type="button" class="btn btn-sm fw-bold" style="background: #fff7ed; color: #c2410c; border: 1.5px solid #fb923c; font-size: 0.76rem; padding: 3px 8px; border-radius: 6px; cursor: pointer; display: inline-flex; align-items: center; gap: 3px;" onclick="app.adminToggleSchoolAccess('${udise}', 'full')" title="क्लिक करा: डेटा नोंद सुरू (Full Access) करा">
            <span>🔒</span> <span>फक्त पाहणी</span>
          </button>
        `;
      } else {
        countActive++;
        accessBadge = `
          <button type="button" class="btn btn-sm fw-bold" style="background: #f0fdf4; color: #15803d; border: 1.5px solid #86efac; font-size: 0.76rem; padding: 3px 8px; border-radius: 6px; cursor: pointer; display: inline-flex; align-items: center; gap: 3px;" onclick="app.adminToggleSchoolAccess('${udise}', 'view_only')" title="क्लिक करा: डेटा नोंद थांबवा (फक्त पाहणी मोड)">
            <span>🟢</span> <span>नोंद सुरू</span>
          </button>
        `;
      }

      const patStr = sLevel === 'both'
        ? `🎒${s.patPrimary || s.pat || 9} / 🎓${s.patUpper || 15}`
        : `${s.pat || 9}`;

      const centreStr = `${s.centre || 'खांडस'}${s.taluka ? ', ' + s.taluka : ''}`;

      return `
        <tr data-udise="${udise}" style="border-bottom: 1px solid #e2e8f0;">
          <td style="padding: 8px;"><strong style="font-family: monospace; color: #1e3a8a;">${udise}</strong></td>
          <td style="padding: 8px;"><strong class="text-dark">${sName}</strong></td>
          <td style="padding: 8px; text-align: center;">${levelBadge}</td>
          <td style="padding: 8px; font-size: 0.82rem; color: #475569;">${centreStr}</td>
          <td style="padding: 8px; text-align: center; font-weight: 700; color: #0f172a;">${patStr}</td>
          <td style="padding: 8px; text-align: center;" class="admin-lic-status">${accessBadge}</td>
          <td style="padding: 8px; text-align: center;">
            <div style="display: flex; gap: 4px; justify-content: center; flex-wrap: wrap;">
              <button type="button" class="btn btn-sm btn-primary" style="padding: 3px 8px; font-size: 0.75rem; font-weight: 700;" onclick="app.adminOpenSchool('${udise}')" title="या शाळेचा संपूर्ण डेटा उघडा">
                📂 उघडा
              </button>
              <button type="button" class="btn btn-sm btn-outline-success" style="padding: 3px 7px; font-size: 0.75rem; font-weight: 700;" onclick="app.exportSelectedSchoolJsonBackup('${udise}')" title="या शाळेचा स्वतंत्र JSON बॅकअप डाऊनलोड करा">
                📥 बॅकअप
              </button>
              <button type="button" class="btn btn-sm btn-outline-info" style="padding: 3px 7px; font-size: 0.75rem; font-weight: 700; color: #0369a1; border-color: #0284c7;" onclick="app.adminChangeSchoolPassword('${udise}')" title="शाळेचा पासवर्ड बदला">
                ✏️ पासवर्ड
              </button>
              <button type="button" class="btn btn-sm btn-outline-danger" style="padding: 3px 7px; font-size: 0.75rem; font-weight: 700;" onclick="app.adminDeleteSchool('${udise}')" title="शाळा कायमची हटवा">
                🗑️
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    if (tbody) {
      if (schools.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center text-muted py-4">कोणतीही शाळा आढळली नाही.</td></tr>';
      } else {
        tbody.innerHTML = rowsHtml;
      }
    }

    if (countBadge) countBadge.textContent = `${countTotal} शाळा`;
    if (statTotal) statTotal.textContent = countTotal;
    if (statActive) statActive.textContent = countActive;
    if (statTrial) statTrial.textContent = countTrial;
    if (statExpired) statExpired.textContent = countExpired;

    // Keep Backup School Select in sync
    this.populateAdminBackupSchoolSelect();

    // Apply active filter if user was typing in search box
    const searchInp = document.getElementById('adminSchoolSearchInput');
    if (searchInp && searchInp.value.trim()) {
      this.filterAdminSchools(searchInp.value.trim());
    }
  },

  filterAdminSchools(query) {
    const q = (query || '').toLowerCase().trim();
    const rows = document.querySelectorAll('#adminSchoolsTableBody tr');
    rows.forEach(r => {
      const text = (r.textContent || '').toLowerCase();
      r.style.display = (!q || text.includes(q)) ? '' : 'none';
    });
  },

  /**
   * Safe Return to Master Admin Panel from any school view
   */
  returnToAdminPanel() {
    sessionStorage.setItem('MDM_ADMIN_LOGGED_IN', 'true');
    this.isAdminLoggedIn = true;
    this.openMasterAdminModal();
    this.updateAdminVisibility();
    this.showToast('👑 मास्टर ॲडमिन पॅनेलवर सुरक्षित परत आलात.', 'info');
  },

  async adminOpenSchool(udise) {
    if (!/^\d{11}$/.test(udise)) return;
    sessionStorage.setItem('MDM_ADMIN_LOGGED_IN', 'true');
    this.isAdminLoggedIn = true;
    localStorage.setItem(this.ACTIVE_UDISE_STORAGE_KEY, udise);

    try {
      history.pushState({ mdmAdminViewing: udise }, '', window.location.pathname);
    } catch(e) {}

    this.showToast(`🔄 शाळा (${udise}) चा डेटा थेट उघडत आहे...`, 'info');

    // 1. Load clean local state for this school FIRST so memory is immediately switched
    this.loadState(udise);
    if (!this.data.settings) this.data.settings = {};
    this.data.settings.udise = udise;

    const auth = this.getSchoolAuth(udise);
    if (auth && auth.schoolLevel) {
      this.data.settings.schoolLevel = auth.schoolLevel;
    }
    this.applySchoolLevelMode(this.data.settings.schoolLevel);

    // 2. Switch cloud sync target to the new school and pull latest updates from Firebase
    if (typeof cloudSync !== 'undefined' && cloudSync.getEffectiveFirebaseUrl()) {
      if (cloudSync.onSchoolSwitched) cloudSync.onSchoolSwitched(udise);
      try {
        await cloudSync.pullFromCloud(true, udise);
      } catch (e) {
        console.warn("Cloud pull on adminOpenSchool notice:", e);
      }
    }

    // 3. Close Admin modal & refresh UI immediately
    this.closeMasterAdminModal();
    this.updateAdminVisibility();
    this.updateHeaderMeta();
    if (typeof this.renderSettingsView === 'function') {
      this.renderSettingsView();
    }
    this.checkAccessControl();
    this.refreshAllViews();
    this.renderCurrentTab();

    this.showToast(`📂 शाळा '${this.data.settings.schoolName}' (UDISE: ${udise}) चा संपूर्ण डेटा थेट उघडला गेला!`, 'success');
  },

  /**
   * Admin 1-Click Access Toggle in School List Table
   */
  async adminToggleSchoolAccess(udise, targetMode) {
    if (!udise || !/^\d{11}$/.test(udise)) return;
    const mode = (targetMode === 'view_only') ? 'view_only' : 'full';
    await this.setSchoolAccessMode(udise, mode);

    const modeName = (mode === 'view_only') ? '🔒 फक्त पाहणी मोड (Data Entry बंद)' : '🟢 पूर्ण नोंद सुरू (Full Access)';
    this.showToast(`शाळा (${udise}) चा प्रवेश बदलला: ${modeName}`, 'success');

    // Re-render table & stats
    this.renderAdminSchoolsList(true);
  },

  /**
   * Save Access Mode from Tab 2 Controller
   */
  async adminSaveSelectedSchoolAccess() {
    const targetInp = document.getElementById('adminTargetUdise');
    const modeSel = document.getElementById('adminAccessModeSelect');
    const statusTxt = document.getElementById('adminAccessModeStatusText');
    const targetUdise = (targetInp ? targetInp.value : '').trim();
    const mode = (modeSel ? modeSel.value : 'full');

    if (!/^\d{11}$/.test(targetUdise)) {
      alert('❌ कृपया वैध 11-अंकी UDISE क्रमांक टाका.');
      if (targetInp) targetInp.focus();
      return;
    }

    await this.setSchoolAccessMode(targetUdise, mode);
    const modeText = (mode === 'view_only') ? '🔒 फक्त पाहणी मोड (Data Entry बंद)' : '🟢 पूर्ण नोंद सुरू (Full Access)';
    this.showToast(`✅ शाळा (${targetUdise}) साठी प्रवेश स्थिती '${modeText}' सेव्ह झाली!`, 'success');

    if (statusTxt) {
      statusTxt.textContent = `शेवटचा बदल: ${targetUdise} -> ${modeText} (${new Date().toLocaleTimeString('mr-IN')})`;
    }

    this.renderAdminSchoolsList(true);
  },

  /**
   * Send WhatsApp notification to teacher about access mode
   */
  adminSendAccessWhatsAppNotification() {
    const targetInp = document.getElementById('adminTargetUdise');
    const modeSel = document.getElementById('adminAccessModeSelect');
    const targetUdise = (targetInp ? targetInp.value : '').trim();
    const mode = (modeSel ? modeSel.value : 'full');

    if (!/^\d{11}$/.test(targetUdise)) {
      alert('❌ कृपया 11-अंकी UDISE क्रमांक टाका.');
      return;
    }

    const auth = (typeof this.getSchoolAuth === 'function') ? this.getSchoolAuth(targetUdise) : {};
    const sName = (auth && auth.schoolName) ? auth.schoolName : `शाळा (${targetUdise})`;

    let text = '';
    if (mode === 'full') {
      text = `नमस्कार,\n\nशाळेचे नाव: ${sName}\nUDISE कोड: ${targetUdise}\n\nआपल्या शाळेसाठी PM पोषण सॉफ्टवेअरमध्ये 'दैनिक डेटा नोंद (Data Entry) सुविधा' सुरू करण्यात आली आहे. आपण आता नियमित उपस्थिती व आहार नोंदी सेव्ह करू शकता.\n\nधन्यवाद!\n- श्री गणेश विलास पष्टे (मो. 9226979531)`;
    } else {
      text = `नमस्कार,\n\nशाळेचे नाव: ${sName}\nUDISE कोड: ${targetUdise}\n\nआपल्या शाळेसाठी PM पोषण सॉफ्टवेअरमध्ये सध्या 'फक्त पाहणी मोड (View Only)' ठेवण्यात आला आहे. डेटा नोंदणी पुन्हा सुरू करण्यासाठी कृपया संपर्क साधावा.\n\nधन्यवाद!\n- श्री गणेश विलास पष्टे (मो. 9226979531)`;
    }

    const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank');
  },

  /**
   * Admin License Management (No-op)
   */
  adminToggleLicense(udise) {},

  adminPrepareKeyFor(udise) {
    const inp = document.getElementById('adminTargetUdise');
    if (inp) inp.value = udise;
    this.switchAdminTab('generator');
    this.generateAndShowAdminKey();
  },

  adminChangeSchoolPassword(udise) {
    if (!/^\d{11}$/.test(udise)) return;
    const auth = this.getSchoolAuth(udise) || {};
    const sName = auth.schoolName || `शाळा (${udise})`;
    const newPwd = prompt(`शाळा "${sName}" (UDISE: ${udise}) साठी नवीन पासवर्ड टाका:\n(किमान ४ अक्षरे किंवा अंक)`);
    if (!newPwd || newPwd.trim().length < 4) {
      if (newPwd !== null) alert('❌ पासवर्ड किमान ४ अक्षरांचा किंवा अंकांचा असावा!');
      return;
    }
    const cleanPwd = newPwd.trim();
    auth.udise = udise;
    auth.passwordHash = this.sha256(cleanPwd);
    auth.passwordUpdatedAt = new Date().toISOString();
    this.saveSchoolAuth(udise, auth);

    if (typeof cloudSync !== 'undefined' && cloudSync.pushAuthToCloud) {
      cloudSync.pushAuthToCloud(udise, auth);
    }
    this.showToast(`🔑 शाळा (${udise}) चा पासवर्ड यशस्वीरीत्या बदलला!`, 'success');
  },

  async adminDeleteSchool(udise) {
    if (!/^\d{11}$/.test(udise)) return;
    const auth = this.getSchoolAuth(udise) || {};
    const sName = auth.schoolName || `शाळा (${udise})`;

    if (!confirm(`⚠️ सावधान! तुम्हाला शाळा "${sName}" (UDISE: ${udise}) कायमची हटवायची आहे का?\n\nया शाळेचा सर्व स्थानिक व क्लाऊड डेटा नष्ट होईल!`)) {
      return;
    }

    const pin = prompt('शाळा हटवण्यासाठी ॲडमिन पासवर्ड किंवा PIN (Praveer@2503) प्रविष्ट करा:');
    if (pin === null) return;
    const isValid = (
      pin === 'Praveer@2503' ||
      pin === '9226' ||
      pin === '9226979531' ||
      pin === 'Ican@123' ||
      this.sha256(pin.trim()) === this.DELETE_PIN_HASH
    );

    if (!isValid) {
      alert('❌ चुकीचा पासवर्ड! शाळा हटवण्यात आली नाही.');
      return;
    }

    const activeStored = (localStorage.getItem(this.ACTIVE_UDISE_STORAGE_KEY) || '').trim();
    const wasActive = (activeStored === udise);
    if (wasActive) {
      localStorage.removeItem(this.ACTIVE_UDISE_STORAGE_KEY);
      this.data = this.createDefaultSchoolData('');
    }

    // 1. Purge ALL local storage keys for this school
    localStorage.removeItem(this.getSchoolStorageKey(udise));
    localStorage.removeItem(this.getSchoolBackupKey(udise));
    localStorage.removeItem(this.AUTH_STORAGE_PREFIX + udise);
    localStorage.removeItem(this.LICENSE_STORAGE_PREFIX + udise);
    localStorage.removeItem('MDM_SAFE_BACKUP_' + udise);
    localStorage.removeItem('MDM_PERMANENT_BACKUP_' + udise);

    // 2. Add to Local Tombstone Registry to prevent resurrection
    this.addLocalTombstone(udise);

    const list = this.getRegisteredSchools().filter(s => s.udise !== udise);
    localStorage.setItem(this.REGISTERED_SCHOOLS_KEY, JSON.stringify(list));

    // 3. Delete from Google Firebase Cloud (school data + central registry + backup + create cloud tombstone)
    if (typeof cloudSync !== 'undefined' && cloudSync.deleteSchoolFromCloud) {
      try {
        await cloudSync.deleteSchoolFromCloud(udise);
      } catch(e) {
        console.warn("Cloud delete notice:", e);
      }
    }

    // 4. Remove row optimistically
    const row = document.querySelector(`tr[data-udise="${udise}"]`);
    if (row) row.remove();

    this.showToast(`🗑️ शाळा "${sName}" यशस्वीरीत्या हटवण्यात आली!`, 'info');
    await this.renderAdminSchoolsList(true);

    if (wasActive) {
      this.closeMasterAdminModal();
      this.checkAccessControl();
    }
  },

  saveAdminFirebaseUrl() {
    const inp = document.getElementById('adminFirebaseUrlInput');
    const val = inp ? inp.value.trim() : '';
    if (!val) {
      alert('कृपया वैध Google Firebase Database URL प्रविष्ट करा.');
      return;
    }
    if (typeof cloudSync !== 'undefined') {
      cloudSync.config.firebaseUrl = cloudSync.normalizeFirebaseUrl(val);
      cloudSync.config.enabled = true;
      cloudSync.saveConfig();
      this.showToast('✅ Google Firebase Database URL जतन झाली!', 'success');
      this.renderAdminSchoolsList(true);
    }
  },

  async testAdminFirebaseConnection() {
    const inp = document.getElementById('adminFirebaseUrlInput');
    const val = inp ? inp.value.trim() : '';
    if (typeof cloudSync !== 'undefined') {
      await cloudSync.testFirebaseConnection(val, this.getActiveUdise());
    }
  },


  generateAndShowAdminKey() {
    const targetUdise = (document.getElementById('adminTargetUdise') ? document.getElementById('adminTargetUdise').value : '').trim();
    const plan = (document.getElementById('adminPlanSelect') ? document.getElementById('adminPlanSelect').value : '1year');
    const alertBox = document.getElementById('masterAdminAlert');
    const resBox = document.getElementById('adminKeyResultBox');
    const keyTxt = document.getElementById('adminGeneratedKeyText');
    const waSendBtn = document.getElementById('adminSendWhatsAppBtn');

    if (!/^\d{11}$/.test(targetUdise)) {
      if (alertBox) {
        alertBox.textContent = '❌ कृपया अचूक 11 अंकी UDISE कोड टाका.';
        alertBox.classList.remove('d-none');
      }
      return;
    }

    if (alertBox) alertBox.classList.add('d-none');
    const generatedKey = this.generateAdminKey(targetUdise, plan);

    if (keyTxt) keyTxt.value = generatedKey;
    if (resBox) resBox.classList.remove('d-none');

    if (waSendBtn) {
      const msg = `नमस्कार, आपल्या शाळेसाठी (UDISE: ${targetUdise}) शालेय पोषण आहार (PM POSHAN) ॲपची अधिकृत ॲक्टिव्हेशन की खालीलप्रमाणे आहे:\n\n🔑 ॲक्टिव्हेशन की: *${generatedKey}*\n\nही की ॲपमधील लॉक स्क्रीनवर टाकून 'सक्रिय करा' वर क्लिक करा. धन्यवाद!\n- श्री गणेश विलास पष्टे (9226979531)`;
      waSendBtn.href = `https://wa.me/?text=${encodeURIComponent(msg)}`;
    }
  },

  copyGeneratedKey() {
    const keyTxt = document.getElementById('adminGeneratedKeyText');
    if (!keyTxt || !keyTxt.value) return;
    navigator.clipboard.writeText(keyTxt.value).then(() => {
      this.showToast('📋 ॲक्टिव्हेशन की कॉपी झाली!', 'success');
    }).catch(() => {
      keyTxt.select();
      document.execCommand('copy');
      this.showToast('📋 ॲक्टिव्हेशन की कॉपी झाली!', 'success');
    });
  },

  /**
   * Direct School Login (Disabled to enforce strict password authentication & prevent cross-school data leak)
   */
  loginSchool(targetUdise = null) {
    return false;
  },

  /**
   * Logout current school and return to Login Screen
   */
  logoutSchool() {
    if (this.isAdmin()) {
      const wantAdminPanel = confirm("👑 आपण मास्टर ॲडमिन मोडमध्ये आहात!\n\nतुम्हाला 'मास्टर ॲडमिन पॅनेल'वर परत जायचे आहे का?\n\n[OK] = ॲडमिन पॅनेलवर जा (शिफारस)\n[Cancel] = शाळेतच राहा");
      if (wantAdminPanel) {
        this.returnToAdminPanel();
      }
      return;
    }

    if (confirm("तुम्हाला खात्री आहे का? सध्याच्या शाळेतून (UDISE) लॉगआउट करायचे आहे का?")) {
      this.saveState(true);
      localStorage.removeItem(this.ACTIVE_UDISE_STORAGE_KEY);
      sessionStorage.removeItem('MDM_ADMIN_LOGGED_IN');
      this.isAdminLoggedIn = false;
      this.updateAdminVisibility();
      this.showToast('ℹ️ शाळा लॉगआउट झाली.', 'info');
      this.checkAccessControl();
      this.renderRegisteredSchoolsList();
      const uInp = document.getElementById('schoolUdiseInput');
      if (uInp) {
        uInp.value = '';
        uInp.focus();
      }
    }
  },

  /**
   * Quick 1-click login for recent school (Disabled for data privacy)
   */
  quickLoginRecentSchool() {
    return;
  },

  /**
   * Real-time digit filter and character count on UDISE input
   */
  onUdiseInput(input) {
    if (!input) return;
    input.value = input.value.replace(/\D/g, '').slice(0, 11);
    const countEl = document.getElementById('udiseDigitCount');
    if (countEl) countEl.textContent = `${input.value.length} / 11`;
    if (input.value.length === 11 || input.value === '9226979531') {
      input.classList.remove('is-invalid');
      input.classList.add('is-valid');
    } else {
      input.classList.remove('is-valid');
    }
  },

  /**
   * Toggle password input visibility (show / hide)
   */
  togglePasswordVisibility(inputId, iconId) {
    const inp = document.getElementById(inputId);
    const icon = document.getElementById(iconId);
    if (!inp) return;
    if (inp.type === 'password') {
      inp.type = 'text';
      if (icon) icon.textContent = '🙈';
    } else {
      inp.type = 'password';
      if (icon) icon.textContent = '👁️';
    }
  },

  /**
   * Load state from localStorage with multi-school isolation and permanent safety
   */
  loadState(targetUdise = null) {
    try {
      const activeStored = localStorage.getItem(this.ACTIVE_UDISE_STORAGE_KEY);
      const udise = targetUdise || activeStored;

      if (!udise || String(udise).trim().length !== 11) {
        return;
      }
      const cleanUdise = String(udise).trim();
      if (this.isSchoolTombstoned(cleanUdise)) {
        this.removeLocalTombstone(cleanUdise);
      }
      const schoolStorageKey = this.getSchoolStorageKey(cleanUdise);
      const schoolBackupKey = this.getSchoolBackupKey(cleanUdise);

      let saved = localStorage.getItem(schoolStorageKey);

      // Migration check: If new key not yet created, migrate legacy data if matching udise
      if (!saved) {
        const legacySaved = localStorage.getItem(STORAGE_KEY);
        if (legacySaved) {
          try {
            const parsedLegacy = JSON.parse(legacySaved);
            const legacyUdise = (parsedLegacy.settings && parsedLegacy.settings.udise) || '';
            if (legacyUdise === cleanUdise) {
              saved = legacySaved;
              localStorage.setItem(schoolStorageKey, legacySaved);
            }
          } catch(e) {}
        }
      }

      // Look up registered school info to seed clean defaults
      const regList = (typeof this.getRegisteredSchools === 'function') ? this.getRegisteredSchools() : [];
      const regSchool = regList.find(s => s && s.udise === cleanUdise);
      const regSchoolName = regSchool ? regSchool.schoolName : '';

      const defaultData = this.createDefaultSchoolData(cleanUdise, regSchoolName);
      if (regSchool) {
        if (regSchool.centre) defaultData.settings.centre = regSchool.centre;
        if (regSchool.taluka) defaultData.settings.taluka = regSchool.taluka;
        if (regSchool.district) defaultData.settings.district = regSchool.district;
        if (regSchool.schoolLevel) defaultData.settings.schoolLevel = regSchool.schoolLevel;
        if (regSchool.pat) defaultData.settings.pat = regSchool.pat;
        if (regSchool.patPrimary) defaultData.settings.patPrimary = regSchool.patPrimary;
        if (regSchool.patUpper) defaultData.settings.patUpper = regSchool.patUpper;
      }

      if (saved) {
        const parsed = JSON.parse(saved);
        this.data = {
          settings: Object.assign({}, defaultData.settings, parsed.settings || {}),
          initialStock: Object.assign({}, defaultData.initialStock, parsed.initialStock || {}),
          initialStockUpper: Object.assign({}, defaultData.initialStockUpper || {}, parsed.initialStockUpper || {}),
          menus: (parsed.menus && Array.isArray(parsed.menus) && parsed.menus.length > 0) ? parsed.menus : defaultData.menus,
          ingredients: (parsed.ingredients && typeof parsed.ingredients === 'object') ? Object.assign({}, defaultData.ingredients, parsed.ingredients) : defaultData.ingredients,
          stockReceipts: this.deduplicateStockReceipts(parsed.stockReceipts || []),
          stockReceiptsUpper: this.deduplicateStockReceipts(parsed.stockReceiptsUpper || []),
          deletedStockReceiptIds: parsed.deletedStockReceiptIds || [],
          deletedStockReceiptSigs: parsed.deletedStockReceiptSigs || [],
          damagedStock: parsed.damagedStock || [],
          damagedStockUpper: parsed.damagedStockUpper || [],
          deletedDamagedIds: parsed.deletedDamagedIds || [],
          deletedDamagedSigs: parsed.deletedDamagedSigs || [],
          stockTransfers: parsed.stockTransfers || [],
          deletedStockTransferIds: parsed.deletedStockTransferIds || [],
          deletedStockTransferSigs: parsed.deletedStockTransferSigs || [],
          records: parsed.records || {},
          recordsUpper: parsed.recordsUpper || {},
          deletedRecordDates: parsed.deletedRecordDates || [],
          deletedRecordDatesUpper: parsed.deletedRecordDatesUpper || [],
          tasteRecords: parsed.tasteRecords || {},
          tasteRecordsUpper: parsed.tasteRecordsUpper || {},
          customDemands: parsed.customDemands || {},
          customDemandsUpper: parsed.customDemandsUpper || {},
          formBRemarks: parsed.formBRemarks || {},
          formBActivityDates: parsed.formBActivityDates || {},
          monthlyRates: parsed.monthlyRates || {},
          menusUpdatedAt: parsed.menusUpdatedAt || null,
          deletedRecordTimestamps: parsed.deletedRecordTimestamps || {},
          deletedRecordTimestampsUpper: parsed.deletedRecordTimestampsUpper || {},
          deletedStockReceiptTimestamps: parsed.deletedStockReceiptTimestamps || {},
          initialSampleLoaded: (parsed.initialSampleLoaded === true)
        };
      } else {
        this.data = defaultData;
      }

      // Time-Aware Tombstone Reconciliation (Rule 1, 2, 3):
      // If a record exists and is newer than the tombstone, discard the obsolete tombstone!
      if (Array.isArray(this.data.deletedRecordDates) && this.data.records) {
        this.data.deletedRecordDates = this.data.deletedRecordDates.filter(d => {
          const rec = this.data.records[d];
          if (!rec) return true;
          const tombIso = (this.data.deletedRecordTimestamps && this.data.deletedRecordTimestamps[d]) || null;
          const tombTime = tombIso ? Date.parse(tombIso) : 0;
          let recTime = 0;
          if (rec.updatedAt) {
            const t = Date.parse(rec.updatedAt);
            if (!isNaN(t)) recTime = t;
          }
          if (recTime > tombTime) {
            if (this.data.deletedRecordTimestamps) delete this.data.deletedRecordTimestamps[d];
            return false; // Obsolete tombstone cleared!
          }
          return true;
        });
      }
      if (Array.isArray(this.data.deletedRecordDatesUpper) && this.data.recordsUpper) {
        this.data.deletedRecordDatesUpper = this.data.deletedRecordDatesUpper.filter(d => {
          const rec = this.data.recordsUpper[d];
          if (!rec) return true;
          const tombIso = (this.data.deletedRecordTimestampsUpper && this.data.deletedRecordTimestampsUpper[d]) || null;
          const tombTime = tombIso ? Date.parse(tombIso) : 0;
          let recTime = 0;
          if (rec.updatedAt) {
            const t = Date.parse(rec.updatedAt);
            if (!isNaN(t)) recTime = t;
          }
          if (recTime > tombTime) {
            if (this.data.deletedRecordTimestampsUpper) delete this.data.deletedRecordTimestampsUpper[d];
            return false;
          }
          return true;
        });
      }

      this.ensureFormBIngredients();
      this.ensureStandardMenus();

      // Sanity Check: If parsed schoolName was empty, a placeholder, or contaminated with another school's name
      if (regSchoolName) {
        const isPlaceholder = !this.data.settings.schoolName || this.data.settings.schoolName.includes('(UDISE:');
        const isWrongMengalwadi = (cleanUdise !== '27240304501' && this.data.settings.schoolName && this.data.settings.schoolName.includes('मेंगाळवाडी'));
        const isWrongMohapada = (cleanUdise !== '27240219201' && this.data.settings.schoolName && this.data.settings.schoolName.includes('मोहापाडा'));
        const isWrongMugav = (cleanUdise !== '27211210902' && this.data.settings.schoolName && this.data.settings.schoolName.includes('मुगाव'));
        if (isPlaceholder || isWrongMengalwadi || isWrongMohapada || isWrongMugav) {
          this.data.settings.schoolName = regSchoolName;
        }
      }
      this.data.settings.udise = cleanUdise;

      // Safeguard 1: Restore from dedicated Safe Vault (MDM_SAFE_BACKUP_${cleanUdise}) if records are empty (filtering out deleted dates)
      const rawSafe = localStorage.getItem('MDM_SAFE_BACKUP_' + cleanUdise);
      if (rawSafe) {
        try {
          const safeData = JSON.parse(rawSafe);
          if (safeData) {
            const delPDates = new Set(this.data.deletedRecordDates || []);
            const delUDates = new Set(this.data.deletedRecordDatesUpper || []);
            if (safeData.records && Object.keys(safeData.records).length > 0 && Object.keys(this.data.records || {}).length === 0) {
              const filtered = {};
              Object.keys(safeData.records).forEach(d => {
                if (!delPDates.has(d)) filtered[d] = safeData.records[d];
              });
              this.data.records = Object.assign({}, filtered, this.data.records);
            }
            if (safeData.recordsUpper && Object.keys(safeData.recordsUpper).length > 0 && Object.keys(this.data.recordsUpper || {}).length === 0) {
              const filtered = {};
              Object.keys(safeData.recordsUpper).forEach(d => {
                if (!delUDates.has(d)) filtered[d] = safeData.recordsUpper[d];
              });
              this.data.recordsUpper = Object.assign({}, filtered, this.data.recordsUpper);
            }
            if (safeData.tasteRecords && Object.keys(this.data.tasteRecords || {}).length === 0) {
              const filtered = {};
              Object.keys(safeData.tasteRecords).forEach(d => {
                if (!delPDates.has(d)) filtered[d] = safeData.tasteRecords[d];
              });
              this.data.tasteRecords = Object.assign({}, filtered, this.data.tasteRecords);
            }
            if (safeData.tasteRecordsUpper && Object.keys(this.data.tasteRecordsUpper || {}).length === 0) {
              const filtered = {};
              Object.keys(safeData.tasteRecordsUpper).forEach(d => {
                if (!delUDates.has(d)) filtered[d] = safeData.tasteRecordsUpper[d];
              });
              this.data.tasteRecordsUpper = Object.assign({}, filtered, this.data.tasteRecordsUpper);
            }
          }
        } catch(e) {}
      }

      // Safeguard 2: Restore from per-school dedicated backup if records are empty (filtering out deleted dates)
      const savedSchoolBackup = localStorage.getItem(schoolBackupKey);
      if (savedSchoolBackup) {
        try {
          const permSchool = JSON.parse(savedSchoolBackup);
          const delPDates = new Set(this.data.deletedRecordDates || []);
          const delUDates = new Set(this.data.deletedRecordDatesUpper || []);
          if (permSchool && permSchool.records && Object.keys(permSchool.records).length > 0 && Object.keys(this.data.records || {}).length === 0) {
            const filtered = {};
            Object.keys(permSchool.records).forEach(d => {
              if (!delPDates.has(d)) filtered[d] = permSchool.records[d];
            });
            this.data.records = Object.assign({}, filtered, this.data.records);
          }
          if (permSchool && permSchool.recordsUpper && Object.keys(this.data.recordsUpper || {}).length === 0) {
            const filtered = {};
            Object.keys(permSchool.recordsUpper).forEach(d => {
              if (!delUDates.has(d)) filtered[d] = permSchool.recordsUpper[d];
            });
            this.data.recordsUpper = Object.assign({}, filtered, this.data.recordsUpper);
          }
          if (permSchool && permSchool.tasteRecords && Object.keys(this.data.tasteRecords || {}).length === 0) {
            const filtered = {};
            Object.keys(permSchool.tasteRecords).forEach(d => {
              if (!delPDates.has(d)) filtered[d] = permSchool.tasteRecords[d];
            });
            this.data.tasteRecords = Object.assign({}, filtered, this.data.tasteRecords);
          }
          if (permSchool && permSchool.tasteRecordsUpper && Object.keys(this.data.tasteRecordsUpper || {}).length === 0) {
            const filtered = {};
            Object.keys(permSchool.tasteRecordsUpper).forEach(d => {
              if (!delUDates.has(d)) filtered[d] = permSchool.tasteRecordsUpper[d];
            });
            this.data.tasteRecordsUpper = Object.assign({}, filtered, this.data.tasteRecordsUpper);
          }
        } catch(e) {}
      } else if (udise === '27240304501') {
        // Fallback to legacy permanent records only for the original default school
        const savedPermRecords = localStorage.getItem('MDM_PERMANENT_RECORDS');
        if (savedPermRecords && Object.keys(this.data.records || {}).length === 0) {
          try {
            const permRecs = JSON.parse(savedPermRecords);
            const delPDates = new Set(this.data.deletedRecordDates || []);
            const filtered = {};
            Object.keys(permRecs).forEach(d => {
              if (!delPDates.has(d)) filtered[d] = permRecs[d];
            });
            this.data.records = Object.assign({}, filtered, this.data.records);
          } catch(e) {}
        }
      }

      if (!this.data.tasteRecords) this.data.tasteRecords = {};
      if (!this.data.tasteRecordsUpper) this.data.tasteRecordsUpper = {};
      if (!this.data.records) this.data.records = {};
      if (!this.data.recordsUpper) this.data.recordsUpper = {};
      if (!this.data.stockReceiptsUpper) this.data.stockReceiptsUpper = [];
      if (!this.data.damagedStockUpper) this.data.damagedStockUpper = [];
      if (!this.data.customDemandsUpper) this.data.customDemandsUpper = {};
      if (!this.data.initialStockUpper) this.data.initialStockUpper = {};
      if (!this.data.monthlyRates) this.data.monthlyRates = {};
      if (!this.data.settings) this.data.settings = {};

      // Ensure active UDISE is set on settings
      this.data.settings.udise = udise;

      if (this.data.settings.patPrimary === undefined) {
        this.data.settings.patPrimary = this.data.settings.pat || 9;
      }
      if (this.data.settings.patUpper === undefined) {
        this.data.settings.patUpper = 15;
      }
      if (this.data.settings.fuelRatePrimary === undefined) {
        this.data.settings.fuelRatePrimary = this.data.settings.fuelRate || 1.51;
      }
      if (this.data.settings.fuelRateUpper === undefined) {
        this.data.settings.fuelRateUpper = 2.17;
      }
      if (!this.data.settings.schoolLevel) {
        this.data.settings.schoolLevel = 'both';
      }

      if (!this.data.settings.cookHonorarium || this.data.settings.cookHonorarium === 1500) {
        this.data.settings.cookHonorarium = 2500;
      }

      // Ensure all 4-Week Cyclic Timetable menus exist and have proper pulseSplit
      const officialWeeklyMenus = [
        { id: "veg_pulav", name: "व्हेजिटेबल पुलाव (वाटाणा)", pulseKey: "vatana", dayCode: 2, dayName: "सोमवार (आठवडा 1, 3)" },
        { id: "moong_khichdi", name: "मूगडाळ खिचडी (मूगडाळ)", pulseKey: "moong_dal", dayCode: 3, dayName: "मंगळवार / शुक्रवार" },
        { id: "moog_shevga_varan", name: "मूग शेवग्याचे वरण (तूरडाळ व मूग)", pulseKey: "tur_dal", pulseKeys: ["moong", "tur_dal"], pulseSplit: { moong: 0.010, tur_dal: 0.010 }, dayCode: 4, dayName: "बुधवार" },
        { id: "chavali_khichdi", name: "चवळी खिचडी (चवळी)", pulseKey: "chavali", dayCode: 5, dayName: "गुरुवार (आठवडा 1, 3)" },
        { id: "matki_usal", name: "मटकी उसळभात (मटकी)", pulseKey: "matki", dayCode: 6, dayName: "शुक्रवार / शनिवार" },
        { id: "masale_bhat", name: "मसालेभात (तूरडाळ)", pulseKey: "tur_dal", dayCode: 7, dayName: "शनिवार (आठवडा 1, 3)" },
        { id: "soya_pulav", name: "सोयाबीन पुलाव (सोयावडी)", pulseKey: "soyavadi", dayCode: 2, dayName: "सोमवार (आठवडा 2, 4)" },
        { id: "masoori_pulav", name: "मसूरी पुलाव (मसूरडाळ)", pulseKey: "masoor_dal", dayCode: 3, dayName: "मंगळवार (आठवडा 2, 4)" },
        { id: "matar_pulav", name: "मटार पुलाव (वाटाणा)", pulseKey: "vatana", dayCode: 5, dayName: "गुरुवार (आठवडा 2, 4)" },
        { id: "god_bhat", name: "गोड भात (गुळ साखर)", pulseKey: "gul_sakhar", dayCode: 0, dayName: "विशेष मेन्यू" },
        { id: "purak_ahar", name: "पूरक आहार (अंडी / केळी)", pulseKey: "purak_ahar", dayCode: 0, dayName: "विशेष मेन्यू" },
        { id: "doodh_kheer", name: "दूध / खीर", pulseKey: "doodh_powder", dayCode: 0, dayName: "विशेष मेन्यू" },
        { id: "non_veg", name: "नॉन व्हेज / अंडी", pulseKey: "nil", dayCode: 0, dayName: "विशेष मेन्यू" },
        { id: "varan_bhat", name: "वरणभात (तूरडाळ)", pulseKey: "tur_dal", dayCode: 0, dayName: "विशेष मेन्यू" },
        { id: "chana_usal", name: "हरभरा उसळभात (हरभरा)", pulseKey: "chana", dayCode: 0, dayName: "विशेष मेन्यू" }
      ];

      officialWeeklyMenus.forEach(om => {
        const existing = this.data.menus.find(m => {
          if (m.id && om.id && m.id === om.id) return true;
          if (m.name === om.name) return true;
          const cleanM = (m.name || '').replace(/\s*\(.*?\)/, '').trim();
          const cleanO = (om.name || '').replace(/\s*\(.*?\)/, '').trim();
          return cleanM === cleanO;
        });
        if (!existing) {
          this.data.menus.push(om);
        } else {
          existing.name = om.name;
          if (om.id) existing.id = om.id;
          if (om.pulseSplit) existing.pulseSplit = om.pulseSplit;
          if (om.pulseKeys) existing.pulseKeys = om.pulseKeys;
          if (om.pulseKey && (!existing.pulseKey || existing.pulseKey === 'nil')) existing.pulseKey = om.pulseKey;
        }
      });

      // Canonical 17-item Ingredient Sequence: तांदूळ, मुगडाळ, तूरडाळ, मसूरडाळ, मटकी, मूग, चवळी, हरभरा, वाटाणा, जिरे, मोहरी, हळद, मिरची पावडर, सोयाबीन तेल, मीठ, कांदा-लसून मसाला, सोयावडी
      const targetOrder = [
        'rice', 'moong_dal', 'tur_dal', 'masoor_dal', 'matki', 'moong', 'chavali',
        'chana', 'vatana', 'cumin', 'mustard', 'turmeric', 'chilli',
        'oil', 'salt', 'masala', 'soyavadi'
      ];

      const defaultDefs = {
        rice: { id: "rice", name: "तांदूळ", defaultRate: 0.10, ratePrimary: 0.10, rateUpper: 0.15, unit: "kg", category: "grain" },
        moong_dal: { id: "moong_dal", name: "मुगडाळ", defaultRate: 0.02, ratePrimary: 0.02, rateUpper: 0.03, unit: "kg", category: "pulse" },
        tur_dal: { id: "tur_dal", name: "तूरडाळ", defaultRate: 0.02, ratePrimary: 0.02, rateUpper: 0.03, unit: "kg", category: "pulse" },
        masoor_dal: { id: "masoor_dal", name: "मसूरडाळ", defaultRate: 0.02, ratePrimary: 0.02, rateUpper: 0.03, unit: "kg", category: "pulse" },
        matki: { id: "matki", name: "मटकी", defaultRate: 0.02, ratePrimary: 0.02, rateUpper: 0.03, unit: "kg", category: "pulse" },
        moong: { id: "moong", name: "मूग", defaultRate: 0.02, ratePrimary: 0.02, rateUpper: 0.03, unit: "kg", category: "pulse" },
        chavali: { id: "chavali", name: "चवळी", defaultRate: 0.02, ratePrimary: 0.02, rateUpper: 0.03, unit: "kg", category: "pulse" },
        chana: { id: "chana", name: "हरभरा", defaultRate: 0.02, ratePrimary: 0.02, rateUpper: 0.03, unit: "kg", category: "pulse" },
        vatana: { id: "vatana", name: "वाटाणा", defaultRate: 0.02, ratePrimary: 0.02, rateUpper: 0.03, unit: "kg", category: "pulse" },
        cumin: { id: "cumin", name: "जिरे", defaultRate: 0.00020, ratePrimary: 0.00020, rateUpper: 0.00030, unit: "kg", category: "spice" },
        mustard: { id: "mustard", name: "मोहरी", defaultRate: 0.00015, ratePrimary: 0.00015, rateUpper: 0.000225, unit: "kg", category: "spice" },
        turmeric: { id: "turmeric", name: "हळद", defaultRate: 0.00015, ratePrimary: 0.00015, rateUpper: 0.000225, unit: "kg", category: "spice" },
        chilli: { id: "chilli", name: "मिरची पावडर", defaultRate: 0.00300, ratePrimary: 0.00300, rateUpper: 0.00450, unit: "kg", category: "spice" },
        oil: { id: "oil", name: "सोयाबीन तेल", defaultRate: 0.00500, ratePrimary: 0.00500, rateUpper: 0.00750, unit: "kg", category: "oil" },
        salt: { id: "salt", name: "मीठ", defaultRate: 0.00070, ratePrimary: 0.00070, rateUpper: 0.00105, unit: "kg", category: "salt" },
        masala: { id: "masala", name: "कांदा-लसून मसाला", defaultRate: 0.00090, ratePrimary: 0.00090, rateUpper: 0.00135, unit: "kg", category: "spice" },
        soyavadi: { id: "soyavadi", name: "सोयावडी", defaultRate: 0.02, ratePrimary: 0.02, rateUpper: 0.03, unit: "kg", category: "pulse" }
      };

      const orderedIngs = {};
      const srcIngs = this.data.ingredients || {};

      targetOrder.forEach(k => {
        if (srcIngs[k]) {
          orderedIngs[k] = Object.assign({}, defaultDefs[k], srcIngs[k]);
          if (orderedIngs[k].ratePrimary === undefined) orderedIngs[k].ratePrimary = orderedIngs[k].defaultRate || defaultDefs[k].ratePrimary;
          if (orderedIngs[k].rateUpper === undefined) orderedIngs[k].rateUpper = defaultDefs[k].rateUpper;
        } else {
          orderedIngs[k] = defaultDefs[k];
        }
      });

      // Preserve any custom ingredients explicitly created by the user (starting with custom_)
      Object.keys(srcIngs).forEach(k => {
        if (!orderedIngs[k] && k.startsWith('custom_')) {
          orderedIngs[k] = srcIngs[k];
        }
      });

      this.data.ingredients = orderedIngs;

      // Ensure varan_bhat menu uses tur_dal
      if (this.data.menus && Array.isArray(this.data.menus)) {
        this.data.menus.forEach(m => {
          if (m.id === 'varan_bhat') {
            m.pulseKey = 'tur_dal';
          }
        });
      }

      // Reorder initialStock entries strictly matching the target order
      const orderedStock = {};
      Object.keys(this.data.ingredients).forEach(k => {
        orderedStock[k] = (this.data.initialStock && this.data.initialStock[k] !== undefined) ? this.data.initialStock[k] : 0.0;
      });
      this.data.initialStock = orderedStock;

      const orderedStockUpper = {};
      Object.keys(this.data.ingredients).forEach(k => {
        orderedStockUpper[k] = (this.data.initialStockUpper && this.data.initialStockUpper[k] !== undefined) ? this.data.initialStockUpper[k] : 0.0;
      });
      this.data.initialStockUpper = orderedStockUpper;

      // Auto-sync all existing daily records so menuName matches actual grains consumed
      if (this.data.records) {
        Object.keys(this.data.records).forEach(d => {
          const r = this.data.records[d];
          if (r && !r.isHoliday && r.children > 0 && r.quantities) {
            const synced = this.getDisplayMenuName(r);
            if (synced && synced !== 'सुट्टी') {
              r.menuName = synced;
            }
          }
        });
      }

      // Self-healing purge for Chevane (27240203701) ghost record on 2026-09-15
      if (cleanUdise === '27240203701' && this.data.records && this.data.records['2026-09-15']) {
        const sep15 = this.data.records['2026-09-15'];
        if (sep15.remarks === 'frozen' || sep15.children === 20 || sep15.children > this.getActivePat('primary')) {
          delete this.data.records['2026-09-15'];
          if (!this.data.deletedRecordDates) this.data.deletedRecordDates = [];
          if (!this.data.deletedRecordDates.includes('2026-09-15')) {
            this.data.deletedRecordDates.push('2026-09-15');
          }
          ['MDM_SAFE_BACKUP_27240203701', 'MDM_SCHOOL_BACKUP_27240203701'].forEach(bKey => {
            const raw = localStorage.getItem(bKey);
            if (raw) {
              try {
                const bData = JSON.parse(raw);
                if (bData && bData.records && bData.records['2026-09-15']) {
                  delete bData.records['2026-09-15'];
                  localStorage.setItem(bKey, JSON.stringify(bData));
                }
              } catch(e) {}
            }
          });
          if (typeof cloudSync !== 'undefined' && cloudSync.deleteDayRecordFromCloud) {
            cloudSync.deleteDayRecordFromCloud('27240203701', '2026-09-15', 'primary').catch(() => {});
          }
        }
      }

      // Absolute anti-resurrection purge on load:
      // Even if local state or backups contained stale records, wipe any dates that were deleted
      const finalDelP = new Set(this.data.deletedRecordDates || []);
      const finalDelU = new Set(this.data.deletedRecordDatesUpper || []);
      if (this.data.records) {
        Object.keys(this.data.records).forEach(d => {
          if (finalDelP.has(d)) delete this.data.records[d];
        });
      }
      if (this.data.tasteRecords) {
        Object.keys(this.data.tasteRecords).forEach(d => {
          if (finalDelP.has(d)) delete this.data.tasteRecords[d];
        });
      }
      if (this.data.recordsUpper) {
        Object.keys(this.data.recordsUpper).forEach(d => {
          if (finalDelU.has(d)) delete this.data.recordsUpper[d];
        });
      }
      if (this.data.tasteRecordsUpper) {
        Object.keys(this.data.tasteRecordsUpper).forEach(d => {
          if (finalDelU.has(d)) delete this.data.tasteRecordsUpper[d];
        });
      }

      // Purge deleted stock receipts
      const finalDelRcpIds = new Set(this.data.deletedStockReceiptIds || []);
      const finalDelRcpSigs = new Set(this.data.deletedStockReceiptSigs || []);
      const isReceiptDeleted = (r) => {
        if (!r || typeof r !== 'object') return false;
        if (r.id && finalDelRcpIds.has(r.id)) return true;
        const sig = this.getStockReceiptSignature ? this.getStockReceiptSignature(r) : '';
        if (sig && finalDelRcpSigs.has(sig)) return true;
        return false;
      };
      if (Array.isArray(this.data.stockReceipts)) {
        this.data.stockReceipts = this.data.stockReceipts.filter(r => !isReceiptDeleted(r));
      }
      if (Array.isArray(this.data.stockReceiptsUpper)) {
        this.data.stockReceiptsUpper = this.data.stockReceiptsUpper.filter(r => !isReceiptDeleted(r));
      }

      // Immediately save clean ordered state for this school
      this.saveState(true);

      // Register this school in registry
      this.registerSchool({
        udise: udise,
        schoolName: this.data.settings.schoolName,
        centre: this.data.settings.centre,
        taluka: this.data.settings.taluka,
        district: this.data.settings.district,
        pat: this.data.settings.pat
      });

      this.applySchoolLevelMode(this.data.settings.schoolLevel);
      this.updateHeaderMeta();
    } catch (e) {
      console.warn("Could not load stored state, using default:", e);
    }
  },

  /**
   * Save state to localStorage with multi-school isolation and dedicated safety vault
   */
  saveState(skipCloud = false, immediateCloud = false) {
    try {
      const udiseVal = (this.data && this.data.settings && (this.data.settings.udise || this.data.settings.uDise)) ? String(this.data.settings.udise || this.data.settings.uDise).trim() : '';
      const currentUdise = (/^\d{11}$/.test(udiseVal))
        ? udiseVal
        : (this.getActiveUdise() || '27240304501');

      // Absolute Safety Lock: If school is in View-Only mode, abort writing state and cloud sync!
      if (typeof this.isViewOnlyMode === 'function' && this.isViewOnlyMode(currentUdise)) {
        console.warn(`[Security Lock] saveState blocked: School (${currentUdise}) is in View-Only mode.`);
        return false;
      }

      // Self-heal: If school is currently being saved, remove tombstone
      if (this.isSchoolTombstoned(currentUdise)) {
        this.removeLocalTombstone(currentUdise);
      }

      const schoolStorageKey = this.getSchoolStorageKey(currentUdise);
      const schoolBackupKey = this.getSchoolBackupKey(currentUdise);

      const schoolData = {
        settings: this.data.settings,
        initialStock: this.data.initialStock,
        initialStockUpper: this.data.initialStockUpper || {},
        menus: this.data.menus,
        ingredients: this.data.ingredients,
        stockReceipts: this.data.stockReceipts,
        stockReceiptsUpper: this.data.stockReceiptsUpper || [],
        deletedStockReceiptIds: this.data.deletedStockReceiptIds || [],
        deletedStockReceiptSigs: this.data.deletedStockReceiptSigs || [],
        damagedStock: this.data.damagedStock,
        damagedStockUpper: this.data.damagedStockUpper || [],
        deletedDamagedIds: this.data.deletedDamagedIds || [],
        deletedDamagedSigs: this.data.deletedDamagedSigs || [],
        stockTransfers: this.data.stockTransfers || [],
        deletedStockTransferIds: this.data.deletedStockTransferIds || [],
        deletedStockTransferSigs: this.data.deletedStockTransferSigs || [],
        records: this.data.records,
        recordsUpper: this.data.recordsUpper || {},
        deletedRecordDates: this.data.deletedRecordDates || [],
        deletedRecordDatesUpper: this.data.deletedRecordDatesUpper || [],
        deletedRecordTimestamps: this.data.deletedRecordTimestamps || {},
        deletedRecordTimestampsUpper: this.data.deletedRecordTimestampsUpper || {},
        deletedStockReceiptTimestamps: this.data.deletedStockReceiptTimestamps || {},
        menusUpdatedAt: this.data.menusUpdatedAt || null,
        tasteRecords: this.data.tasteRecords,
        tasteRecordsUpper: this.data.tasteRecordsUpper || {},
        customDemands: this.data.customDemands,
        customDemandsUpper: this.data.customDemandsUpper || {},
        monthlyRates: this.data.monthlyRates || {},
        initialSampleLoaded: this.data.initialSampleLoaded,
        savedAt: new Date().toISOString()
      };

      // 1. Primary school-isolated storage
      localStorage.setItem(schoolStorageKey, JSON.stringify(schoolData));

      // 2. Dedicated school-isolated backup (ANTI-WIPE PROTECTED)
      const currentRecCount = Object.keys(this.data.records || {}).length + Object.keys(this.data.recordsUpper || {}).length;
      let canWriteBackup = true;
      if (currentRecCount === 0) {
        const existingBackupRaw = localStorage.getItem(schoolBackupKey);
        if (existingBackupRaw) {
          try {
            const eb = JSON.parse(existingBackupRaw);
            const ebCount = Object.keys((eb && eb.records) || {}).length + Object.keys((eb && eb.recordsUpper) || {}).length;
            if (ebCount > 0) canWriteBackup = false; // Never wipe non-empty backup with 0 records
          } catch(e) {}
        }
      }
      if (canWriteBackup) {
        localStorage.setItem(schoolBackupKey, JSON.stringify(schoolData));
      }

      // 3. Multi-School Dedicated Safe Rolling Vault (MDM_SAFE_BACKUP_${udise})
      if (currentRecCount > 0) {
        localStorage.setItem('MDM_SAFE_BACKUP_' + currentUdise, JSON.stringify(schoolData));
      }

      // 4. Register or update school in the device registry (only if not tombstoned)
      if (!this.isSchoolTombstoned(currentUdise)) {
        this.registerSchool({
          udise: currentUdise,
          schoolName: this.data.settings.schoolName,
          centre: this.data.settings.centre,
          taluka: this.data.settings.taluka,
          district: this.data.settings.district,
          pat: this.data.settings.pat
        });
      }

      // 5. Backwards compatibility for single-school legacy tests / fallback
      if (currentUdise === '27240304501') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(schoolData));
        localStorage.setItem('MDM_PERMANENT_RECORDS', JSON.stringify(this.data.records || {}));
        localStorage.setItem('MDM_PERMANENT_RECORDS_UPPER', JSON.stringify(this.data.recordsUpper || {}));
        localStorage.setItem('MDM_PERMANENT_TASTE_RECORDS', JSON.stringify(this.data.tasteRecords || {}));
        localStorage.setItem('MDM_PERMANENT_TASTE_RECORDS_UPPER', JSON.stringify(this.data.tasteRecordsUpper || {}));
        localStorage.setItem('MDM_PERMANENT_SCHOOL_SETTINGS', JSON.stringify(this.data.settings || {}));
        localStorage.setItem('MDM_PERMANENT_INGREDIENTS', JSON.stringify(this.data.ingredients || {}));
        localStorage.setItem('MDM_PERMANENT_MENUS', JSON.stringify(this.data.menus || []));
        localStorage.setItem('MDM_PERMANENT_RECEIPTS', JSON.stringify(this.data.stockReceipts || []));
        localStorage.setItem('MDM_PERMANENT_INITIAL_STOCK', JSON.stringify(this.data.initialStock || {}));

        if (currentRecCount > 0) {
          localStorage.setItem('MDM_LAST_KNOWN_GOOD_BACKUP', JSON.stringify({
            records: this.data.records,
            tasteRecords: this.data.tasteRecords,
            settings: this.data.settings,
            initialStock: this.data.initialStock,
            stockReceipts: this.data.stockReceipts,
            damagedStock: this.data.damagedStock,
            savedAt: new Date().toISOString()
          }));
        }
      }

      // 6. Trigger Cloud Auto-Sync in background if enabled (debounced or immediate, never if skipCloud is true)
      if (!skipCloud && typeof cloudSync !== 'undefined' && cloudSync.getEffectiveFirebaseUrl()) {
        cloudSync.scheduleDebouncedPush(immediateCloud, currentUdise);
        if (typeof cloudSync.broadcastLocalChange === 'function') {
          cloudSync.broadcastLocalChange('RECORD_SAVED', currentUdise);
        }
      }
    } catch (e) {
      console.error("Failed to save state:", e);
    }
  },

  /**
   * Emergency Restore: Recovers data from multi-layer local permanent vaults & safety snapshots
   */
  emergencyRestoreData() {
    try {
      const currentUdise = this.getActiveUdise();
      let recoveredRecords = null;
      let sourceName = '';

      // 0. Try dedicated multi-school Safe Vault (MDM_SAFE_BACKUP_${currentUdise})
      const rawSafe = localStorage.getItem('MDM_SAFE_BACKUP_' + currentUdise);
      if (rawSafe) {
        try {
          const safeData = JSON.parse(rawSafe);
          if (safeData && ((safeData.records && Object.keys(safeData.records).length > 0) || (safeData.recordsUpper && Object.keys(safeData.recordsUpper).length > 0))) {
            recoveredRecords = safeData.records || {};
            sourceName = `शाळा (${currentUdise}) सुरक्षित व्हॉल्ट (Safe Vault)`;
            if (safeData.recordsUpper) this.data.recordsUpper = Object.assign({}, this.data.recordsUpper, safeData.recordsUpper);
            if (safeData.initialStock) this.data.initialStock = safeData.initialStock;
            if (safeData.initialStockUpper) this.data.initialStockUpper = safeData.initialStockUpper;
            if (safeData.tasteRecords) this.data.tasteRecords = safeData.tasteRecords;
            if (safeData.tasteRecordsUpper) this.data.tasteRecordsUpper = safeData.tasteRecordsUpper;
            if (safeData.settings) this.data.settings = Object.assign({}, this.data.settings, safeData.settings);
            if (safeData.stockReceipts) this.data.stockReceipts = safeData.stockReceipts;
            if (safeData.stockReceiptsUpper) this.data.stockReceiptsUpper = safeData.stockReceiptsUpper;
            if (safeData.damagedStock) this.data.damagedStock = safeData.damagedStock;
            if (safeData.damagedStockUpper) this.data.damagedStockUpper = safeData.damagedStockUpper;
            if (safeData.menus) this.data.menus = safeData.menus;
            if (safeData.ingredients) this.data.ingredients = safeData.ingredients;
          }
        } catch(e) {}
      }

      // 1. Try school-specific backup vault
      if (!recoveredRecords || Object.keys(recoveredRecords).length === 0) {
        const schoolBackupKey = this.getSchoolBackupKey(currentUdise);
        const rawSchoolBackup = localStorage.getItem(schoolBackupKey);
        if (rawSchoolBackup) {
          try {
            const schoolBackup = JSON.parse(rawSchoolBackup);
            if (schoolBackup && schoolBackup.records && Object.keys(schoolBackup.records).length > 0) {
              recoveredRecords = schoolBackup.records;
              sourceName = `शाळा (${currentUdise}) स्थानिक सुरक्षित बॅकअप`;
              if (schoolBackup.initialStock) this.data.initialStock = schoolBackup.initialStock;
              if (schoolBackup.tasteRecords) this.data.tasteRecords = schoolBackup.tasteRecords;
              if (schoolBackup.settings) this.data.settings = Object.assign({}, this.data.settings, schoolBackup.settings);
            }
          } catch(e) {}
        }
      }

      // 2. Try MDM_LAST_KNOWN_GOOD_BACKUP (if default school or not yet recovered)
      if (!recoveredRecords || Object.keys(recoveredRecords).length === 0) {
        const rawGood = localStorage.getItem('MDM_LAST_KNOWN_GOOD_BACKUP');
        if (rawGood) {
          try {
            const good = JSON.parse(rawGood);
            if (good && good.records && Object.keys(good.records).length > 0) {
              recoveredRecords = good.records;
              sourceName = 'स्थानिक सुरक्षित बॅकअप (Local Good Backup)';
              if (good.initialStock) this.data.initialStock = good.initialStock;
              if (good.tasteRecords) this.data.tasteRecords = good.tasteRecords;
              if (good.settings) this.data.settings = Object.assign({}, this.data.settings, good.settings);
            }
          } catch(e) {}
        }
      }

      // 3. Try MDM_PERMANENT_RECORDS
      if (!recoveredRecords || Object.keys(recoveredRecords).length === 0) {
        const rawPerm = localStorage.getItem('MDM_PERMANENT_RECORDS');
        if (rawPerm) {
          try {
            const perm = JSON.parse(rawPerm);
            if (perm && Object.keys(perm).length > 0) {
              recoveredRecords = perm;
              sourceName = 'स्थानिक कायमस्वरूपी व्हॉल्ट (Permanent Records Vault)';
            }
          } catch(e) {}
        }
      }

      if (recoveredRecords && Object.keys(recoveredRecords).length > 0) {
        const count = Object.keys(recoveredRecords).length;
        if (confirm(`🚑 ${sourceName} मध्ये ${count} दैनंदिन नोंदी सुरक्षित सापडल्या आहेत!\n\nहा डेटा त्वरित परत आणायचा (Restore करायचा) का?`)) {
          this.data.records = Object.assign({}, this.data.records, recoveredRecords);
          this.saveState();
          this.loadState();
          this.refreshAllViews();
          if (typeof this.onDateChanged === 'function') this.onDateChanged();
          this.renderCurrentTab();

          // Push to cloud if configured
          if (typeof cloudSync !== 'undefined' && cloudSync.getEffectiveFirebaseUrl()) {
            cloudSync.pushToCloud(true);
          }

          alert(`🎉 अभिनंदन! ${count} दैनंदिन नोंदी यशस्वीरित्या पुनर्प्राप्त (Restore) झाल्या आहेत!`);
          return true;
        }
      } else {
        // Try Cloud backup
        if (typeof cloudSync !== 'undefined' && cloudSync.getEffectiveFirebaseUrl()) {
          if (confirm('या डिव्हाइसवर स्थानिक बॅकअप सापडला नाही. क्लाऊड बॅकअप व्हॉल्टमधून (Cloud Backup) शोधायचा का?')) {
            cloudSync.restoreFromCloudBackup();
            return;
          }
        }
        alert('या ब्राऊझरमध्ये कोणताही जुना बॅकअप सापडला नाही. कृपया ज्या कॉम्प्युटरवर पूर्वी डेटा भरला होता, तो कॉम्प्युटर उघडून हीच रिकव्हरी प्रोसेस करा.');
      }
    } catch (e) {
      alert('डेटा रिकव्हर करताना अडचण आली: ' + e.message);
    }
  },

  /**
   * Preload actual December 2019 data from the uploaded Excel if storage is empty
   * Only applicable to default school 27240304501
   */
  populateInitialSampleDataIfEmpty() {
    const activeUdise = (this.data && this.data.settings && this.data.settings.udise) || '27240304501';
    if (activeUdise !== '27240304501') return;
    if (this.data.initialSampleLoaded || Object.keys(this.data.records).length > 0) return;

    // Default sample data corresponding to Sheet '1 to 5 (2)' in mdm_1-5_July18.xlsx
    const dec2019Records = [
      { day: 1, code: 1, menu: "", children: 0, plates: 0, holiday: true },
      { day: 2, code: 2, menu: "मुगडाळ खिचडी", children: 8, plates: 8 },
      { day: 3, code: 3, menu: "वरणभात", children: 8, plates: 8 },
      { day: 4, code: 4, menu: "उसळभात (वाटाणा/हरभरा)", children: 7, plates: 7 },
      { day: 5, code: 5, menu: "खिचडी", children: 7, plates: 7 },
      { day: 6, code: 6, menu: "आमटीभात", children: 7, plates: 7 },
      { day: 7, code: 7, menu: "उसळभात (मटकी)", children: 7, plates: 7 },
      { day: 8, code: 1, menu: "", children: 0, plates: 0, holiday: true },
      { day: 9, code: 2, menu: "मुगडाळ खिचडी", children: 8, plates: 8 },
      { day: 10, code: 3, menu: "वरणभात", children: 8, plates: 8 },
      { day: 11, code: 4, menu: "उसळभात (वाटाणा/हरभरा)", children: 9, plates: 9 },
      { day: 12, code: 5, menu: "खिचडी", children: 9, plates: 9 },
      { day: 13, code: 6, menu: "आमटीभात", children: 0, plates: 0, holiday: true },
      { day: 14, code: 7, menu: "उसळभात (मटकी)", children: 9, plates: 9 },
      { day: 15, code: 1, menu: "", children: 0, plates: 0, holiday: true },
      { day: 16, code: 2, menu: "मुगडाळ खिचडी", children: 9, plates: 9 },
      { day: 17, code: 3, menu: "वरणभात", children: 9, plates: 9 },
      { day: 18, code: 4, menu: "उसळभात (वाटाणा/हरभरा)", children: 9, plates: 9 },
      { day: 19, code: 5, menu: "खिचडी", children: 8, plates: 8 },
      { day: 20, code: 6, menu: "आमटीभात", children: 8, plates: 8 },
      { day: 21, code: 7, menu: "उसळभात (मटकी)", children: 7, plates: 7 },
      { day: 22, code: 1, menu: "", children: 0, plates: 0, holiday: true },
      { day: 23, code: 2, menu: "मुगडाळ खिचडी", children: 9, plates: 9 },
      { day: 24, code: 3, menu: "वरणभात", children: 8, plates: 8 },
      { day: 25, code: 0, menu: "", children: 0, plates: 0, holiday: true, remarks: "नाताळ सुट्टी" },
      { day: 26, code: 5, menu: "खिचडी", children: 7, plates: 7 },
      { day: 27, code: 6, menu: "आमटीभात", children: 8, plates: 8 },
      { day: 28, code: 7, menu: "उसळभात (मटकी)", children: 6, plates: 6 },
      { day: 29, code: 0, menu: "", children: 0, plates: 0, holiday: true },
      { day: 30, code: 2, menu: "मुगडाळ खिचडी", children: 7, plates: 7 },
      { day: 31, code: 3, menu: "वरणभात", children: 8, plates: 8 }
    ];

    dec2019Records.forEach(item => {
      const dateStr = `2019-12-${String(item.day).padStart(2, '0')}`;
      const rec = this.calculateDay(dateStr, item.children, item.menu, item.plates);
      if (item.holiday) rec.isHoliday = true;
      if (item.remarks) rec.remarks = item.remarks;
      this.data.records[dateStr] = rec;
    });

    this.data.initialSampleLoaded = true;
    this.saveState();
  },

  /**
   * Helper: Calculate current academic financial year (1 April to 31 March)
   * e.g., '2026-2027'
   */
  getCurrentAcademicYear() {
    const today = new Date();
    const currYear = today.getFullYear();
    const currMonth = today.getMonth() + 1; // 1 to 12
    const acadStart = (currMonth >= 4) ? currYear : (currYear - 1);
    const acadEnd = acadStart + 1;
    return `${acadStart}-${acadEnd}`;
  },

  /**
   * Get Today's local date string formatted as YYYY-MM-DD (Timezone-safe Indian Standard Time)
   */
  getTodayDateString() {
    const now = new Date();
    const yr = now.getFullYear();
    const mo = String(now.getMonth() + 1).padStart(2, '0');
    const da = String(now.getDate()).padStart(2, '0');
    return `${yr}-${mo}-${da}`;
  },

  /**
   * Get Current local month string formatted as YYYY-MM
   */
  getCurrentMonthString() {
    const now = new Date();
    const yr = now.getFullYear();
    const mo = String(now.getMonth() + 1).padStart(2, '0');
    return `${yr}-${mo}`;
  },

  /**
   * Set up today's date and month pickers and auto-select current academic year
   */
  setupDatePickers() {
    const todayStr = this.getTodayDateString();
    const monthStr = this.getCurrentMonthString();

    const entryDateInput = document.getElementById('entryDate');
    if (entryDateInput) {
      entryDateInput.value = todayStr;
    }

    const regMonth = document.getElementById('registerMonthSelect');
    if (regMonth) regMonth.value = monthStr;

    const exMonth = document.getElementById('monthlyExcelPicker');
    if (exMonth) exMonth.value = monthStr;

    const fbMonth = document.getElementById('formbMonthPicker');
    if (fbMonth) fbMonth.value = monthStr;

    const expMonth = document.getElementById('exportMonthSelect');
    if (expMonth) expMonth.value = monthStr;

    const riceMonth = document.getElementById('riceMonthlyPicker');
    if (riceMonth) riceMonth.value = monthStr;

    const bulkMonth = document.getElementById('bulkMonthInput');
    if (bulkMonth) bulkMonth.value = monthStr;

    // Academic Year Auto-Selection (1 April to 31 March)
    const currentFinYear = this.getCurrentAcademicYear();
    const yearlySelect = document.getElementById('yearlyYearSelect');
    if (yearlySelect) {
      const [startYr, endYr] = currentFinYear.split('-');
      const shortLabel = `सन ${startYr}-${String(endYr).slice(-2)}`;
      if (!Array.from(yearlySelect.options).some(o => o.value === currentFinYear)) {
        const newOpt = document.createElement('option');
        newOpt.value = currentFinYear;
        newOpt.textContent = shortLabel;
        yearlySelect.insertBefore(newOpt, yearlySelect.firstChild);
      }
      yearlySelect.value = currentFinYear;
    }

    const riceYearlySelect = document.getElementById('riceYearlyYearSelect');
    if (riceYearlySelect) {
      const [startYr, endYr] = currentFinYear.split('-');
      const shortLabel = `सन ${startYr}-${String(endYr).slice(-2)}`;
      if (!Array.from(riceYearlySelect.options).some(o => o.value === currentFinYear)) {
        const newOpt = document.createElement('option');
        newOpt.value = currentFinYear;
        newOpt.textContent = shortLabel;
        riceYearlySelect.insertBefore(newOpt, riceYearlySelect.firstChild);
      }
      riceYearlySelect.value = currentFinYear;
    }
  },

  /**
   * Populate Menu dropdown options
   */
  populateMenuDropdown() {
    const menuSelect = document.getElementById('entryMenu');
    if (!menuSelect) return;

    const currentVal = menuSelect.value;
    menuSelect.innerHTML = '';
    
    this.data.menus.forEach(menu => {
      if (menu.id === 'holiday') return; // Handled by toggle
      const opt = document.createElement('option');
      opt.value = menu.name;
      opt.textContent = menu.name;
      menuSelect.appendChild(opt);
    });

    const dateInput = document.getElementById('entryDate');
    const dateStr = dateInput ? dateInput.value : '';
    const defMenu = dateStr ? this.getDefaultMenuForDay(dateStr) : '';

    if (this.data.menus.some(m => m.name === currentVal)) {
      menuSelect.value = currentVal;
    } else if (defMenu && this.data.menus.some(m => m.name === defMenu)) {
      menuSelect.value = defMenu;
    }
  },

  /**
   * Prompt to permanently add a new menu to configuration
   */
  promptAddNewMenu() {
    const menuName = prompt('नवीन मेन्यूचे नाव टाका (उदा. मटकी पुलाव, हरभरा उसळ, सोयाबीन भात):');
    if (!menuName || !menuName.trim()) return;

    const trimmedName = menuName.trim();
    // Check if already exists
    if (this.data.menus.some(m => m.name === trimmedName)) {
      this.showToast('हा मेन्यू आधीच यादीमध्ये अस्तित्वात आहे.', 'warning');
      return;
    }

    const pulseListStr = Object.keys(this.data.ingredients)
      .filter(k => this.data.ingredients[k].category === 'pulse')
      .map(k => `${k} (${this.data.ingredients[k].name})`)
      .join(', ');

    const pulseKey = prompt(`या मेन्यूसाठी मुख्य कडधान्य/डाळ कोड निवडा (${pulseListStr}):`, 'tur_dal');
    const validPulse = (pulseKey && this.data.ingredients[pulseKey.trim()]) ? pulseKey.trim() : 'tur_dal';

    this.data.menus.push({
      id: `custom_${Date.now()}`,
      name: trimmedName,
      pulseKey: validPulse,
      dayCode: 0,
      dayName: "विशेष मेन्यू"
    });

    this.saveState(false, true);
    this.refreshAllViews();
    const sel = document.getElementById('entryMenu');
    if (sel) sel.value = trimmedName;
    this.onMenuSelectChange();
    this.showToast(`✅ '${trimmedName}' मेन्यू यशस्वीरित्या जोडला गेला!`, 'success');
  },

  /**
   * Edit currently selected menu (rename or change pulse)
   */
  editCurrentSelectedMenu() {
    const menuSelect = document.getElementById('entryMenu');
    if (!menuSelect) return;
    const currentName = menuSelect.value;
    if (currentName === '__custom__' || currentName === 'सुट्टी') {
      this.showToast('कृपया संपादित करण्यासाठी नियमित मेन्यू निवडा.', 'warning');
      return;
    }

    const menuObj = this.data.menus.find(m => m.name === currentName);
    if (!menuObj) return;

    const newName = prompt(`'${currentName}' मेन्यूचे नवीन नांव टाका:`, menuObj.name);
    if (!newName || !newName.trim()) return;

    const pulseListStr = Object.keys(this.data.ingredients)
      .filter(k => this.data.ingredients[k].category === 'pulse')
      .map(k => `${k} (${this.data.ingredients[k].name})`)
      .join(', ');

    const newPulse = prompt(`या मेन्यूसाठी कडधान्य/डाळ कोड टाका (${pulseListStr}):`, menuObj.pulseKey || 'tur_dal');

    menuObj.name = newName.trim();
    if (newPulse && this.data.ingredients[newPulse.trim()]) {
      menuObj.pulseKey = newPulse.trim();
    }

    this.saveState(false, true);
    this.refreshAllViews();
    menuSelect.value = menuObj.name;
    this.onMenuSelectChange();
    this.showToast(`✅ '${menuObj.name}' मेन्यू अद्ययावत झाला!`, 'success');
  },

  /**
   * Derive reflected menu name based on selected grains/pulses
   */
  getReflectedMenuName(selectedMenu, isHoliday, customMenuInputVal, grainsList) {
    if (isHoliday) return "सुट्टी";
    if (customMenuInputVal && customMenuInputVal.trim()) return customMenuInputVal.trim();

    // 1. If an existing recognized menu name was selected, respect it directly!
    if (selectedMenu && selectedMenu !== '__custom__' && selectedMenu !== 'इतर मेन्यू' && selectedMenu !== 'सुट्टी') {
      const known = this.data.menus.find(m => m.name === selectedMenu);
      if (known) return known.name;
    }

    // 2. If grainsList was explicitly selected in manual mode:
    if (Array.isArray(grainsList) && grainsList.length > 0) {
      const nonRice = grainsList.filter(k => k !== 'rice');
      const hasRice = grainsList.includes('rice');

      if (nonRice.length === 0) {
        return hasRice ? "साधा भात" : "सुट्टी";
      }

      // Check if user has selected moong + tur_dal (मूग शेवग्याचे वरण (तूरडाळ व मूग))
      if (nonRice.length === 2 && nonRice.includes('moong') && nonRice.includes('tur_dal')) {
        return "मूग शेवग्याचे वरण (तूरडाळ व मूग)";
      }

      // Check if user has a configured menu specifically for this single pulse
      if (nonRice.length === 1) {
        const pk = nonRice[0];
        const matchingMenu = this.data.menus.find(m => m.pulseKey === pk);
        if (matchingMenu) return matchingMenu.name;
      }

      const pulseNames = nonRice.map(k => (this.data.ingredients[k] ? this.data.ingredients[k].name : k));

      if (nonRice.length === 1) {
        return hasRice ? `उसळभात (${pulseNames[0]})` : `${pulseNames[0]} उसळ`;
      }

      return hasRice ? `उसळभात (${pulseNames.join(', ')})` : `${pulseNames.join(', ')} उसळ`;
    }

    return selectedMenu || "वरणभात";
  },

  /**
   * Universal display menu name resolver for registers, monthly matrix, and exports
   * Strictly synchronized with the actual grains and pulses consumed in that day's record!
   */
  getDisplayMenuName(rec) {
    if (!rec) return "वरणभात (तूरडाळ)";
    if (rec.isHoliday || rec.children === 0) {
      return (rec.isHoliday && rec.remarks && rec.remarks.trim()) ? rec.remarks.trim() : "सुट्टी";
    }

    const q = rec.quantities || {};
    const pulseKeys = ['moong_dal', 'tur_dal', 'masoor_dal', 'matki', 'moong', 'chavali', 'chana', 'vatana', 'soyavadi'];
    const activePulses = pulseKeys.filter(pk => q[pk] && q[pk] > 0.0001);

    // 1. DUAL PULSE: मूग (moong) + तूरडाळ (tur_dal) -> मूग शेवग्याचे वरण (तूरडाळ व मूग)
    if (activePulses.includes('moong') && activePulses.includes('tur_dal')) {
      return "मूग शेवग्याचे वरण (तूरडाळ व मूग)";
    }

    // 2. SINGLE PULSE: Exactly 1 pulse consumed on this day
    if (activePulses.length === 1) {
      const pk = activePulses[0];
      switch (pk) {
        case 'moong_dal':
          return "मूगडाळ खिचडी (मूगडाळ)";
        case 'tur_dal':
          if (rec.menuName && rec.menuName.includes('वरण')) return "वरणभात (तूरडाळ)";
          return "मसालेभात (तूरडाळ)";
        case 'masoor_dal':
          if (rec.menuName && rec.menuName.includes('खिचडी')) return "मसूरडाळ खिचडी (मसूरडाळ)";
          return "मसूरी पुलाव (मसूरडाळ)";
        case 'matki':
          return "मटकी उसळभात (मटकी)";
        case 'moong':
          return "मूग उसळभात (मूग)";
        case 'chavali':
          return "चवळी खिचडी (चवळी)";
        case 'chana':
          return "हरभरा उसळभात (हरभरा)";
        case 'vatana':
          if (rec.menuName && rec.menuName.includes('मटार')) return "मटार पुलाव (वाटाणा)";
          if (rec.dayCode === 5) return "मटार पुलाव (वाटाणा)";
          return "व्हेजिटेबल पुलाव (वाटाणा)";
        case 'soyavadi':
          return "सोयाबीन पुलाव (सोयावडी)";
      }
    }

    // 3. COMBINATION PULSES: e.g. वाटाणा + हरभरा
    if (activePulses.length > 1) {
      if (activePulses.includes('vatana') && activePulses.includes('chana')) {
        return "उसळभात (वाटाणा व हरभरा)";
      }
      const pulseNames = activePulses.map(k => (this.data.ingredients[k] ? this.data.ingredients[k].name : k));
      return `उसळभात (${pulseNames.join(', ')})`;
    }

    // 4. ONLY RICE CONSUMED (0 pulse days: गोड भात / पूरक आहार)
    if (q.rice && q.rice > 0) {
      if (rec.menuName && (rec.menuName.includes('नॉन') || rec.menuName.includes('अंडी') || rec.menuName.includes('पूरक'))) {
        return "पूरक आहार (अंडी / केळी)";
      }
      return "गोड भात (गुळ साखर)";
    }

    // 5. If no quantities recorded yet (planned day or empty day), resolve from 4-week timetable
    if (rec.date) {
      const defMenu = this.getDefaultMenuForDay(rec.date);
      if (defMenu && defMenu !== 'सुट्टी') return defMenu;
    }

    // 6. Existing valid menu name fallback
    if (rec.menuName && rec.menuName.trim() && rec.menuName !== 'इतर मेन्यू' && rec.menuName !== '__custom__' && rec.menuName !== 'सुट्टी') {
      return rec.menuName.trim();
    }

    return "वरणभात (तूरडाळ)";
  },

  /**
   * Handler when Menu dropdown changes
   */
  onMenuSelectChange() {
    const menuSelect = document.getElementById('entryMenu');
    const customRow = document.getElementById('customMenuRow');
    if (!menuSelect) return;

    if (menuSelect.value === '__custom__') {
      if (customRow) customRow.style.display = 'flex';
    } else {
      if (customRow) customRow.style.display = 'none';
      
      // If in manual mode, pre-tick matching grain/pulse
      const menuObj = this.data.menus.find(m => m.name === menuSelect.value);
      if (menuObj) {
        document.querySelectorAll('.grain-select-cb').forEach(cb => {
          if (cb.dataset.key === 'rice') {
            cb.checked = true;
          } else if (!menuObj.pulseKey || menuObj.pulseKey === 'nil' || menuObj.pulseKey === 'none') {
            cb.checked = false; // Only rice used for nil (God Bhat / Non-veg)
          } else if (menuSelect.value.includes('शेवग्याचे वरण') || (menuObj.pulseKeys && menuObj.pulseKeys.length > 1)) {
            const keys = menuObj.pulseKeys || ['moong', 'tur_dal'];
            cb.checked = keys.includes(cb.dataset.key);
          } else if (menuSelect.value.includes('वाटाणा/हरभरा')) {
            cb.checked = (cb.dataset.key === 'vatana' || cb.dataset.key === 'chana');
          } else {
            cb.checked = (cb.dataset.key === menuObj.pulseKey);
          }
        });
      }
    }
    this.onInputsChanged();
  },

  /**
   * Handler when Grain Selection Mode changes (auto vs manual)
   */
  onGrainModeChange(mode) {
    const manualBox = document.getElementById('manualGrainsSelectionBox');
    if (mode === 'manual') {
      if (manualBox) manualBox.style.display = 'block';
      this.renderManualGrainsCheckboxes();
    } else {
      if (manualBox) manualBox.style.display = 'none';
    }
    this.onInputsChanged();
  },

  /**
   * Render dynamic checkboxes for manual grain/pulse selection in Daily Entry
   */
  renderManualGrainsCheckboxes(selectedList = null) {
    const grid = document.getElementById('manualGrainsCheckboxGrid');
    if (!grid) return;

    let activeKeys = selectedList;
    if (!activeKeys) {
      const currentChecked = [];
      document.querySelectorAll('.grain-select-cb:checked').forEach(cb => currentChecked.push(cb.dataset.key));
      if (currentChecked.length > 0) {
        activeKeys = currentChecked;
      } else {
        const menuSelect = document.getElementById('entryMenu');
        const menuObj = this.data.menus.find(m => m.name === menuSelect?.value);
        const activePulse = menuObj ? menuObj.pulseKey : 'tur_dal';
        activeKeys = ['rice', activePulse];
      }
    }

    grid.innerHTML = '';
    const grains = Object.keys(this.data.ingredients).filter(k => {
      const cat = this.data.ingredients[k].category;
      return cat === 'pulse' || cat === 'grain' || cat === 'other';
    });

    grains.forEach(key => {
      const ing = this.data.ingredients[key];
      const isChecked = activeKeys.includes(key);
      const emoji = ing.category === 'grain' ? '🍚' : (ing.category === 'pulse' ? '🥣' : '🌾');

      const label = document.createElement('label');
      label.className = 'checkbox-chip';
      label.innerHTML = `
        <input type="checkbox" class="grain-select-cb" data-key="${key}" ${isChecked ? 'checked' : ''} onchange="app.onInputsChanged()">
        <span>${emoji} ${ing.name} (${ing.defaultRate} ${ing.unit})</span>
      `;
      grid.appendChild(label);
    });
  },

  /**
   * Bind DOM Event Listeners
   */
  bindEvents() {
    // Daily entry triggers
    const entryDate = document.getElementById('entryDate');
    if (entryDate) {
      entryDate.addEventListener('change', () => this.onDateChanged());
    }

    const entryChildren = document.getElementById('entryChildren');
    if (entryChildren) {
      entryChildren.addEventListener('input', () => this.onInputsChanged());
    }

    const entryMenu = document.getElementById('entryMenu');
    if (entryMenu) {
      entryMenu.addEventListener('change', () => this.onMenuSelectChange());
    }

    const entryCustomMenuName = document.getElementById('entryCustomMenuName');
    if (entryCustomMenuName) {
      entryCustomMenuName.addEventListener('input', () => this.onInputsChanged());
    }

    const entryHolidayToggle = document.getElementById('entryHolidayToggle');
    if (entryHolidayToggle) {
      entryHolidayToggle.addEventListener('change', () => this.onHolidayToggleChanged());
    }

    // Drag and drop for Excel
    const dropzone = document.getElementById('excelDropzone');
    if (dropzone) {
      dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.classList.add('dragover');
      });
      dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
      dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('dragover');
        if (e.dataTransfer.files.length > 0) {
          this.handleExcelFileUpload({ target: { files: e.dataTransfer.files } });
        }
      });
    }

    // Auto-save school & officers details on input so they are never lost
    ['setSchoolName', 'setUdise', 'setCentre', 'setTaluka', 'setDistrict', 'setPat', 'setPatPrimary', 'setPatUpper', 'setHeadmaster', 'setPresident', 'setAssistantTeacher', 'setCookName', 'setFuelRate', 'setFuelRatePrimary', 'setFuelRateUpper', 'setCookHonorarium', 'setCookCount'].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', () => this.autoSaveSchoolSettings());
      }
    });

    // Window Print setup for A4 fit & Dynamic Document Title
    window.addEventListener('beforeprint', () => {
      const printSlip = document.getElementById('printSlipContainer');
      const isFormB = this.currentTab === 'formb' || (this.currentTab === 'reports' && this.activeReportsSubtab === 'formb') || document.body.classList.contains('print-formb');
      const isTaste = this.currentTab === 'taste' || document.body.classList.contains('print-taste') || document.body.classList.contains('printing-taste');
      const isRiceMonthly = this.currentTab === 'ricemonthly' || (this.currentTab === 'reports' && this.activeReportsSubtab === 'ricemonthly') || document.body.classList.contains('print-rice-monthly');
      const isRiceYearly = this.currentTab === 'riceyearly' || (this.currentTab === 'reports' && this.activeReportsSubtab === 'riceyearly') || document.body.classList.contains('print-rice-yearly');
      const isMonthly = this.currentTab === 'monthly' || (this.currentTab === 'reports' && (this.activeReportsSubtab === 'monthly' || !this.activeReportsSubtab)) || document.body.classList.contains('print-monthly');
      const isYearly = this.currentTab === 'yearly' || (this.currentTab === 'reports' && this.activeReportsSubtab === 'yearly') || document.body.classList.contains('print-yearly');

      if (isFormB) {
        if (printSlip) printSlip.innerHTML = '';
        if (typeof this.setPrintPageOrientation === 'function') {
          this.setPrintPageOrientation('portrait', 'A4', '6mm 10mm 6mm 10mm');
        }
        document.body.classList.remove('print-landscape', 'print-monthly', 'print-yearly', 'print-register', 'print-slip', 'print-taste', 'printing-taste', 'print-rice-monthly', 'print-rice-yearly');
        document.body.classList.add('print-formb', 'print-portrait');
        const fbPicker = document.getElementById('formbMonthPicker');
        const ym = fbPicker ? fbPicker.value : '';
        const mName = ym ? this.getMonthNameMarathi(ym) : '';
        this.preparePrintReportTitle('प्रपत्र_ब', mName ? `${mName}_${ym.split('-')[0]}` : ym);
      } else if (isTaste) {
        if (printSlip) printSlip.innerHTML = '';
        if (typeof this.setPrintPageOrientation === 'function') {
          this.setPrintPageOrientation('portrait', 'A4', '8mm 11mm 8mm 11mm');
        }
        document.body.classList.remove('print-landscape', 'print-monthly', 'print-yearly', 'print-register', 'print-slip', 'print-formb', 'print-rice-monthly', 'print-rice-yearly');
        document.body.classList.add('print-taste', 'print-portrait');
        const tMonth = document.getElementById('tasteMonthSelect');
        const ym = tMonth ? tMonth.value : '';
        const mName = ym ? this.getMonthNameMarathi(ym) : '';
        this.preparePrintReportTitle('चव_नोंदवही', mName ? `${mName}_${ym.split('-')[0]}` : ym);
      } else if (isRiceMonthly) {
        if (printSlip) printSlip.innerHTML = '';
        if (typeof this.setPrintPageOrientation === 'function') {
          this.setPrintPageOrientation('portrait', 'A4', '6mm 10mm 6mm 10mm');
        }
        document.body.classList.remove('print-landscape', 'print-monthly', 'print-yearly', 'print-register', 'print-slip', 'print-taste', 'printing-taste', 'print-formb', 'print-rice-yearly');
        document.body.classList.add('print-rice-monthly', 'print-portrait');
        const picker = document.getElementById('riceMonthlyPicker');
        const ym = (picker && picker.value) ? picker.value : (this.currentMonth || new Date().toISOString().substring(0, 7));
        const [yrS] = ym.split('-');
        const mName = this.getMonthNameMarathi(ym);
        this.preparePrintReportTitle('तांदूळ_दैनिक_नोंदवही', `${mName}_${yrS}`);
      } else if (isRiceYearly) {
        if (printSlip) printSlip.innerHTML = '';
        if (typeof this.setPrintPageOrientation === 'function') {
          this.setPrintPageOrientation('landscape', 'A4', '6mm 10mm 6mm 10mm');
        }
        document.body.classList.remove('print-portrait', 'print-formb', 'print-monthly', 'print-yearly', 'print-register', 'print-slip', 'print-taste', 'printing-taste', 'print-rice-monthly');
        document.body.classList.add('print-rice-yearly', 'print-landscape');
        const yearSelect = document.getElementById('riceYearlyYearSelect');
        const finYear = yearSelect ? yearSelect.value : this.getCurrentAcademicYear();
        this.preparePrintReportTitle('वार्षिक_तांदूळ_उपयोगिता', finYear);
      } else if (isMonthly) {
        if (printSlip) printSlip.innerHTML = '';
        if (typeof this.setPrintPageOrientation === 'function') {
          this.setPrintPageOrientation('landscape', 'A4', '6mm 10mm 6mm 10mm');
        }
        document.body.classList.remove('print-portrait', 'print-formb', 'print-yearly', 'print-register', 'print-slip', 'print-taste', 'printing-taste', 'print-rice-monthly', 'print-rice-yearly');
        document.body.classList.add('print-monthly', 'print-landscape');
        const mPicker = document.getElementById('monthlyExcelPicker');
        const ym = mPicker ? mPicker.value : '';
        const mName = ym ? this.getMonthNameMarathi(ym) : '';
        this.preparePrintReportTitle('मासिक_अहवाल', mName ? `${mName}_${ym.split('-')[0]}` : ym);
      } else if (isYearly) {
        if (printSlip) printSlip.innerHTML = '';
        if (typeof this.setPrintPageOrientation === 'function') {
          this.setPrintPageOrientation('landscape', 'legal', '5mm 10mm 5mm 10mm');
        }
        document.body.classList.remove('print-portrait', 'print-formb', 'print-monthly', 'print-register', 'print-slip', 'print-taste', 'printing-taste', 'print-rice-monthly', 'print-rice-yearly');
        document.body.classList.add('print-yearly', 'print-landscape');
        const ySelect = document.getElementById('yearlyYearSelect');
        const finYear = ySelect ? ySelect.value : this.getCurrentAcademicYear();
        this.preparePrintReportTitle('वार्षिक_अहवाल', finYear);
      } else if (document.body.classList.contains('print-slip')) {
        // Handled specifically by printDailySlip or Stock Register Print
      } else if (this.currentTab === 'register') {
        if (printSlip) printSlip.innerHTML = '';
        if (typeof this.setPrintPageOrientation === 'function') {
          this.setPrintPageOrientation('landscape', 'A4', '6mm 10mm 6mm 10mm');
        }
        document.body.classList.remove('print-portrait', 'print-formb', 'print-slip', 'print-taste', 'printing-taste', 'print-rice-monthly', 'print-rice-yearly');
        document.body.classList.add('print-landscape');
        const regPicker = document.getElementById('registerMonthSelect');
        const ym = regPicker ? regPicker.value : '';
        const mName = ym ? this.getMonthNameMarathi(ym) : '';
        this.preparePrintReportTitle('दैनिक_नोंदवही', mName ? `${mName}_${ym.split('-')[0]}` : ym);
      } else {
        if (printSlip) printSlip.innerHTML = '';
        if (typeof this.setPrintPageOrientation === 'function') {
          this.setPrintPageOrientation('landscape', 'A4', '6mm 10mm 6mm 10mm');
        }
        document.body.classList.remove('print-portrait', 'print-formb', 'print-slip', 'print-taste', 'printing-taste', 'print-rice-monthly', 'print-rice-yearly');
        document.body.classList.add('print-landscape');
      }
    });

    window.addEventListener('afterprint', () => {
      document.body.classList.remove('print-formb', 'print-taste', 'printing-taste', 'print-portrait', 'print-landscape', 'print-monthly', 'print-yearly', 'print-register', 'print-slip', 'print-rice-monthly', 'print-rice-yearly');
      const printSlip = document.getElementById('printSlipContainer');
      if (printSlip) printSlip.innerHTML = '';
    });

    // Support Browser Back Button in Master Admin Mode
    window.addEventListener('popstate', () => {
      if (this.isAdmin()) {
        const adminModal = document.getElementById('masterAdminModal');
        if (!adminModal || adminModal.style.display === 'none') {
          this.returnToAdminPanel();
        }
      }
    });
  },

  /**
   * Auto-save school & officer metadata quietly to prevent data loss (Delegates to unified handler)
   */
  autoSaveSchoolSettings() {
    this.saveSchoolSettingsFromDOM();
  },

  /**
   * Update header metadata badges
   */
  updateHeaderMeta() {
    const headerSchool = document.getElementById('headerSchoolName');
    if (headerSchool) {
      headerSchool.textContent = `${this.data.settings.schoolName} | केंद्र: ${this.data.settings.centre} | ता. ${this.data.settings.taluka}, जि. ${this.data.settings.district}`;
    }

    const patBadge = document.getElementById('headerPatCount');
    if (patBadge) patBadge.textContent = this.getActivePat();

    const patLbl = document.getElementById('headerPatLabel');
    if (patLbl) {
      patLbl.textContent = 'पट:';
    }

    const secPills = document.querySelectorAll('.section-toggle-btn');
    secPills.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.section === this.activeSection);
    });

    const activeSecBadge = document.getElementById('headerActiveSectionBadge');
    if (activeSecBadge) {
      activeSecBadge.textContent = this.activeSection === 'upper' ? '🎓 इ. ६ ते ८ (उच्च प्राथमिक)' : '🎒 इ. १ ते ५ (प्राथमिक)';
    }

    const todayDate = new Date();
    const todayBadge = document.getElementById('headerTodayText');
    if (todayBadge) {
      todayBadge.textContent = `आज: ${this.formatDateEnglish(todayDate, true)} (${this.getDayNameMarathi(todayDate.toISOString().substring(0, 10))})`;
    }

    const udiseBadge = document.getElementById('headerUdiseCode');
    if (udiseBadge) {
      const activeU = (this.data && this.data.settings && this.data.settings.udise) || (typeof this.getActiveUdise === 'function' ? this.getActiveUdise() : '');
      udiseBadge.textContent = activeU || '27240304501';
    }

    const headerVoPill = document.getElementById('headerViewOnlyModePill');
    if (headerVoPill) {
      headerVoPill.style.display = (typeof this.isViewOnlyMode === 'function' && this.isViewOnlyMode()) ? 'inline-flex' : 'none';
    }

    // 📱 Mobile Modern Header Sync (Exact match to Image 2 design)
    const mobileSchool = document.getElementById('mobileSchoolNameDisplay');
    if (mobileSchool) {
      mobileSchool.textContent = (this.data && this.data.settings && this.data.settings.schoolName) ? this.data.settings.schoolName : 'शाळा थेट पोर्टल';
    }

    const mobileUdise = document.getElementById('mobileUdiseDisplay');
    if (mobileUdise) {
      const activeU = (this.data && this.data.settings && this.data.settings.udise) || (typeof this.getActiveUdise === 'function' ? this.getActiveUdise() : '');
      mobileUdise.textContent = activeU ? `UDISE: ${activeU}` : '';
    }

    const mobileLvlText = document.getElementById('mobileHeaderLevelText');
    const mobileLvlIcon = document.getElementById('mobileHeaderLevelIcon');
    if (mobileLvlText) {
      const lvl = (this.data && this.data.settings && this.data.settings.schoolLevel) || 'both';
      if (lvl === 'primary') {
        mobileLvlText.textContent = 'इ. १ ते ५';
        if (mobileLvlIcon) mobileLvlIcon.textContent = '🎒';
      } else if (lvl === 'upper') {
        mobileLvlText.textContent = 'इ. ६ ते ८';
        if (mobileLvlIcon) mobileLvlIcon.textContent = '🎓';
      } else {
        mobileLvlText.textContent = (this.activeSection === 'upper') ? 'इ. ६ ते ८' : 'इ. १ ते ५';
        if (mobileLvlIcon) mobileLvlIcon.textContent = (this.activeSection === 'upper') ? '🎓' : '🎒';
      }
    }

    // Admin Mode vs Standard School Action Button & Admin Banner
    const mobileActionBtn = document.getElementById('mobileHeaderActionBtn');
    const mobileActionLabel = document.getElementById('mobileHeaderActionLabel');
    const mobileActionIcon = document.getElementById('mobileHeaderActionIcon');
    const adminBanner = document.getElementById('adminReturnBanner');

    const isAdmin = this.isAdmin();
    if (adminBanner) {
      adminBanner.style.display = isAdmin ? 'block' : 'none';
      const adminBannerSchool = document.getElementById('adminBannerSchoolName');
      if (adminBannerSchool) {
        adminBannerSchool.textContent = `${this.data?.settings?.schoolName || ''} (${this.getActiveUdise()})`;
      }
    }

    if (mobileActionBtn && mobileActionLabel) {
      if (isAdmin) {
        mobileActionBtn.style.background = 'linear-gradient(135deg, #d97706 0%, #b45309 100%)';
        mobileActionBtn.style.boxShadow = '0 2px 6px rgba(217, 119, 6, 0.4)';
        mobileActionBtn.title = 'मास्टर ॲडमिन पॅनेलवर परत जा';
        mobileActionBtn.onclick = () => this.returnToAdminPanel();
        if (mobileActionIcon) mobileActionIcon.textContent = '👑';
        mobileActionLabel.textContent = 'ॲडमिन';
      } else {
        mobileActionBtn.style.background = '#ef4444';
        mobileActionBtn.style.boxShadow = '0 2px 6px rgba(239, 68, 68, 0.35)';
        mobileActionBtn.title = 'शाळा सुरक्षितपणे लॉगआउट करा';
        mobileActionBtn.onclick = () => this.logoutSchool();
        if (mobileActionIcon) mobileActionIcon.textContent = '🚪';
        mobileActionLabel.textContent = 'लॉगआउट';
      }
    }
  },

  /**
   * Format date strictly in English numerals (e.g. 17/08/2026 or 17 ऑगस्ट 2026)
   */
  formatDateEnglish(dateObj, withMonthName = false) {
    const d = (dateObj instanceof Date) ? dateObj : new Date(dateObj);
    if (isNaN(d.getTime())) return '';
    const day = String(d.getDate()).padStart(2, '0');
    const year = d.getFullYear();
    if (withMonthName) {
      const marathiMonths = ['जानेवारी', 'फेब्रुवारी', 'मार्च', 'एप्रिल', 'मे', 'जून', 'जुलै', 'ऑगस्ट', 'सप्टेंबर', 'ऑक्टोबर', 'नोव्हेंबर', 'डिसेंबर'];
      return `${d.getDate()} ${marathiMonths[d.getMonth()]} ${year}`;
    }
    const month = String(d.getMonth() + 1).padStart(2, '0');
    return `${day}/${month}/${year}`;
  },

  /**
   * Format time strictly in English numerals (e.g. 06:30 PM)
   */
  formatTimeEnglish(dateObj) {
    const d = (dateObj instanceof Date) ? dateObj : new Date(dateObj);
    if (isNaN(d.getTime())) return '';
    let hours = d.getHours();
    const minutes = String(d.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    return `${hours}:${minutes} ${ampm}`;
  },

  /**
   * Refresh all application tabs and views to reflect updated settings immediately
   */
  refreshAllViews() {
    this.updateHeaderMeta();
    this.populateMenuDropdown();

    const fuelHint = document.getElementById('fuelRateHint');
    if (fuelHint) {
      fuelHint.textContent = `दर: रु. ${this.data.settings.fuelRate || 1.51} प्रति विद्यार्थी`;
    }

    // Refresh active and background tabs
    this.renderDailyRegister();
    this.renderMonthlyExcelSheet();
    this.renderFormB();
    this.renderYearlyReport();
    this.renderRiceMonthlyRegister();
    this.renderRiceYearlyReport();
    this.renderStockView();
    this.renderSettingsView();
    if (this.currentTab === 'bulk-entry') {
      this.renderBulkEntryView();
    }

    // Re-evaluate live calculation on Daily Entry if active
    this.renderQuickAttendanceChips();
    this.renderManualGrainsCheckboxes();
    this.onInputsChanged();
  },

  /**
   * Switch Active Tab
   */
  switchTab(tabId) {
    if (tabId === 'monthly' || tabId === 'formb' || tabId === 'yearly' || tabId === 'ricemonthly' || tabId === 'riceyearly') {
      this.activeReportsSubtab = tabId;
      tabId = 'reports';
    }

    if (tabId === 'tests') {
      const activeUdise = this.getActiveUdise();
      const isAdmin = (sessionStorage.getItem('MDM_ADMIN_LOGGED_IN') === 'true') || 
                      (this.isAdminLoggedIn === true) || 
                      (activeUdise === '9226979531');
      if (!isAdmin) {
        this.showToast('हा विभाग फक्त सिस्टीम ॲडमिनसाठी उपलब्ध आहे.', 'warning');
        tabId = 'daily';
      }
    }

    this.currentTab = tabId;
    document.querySelectorAll('.nav-tab').forEach(t => {
      t.classList.toggle('active', t.dataset.tab === tabId);
    });

    document.querySelectorAll('.bottom-nav-item').forEach(b => {
      b.classList.toggle('active', b.dataset.tab === tabId);
    });

    document.querySelectorAll('.tab-panel').forEach(p => {
      p.classList.toggle('active', p.id === `tab-${tabId}`);
    });

    this.renderCurrentTab();
    if (tabId === 'daily') {
      this.updateDailyEntryViewOnlyBanner();
    }
  },

  /**
   * Switch Reports Sub-tab (मासिक अहवाल, प्रपत्र ब, वार्षिक अहवाल)
   */
  switchReportsSubtab(subtabId) {
    if (!['monthly', 'formb', 'yearly', 'ricemonthly', 'riceyearly'].includes(subtabId)) {
      subtabId = 'monthly';
    }
    this.activeReportsSubtab = subtabId;

    // 1. Update subtab button pills
    document.querySelectorAll('.reports-subtab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.subtab === subtabId);
    });

    // 2. Toggle subtab panels
    const panels = {
      monthly: document.getElementById('subtab-panel-monthly'),
      formb: document.getElementById('subtab-panel-formb'),
      yearly: document.getElementById('subtab-panel-yearly'),
      ricemonthly: document.getElementById('subtab-panel-ricemonthly'),
      riceyearly: document.getElementById('subtab-panel-riceyearly')
    };

    Object.keys(panels).forEach(k => {
      const p = panels[k];
      if (p) {
        if (k === subtabId) {
          p.style.display = 'block';
          p.classList.add('active');
        } else {
          p.style.display = 'none';
          p.classList.remove('active');
        }
      }
    });

    // 3. Render specific report
    if (subtabId === 'monthly') {
      this.renderMonthlyExcelSheet();
    } else if (subtabId === 'formb') {
      this.renderFormB();
    } else if (subtabId === 'yearly') {
      this.renderYearlyReport();
    } else if (subtabId === 'ricemonthly') {
      this.renderRiceMonthlyRegister();
    } else if (subtabId === 'riceyearly') {
      this.renderRiceYearlyReport();
    }
  },

  openMobileMoreDrawer() {
    const drawer = document.getElementById('mobileMoreDrawer');
    if (drawer) {
      drawer.style.display = 'flex';
      setTimeout(() => drawer.classList.add('open'), 10);
    }
  },

  closeMobileMoreDrawer(e) {
    if (e && e.target && e.target.closest('.mobile-drawer-content') && !e.target.classList.contains('drawer-close-btn') && !e.target.closest('.drawer-tile')) return;
    const drawer = document.getElementById('mobileMoreDrawer');
    if (drawer) {
      drawer.classList.remove('open');
      setTimeout(() => { drawer.style.display = 'none'; }, 220);
    }
  },

  /**
   * Render view for currently active tab
   */
  renderCurrentTab() {
    switch (this.currentTab) {
      case 'dashboard':
        this.renderDashboardCards();
        break;
      case 'daily':
        this.onDateChanged();
        break;
      case 'register':
        this.renderDailyRegister();
        break;
      case 'reports':
        this.switchReportsSubtab(this.activeReportsSubtab || 'monthly');
        break;
      case 'monthly':
        this.switchReportsSubtab('monthly');
        break;
      case 'formb':
        this.switchReportsSubtab('formb');
        break;
      case 'yearly':
        this.switchReportsSubtab('yearly');
        break;
      case 'ricemonthly':
        this.switchReportsSubtab('ricemonthly');
        break;
      case 'riceyearly':
        this.switchReportsSubtab('riceyearly');
        break;
      case 'taste':
        this.onTasteTabOpen();
        break;
      case 'stock':
        this.renderStockView();
        break;
      case 'bulk-entry':
        this.renderBulkEntryView();
        break;
      case 'settings':
        this.renderSettingsView();
        break;
      case 'tests':
        testSuite.runAllTests();
        break;
    }
  },

  /**
   * Render Mobile Dashboard Cards & Summary
   */
  renderDashboardCards() {
    try {
      const today = new Date();
      const pad = (n) => String(n).padStart(2, '0');
      const dateStr = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;

      // 1. Date display in Marathi
      const dateEl = document.getElementById('dashTodayDate');
      if (dateEl) {
        const dayName = this.getDayNameMarathi(dateStr);
        const months = ['जानेवारी', 'फेब्रुवारी', 'मार्च', 'एप्रिल', 'मे', 'जून', 'जुलै', 'ऑगस्ट', 'सप्टेंबर', 'ऑक्टोबर', 'नोव्हेंबर', 'डिसेंबर'];
        const formattedDate = `${dayName ? dayName + ', ' : ''}${today.getDate()} ${months[today.getMonth()]} ${today.getFullYear()}`;
        dateEl.textContent = formattedDate;
      }

      // 2. Today's Menu display
      const menuEl = document.getElementById('dashTodayMenu');
      if (menuEl) {
        const activeRecs = (typeof this.getActiveRecords === 'function') ? this.getActiveRecords() : (this.data?.records || {});
        const existingRec = activeRecs ? activeRecs[dateStr] : null;
        if (existingRec) {
          if (existingRec.isHoliday) {
            menuEl.textContent = '🏖️ आज सुट्टी आहे';
          } else {
            menuEl.textContent = existingRec.menuName || 'मूगडाळ खिचडी';
          }
        } else {
          const defaultMenu = (typeof this.getDefaultMenuForDay === 'function') ? this.getDefaultMenuForDay(dateStr) : 'मूगडाळ खिचडी';
          const dayCode = (typeof this.getDayCode === 'function') ? this.getDayCode(dateStr) : 0;
          if (dayCode === 1) {
            menuEl.textContent = '🏖️ आज रविवार (सुट्टी)';
          } else {
            menuEl.textContent = defaultMenu || 'मूगडाळ खिचडी';
          }
        }
      }

      // 3. School Total Enrollment
      const patEl = document.getElementById('dashTotalPat');
      if (patEl) {
        const level = (this.data && this.data.settings && this.data.settings.schoolLevel) || 'both';
        const pPat = parseInt(this.data?.settings?.patPrimary !== undefined ? this.data.settings.patPrimary : this.data?.settings?.pat) || 0;
        const uPat = parseInt(this.data?.settings?.patUpper) || 0;

        if (level === 'primary') {
          const pat = pPat || this.getActivePat('primary') || 0;
          patEl.textContent = `${pat} विद्यार्थी (इ. १ ते ५ प्राथमिक)`;
        } else if (level === 'upper') {
          const pat = uPat || this.getActivePat('upper') || 0;
          patEl.textContent = `${pat} विद्यार्थी (इ. ६ ते ८ उच्च प्राथमिक)`;
        } else {
          const total = pPat + uPat;
          if (uPat > 0 && pPat > 0) {
            patEl.textContent = `${total} विद्यार्थी (प्राथ: ${pPat}, उच्च: ${uPat})`;
          } else {
            patEl.textContent = `${total || pPat || uPat} विद्यार्थी`;
          }
        }
      }
    } catch (err) {
      console.warn('renderDashboardCards notice:', err);
    }
  },

  // =========================================================================
  // CORE CALCULATION ENGINE
  // =========================================================================

  /**
   * Get Marathi Day Name from YYYY-MM-DD
   */
  getDayNameMarathi(dateStr) {
    const dayOfWeek = new Date(dateStr + "T12:00:00").getDay(); // 0 = Sun, 1 = Mon ... 6 = Sat
    const map = ["रविवार", "सोमवार", "मंगळवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार"];
    return map[dayOfWeek];
  },

  /**
   * Get Short Marathi Day Name (रवि, सोम, मंगळ, बुध, गुरू, शुक्र, शनि)
   */
  getDayShortMarathi(dateStr) {
    const dayOfWeek = new Date(dateStr + "T12:00:00").getDay();
    const map = ["रवि", "सोम", "मंगळ", "बुध", "गुरू", "शुक्र", "शनि"];
    return map[dayOfWeek] || '';
  },

  /**
   * Get Day Code (0=सुट्टी, 1=रविवार, 2=सोमवार, 3=मंगळवार, 4=बुधवार, 5=गुरुवार, 6=शुक्रवार, 7=शनिवार)
   */
  getDayCode(dateStr) {
    const dayOfWeek = new Date(dateStr + "T12:00:00").getDay();
    if (dayOfWeek === 0) return 1; // 1 = रविवार
    return dayOfWeek + 1; // 2=Mon, 3=Tue, 4=Wed, 5=Thu, 6=Fri, 7=Sat
  },

  /**
   * Get Default Menu for a given Date based on Official 4-Week Cycle:
   * आठवडा 1 (तारीख 1 ते 7): व्हेजिटेबल पुलाव, मूगडाळ खिचडी, मूग शेवग्याचे वरण, चवळी खिचडी, मटकी उसळभात, मसालेभात
   * आठवडा 2 (तारीख 8 ते 14): सोयाबीन पुलाव, मसूरी पुलाव, मूग शेवग्याचे वरण, मटार पुलाव, मूगडाळ खिचडी, मटकी उसळभात
   * आठवडा 3 (तारीख 15 ते 20): व्हेजिटेबल पुलाव, मूगडाळ खिचडी, मूग शेवग्याचे वरण, चवळी खिचडी, मटकी उसळभात, मसालेभात
   * आठवडा 4 (तारीख 21 ते 31): सोयाबीन पुलाव, मसूरी पुलाव, मूग शेवग्याचे वरण, मटार पुलाव, मूगडाळ खिचडी, मटकी उसळभात
   */
  getDefaultMenuForDay(dateStr) {
    const dayCode = this.getDayCode(dateStr);
    if (dayCode === 1) return "सुट्टी"; // 1 = रविवार

    let dayNum = 1;
    if (dateStr && typeof dateStr === 'string' && dateStr.length >= 10) {
      dayNum = parseInt(dateStr.substring(8, 10), 10) || 1;
    }

    // आठवडा 1 (तारीख 1 ते 7) आणि आठवडा 3 (तारीख 15 ते 20)
    const isWeek1or3 = (dayNum >= 1 && dayNum <= 7) || (dayNum >= 15 && dayNum <= 20);

    if (isWeek1or3) {
      switch (dayCode) {
        case 2: return "व्हेजिटेबल पुलाव (वाटाणा)"; // सोमवार (वाटाणे)
        case 3: return "मूगडाळ खिचडी (मूगडाळ)";    // मंगळवार (मूगडाळ)
        case 4: return "मूग शेवग्याचे वरण (तूरडाळ व मूग)"; // बुधवार (मूग, तूरडाळ)
        case 5: return "चवळी खिचडी (चवळी)";       // गुरुवार (चवळी)
        case 6: return "मटकी उसळभात (मटकी)";      // शुक्रवार (मटकी)
        case 7: return "मसालेभात (तूरडाळ)";         // शनिवार (तूरडाळ)
      }
    } else {
      // आठवडा 2 (तारीख 8 ते 14) आणि आठवडा 4/5 (तारीख 21 ते 31)
      switch (dayCode) {
        case 2: return "सोयाबीन पुलाव (सोयावडी)";    // सोमवार (सोयाबीन वडी)
        case 3: return "मसूरी पुलाव (मसूरडाळ)";       // मंगळवार (मसूरडाळ)
        case 4: return "मूग शेवग्याचे वरण (तूरडाळ व मूग)"; // बुधवार (मूग, तूरडाळ)
        case 5: return "मटार पुलाव (वाटाणा)";       // गुरुवार (वाटाणे)
        case 6: return "मूगडाळ खिचडी (मूगडाळ)";    // शुक्रवार (मूगडाळ)
        case 7: return "मटकी उसळभात (मटकी)";      // शनिवार (मटकी)
      }
    }

    const matchingMenus = this.data.menus.filter(m => m.dayCode === dayCode);
    if (matchingMenus.length > 0) {
      return matchingMenus[matchingMenus.length - 1].name;
    }
    return "मूगडाळ खिचडी (मूगडाळ)";
  },

  /**
   * Generate an empty day object
   */
  calculateEmptyDay(dateStr) {
    const dayName = this.getDayNameMarathi(dateStr);
    const dayCode = this.getDayCode(dateStr);
    const isSunday = (dayCode === 1);

    return {
      date: dateStr,
      dayName: isSunday ? "रविवार" : dayName,
      dayCode: dayCode,
      isHoliday: isSunday,
      menuName: isSunday ? "सुट्टी" : this.getDefaultMenuForDay(dateStr),
      children: 0,
      plates: 0,
      fuelCost: 0,
      remarks: "",
      quantities: {}
    };
  },

  /**
   * Main calculation engine method: Computes all ingredient quantities exactly
   * @param {string} dateStr - 'YYYY-MM-DD'
   * @param {number} childrenCount - Beneficiary count
   * @param {string} [menuNameOverride] - Optional selected menu
   * @param {number} [platesOverride] - Optional plates count (defaults to children)
   * @param {Array<string>} [customGrainsList] - Optional explicit list of selected ingredient keys
   * @param {string} [sectionOverride] - Optional section override ('primary' or 'upper')
   */
  calculateDay(dateStr, childrenCount, menuNameOverride, platesOverride, customGrainsList, sectionOverride) {
    const section = sectionOverride || this.activeSection || 'primary';
    const dayName = this.getDayNameMarathi(dateStr);
    const dayCode = this.getDayCode(dateStr);
    const children = Math.max(0, parseInt(childrenCount) || 0);
    const plates = (platesOverride !== undefined && platesOverride !== null) ? Math.max(0, parseInt(platesOverride) || 0) : children;

    const isSunday = (dayCode === 1);
    let selectedMenu = menuNameOverride || this.getDefaultMenuForDay(dateStr);

    const isHoliday = isSunday || selectedMenu === "सुट्टी" || children === 0;

    const quantities = {};
    let fuelCost = 0;
    const activeFuelRate = this.getActiveFuelRate(section);

    if (!isHoliday && children > 0) {
      if (Array.isArray(customGrainsList) && customGrainsList.length > 0) {
        // MANUAL MODE: Calculate only explicitly selected grains/pulses using section rate
        customGrainsList.forEach(key => {
          const rate = this.getIngredientRate(key, section, dateStr);
          if (rate > 0) {
            quantities[key] = +(children * rate).toFixed(4);
          }
        });
      } else {
        // AUTO MODE: Derive grains based on Menu configuration
        // 1. Rice (तांदूळ)
        const riceRate = this.getIngredientRate('rice', section, dateStr);
        quantities.rice = +(children * riceRate).toFixed(4);

        // 2. Pulse / Dal based on Menu
        let menuObj = this.data.menus.find(m => m.name === selectedMenu);
        if (!menuObj) {
          const normSel = selectedMenu.replace(/मु/g, 'मू').replace(/\s*\(.*?\)/, '').trim();
          menuObj = this.data.menus.find(m => m.name.replace(/मु/g, 'मू').replace(/\s*\(.*?\)/, '').trim() === normSel);
          if (!menuObj) {
            menuObj = this.data.menus.find(m => m.name.includes(selectedMenu) || selectedMenu.includes(m.name) || m.name.includes(normSel) || normSel.includes(m.name.replace(/\s*\(.*?\)/, '').trim()));
            if (!menuObj) {
              const defName = this.getDefaultMenuForDay(dateStr);
              menuObj = this.data.menus.find(m => m.name === defName);
              if (!menuObj) {
                menuObj = this.data.menus.find(m => m.dayCode === dayCode);
              }
            }
          }
        }

        // Special handling for dual-pulse menu: "मूग शेवग्याचे वरण" (Primary: मूग 10g + तूरडाळ 10g; Upper: मूग 15g + तूरडाळ 15g)
        if (selectedMenu.includes('शेवग्याचे वरण') || (menuObj && menuObj.pulseSplit)) {
          const pulseMult = (section === 'upper') ? 1.5 : 1.0;
          const split = (menuObj && menuObj.pulseSplit) ? menuObj.pulseSplit : { moong: 0.010, tur_dal: 0.010 };
          Object.keys(split).forEach(pk => {
            if (this.data.ingredients[pk]) {
              quantities[pk] = +(children * (split[pk] * pulseMult)).toFixed(4);
            }
          });
        } else {
          const pulseKey = menuObj ? menuObj.pulseKey : "tur_dal";
          if (pulseKey && pulseKey !== 'nil' && pulseKey !== 'none' && this.data.ingredients[pulseKey]) {
            const pulseRate = this.getIngredientRate(pulseKey, section, dateStr);
            quantities[pulseKey] = +(children * pulseRate).toFixed(4);
          }
        }
      }

      // 3. Spices & Condiments (calculated on all working days using section rate)
      Object.keys(this.data.ingredients).forEach(key => {
        const ing = this.data.ingredients[key];
        if (ing && (ing.category === 'spice' || ing.category === 'oil' || ing.category === 'salt')) {
          const rate = this.getIngredientRate(key, section, dateStr);
          quantities[key] = +(children * rate).toFixed(5);
        }
      });

      // 4. Fuel & Veg subsidy = Plates * Rate for active section
      fuelCost = +(plates * activeFuelRate).toFixed(2);
    }

    return {
      date: dateStr,
      section: section,
      dayName: isSunday ? "रविवार" : dayName,
      dayCode: isHoliday && !isSunday ? 0 : dayCode,
      isHoliday: isHoliday,
      menuName: (isSunday || isHoliday) ? "सुट्टी" : selectedMenu,
      children: isHoliday ? 0 : children,
      plates: isHoliday ? 0 : plates,
      fuelCost: isHoliday ? 0 : fuelCost,
      fuelRate: isHoliday ? 0 : activeFuelRate,
      remarks: "",
      quantities: isHoliday ? {} : quantities,
      grainSelectMode: isHoliday ? 'auto' : ((Array.isArray(customGrainsList) && customGrainsList.length > 0) ? 'manual' : 'auto'),
      selectedGrains: isHoliday ? [] : (customGrainsList || []),
      updatedAt: new Date().toISOString()
    };
  },

  /**
   * Format Practical Kitchen Display Quantity (e.g., 2.5 kg or 250 g)
   */
  formatKitchenQuantity(qtyKg, unit = 'kg') {
    if (!qtyKg || qtyKg <= 0) return '—';

    if (qtyKg >= 1) {
      return `${qtyKg.toFixed(2)} kg`;
    } else if (qtyKg >= 0.001) {
      const grams = +(qtyKg * 1000).toFixed(1);
      return `${grams} g`;
    } else {
      const mg = +(qtyKg * 1000000).toFixed(0);
      return `${mg} mg`;
    }
  },

  /**
   * Helper: Get standard Taste Inspection Time based on Day of Week
   * Monday to Friday = 01:00 PM (दुपारी ०१:००)
   * Saturday = 09:30 AM (सकाळी ०९:३० - सकाळची शाळा)
   */
  getDefaultTasteTime(dateStr) {
    if (!dateStr) return '01:00 PM';
    try {
      const d = new Date(dateStr + "T12:00:00");
      return (d.getDay() === 6) ? '09:30 AM' : '01:00 PM';
    } catch(e) {
      return '01:00 PM';
    }
  },

  /**
   * Normalize Taste Feedback to one of the 4 official dropdown options
   */
  normalizeTasteFeedback(val) {
    const valid = ['उत्कृष्ट', 'चांगला', 'उत्तम', 'चविष्ट'];
    const trimmed = String(val || '').trim();
    if (valid.includes(trimmed)) return trimmed;
    if (trimmed.includes('चांगल') || trimmed === 'समाधानकारक') return 'चांगला';
    if (trimmed.includes('चविष्ट')) return 'चविष्ट';
    if (trimmed.includes('उत्तम')) return 'उत्तम';
    return 'उत्कृष्ट';
  },

  /**
   * Update Daily Taste Inspection card fields on Daily Entry tab
   */
  updateDailyTasteFormFields(dateStr) {
    if (!dateStr) return;
    const roleEl = document.getElementById('dailyTasteTesterRole');
    const nameEl = document.getElementById('dailyTasteTesterName');
    const timeEl = document.getElementById('dailyTasteTime');
    const qualEl = document.getElementById('dailyTasteQuality');

    const defaultTime = this.getDefaultTasteTime(dateStr);
    const activeSection = this.activeSection || 'primary';
    const tasteMap = (activeSection === 'upper') ? this.getActiveTasteRecords('upper') : this.getActiveTasteRecords('primary');
    const existing = tasteMap ? tasteMap[dateStr] : null;
    const set = (this.data && this.data.settings) || {};
    const defaultHm = set.headmaster || 'मुख्याध्यापक';

    if (existing) {
      if (nameEl) nameEl.value = existing.testerName || defaultHm;
      if (timeEl) timeEl.value = existing.time || defaultTime;
      if (qualEl) qualEl.value = this.normalizeTasteFeedback(existing.quality || existing.tasteRemark);
      if (roleEl) {
        if (existing.testerRole === 'मुख्याध्यापक') roleEl.value = 'headmaster';
        else if (existing.testerRole === 'सहशिक्षक') roleEl.value = 'assistantTeacher';
        else if (existing.testerRole === 'SMC अध्यक्ष') roleEl.value = 'president';
        else if (existing.testerRole === 'स्वयंपाकी') roleEl.value = 'cook';
        else roleEl.value = 'other';
      }
    } else {
      if (roleEl) roleEl.value = 'headmaster';
      if (nameEl) nameEl.value = defaultHm;
      if (timeEl) timeEl.value = defaultTime;
      if (qualEl) qualEl.value = 'उत्कृष्ट';
    }
  },

  /**
   * Handler when Daily Taste Role dropdown changes
   */
  onDailyTasteRoleChange() {
    const roleEl = document.getElementById('dailyTasteTesterRole');
    const nameEl = document.getElementById('dailyTasteTesterName');
    if (!roleEl || !nameEl) return;
    const set = (this.data && this.data.settings) || {};
    const val = roleEl.value;
    if (val === 'headmaster') nameEl.value = set.headmaster || 'मुख्याध्यापक';
    else if (val === 'assistantTeacher') nameEl.value = set.assistantTeacher || 'सहशिक्षक';
    else if (val === 'president') nameEl.value = set.president || 'अध्यक्ष (शा.व्य.स.)';
    else if (val === 'cook') nameEl.value = set.cookName || 'स्वयंपाकी';
    else nameEl.value = '';
  },

  // =========================================================================
  // TAB 1: DAILY ENTRY ACTIONS & EVENT HANDLERS
  // =========================================================================

  /**
   * Event: When date picker changes
   */
  onDateChanged() {
    const dateInput = document.getElementById('entryDate');
    if (!dateInput || !dateInput.value) return;

    const dateStr = dateInput.value;
    const dayName = this.getDayNameMarathi(dateStr);
    const dayCode = this.getDayCode(dateStr);
    const isSunday = (dayCode === 1);

    // Update Day text and tag
    const dayTextEl = document.getElementById('entryDayText');
    const dayCodeEl = document.getElementById('entryDayCodeTag');
    if (dayTextEl) dayTextEl.textContent = dayName;
    if (dayCodeEl) dayCodeEl.textContent = `कोड: ${dayCode}`;

    // Update View Only Mode Banner
    this.updateDailyEntryViewOnlyBanner();

    // Check if we already have a record for this date in active section
    const activeRecs = this.getActiveRecords();
    const existingRec = activeRecs[dateStr];
    const holidayToggle = document.getElementById('entryHolidayToggle');
    const childrenInput = document.getElementById('entryChildren');
    const menuSelect = document.getElementById('entryMenu');
    const customRow = document.getElementById('customMenuRow');
    const customMenuInput = document.getElementById('entryCustomMenuName');
    const remarksInput = document.getElementById('entryRemarks');
    const statusPill = document.getElementById('entryStatusPill');
    const radioAuto = document.getElementById('grainModeAuto');
    const radioManual = document.getElementById('grainModeManual');
    const manualBox = document.getElementById('manualGrainsSelectionBox');

    const activePat = this.getActivePat();
    if (childrenInput) {
      childrenInput.max = activePat;
      childrenInput.min = '0';
    }

    if (existingRec) {
      if (statusPill) statusPill.textContent = `🔵 ${this.getActiveSectionName()} जतन केलेली नोंद`;
      if (childrenInput) childrenInput.value = Math.min(activePat, existingRec.children);
      
      // Menu resolution
      const isKnownMenu = this.data.menus.some(m => m.name === existingRec.menuName);
      if (menuSelect) {
        if (isKnownMenu) {
          menuSelect.value = existingRec.menuName;
          if (customRow) customRow.style.display = 'none';
        } else {
          menuSelect.value = '__custom__';
          if (customRow) customRow.style.display = 'flex';
          if (customMenuInput) customMenuInput.value = existingRec.menuName;
        }
      }

      // Grain Mode resolution
      if (existingRec.grainSelectMode === 'manual') {
        if (radioManual) radioManual.checked = true;
        if (manualBox) manualBox.style.display = 'block';
        const selectedGrains = existingRec.selectedGrains || Object.keys(existingRec.quantities || {});
        this.renderManualGrainsCheckboxes(selectedGrains);
      } else {
        if (radioAuto) radioAuto.checked = true;
        if (manualBox) manualBox.style.display = 'none';
        this.renderManualGrainsCheckboxes();
      }

      if (remarksInput) remarksInput.value = existingRec.remarks || '';
      if (holidayToggle) holidayToggle.value = existingRec.isHoliday ? 'holiday' : 'working';
    } else {
      if (statusPill) statusPill.textContent = `🟢 ${this.getActiveSectionName()} नवीन नोंद`;
      if (customRow) customRow.style.display = 'none';
      if (radioAuto) radioAuto.checked = true;
      if (manualBox) manualBox.style.display = 'none';
      this.renderManualGrainsCheckboxes();

      if (isSunday) {
        if (holidayToggle) holidayToggle.value = 'holiday';
        if (childrenInput) childrenInput.value = 0;
      } else {
        if (holidayToggle) holidayToggle.value = 'working';
        if (childrenInput) childrenInput.value = this.getActivePat();
        if (menuSelect) menuSelect.value = this.getDefaultMenuForDay(dateStr);
      }
      if (remarksInput) remarksInput.value = '';
    }

    // Update Dual Status Ribbon & Section Badges
    const pRec = this.data.records && this.data.records[dateStr];
    const uRec = this.data.recordsUpper && this.data.recordsUpper[dateStr];

    const pTextEl = document.getElementById('statusPrimaryText');
    const uTextEl = document.getElementById('statusUpperText');
    const pChip = document.getElementById('dailyStatusPrimaryChip');
    const uChip = document.getElementById('dailyStatusUpperChip');

    if (pTextEl) {
      if (pRec) {
        pTextEl.innerHTML = `<span class="text-success font-bold">✅ भरली (${pRec.children} लाभार्थी - ${pRec.menuName})</span>`;
        if (pChip) pChip.classList.add('status-done');
      } else {
        pTextEl.innerHTML = `<span class="text-muted">⏳ नोंद बाकी</span>`;
        if (pChip) pChip.classList.remove('status-done');
      }
    }

    if (uTextEl) {
      if (uRec) {
        uTextEl.innerHTML = `<span class="text-success font-bold">✅ भरली (${uRec.children} लाभार्थी - ${uRec.menuName})</span>`;
        if (uChip) uChip.classList.add('status-done');
      } else {
        uTextEl.innerHTML = `<span class="text-muted">⏳ नोंद बाकी</span>`;
        if (uChip) uChip.classList.remove('status-done');
      }
    }

    const fuelHint = document.getElementById('fuelRateHint');
    if (fuelHint) {
      fuelHint.textContent = `दर: रु. ${this.getActiveFuelRate()} प्रति विद्यार्थी (${this.getActiveSectionName()})`;
    }

    this.onInputsChanged();
    this.renderRecentDaysRibbon();

    // Populate Daily Taste Inspection fields (defaults to Headmaster, 01:00 PM or 09:30 AM Sat)
    this.updateDailyTasteFormFields(dateStr);

    // Authoritative View-Only Banner & Form Lock Update (Must run AFTER form inputs & ribbons are built)
    this.updateDailyEntryViewOnlyBanner();
  },

  /**
   * Event: When Holiday toggle changes
   */
  onHolidayToggleChanged() {
    if (this.isViewOnlyMode()) {
      this.showContactAdminModal();
      return;
    }
    const holidayToggle = document.getElementById('entryHolidayToggle');
    const childrenInput = document.getElementById('entryChildren');

    if (holidayToggle && holidayToggle.value === 'holiday') {
      if (childrenInput) childrenInput.value = 0;
    } else {
      if (childrenInput && parseInt(childrenInput.value) === 0) {
        childrenInput.value = (typeof this.getActivePat === 'function') ? this.getActivePat() : (this.data.settings.pat || 8);
      }
    }
    this.onInputsChanged();
  },

  /**
   * Adjust children count by delta (+1 or -1)
   */
  adjustChildren(delta) {
    if (this.isViewOnlyMode()) {
      this.showContactAdminModal();
      return;
    }
    const childrenInput = document.getElementById('entryChildren');
    if (!childrenInput) return;
    const maxPat = this.getActivePat();
    const current = parseInt(childrenInput.value) || 0;
    const updated = Math.min(maxPat, Math.max(0, current + delta));
    childrenInput.value = updated;
    this.onInputsChanged();
  },

  /**
   * Reactive live recalculation on inputs change (plates = children automatically)
   */
  onInputsChanged() {
    const dateInput = document.getElementById('entryDate');
    const childrenInput = document.getElementById('entryChildren');
    const menuSelect = document.getElementById('entryMenu');
    const customMenuInput = document.getElementById('entryCustomMenuName');
    const holidayToggle = document.getElementById('entryHolidayToggle');
    const fuelInput = document.getElementById('entryFuelCost');
    const isManualMode = document.getElementById('grainModeManual')?.checked;

    if (!dateInput || !childrenInput) return;

    const dateStr = dateInput.value;
    const children = parseInt(childrenInput.value) || 0;
    const plates = children; // Beneficiaries and plates are always identical

    const isHoliday = (holidayToggle && holidayToggle.value === 'holiday') || children === 0;
    
    // Collect manual grains if in manual mode
    let manualGrainsList = null;
    if (isManualMode) {
      manualGrainsList = [];
      document.querySelectorAll('.grain-select-cb:checked').forEach(cb => {
        manualGrainsList.push(cb.dataset.key);
      });
    }

    let menuName = "वरणभात";
    if (isHoliday) {
      menuName = "सुट्टी";
    } else if (menuSelect && menuSelect.value === '__custom__') {
      menuName = (customMenuInput && customMenuInput.value.trim()) ? customMenuInput.value.trim() : "इतर मेन्यू";
    } else if (isManualMode && manualGrainsList && manualGrainsList.length > 0) {
      menuName = this.getReflectedMenuName(menuSelect?.value, false, customMenuInput?.value, manualGrainsList);
    } else if (menuSelect) {
      menuName = menuSelect.value;
    }

    // Perform live calculation
    const calc = this.calculateDay(dateStr, isHoliday ? 0 : children, menuName, isHoliday ? 0 : plates, manualGrainsList);

    if (fuelInput) {
      fuelInput.value = calc.fuelCost;
    }

    this.renderLiveCalculationTable(calc);
  },

  /**
   * Render the Live Calculation Table on Daily Entry screen
   */
  renderLiveCalculationTable(calc) {
    const tableBody = document.getElementById('calcTableBody');
    const subtitle = document.getElementById('calcSubtitle');
    const chipRice = document.getElementById('chipRice');
    const chipPulse = document.getElementById('chipPulse');
    const chipOil = document.getElementById('chipOil');
    const chipFuel = document.getElementById('chipFuel');
    const totalKgEl = document.getElementById('calcTotalGrainsKg');
    const totalKitchenEl = document.getElementById('calcTotalGrainsKitchen');
    const alertBanner = document.getElementById('stockAlertBanner');
    const alertDetails = document.getElementById('stockAlertDetails');

    if (!tableBody) return;
    tableBody.innerHTML = '';

    if (subtitle) {
      subtitle.textContent = calc.children > 0 
        ? `${calc.children} विद्यार्थ्यांसाठी आवश्यक प्रमाण (${calc.menuName} - ${calc.grainSelectMode === 'manual' ? 'स्वतः निवडलेली कडधान्ये' : 'स्वयंचलित मेन्यू'})`
        : `सुट्टी किंवा 0 उपस्थिती (कोणतेही धान्य आवश्यक नाही)`;
    }

    if (chipRice) chipRice.textContent = `${(calc.quantities.rice || 0).toFixed(3)} kg`;
    
    // Find active pulse(s) / grains
    let pulseQty = 0;
    let pulseNames = [];
    Object.keys(this.data.ingredients).forEach(k => {
      const ing = this.data.ingredients[k];
      if (k !== 'rice' && (ing.category === 'pulse' || ing.category === 'grain' || ing.category === 'other') && calc.quantities[k] > 0) {
        pulseQty += calc.quantities[k];
        pulseNames.push(ing.name);
      }
    });

    if (chipPulse) {
      if (pulseQty > 0) {
        chipPulse.textContent = `${pulseQty.toFixed(3)} kg (${pulseNames.join('+')})`;
      } else if (calc.children > 0 && (calc.quantities.rice || 0) > 0) {
        chipPulse.textContent = `0.000 kg (निरंक / डाळ नाही)`;
      } else {
        chipPulse.textContent = `0.000 kg (डाळ/उसळ)`;
      }
    }
    if (chipOil) chipOil.textContent = `${(calc.quantities.oil ? calc.quantities.oil * 1000 : 0).toFixed(0)} g/ml`;
    if (chipFuel) chipFuel.textContent = `रु. ${calc.fuelCost}`;

    // Update Compact Daily Glance Summary Elements
    const compactRice = document.getElementById('compactRice');
    const compactPulse = document.getElementById('compactPulse');
    const compactOil = document.getElementById('compactOil');
    const compactFuel = document.getElementById('compactFuel');

    if (compactRice) compactRice.textContent = `${(calc.quantities.rice || 0).toFixed(3)} kg`;
    if (compactPulse) {
      if (pulseQty > 0) {
        compactPulse.textContent = `${pulseQty.toFixed(3)} kg (${pulseNames.join('+')})`;
      } else if (calc.children > 0 && (calc.quantities.rice || 0) > 0) {
        compactPulse.textContent = '0.000 kg (डाळ नाही)';
      } else {
        compactPulse.textContent = '0.000 kg';
      }
    }
    if (compactOil) compactOil.textContent = `${(calc.quantities.oil ? calc.quantities.oil * 1000 : 0).toFixed(0)} g`;
    if (compactFuel) compactFuel.textContent = `₹${calc.fuelCost}`;

    // Compute current available stock for the date
    const stockState = this.computeStockForDate(calc.date);
    let hasShortage = false;
    let shortageDetails = [];

    let totalGrains = (calc.quantities.rice || 0) + pulseQty;
    if (totalKgEl) totalKgEl.textContent = `${totalGrains.toFixed(3)} kg`;
    if (totalKitchenEl) totalKitchenEl.textContent = this.formatKitchenQuantity(totalGrains);

    // =========================================================================
    // UPDATE TOP HERO STATS CARDS (LIVE METRICS)
    // =========================================================================
    const heroChildren = document.getElementById('heroStatChildren');
    const heroPat = document.getElementById('heroStatPat');
    const heroAttRate = document.getElementById('heroStatAttRate');
    const heroMenu = document.getElementById('heroStatMenu');
    const heroPulse = document.getElementById('heroStatPulse');
    const heroDay = document.getElementById('heroStatDay');
    const heroTotalGrains = document.getElementById('heroStatTotalGrains');
    const heroBreakdown = document.getElementById('heroStatRiceDalBreakdown');
    const heroFuelCost = document.getElementById('heroStatFuelCost');
    const heroFuelRate = document.getElementById('heroStatFuelRate');

    const totalPat = this.getActivePat(calc.section || this.activeSection);
    if (heroChildren) heroChildren.textContent = calc.children;
    if (heroPat) heroPat.textContent = totalPat;
    if (heroAttRate) {
      if (calc.isHoliday || calc.children === 0) {
        heroAttRate.textContent = '0% (सुट्टी / 0 नोंद)';
        heroAttRate.style.background = '#fee2e2';
        heroAttRate.style.color = '#991b1b';
      } else {
        const pct = Math.min(100, (calc.children / totalPat) * 100).toFixed(1);
        heroAttRate.textContent = `${pct}% उपस्थिती`;
        heroAttRate.style.background = '#dcfce7';
        heroAttRate.style.color = '#166534';
      }
    }

    if (heroMenu) heroMenu.textContent = calc.isHoliday ? 'शाळा सुट्टी' : calc.menuName;
    if (heroPulse) {
      if (pulseNames.length > 0) {
        heroPulse.textContent = pulseNames.join(', ');
      } else if (calc.children > 0 && (calc.quantities.rice || 0) > 0) {
        heroPulse.textContent = 'निरंक (फक्त तांदूळ)';
      } else {
        heroPulse.textContent = 'डाळ / उसळ';
      }
    }
    if (heroDay) heroDay.textContent = `${calc.dayName} (वार कोड: ${calc.dayCode})`;

    if (heroTotalGrains) heroTotalGrains.textContent = totalGrains.toFixed(3);
    if (heroBreakdown) heroBreakdown.textContent = `तांदूळ: ${(calc.quantities.rice || 0).toFixed(3)} + डाळ: ${pulseQty.toFixed(3)} kg`;

    if (heroFuelCost) heroFuelCost.textContent = calc.fuelCost.toFixed(2);
    if (heroFuelRate) heroFuelRate.textContent = `दर: ₹${this.getActiveFuelRate(calc.section || this.activeSection)} / विद्यार्थी`;

    // Highlight matching quick attendance chip
    document.querySelectorAll('.quick-chip-btn').forEach(btn => {
      const val = parseInt(btn.dataset.val);
      btn.classList.toggle('active', val === calc.children);
    });

    // Render Filtered Rows in Calculation Table
    const activeFilter = this.calcFilter || 'all';
    Object.keys(this.data.ingredients).forEach(key => {
      const ing = this.data.ingredients[key];
      
      // Filter logic
      if (activeFilter === 'grain' && ing.category !== 'grain' && ing.category !== 'pulse') return;
      if (activeFilter === 'spice' && ing.category !== 'spice') return;

      const reqQty = calc.quantities[key] || 0;
      const isApplicable = reqQty > 0;
      const availStock = stockState[key] || 0;
      const appliedRate = this.getIngredientRate(key, calc.section || this.activeSection);

      const isShort = isApplicable && (availStock < reqQty);
      if (isShort) {
        hasShortage = true;
        shortageDetails.push(`${ing.name} (उपलब्ध: ${availStock.toFixed(2)} kg, आवश्यक: ${reqQty.toFixed(2)} kg)`);
      }

      const tr = document.createElement('tr');
      if (isApplicable) tr.className = 'highlight-row';
      if (isShort) tr.className = 'shortage-row';

      tr.innerHTML = `
        <td><strong>${ing.name}</strong></td>
        <td>${appliedRate} ${ing.unit}</td>
        <td class="text-right"><strong>${isApplicable ? reqQty.toFixed(ing.category === 'spice' ? 5 : 3) : '0.000'}</strong></td>
        <td class="text-right"><span class="kitchen-qty-badge">${this.formatKitchenQuantity(reqQty, ing.unit)}</span></td>
        <td class="text-right">${availStock.toFixed(3)} kg</td>
        <td class="text-center">
          ${isShort ? '<span class="badge badge-danger">⚠️ अपुरा साठा</span>' : (isApplicable ? '<span class="badge badge-success">✓ लागू</span>' : '<span class="badge badge-secondary">—</span>')}
        </td>
      `;
      tableBody.appendChild(tr);
    });

    if (alertBanner) {
      if (hasShortage) {
        alertBanner.style.display = 'block';
        const summaryEl = document.getElementById('stockAlertSummary');
        const shortageCount = shortageDetails.length;
        if (summaryEl) {
          const mainNames = shortageDetails.slice(0, 3).map(s => s.split(' ')[0]).join(', ');
          summaryEl.textContent = `(${mainNames}${shortageCount > 3 ? ` सह ${shortageCount} वस्तू कमी` : ' कमी'})`;
        }
        if (alertDetails) {
          alertDetails.innerHTML = shortageDetails.map(s => `• <strong>${s}</strong>`).join('<br>');
        }
      } else {
        alertBanner.style.display = 'none';
      }
    }
  },

  /**
   * Toggle Insufficient Stock Details Expand/Collapse
   */
  toggleShortageDetails() {
    const box = document.getElementById('stockAlertDetailsBox');
    const btn = document.getElementById('btnToggleStockShortage');
    if (!box) return;
    const isHidden = (box.style.display === 'none' || !box.style.display);
    box.style.display = isHidden ? 'block' : 'none';
    if (btn) {
      btn.textContent = isHidden ? 'लपवा ▲' : 'तपशील पहा ▼';
    }
  },

  /**
   * Render Quick Attendance Chips based on School PAT
   */
  renderQuickAttendanceChips() {
    const container = document.getElementById('quickAttChipsContainer');
    if (!container) return;
    container.innerHTML = '';

    const pat = (typeof this.getActivePat === 'function') ? this.getActivePat() : (parseInt(this.data?.settings?.pat) || 9);
    const chipsData = [];

    if (pat > 0) {
      // Full 100% attendance chip
      chipsData.push({ val: pat, label: `100% सर्व पट (${pat})` });

      // Descending variations (up to 4 lower values if pat > 1)
      for (let i = 1; i <= 4 && (pat - i) > 0; i++) {
        chipsData.push({ val: pat - i, label: `${pat - i} विद्यार्थी` });
      }
    }

    // Holiday / 0 attendance chip
    chipsData.push({ val: 0, label: `सुट्टी / 0`, isHoliday: true });

    chipsData.forEach(c => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `quick-chip-btn ${c.isHoliday ? 'holiday-chip' : ''}`;
      btn.dataset.val = c.val;
      btn.textContent = c.label;
      btn.onclick = () => this.setQuickChildren(c.val);
      container.appendChild(btn);
    });

    if (this.isViewOnlyMode()) {
      container.querySelectorAll('.quick-chip-btn').forEach(b => {
        b.disabled = true;
        b.style.pointerEvents = 'none';
        b.style.opacity = '0.45';
      });
    }
  },

  /**
   * Set Attendance via 1-Click Quick Chip
   */
  setQuickChildren(val) {
    if (this.isViewOnlyMode()) {
      this.showContactAdminModal();
      return;
    }
    const childrenInput = document.getElementById('entryChildren');
    const holidayToggle = document.getElementById('entryHolidayToggle');
    if (childrenInput) childrenInput.value = val;
    if (holidayToggle) {
      holidayToggle.value = (val === 0) ? 'holiday' : 'working';
    }
    this.onInputsChanged();
  },

  /**
   * Filter calculation table by category ('all', 'grain', 'spice')
   */
  filterCalcTable(category) {
    this.calcFilter = category;
    document.querySelectorAll('.calc-filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.filter === category);
    });
    this.onInputsChanged();
  },

  /**
   * Save the current Daily Entry form to state & storage
   */
  saveCurrentRecord() {
    if (this.isViewOnlyMode()) {
      this.showContactAdminModal();
      return;
    }
    const dateInput = document.getElementById('entryDate');
    const childrenInput = document.getElementById('entryChildren');
    const menuSelect = document.getElementById('entryMenu');
    const customMenuInput = document.getElementById('entryCustomMenuName');
    const holidayToggle = document.getElementById('entryHolidayToggle');
    const remarksInput = document.getElementById('entryRemarks');
    const isManualMode = document.getElementById('grainModeManual')?.checked;

    if (!dateInput || !dateInput.value) {
      this.showToast('कृपया वैध तारीख निवडा', 'danger');
      return;
    }

    const dateStr = dateInput.value;
    const children = parseInt(childrenInput.value) || 0;
    const plates = children;
    const isHoliday = (holidayToggle && holidayToggle.value === 'holiday') || children === 0;

    const activeSection = this.getActiveSection();
    const activePat = this.getActivePat(activeSection);
    if (!isHoliday && children > activePat) {
      this.showToast(`❌ उपस्थिती संख्या (${children}) ही शाळेच्या मंजूर पटसंख्येपेक्षा (${activePat}) जास्त असू शकत नाही!`, 'danger');
      if (childrenInput && typeof childrenInput.focus === 'function') childrenInput.focus();
      return;
    }

    // Collect manual grains if in manual mode
    let manualGrainsList = null;
    if (isManualMode) {
      manualGrainsList = [];
      document.querySelectorAll('.grain-select-cb:checked').forEach(cb => {
        manualGrainsList.push(cb.dataset.key);
      });
    }

    let menuName = "वरणभात";
    if (isHoliday) {
      menuName = "सुट्टी";
    } else if (menuSelect && menuSelect.value === '__custom__') {
      menuName = (customMenuInput && customMenuInput.value.trim()) ? customMenuInput.value.trim() : "इतर मेन्यू";
    } else if (isManualMode && manualGrainsList && manualGrainsList.length > 0) {
      menuName = this.getReflectedMenuName(menuSelect?.value, false, customMenuInput?.value, manualGrainsList);
    } else if (menuSelect) {
      menuName = menuSelect.value;
    }

    const record = this.calculateDay(dateStr, isHoliday ? 0 : children, menuName, isHoliday ? 0 : plates, manualGrainsList, activeSection);
    record.remarks = remarksInput ? remarksInput.value.trim() : '';
    record.updatedAt = new Date().toISOString();
    record.savedAt = new Date().toISOString();
    if (!isHoliday && children > 0) {
      record.menuName = this.getDisplayMenuName(record);
    }

    if (activeSection === 'upper') {
      if (!this.data.recordsUpper) this.data.recordsUpper = {};
      this.data.recordsUpper[dateStr] = record;
      if (this.data.deletedRecordDatesUpper) {
        this.data.deletedRecordDatesUpper = this.data.deletedRecordDatesUpper.filter(d => d !== dateStr);
      }
      if (this.data.deletedRecordTimestampsUpper) {
        delete this.data.deletedRecordTimestampsUpper[dateStr];
      }
      if (typeof cloudSync !== 'undefined' && typeof cloudSync.markQueueDirty === 'function') {
        cloudSync.markQueueDirty('recordsUpper', dateStr);
      }
    } else {
      if (!this.data.records) this.data.records = {};
      this.data.records[dateStr] = record;
      if (this.data.deletedRecordDates) {
        this.data.deletedRecordDates = this.data.deletedRecordDates.filter(d => d !== dateStr);
      }
      if (this.data.deletedRecordTimestamps) {
        delete this.data.deletedRecordTimestamps[dateStr];
      }
      if (typeof cloudSync !== 'undefined' && typeof cloudSync.markQueueDirty === 'function') {
        cloudSync.markQueueDirty('records', dateStr);
      }
    }

    // स्वयंचलित / मॅन्युअल चव नोंद सिंक: दैनिक नोंद सेव्ह करताना चव नोंद आपोआप जतन करणे
    const targetTaste = (activeSection === 'upper') ? this.getActiveTasteRecords('upper') : this.getActiveTasteRecords('primary');
    if (!isHoliday && children > 0) {
      const roleEl = document.getElementById('dailyTasteTesterRole');
      const nameEl = document.getElementById('dailyTasteTesterName');
      const timeEl = document.getElementById('dailyTasteTime');
      const qualEl = document.getElementById('dailyTasteQuality');

      const defTime = this.getDefaultTasteTime(dateStr);
      const hmDefault = (this.data.settings && this.data.settings.headmaster) || 'मुख्याध्यापक';

      let roleText = 'मुख्याध्यापक';
      if (roleEl) {
        if (roleEl.value === 'assistantTeacher') roleText = 'सहशिक्षक';
        else if (roleEl.value === 'president') roleText = 'SMC अध्यक्ष';
        else if (roleEl.value === 'cook') roleText = 'स्वयंपाकी';
        else if (roleEl.value === 'other') roleText = 'इतर व्यक्ती';
      }

      const testerName = (nameEl && nameEl.value.trim()) ? nameEl.value.trim() : hmDefault;
      const testerTime = (timeEl && timeEl.value.trim()) ? timeEl.value.trim() : defTime;
      const quality = this.normalizeTasteFeedback(qualEl ? qualEl.value : 'उत्कृष्ट');

      targetTaste[dateStr] = {
        date: dateStr,
        section: activeSection,
        time: testerTime,
        menuName: record.menuName,
        testerName: testerName,
        testerRole: roleText,
        quality: quality,
        tasteRemark: quality,
        isAuto: false
      };
      // Also sync to upper taste records if composite school
      if (this.data.settings && this.data.settings.schoolLevel === 'both') {
        if (!this.data.tasteRecordsUpper) this.data.tasteRecordsUpper = {};
        this.data.tasteRecordsUpper[dateStr] = Object.assign({}, targetTaste[dateStr]);
      }
    } else {
      // ज्या दिवशी आहार भरला नाही (सुट्टी किंवा 0 मुले), त्या दिवशी चव नोंद कोरी ठेवणे
      if (targetTaste[dateStr]) {
        delete targetTaste[dateStr];
      }
      if (this.data.tasteRecordsUpper && this.data.tasteRecordsUpper[dateStr]) {
        delete this.data.tasteRecordsUpper[dateStr];
      }
    }

    this.saveState(false, true);

    // Synchronize month pickers to the recorded month
    const yearMonth = dateStr.substring(0, 7);
    const regMonth = document.getElementById('registerMonthSelect');
    if (regMonth) regMonth.value = yearMonth;
    const exMonth = document.getElementById('monthlyExcelPicker');
    if (exMonth) exMonth.value = yearMonth;
    const fbMonth = document.getElementById('formbMonthPicker');
    if (fbMonth) fbMonth.value = yearMonth;
    const riceMonth = document.getElementById('riceMonthlyPicker');
    if (riceMonth) riceMonth.value = yearMonth;

    // Check status of other section to inform user
    const otherSection = (activeSection === 'primary') ? 'upper' : 'primary';
    const otherSecName = (activeSection === 'primary') ? 'इ. ६ ते ८ (उच्च प्राथमिक)' : 'इ. १ ते ५ (प्राथमिक)';
    const otherRecs = (activeSection === 'primary') ? (this.data.recordsUpper || {}) : (this.data.records || {});
    const isOtherSaved = !!otherRecs[dateStr];

    if (!isOtherSaved) {
      this.showToast(`✅ दि. ${dateStr} ची ${this.getActiveSectionName()} नोंद (${record.menuName}, ${children} विद्यार्थी) जतन झाली! आता ${otherSecName} ची नोंद करा.`, 'success');
    } else {
      this.showToast(`✅ दि. ${dateStr} ची ${this.getActiveSectionName()} नोंद (${record.menuName}, ${children} विद्यार्थी) यशस्वीरित्या जतन झाली! (दोन्ही विभाग पूर्ण)`, 'success');
    }

    this.refreshAllViews();
    this.onDateChanged();
  },

  /**
   * Open Dual Quick Entry Modal (१ ते ५ आणि ६ ते ८ एकाच वेळी)
   */
  openDualEntryModal(dateOverride = null) {
    if (this.isViewOnlyMode()) {
      this.showContactAdminModal();
      return;
    }
    try {
      const currentLevel = (this.data && this.data.settings && this.data.settings.schoolLevel) || 'both';
      if (currentLevel === 'primary') {
        this.showToast('ℹ️ आपली शाळा इ. १ ते ५ (प्राथमिक) असल्याने दोन्ही एकत्र नोंदीची आवश्यकता नाही.', 'info');
        return;
      }
      if (currentLevel === 'upper') {
        this.showToast('ℹ️ आपली शाळा इ. ६ ते ८ (उच्च प्राथमिक) असल्याने दोन्ही एकत्र नोंदीची आवश्यकता नाही.', 'info');
        return;
      }

      const modal = document.getElementById('dualEntryModal');
      if (!modal) {
        this.showToast('⚠️ ड्युअल नोंद खिडकी लोड होऊ शकली नाही.', 'danger');
        return;
      }

      const dateInput = document.getElementById('entryDate');
      const dateStr = dateOverride || (dateInput ? dateInput.value : '') || this.getTodayDateString();

      const modalDateInp = document.getElementById('dualEntryDate');
      if (modalDateInp) modalDateInp.value = dateStr;

      const modalDateDisplay = document.getElementById('dualEntryDateDisplay');
      if (modalDateDisplay) modalDateDisplay.textContent = dateStr.split('-').reverse().join('/');

      const pRec = this.data.records && this.data.records[dateStr];
      const uRec = this.data.recordsUpper && this.data.recordsUpper[dateStr];

      const pPatEl = document.getElementById('dualEntryPrimaryPat');
      const uPatEl = document.getElementById('dualEntryUpperPat');
      if (pPatEl) pPatEl.textContent = this.getActivePat('primary');
      if (uPatEl) uPatEl.textContent = this.getActivePat('upper');

      const pInp = document.getElementById('dualEntryPrimaryChildren');
      const uInp = document.getElementById('dualEntryUpperChildren');
      const pPlatesInp = document.getElementById('dualEntryPrimaryPlates');
      const uPlatesInp = document.getElementById('dualEntryUpperPlates');

      if (pInp) pInp.value = pRec ? pRec.children : this.getActivePat('primary');
      if (uInp) uInp.value = uRec ? uRec.children : this.getActivePat('upper');
      if (pPlatesInp) pPlatesInp.value = pRec ? (pRec.plates || pRec.children) : '';
      if (uPlatesInp) uPlatesInp.value = uRec ? (uRec.plates || uRec.children) : '';

      // Populate Menu Dropdown dynamically
      const menuSel = document.getElementById('dualEntryMenuSelect');
      if (menuSel) {
        menuSel.innerHTML = '';
        
        const defOption = document.createElement('option');
        defOption.value = "";
        defOption.textContent = "-- मेनू निवडा (Select Menu) --";
        menuSel.appendChild(defOption);

        (this.data.menus || []).forEach(m => {
          if (m.id === 'holiday') return;
          const opt = document.createElement('option');
          opt.value = m.name;
          opt.textContent = m.name;
          menuSel.appendChild(opt);
        });

        const optCustom = document.createElement('option');
        optCustom.value = '__custom__';
        optCustom.textContent = 'इतर मेन्यू (स्वतः नाव टाका)';
        menuSel.appendChild(optCustom);

        const targetMenu = (pRec && pRec.menuName && pRec.menuName !== 'सुट्टी')
          ? pRec.menuName
          : ((uRec && uRec.menuName && uRec.menuName !== 'सुट्टी')
            ? uRec.menuName
            : (this.getDefaultMenuForDay(dateStr) || 'वरणभात (तूरडाळ)'));

        const matchedKnown = (this.data.menus || []).find(m => m.name === targetMenu || (targetMenu && m.name.replace(/\s*\(.*?\)/, '').trim() === targetMenu.replace(/\s*\(.*?\)/, '').trim()));
        const customRow = document.getElementById('dualEntryCustomMenuRow');
        const customInp = document.getElementById('dualEntryCustomMenuName');

        if (matchedKnown) {
          menuSel.value = matchedKnown.name;
          if (customRow) customRow.style.display = 'none';
        } else if (targetMenu && targetMenu !== 'सुट्टी') {
          menuSel.value = '__custom__';
          if (customRow) customRow.style.display = 'block';
          if (customInp) customInp.value = targetMenu;
        } else {
          menuSel.value = this.getDefaultMenuForDay(dateStr) || 'वरणभात (तूरडाळ)';
          if (customRow) customRow.style.display = 'none';
        }
      }

      // Holiday resolution
      const isSunday = (this.getDayCode(dateStr) === 1);
      const isHol = isSunday || (pRec && pRec.isHoliday) || (uRec && uRec.isHoliday);
      const holCheck = document.getElementById('dualEntryHolidayCheck');
      const holReason = document.getElementById('dualEntryHolidayReason');
      if (holCheck) holCheck.checked = !!isHol;
      if (holReason) {
        holReason.style.display = isHol ? 'block' : 'none';
        holReason.value = (pRec?.remarks || uRec?.remarks || (isSunday ? 'रविवार' : ''));
      }

      // Remarks & Cook
      const remInp = document.getElementById('dualEntryRemarks');
      if (remInp) remInp.value = (pRec && pRec.remarks) || (uRec && uRec.remarks) || '';
      const cookInp = document.getElementById('dualEntryCook');
      if (cookInp) cookInp.value = this.data.settings.cookName || '';

      // Grain / Dal Selection Mode Resolution
      const isManualMode = (pRec && pRec.grainSelectMode === 'manual') || (uRec && uRec.grainSelectMode === 'manual');
      const savedGrains = (pRec && Array.isArray(pRec.selectedGrains) && pRec.selectedGrains.length > 0)
        ? pRec.selectedGrains
        : ((uRec && Array.isArray(uRec.selectedGrains) && uRec.selectedGrains.length > 0) ? uRec.selectedGrains : null);

      const rAuto = document.getElementById('dualGrainModeAuto');
      const rManual = document.getElementById('dualGrainModeManual');
      const manualBox = document.getElementById('dualManualGrainsBox');

      this.populateDualDalDropdown();
      if (isManualMode) {
        if (rManual) rManual.checked = true;
        if (manualBox) manualBox.style.display = 'block';
        this.renderDualManualGrainsCheckboxes(savedGrains);
      } else {
        if (rAuto) rAuto.checked = true;
        if (manualBox) manualBox.style.display = 'none';
        this.renderDualManualGrainsCheckboxes();
      }

      this.updateDualEntryPreview();
      modal.style.display = 'flex';
    } catch (err) {
      console.error('Error opening dual entry modal:', err);
      this.showToast('⚠️ ड्युअल नोंद खिडकी उघडताना अडचण आली: ' + err.message, 'danger');
    }
  },

  onDualEntryMenuChanged() {
    const menuSel = document.getElementById('dualEntryMenuSelect');
    const customRow = document.getElementById('dualEntryCustomMenuRow');
    if (customRow && menuSel) {
      customRow.style.display = (menuSel.value === '__custom__') ? 'block' : 'none';
    }
    const rManual = document.getElementById('dualGrainModeManual');
    if (rManual && rManual.checked && menuSel && menuSel.value !== '__custom__') {
      const menuObj = this.data.menus.find(m => m.name === menuSel.value);
      if (menuObj) {
        if (menuObj.pulseSplit) {
          this.setDualSelectedGrains(['rice', 'moong', 'tur_dal']);
        } else if (menuObj.pulseKey && menuObj.pulseKey !== 'nil') {
          this.setDualSelectedGrains(['rice', menuObj.pulseKey]);
        }
      }
    }
    this.updateDualEntryPreview();
  },

  onDualGrainModeChange(mode) {
    const manualBox = document.getElementById('dualManualGrainsBox');
    if (mode === 'manual') {
      if (manualBox) manualBox.style.display = 'block';
      this.populateDualDalDropdown();
      this.renderDualManualGrainsCheckboxes();
    } else {
      if (manualBox) manualBox.style.display = 'none';
    }
    this.updateDualEntryPreview();
  },

  populateDualDalDropdown() {
    const dalSel = document.getElementById('dualEntryDalSelect');
    if (!dalSel) return;
    
    dalSel.innerHTML = '';
    const defOpt = document.createElement('option');
    defOpt.value = "";
    defOpt.textContent = "-- डाळ निवडा (सर्व डाळी) --";
    dalSel.appendChild(defOpt);

    const pulseList = [
      { key: 'tur_dal', name: 'तूर डाळ (Tur Dal)' },
      { key: 'moong_dal', name: 'मूग डाळ (Moong Dal)' },
      { key: 'masoor_dal', name: 'मसूर डाळ (Masoor Dal)' },
      { key: 'matki', name: 'मटकी उसळ (Matki)' },
      { key: 'chavali', name: 'चवळी उसळ (Chavali)' },
      { key: 'chana', name: 'हरभरा / चना (Chana)' },
      { key: 'vatana', name: 'वाटाणा उसळ (Vatana)' },
      { key: 'soyavadi', name: 'सोयावडी उसळ (Soyavadi)' },
      { key: 'moong', name: 'अख्खा मूग (Moong)' },
      { key: 'moong_tur', name: 'मूग + तूरडाळ (दोन्ही)' }
    ];

    if (this.data && this.data.ingredients) {
      Object.keys(this.data.ingredients).forEach(k => {
        const ing = this.data.ingredients[k];
        if (ing && ing.category === 'pulse' && !pulseList.some(p => p.key === k)) {
          pulseList.push({ key: k, name: ing.name });
        }
      });
    }

    pulseList.forEach(p => {
      const opt = document.createElement('option');
      opt.value = p.key;
      opt.textContent = `🥣 ${p.name}`;
      dalSel.appendChild(opt);
    });

    const optCustom = document.createElement('option');
    optCustom.value = "__custom__";
    optCustom.textContent = "🌾 इतर / एकापेक्षा जास्त डाळी";
    dalSel.appendChild(optCustom);
  },

  renderDualManualGrainsCheckboxes(selectedList = null) {
    const grid = document.getElementById('dualManualGrainsCheckboxGrid');
    if (!grid) return;

    let activeKeys = selectedList;
    if (!activeKeys) {
      const currentChecked = [];
      document.querySelectorAll('.dual-grain-select-cb:checked').forEach(cb => currentChecked.push(cb.dataset.key));
      if (currentChecked.length > 0) {
        activeKeys = currentChecked;
      } else {
        const menuSelect = document.getElementById('dualEntryMenuSelect');
        const menuObj = this.data.menus.find(m => m.name === menuSelect?.value);
        if (menuObj && menuObj.pulseSplit) {
          activeKeys = ['rice', 'moong', 'tur_dal'];
        } else {
          const activePulse = menuObj ? menuObj.pulseKey : 'tur_dal';
          activeKeys = ['rice', activePulse];
        }
      }
    }

    grid.innerHTML = '';
    const grains = Object.keys(this.data.ingredients).filter(k => {
      const cat = this.data.ingredients[k].category;
      return cat === 'pulse' || cat === 'grain' || cat === 'other';
    });

    grains.forEach(key => {
      const ing = this.data.ingredients[key];
      const isChecked = activeKeys.includes(key);
      const emoji = ing.category === 'grain' ? '🍚' : (ing.category === 'pulse' ? '🥣' : '🌾');

      const label = document.createElement('label');
      label.className = 'checkbox-chip';
      label.innerHTML = `
        <input type="checkbox" class="dual-grain-select-cb" data-key="${key}" ${isChecked ? 'checked' : ''} onchange="app.onDualGrainsCheckboxChanged()">
        <span>${emoji} ${ing.name} (${ing.defaultRate} ${ing.unit})</span>
      `;
      grid.appendChild(label);
    });

    this.syncDualDalDropdownFromChecked();
  },

  onDualDalDropdownChanged() {
    const dalSel = document.getElementById('dualEntryDalSelect');
    if (!dalSel || !dalSel.value || dalSel.value === '__custom__') return;

    const val = dalSel.value;
    if (val === 'moong_tur') {
      this.setDualSelectedGrains(['rice', 'moong', 'tur_dal']);
    } else {
      this.setDualSelectedGrains(['rice', val]);
    }
    this.updateDualEntryPreview();
  },

  setDualSelectedGrains(keysArray) {
    document.querySelectorAll('.dual-grain-select-cb').forEach(cb => {
      cb.checked = keysArray.includes(cb.dataset.key);
    });
    this.syncDualDalDropdownFromChecked();
  },

  syncDualDalDropdownFromChecked() {
    const dalSel = document.getElementById('dualEntryDalSelect');
    if (!dalSel) return;

    const checkedGrains = [];
    document.querySelectorAll('.dual-grain-select-cb:checked').forEach(cb => checkedGrains.push(cb.dataset.key));
    const pulses = checkedGrains.filter(k => k !== 'rice');

    if (pulses.length === 1) {
      dalSel.value = pulses[0];
    } else if (pulses.length === 2 && pulses.includes('moong') && pulses.includes('tur_dal')) {
      dalSel.value = 'moong_tur';
    } else if (pulses.length === 0) {
      dalSel.value = '';
    } else {
      dalSel.value = '__custom__';
    }
  },

  onDualGrainsCheckboxChanged() {
    this.syncDualDalDropdownFromChecked();
    this.updateDualEntryPreview();
  },

  onDualEntryHolidayToggled() {
    const holCheck = document.getElementById('dualEntryHolidayCheck');
    const holReason = document.getElementById('dualEntryHolidayReason');
    const pInp = document.getElementById('dualEntryPrimaryChildren');
    const uInp = document.getElementById('dualEntryUpperChildren');
    const isChecked = holCheck ? holCheck.checked : false;

    if (holReason) holReason.style.display = isChecked ? 'block' : 'none';
    if (isChecked) {
      if (pInp) pInp.value = 0;
      if (uInp) uInp.value = 0;
    } else {
      if (pInp && parseInt(pInp.value) === 0) pInp.value = this.getActivePat('primary');
      if (uInp && parseInt(uInp.value) === 0) uInp.value = this.getActivePat('upper');
    }
    this.updateDualEntryPreview();
  },

  updateDualEntryPreview() {
    const dateInput = document.getElementById('dualEntryDate');
    const dateStr = dateInput ? dateInput.value : '';
    const holCheck = document.getElementById('dualEntryHolidayCheck');
    const isHoliday = holCheck ? holCheck.checked : false;
    const menuSel = document.getElementById('dualEntryMenuSelect');
    const customInp = document.getElementById('dualEntryCustomMenuName');
    const isManualMode = document.getElementById('dualGrainModeManual')?.checked;

    let selectedMenu = (menuSel?.value === '__custom__') 
      ? (customInp?.value.trim() || 'इतर मेन्यू') 
      : (menuSel?.value || 'वरणभात');

    let manualGrainsList = null;
    if (isManualMode && !isHoliday) {
      manualGrainsList = [];
      document.querySelectorAll('.dual-grain-select-cb:checked').forEach(cb => {
        manualGrainsList.push(cb.dataset.key);
      });
      if (manualGrainsList.length > 0 && !manualGrainsList.includes('rice')) {
        manualGrainsList.unshift('rice');
      }
      if (manualGrainsList.length > 0) {
        selectedMenu = this.getReflectedMenuName(selectedMenu, false, customInp?.value, manualGrainsList);
      }
    }

    const pKids = isHoliday ? 0 : Math.max(0, parseInt(document.getElementById('dualEntryPrimaryChildren')?.value) || 0);
    const uKids = isHoliday ? 0 : Math.max(0, parseInt(document.getElementById('dualEntryUpperChildren')?.value) || 0);

    const calcP = this.calculateDay(dateStr, pKids, isHoliday ? 'सुट्टी' : selectedMenu, null, manualGrainsList, 'primary');
    const calcU = this.calculateDay(dateStr, uKids, isHoliday ? 'सुट्टी' : selectedMenu, null, manualGrainsList, 'upper');

    const totalKids = pKids + uKids;
    const totalRice = (calcP.quantities?.rice || 0) + (calcU.quantities?.rice || 0);
    
    const getPulseSum = (q = {}) => (q.moong_dal || 0) + (q.tur_dal || 0) + (q.masoor_dal || 0) + (q.matki || 0) + (q.moong || 0) + (q.chavali || 0) + (q.chana || 0) + (q.vatana || 0) + (q.soyavadi || 0);
    const totalPulse = getPulseSum(calcP.quantities) + getPulseSum(calcU.quantities);
    const totalFuel = (calcP.fuelCost || 0) + (calcU.fuelCost || 0);

    const elKids = document.getElementById('dualPreviewTotalKids');
    const elRice = document.getElementById('dualPreviewTotalRice');
    const elPulse = document.getElementById('dualPreviewTotalPulse');
    const elFuel = document.getElementById('dualPreviewTotalFuel');
    const elMenuBadge = document.getElementById('dualPreviewMenuBadge');

    if (elKids) elKids.textContent = `${totalKids} मुले`;
    if (elRice) elRice.textContent = `${totalRice.toFixed(2)} kg`;
    if (elPulse) elPulse.textContent = `${totalPulse.toFixed(2)} kg`;
    if (elFuel) elFuel.textContent = `₹${totalFuel.toFixed(2)}`;
    if (elMenuBadge) elMenuBadge.textContent = isHoliday ? 'सुट्टी' : `मेनू: ${selectedMenu}`;
  },

  closeDualEntryModal() {
    const modal = document.getElementById('dualEntryModal');
    if (modal) modal.style.display = 'none';
  },

  /**
   * Toggle Visibility of Part 2 (आवश्यक किराणा व पाककृती प्रमाण तक्ता)
   * Keeps the Daily Entry page clean, compact and decluttered
   */
  toggleCalcCard() {
    const calcCard = document.getElementById('calculationCard');
    const entryGrid = document.querySelector('.entry-grid');
    const textSpan = document.getElementById('calcToggleText');
    const toggleBtn = document.getElementById('btnHideCalcCard');

    const isHidden = calcCard && (calcCard.style.display === 'none' || calcCard.classList.contains('hidden'));
    const willShow = isHidden;

    if (calcCard) {
      calcCard.style.display = willShow ? 'block' : 'none';
      calcCard.classList.toggle('hidden', !willShow);
    }
    if (entryGrid) {
      entryGrid.classList.toggle('calc-hidden', !willShow);
    }
    if (textSpan) {
      textSpan.textContent = willShow ? '🙈 सविस्तर हिशोब तक्ता लपवा ▴' : '👁️ सविस्तर किराणा तक्ता पहा (View Details) ▾';
    }
    if (toggleBtn) {
      toggleBtn.innerHTML = willShow ? '<span>🙈 तक्ता लपवा (Hide)</span>' : '<span>👁️ दाखवा (View)</span>';
    }

    try {
      localStorage.setItem('MDM_CALC_TABLE_VISIBLE', willShow ? '1' : '0');
    } catch(e) {}

    this.showToast(willShow ? '📊 सविस्तर किराणा व धान्य हिशोब तक्ता उघडला' : '🧹 दैनिक नोंद स्क्रीन सुटसुटीत (तक्ता लपवला)', 'info');
  },

  /**
   * Initialize calculation table visibility based on user preference
   */
  initCalcTableVisibility() {
    let savedPref = '0';
    try {
      savedPref = localStorage.getItem('MDM_CALC_TABLE_VISIBLE') || '0';
    } catch(e) {}

    const shouldShow = (savedPref === '1');
    const calcCard = document.getElementById('calculationCard');
    const entryGrid = document.querySelector('.entry-grid');
    const textSpan = document.getElementById('calcToggleText');
    const toggleBtn = document.getElementById('btnHideCalcCard');

    if (calcCard) {
      calcCard.style.display = shouldShow ? 'block' : 'none';
      calcCard.classList.toggle('hidden', !shouldShow);
    }
    if (entryGrid) {
      entryGrid.classList.toggle('calc-hidden', !shouldShow);
    }
    if (textSpan) {
      textSpan.textContent = shouldShow ? '🙈 सविस्तर हिशोब तक्ता लपवा ▴' : '👁️ सविस्तर किराणा तक्ता पहा (View Details) ▾';
    }
    if (toggleBtn) {
      toggleBtn.innerHTML = shouldShow ? '<span>🙈 तक्ता लपवा (Hide)</span>' : '<span>👁️ दाखवा (View)</span>';
    }
  },

  saveDualRecords() {
    if (this.isViewOnlyMode()) {
      if (typeof this.closeDualEntryModal === 'function') this.closeDualEntryModal();
      this.showContactAdminModal();
      return;
    }
    const modalDateInput = document.getElementById('dualEntryDate');
    const mainDateInput = document.getElementById('entryDate');
    const dateStr = (modalDateInput && modalDateInput.value) ? modalDateInput.value : (mainDateInput?.value || '');
    if (!dateStr) {
      this.showToast('कृपया वैध तारीख निवडा.', 'danger');
      return;
    }

    const pInp = document.getElementById('dualEntryPrimaryChildren');
    const pPlatesInp = document.getElementById('dualEntryPrimaryPlates');
    const uInp = document.getElementById('dualEntryUpperChildren');
    const uPlatesInp = document.getElementById('dualEntryUpperPlates');
    const menuSelect = document.getElementById('dualEntryMenuSelect') || document.getElementById('entryMenu');
    const customMenuInput = document.getElementById('dualEntryCustomMenuName') || document.getElementById('entryCustomMenuName');
    const holidayCheck = document.getElementById('dualEntryHolidayCheck');
    const holidayToggle = document.getElementById('entryHolidayToggle');
    const remarksInput = document.getElementById('dualEntryRemarks') || document.getElementById('entryRemarks');
    const cookInput = document.getElementById('dualEntryCook') || document.getElementById('entryCook');

    const pChildren = Math.max(0, parseInt(pInp?.value) || 0);
    const pPlates = (pPlatesInp && pPlatesInp.value !== '') ? Math.max(0, parseInt(pPlatesInp.value) || 0) : pChildren;
    const uChildren = Math.max(0, parseInt(uInp?.value) || 0);
    const uPlates = (uPlatesInp && uPlatesInp.value !== '') ? Math.max(0, parseInt(uPlatesInp.value) || 0) : uChildren;
    const isHoliday = holidayCheck ? holidayCheck.checked : (holidayToggle && holidayToggle.value === 'holiday');

    const maxPrimaryPat = this.getActivePat('primary');
    const maxUpperPat = this.getActivePat('upper');
    if (!isHoliday && pChildren > maxPrimaryPat) {
      this.showToast(`❌ इ. १ ते ५ उपस्थिती (${pChildren}) ही मंजूर पटसंख्येपेक्षा (${maxPrimaryPat}) जास्त असू शकत नाही!`, 'danger');
      if (pInp && typeof pInp.focus === 'function') pInp.focus();
      return;
    }
    if (!isHoliday && uChildren > maxUpperPat) {
      this.showToast(`❌ इ. ६ ते ८ उपस्थिती (${uChildren}) ही मंजूर पटसंख्येपेक्षा (${maxUpperPat}) जास्त असू शकत नाही!`, 'danger');
      if (uInp && typeof uInp.focus === 'function') uInp.focus();
      return;
    }

    let menuName = "वरणभात";
    if (isHoliday) {
      menuName = "सुट्टी";
    } else if (menuSelect && menuSelect.value === '__custom__') {
      menuName = (customMenuInput && customMenuInput.value.trim()) ? customMenuInput.value.trim() : "इतर मेन्यू";
    } else if (menuSelect && menuSelect.value) {
      menuName = menuSelect.value;
    }

    const remarks = remarksInput ? remarksInput.value.trim() : '';
    const cookName = cookInput ? cookInput.value.trim() : '';

    // Remove tombstones for this date so newly saved records aren't discarded on cloud sync
    if (this.data.deletedRecordDates && Array.isArray(this.data.deletedRecordDates)) {
      this.data.deletedRecordDates = this.data.deletedRecordDates.filter(d => d !== dateStr);
    }
    if (this.data.deletedRecordDatesUpper && Array.isArray(this.data.deletedRecordDatesUpper)) {
      this.data.deletedRecordDatesUpper = this.data.deletedRecordDatesUpper.filter(d => d !== dateStr);
    }

    const isManualMode = document.getElementById('dualGrainModeManual')?.checked;
    let manualGrainsList = null;
    if (isManualMode && !isHoliday) {
      manualGrainsList = [];
      document.querySelectorAll('.dual-grain-select-cb:checked').forEach(cb => {
        manualGrainsList.push(cb.dataset.key);
      });
      if (manualGrainsList.length > 0 && !manualGrainsList.includes('rice')) {
        manualGrainsList.unshift('rice');
      }
      if (manualGrainsList.length > 0) {
        menuName = this.getReflectedMenuName(menuSelect?.value, false, customMenuInput?.value, manualGrainsList);
      }
    }

    // 1. Primary Record (1-5)
    const recPrimary = this.calculateDay(dateStr, isHoliday ? 0 : pChildren, menuName, isHoliday ? 0 : pPlates, manualGrainsList, 'primary');
    recPrimary.remarks = remarks;
    if (cookName) recPrimary.cookName = cookName;
    if (!isHoliday && pChildren > 0) recPrimary.menuName = this.getDisplayMenuName(recPrimary);
    if (!this.data.records) this.data.records = {};
    this.data.records[dateStr] = recPrimary;

    // 2. Upper Primary Record (6-8)
    const recUpper = this.calculateDay(dateStr, isHoliday ? 0 : uChildren, menuName, isHoliday ? 0 : uPlates, manualGrainsList, 'upper');
    recUpper.remarks = remarks;
    if (cookName) recUpper.cookName = cookName;
    if (!isHoliday && uChildren > 0) recUpper.menuName = this.getDisplayMenuName(recUpper);
    if (!this.data.recordsUpper) this.data.recordsUpper = {};
    this.data.recordsUpper[dateStr] = recUpper;

    // Auto Taste records for both
    if (!isHoliday) {
      const dObj = new Date(dateStr + "T12:00:00");
      const feedbackOptions = ["उत्कृष्ट", "चांगला", "उत्तम", "चविष्ट"];
      const rIdx = (dObj.getDate() - 1) % feedbackOptions.length;
      const qVal = feedbackOptions[rIdx];

      const tasteTime = this.getDefaultTasteTime(dateStr);
      if (pChildren > 0) {
        if (!this.data.tasteRecords) this.data.tasteRecords = {};
        this.data.tasteRecords[dateStr] = {
          date: dateStr,
          section: 'primary',
          time: tasteTime,
          menuName: recPrimary.menuName,
          testerName: this.data.settings.headmaster || 'मुख्याध्यापक',
          testerRole: 'मुख्याध्यापक',
          quality: qVal,
          tasteRemark: qVal,
          isAuto: true
        };
      }
      if (uChildren > 0) {
        if (!this.data.tasteRecordsUpper) this.data.tasteRecordsUpper = {};
        this.data.tasteRecordsUpper[dateStr] = {
          date: dateStr,
          section: 'upper',
          time: tasteTime,
          menuName: recUpper.menuName,
          testerName: this.data.settings.headmaster || 'मुख्याध्यापक',
          testerRole: 'मुख्याध्यापक',
          quality: qVal,
          tasteRemark: qVal,
          isAuto: true
        };
      }
    }

    this.saveState(false, true);
    if (typeof cloudSync !== 'undefined' && cloudSync.pushToCloud) {
      cloudSync.pushToCloud(true);
    }
    this.closeDualEntryModal();
    this.showToast(`✅ दि. ${dateStr} ची १-५ (${pChildren} मुले) आणि ६-८ (${uChildren} मुले) दोन्ही नोंदी यशस्वीरित्या जतन झाल्या!`, 'success');
    this.refreshAllViews();
    this.onDateChanged();
  },

  /**
   * Reset the daily entry form
   */
  resetDailyForm() {
    this.onDateChanged();
    this.showToast('फॉर्म पूर्ववत केला आहे.', 'warning');
  },

  /**
   * Delete current day's record for active section
   */
  async deleteCurrentDayRecord() {
    if (this.isViewOnlyMode()) {
      this.showContactAdminModal();
      return;
    }
    const dateInput = document.getElementById('entryDate');
    if (!dateInput || !dateInput.value) {
      this.showToast('कृपया वैध तारीख निवडा.', 'danger');
      return;
    }

    const dateStr = dateInput.value;
    const activeSection = this.getActiveSection();
    const isUpper = (activeSection === 'upper');
    const records = isUpper ? (this.data.recordsUpper || {}) : (this.data.records || {});

    if (!records[dateStr]) {
      this.showToast(`दि. ${dateStr.split('-').reverse().join('/')} साठी कोणतीही जतन केलेली नोंद अस्तित्वात नाही.`, 'warning');
      return;
    }

    const formattedDate = dateStr.split('-').reverse().join('/');
    const confirmMsg = `तुम्हाला खरोखरच दि. ${formattedDate} ची (${this.getActiveSectionName()}) नोंद पूर्णपणे हटवायची आहे का?\n\nही नोंद हटवल्यास मासिक नोंदवही व ताळेबंदातून ती कायमची वगळली जाईल.`;
    if (!confirm(confirmMsg)) return;

    const nowIso = new Date().toISOString();
    if (isUpper) {
      if (this.data.recordsUpper) delete this.data.recordsUpper[dateStr];
      if (!this.data.deletedRecordDatesUpper) this.data.deletedRecordDatesUpper = [];
      if (!this.data.deletedRecordDatesUpper.includes(dateStr)) {
        this.data.deletedRecordDatesUpper.push(dateStr);
      }
      if (!this.data.deletedRecordTimestampsUpper) this.data.deletedRecordTimestampsUpper = {};
      this.data.deletedRecordTimestampsUpper[dateStr] = nowIso;
      if (typeof cloudSync !== 'undefined' && typeof cloudSync.markQueueDirty === 'function') {
        cloudSync.markQueueDirty('recordsUpper', dateStr);
      }
    } else {
      if (this.data.records) delete this.data.records[dateStr];
      if (!this.data.deletedRecordDates) this.data.deletedRecordDates = [];
      if (!this.data.deletedRecordDates.includes(dateStr)) {
        this.data.deletedRecordDates.push(dateStr);
      }
      if (!this.data.deletedRecordTimestamps) this.data.deletedRecordTimestamps = {};
      this.data.deletedRecordTimestamps[dateStr] = nowIso;
      if (typeof cloudSync !== 'undefined' && typeof cloudSync.markQueueDirty === 'function') {
        cloudSync.markQueueDirty('records', dateStr);
      }
    }

    // Auto taste record cleanup
    const targetTaste = isUpper ? this.getActiveTasteRecords('upper') : this.getActiveTasteRecords('primary');
    if (targetTaste && targetTaste[dateStr]) {
      delete targetTaste[dateStr];
    }

    this.saveState(false, true);

    // Direct Instant Cloud Purge
    const curUdise = this.getActiveUdise();
    if (typeof cloudSync !== 'undefined' && typeof cloudSync.deleteDayRecordFromCloud === 'function') {
      try {
        await cloudSync.deleteDayRecordFromCloud(curUdise, dateStr, isUpper ? 'upper' : 'primary');
      } catch (err) {
        console.warn('Cloud delete notice:', err);
      }
      if (typeof cloudSync.pushToCloud === 'function') {
        cloudSync.pushToCloud(true, curUdise);
      }
    }

    this.onDateChanged();
    this.renderRecentDaysRibbon();
    if (typeof this.renderDailyRegister === 'function') this.renderDailyRegister();
    if (typeof this.renderMonthlyExcelSheet === 'function') this.renderMonthlyExcelSheet();
    this.showToast(`दि. ${formattedDate} ची नोंद यशस्वीरीत्या हटवली!`, 'success');
  },

  /**
   * Helper: Get Marathi name of Month from year-month string (YYYY-MM)
   */
  getMonthNameMarathi(yearMonth) {
    if (!yearMonth) return '';
    const parts = String(yearMonth).split('-');
    if (parts.length < 2) return '';
    const month = parseInt(parts[1], 10);
    const monthNames = [
      '', 'जानेवारी', 'फेब्रुवारी', 'मार्च', 'एप्रिल', 'मे', 'जून',
      'जुलै', 'ऑगस्ट', 'सप्टेंबर', 'ऑक्टोबर', 'नोव्हेंबर', 'डिसेंबर'
    ];
    return monthNames[month] || '';
  },

  /**
   * Helper: Dynamically set document.title with Month and Report Name for Browser Print / Save as PDF
   * Browser automatically suggests this as the PDF filename and prints it at header!
   */
  preparePrintReportTitle(reportName, periodStr, udise = null) {
    const cleanUdise = udise || (this.data && this.data.settings && this.data.settings.udise) || this.getActiveUdise() || '';
    const safeReport = String(reportName || 'अहवाल').replace(/\s+/g, '_');
    const safePeriod = String(periodStr || '').replace(/\s+/g, '_');
    const newTitle = safePeriod ? `PM_POSHAN_${safeReport}_${safePeriod}_${cleanUdise}` : `PM_POSHAN_${safeReport}_${cleanUdise}`;
    if (!this._originalDocTitle) {
      this._originalDocTitle = document.title;
    }
    document.title = newTitle;
    const restore = () => {
      if (this._originalDocTitle) {
        document.title = this._originalDocTitle;
        this._originalDocTitle = null;
      }
    };
    window.addEventListener('afterprint', restore, { once: true });
  },

  /**
   * Print Daily Kitchen Slip
   */
  printDailySlip() {
    const dateInput = document.getElementById('entryDate');
    if (!dateInput) return;
    const dateStr = dateInput.value;
    const rec = this.data.records[dateStr] || this.calculateDay(dateStr, document.getElementById('entryChildren').value);

    const printContainer = document.getElementById('printSlipContainer');
    if (!printContainer) return;

    this.preparePrintReportTitle('दैनिक_किचन_स्लिप', dateStr);

    printContainer.innerHTML = `
      <div style="padding: 20px; font-family: sans-serif; border: 1px dashed #000; max-width: 400px; margin: 0 auto;">
        <h3 style="text-align: center; margin-bottom: 5px;">${this.data.settings.schoolName}</h3>
        <p style="text-align: center; font-size: 13px; margin: 0; font-weight: bold;">दैनिक पोषण आहार स्लिप - दिनांक: ${rec.date}</p>
        <hr style="margin: 10px 0;">
        <p><strong>दिनांक:</strong> ${rec.date} (${rec.dayName})</p>
        <p><strong>आजचा मेन्यू:</strong> ${rec.menuName}</p>
        <p><strong>उपस्थित विद्यार्थी:</strong> ${rec.children} | <strong>ताटे:</strong> ${rec.plates}</p>
        <hr style="margin: 10px 0;">
        <h4>आवश्यक स्वयंपाक साहित्य:</h4>
        <ul style="padding-left: 20px; font-size: 14px; line-height: 1.6;">
          <li>तांदूळ: <strong>${this.formatKitchenQuantity(rec.quantities.rice || 0)}</strong></li>
          ${Object.keys(rec.quantities).filter(k => k !== 'rice').map(k => `<li>${this.data.ingredients[k].name}: <strong>${this.formatKitchenQuantity(rec.quantities[k])}</strong></li>`).join('')}
        </ul>
        <hr style="margin: 10px 0;">
        <p style="font-size: 12px; text-align: right;">मुख्याध्यापक / स्वयंपाकी स्वाक्षरी</p>
      </div>
    `;

    const isMobile = (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || window.innerWidth <= 768);
    const isEmbedded = (window.self !== window.top);
    if (isMobile || isEmbedded) {
      this.openMobilePrintWindow({
        title: `दैनिक_पोषण_स्लिप_${dateStr}`,
        reportType: 'slip',
        orientation: 'portrait',
        paperSize: 'A4',
        contentHtml: printContainer.innerHTML,
        customMargin: '8mm 10mm 8mm 10mm'
      });
      return;
    }

    document.body.classList.remove('print-formb', 'print-monthly', 'print-yearly', 'print-register');
    document.body.classList.add('print-slip', 'print-portrait');
    setTimeout(() => {
      window.print();
    }, 150);
  },

  /**
   * Render Recent Days Ribbon at bottom of Daily Entry
   */
  renderRecentDaysRibbon() {
    const grid = document.getElementById('recentDaysGrid');
    if (!grid) return;
    grid.innerHTML = '';

    const sortedDates = Object.keys(this.data.records).sort().reverse().slice(0, 8);
    sortedDates.forEach(dateStr => {
      const rec = this.data.records[dateStr];
      const card = document.createElement('div');
      card.className = 'recent-day-card';
      card.onclick = () => {
        document.getElementById('entryDate').value = dateStr;
        this.onDateChanged();
      };
      card.innerHTML = `
        <div class="recent-date">${dateStr.substring(8, 10)}/${dateStr.substring(5, 7)}</div>
        <div class="recent-menu">${rec.isHoliday ? '🏖️ सुट्टी' : rec.menuName}</div>
        <div class="recent-children">${rec.children} विद्यार्थी</div>
      `;
      grid.appendChild(card);
    });
  },

  // =========================================================================
  // MONTHLY STOCK ENGINE & REGISTER
  // =========================================================================

  /**
   * Calculate Opening Stock as of target date 00:00 (Initial stock + Receipts strictly before targetDate - Consumed strictly before targetDate)
   */
  computeStockForDate(targetDateStr, section = this.activeSection) {
    if (section === 'combined') {
      const pStock = this.computeStockForDate(targetDateStr, 'primary');
      const uStock = this.computeStockForDate(targetDateStr, 'upper');
      const combined = {};
      Object.keys(this.data.ingredients).forEach(k => {
        combined[k] = +((pStock[k] || 0) + (uStock[k] || 0)).toFixed(4);
      });
      return combined;
    }

    const initStock = this.getActiveInitialStock(section);
    const receipts = this.getActiveReceipts(section);
    const records = this.getActiveRecords(section);
    const damaged = this.getActiveDamaged(section);

    const balances = Object.assign({}, initStock);

    // Add all receipts before target date (strictly before 00:00 of target date)
    (receipts || []).forEach(r => {
      if (r.date < targetDateStr) {
        Object.keys(r.items || {}).forEach(k => {
          balances[k] = (balances[k] || 0) + (parseFloat(r.items[k]) || 0);
        });
      }
    });

    // Subtract all consumption before (and not including) target date
    // Note: Only non-holiday days with children > 0 are counted as consumed, perfectly matching computeMonthlyStock
    Object.keys(records || {}).forEach(d => {
      if (d < targetDateStr) {
        const rec = records[d];
        if (rec && !rec.isHoliday && (parseInt(rec.children) || 0) > 0) {
          Object.keys(rec.quantities || {}).forEach(k => {
            balances[k] = (balances[k] || 0) - (rec.quantities[k] || 0);
          });
        }
      }
    });

    // Subtract all damaged / expired stock before target date
    (damaged || []).forEach(d => {
      if (d.date < targetDateStr) {
        Object.keys(d.items || {}).forEach(k => {
          balances[k] = (balances[k] || 0) - (parseFloat(d.items[k]) || 0);
        });
      }
    });

    // Inter-Section Transfers before target date
    const transfers = this.data.stockTransfers || [];
    transfers.forEach(t => {
      if (t.date < targetDateStr) {
        if (section === 'primary') {
          if (t.toSection === 'primary') {
            Object.keys(t.items || {}).forEach(k => {
              balances[k] = (balances[k] || 0) + (parseFloat(t.items[k]) || 0);
            });
          }
          if (t.fromSection === 'primary') {
            Object.keys(t.items || {}).forEach(k => {
              balances[k] = (balances[k] || 0) - (parseFloat(t.items[k]) || 0);
            });
          }
        } else if (section === 'upper') {
          if (t.toSection === 'upper') {
            Object.keys(t.items || {}).forEach(k => {
              balances[k] = (balances[k] || 0) + (parseFloat(t.items[k]) || 0);
            });
          }
          if (t.fromSection === 'upper') {
            Object.keys(t.items || {}).forEach(k => {
              balances[k] = (balances[k] || 0) - (parseFloat(t.items[k]) || 0);
            });
          }
        }
      }
    });

    Object.keys(balances).forEach(k => {
      balances[k] = +(parseFloat(balances[k]) || 0).toFixed(4);
    });

    return balances;
  },

  /**
   * Calculate current live available stock (Initial Stock + ALL Receipts - ALL Consumption - ALL Damaged Stock to date + Transfers)
   */
  computeCurrentLiveStock(section = this.activeSection) {
    if (section === 'combined') {
      const pStock = this.computeCurrentLiveStock('primary');
      const uStock = this.computeCurrentLiveStock('upper');
      const combined = {};
      Object.keys(this.data.ingredients).forEach(k => {
        combined[k] = +((pStock[k] || 0) + (uStock[k] || 0)).toFixed(4);
      });
      return combined;
    }

    const initStock = this.getActiveInitialStock(section);
    const receipts = this.getActiveReceipts(section);
    const records = this.getActiveRecords(section);
    const damaged = this.getActiveDamaged(section);

    const balances = Object.assign({}, initStock);

    (receipts || []).forEach(r => {
      Object.keys(r.items || {}).forEach(k => {
        balances[k] = (balances[k] || 0) + (parseFloat(r.items[k]) || 0);
      });
    });

    Object.keys(records || {}).forEach(d => {
      const rec = records[d];
      if (rec && !rec.isHoliday && (parseInt(rec.children) || 0) > 0) {
        Object.keys(rec.quantities || {}).forEach(k => {
          balances[k] = (balances[k] || 0) - (rec.quantities[k] || 0);
        });
      }
    });

    (damaged || []).forEach(d => {
      Object.keys(d.items || {}).forEach(k => {
        balances[k] = (balances[k] || 0) - (parseFloat(d.items[k]) || 0);
      });
    });

    // Inter-Section Transfers
    const transfers = this.data.stockTransfers || [];
    transfers.forEach(t => {
      if (section === 'primary') {
        if (t.toSection === 'primary') {
          Object.keys(t.items || {}).forEach(k => {
            balances[k] = (balances[k] || 0) + (parseFloat(t.items[k]) || 0);
          });
        }
        if (t.fromSection === 'primary') {
          Object.keys(t.items || {}).forEach(k => {
            balances[k] = (balances[k] || 0) - (parseFloat(t.items[k]) || 0);
          });
        }
      } else if (section === 'upper') {
        if (t.toSection === 'upper') {
          Object.keys(t.items || {}).forEach(k => {
            balances[k] = (balances[k] || 0) + (parseFloat(t.items[k]) || 0);
          });
        }
        if (t.fromSection === 'upper') {
          Object.keys(t.items || {}).forEach(k => {
            balances[k] = (balances[k] || 0) - (parseFloat(t.items[k]) || 0);
          });
        }
      }
    });

    Object.keys(balances).forEach(k => {
      balances[k] = +(parseFloat(balances[k]) || 0).toFixed(4);
    });

    return balances;
  },

  /**
   * Compute full monthly stock summary (Opening, Received, Consumed, Closing, Totals)
   * Consumed includes: Cooking Consumption + Damaged / Expired stock in that particular month
   */
  computeMonthlyStock(yearMonth, section = this.activeSection) {
    const [yearStr, monthStr] = yearMonth.split('-');
    const year = parseInt(yearStr);
    const month = parseInt(monthStr);
    const daysInMonth = new Date(year, month, 0).getDate();

    const firstDateOfMonth = `${yearMonth}-01`;
    const lastDateOfMonth = `${yearMonth}-${String(daysInMonth).padStart(2, '0')}`;

    const records = this.getActiveRecords(section);
    const receipts = this.getActiveReceipts(section);
    const damagedStock = this.getActiveDamaged(section);

    // 1. Opening Balance at start of month
    const opening = this.computeStockForDate(firstDateOfMonth, section);

    // 2. Received during the month
    const received = {};
    const transfersIn = {};
    const transfersOut = {};
    Object.keys(this.data.ingredients).forEach(k => {
      received[k] = 0;
      transfersIn[k] = 0;
      transfersOut[k] = 0;
    });

    (receipts || []).forEach(r => {
      if (r.date >= firstDateOfMonth && r.date <= lastDateOfMonth) {
        Object.keys(r.items || {}).forEach(k => {
          received[k] = (received[k] || 0) + (parseFloat(r.items[k]) || 0);
        });
      }
    });

    // Inter-Section Transfers during the month
    const transfers = this.data.stockTransfers || [];
    transfers.forEach(t => {
      if (t.date >= firstDateOfMonth && t.date <= lastDateOfMonth) {
        if (section === 'primary') {
          if (t.toSection === 'primary') {
            Object.keys(t.items || {}).forEach(k => {
              transfersIn[k] = (transfersIn[k] || 0) + (parseFloat(t.items[k]) || 0);
            });
          }
          if (t.fromSection === 'primary') {
            Object.keys(t.items || {}).forEach(k => {
              transfersOut[k] = (transfersOut[k] || 0) + (parseFloat(t.items[k]) || 0);
            });
          }
        } else if (section === 'upper') {
          if (t.toSection === 'upper') {
            Object.keys(t.items || {}).forEach(k => {
              transfersIn[k] = (transfersIn[k] || 0) + (parseFloat(t.items[k]) || 0);
            });
          }
          if (t.fromSection === 'upper') {
            Object.keys(t.items || {}).forEach(k => {
              transfersOut[k] = (transfersOut[k] || 0) + (parseFloat(t.items[k]) || 0);
            });
          }
        }
      }
    });

    // 3. Total Available = Opening + Received + TransfersIn - TransfersOut
    const totalAvailable = {};
    Object.keys(this.data.ingredients).forEach(k => {
      totalAvailable[k] = (opening[k] || 0) + (received[k] || 0) + (transfersIn[k] || 0) - (transfersOut[k] || 0);
    });

    // 4. Consumed during the month (Cooking meals + Damaged / Expired Grain Write-off)
    const cookingConsumed = {};
    const damaged = {};
    const consumed = {};
    Object.keys(this.data.ingredients).forEach(k => {
      cookingConsumed[k] = 0;
      damaged[k] = 0;
      consumed[k] = 0;
    });

    let totalPlates = 0;
    let workingDays = 0;
    let totalFuel = 0;

    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${yearMonth}-${String(day).padStart(2, '0')}`;
      const rec = records[dateStr];
      if (rec && !rec.isHoliday && rec.children > 0) {
        workingDays++;
        const pCount = (rec.plates !== undefined && rec.plates !== null) ? rec.plates : rec.children;
        totalPlates += pCount;
        const dayFuel = (typeof rec.fuelCost === 'number' && rec.fuelCost > 0)
          ? rec.fuelCost
          : +(pCount * (rec.fuelRate || this.getActiveFuelRate(section))).toFixed(2);
        totalFuel += dayFuel;

        Object.keys(rec.quantities || {}).forEach(k => {
          cookingConsumed[k] = (cookingConsumed[k] || 0) + (rec.quantities[k] || 0);
        });
      }
    }

    // Add Damaged / Expired stock transactions for this specific month
    (damagedStock || []).forEach(d => {
      if (d.date >= firstDateOfMonth && d.date <= lastDateOfMonth) {
        Object.keys(d.items || {}).forEach(k => {
          damaged[k] = (damaged[k] || 0) + (parseFloat(d.items[k]) || 0);
        });
      }
    });

    // Total Consumed / Reduced = Cooking Consumption + Damaged stock write-off
    Object.keys(this.data.ingredients).forEach(k => {
      consumed[k] = +((cookingConsumed[k] || 0) + (damaged[k] || 0)).toFixed(4);
    });

    // 5. Closing Balance = Total Available - Consumed
    const closing = {};
    Object.keys(this.data.ingredients).forEach(k => {
      closing[k] = +(totalAvailable[k] - (consumed[k] || 0)).toFixed(4);
    });

    return {
      yearMonth,
      section,
      opening,
      received,
      transfersIn,
      transfersOut,
      totalAvailable,
      cookingConsumed,
      damaged,
      consumed,
      closing,
      totalPlates,
      workingDays,
      totalFuel: +totalFuel.toFixed(2)
    };
  },

  // =========================================================================
  // TAB 2: DAILY REGISTER RENDERING
  // =========================================================================

  onRegisterMonthChange() {
    this.renderDailyRegister();
  },

  renderDailyRegister() {
    const monthPicker = document.getElementById('registerMonthSelect');
    if (!monthPicker) return;
    const yearMonth = monthPicker.value;

    const summary = this.computeMonthlyStock(yearMonth, this.activeSection);

    // Update section badge and switcher controls if present
    const regSectionBadge = document.getElementById('registerSectionBadge');
    if (regSectionBadge) {
      regSectionBadge.textContent = this.getActiveSectionName();
    }
    const btnRegP = document.getElementById('regTogglePrimary');
    const btnRegU = document.getElementById('regToggleUpper');
    if (btnRegP && btnRegU) {
      btnRegP.classList.toggle('active', this.activeSection === 'primary');
      btnRegU.classList.toggle('active', this.activeSection === 'upper');
    }

    // Update stat cards
    document.getElementById('statWorkingDays').textContent = summary.workingDays;
    document.getElementById('statTotalPlates').textContent = summary.totalPlates;
    document.getElementById('statTotalRice').textContent = `${(summary.consumed.rice || 0).toFixed(2)} kg`;
    
    const pulseTotal = (summary.consumed.moong_dal || 0) + 
                       (summary.consumed.masoor_dal || 0) + 
                       (summary.consumed.matki || 0) + 
                       (summary.consumed.moong || 0) + 
                       (summary.consumed.chavali || 0) + 
                       (summary.consumed.chana || 0) + 
                       (summary.consumed.vatana || 0) + 
                       (summary.consumed.soyavadi || 0) + 
                       (summary.consumed.tur_dal || 0);
    document.getElementById('statTotalPulses').textContent = `${pulseTotal.toFixed(2)} kg`;
    document.getElementById('statTotalFuel').textContent = `रु. ${summary.totalFuel}`;

    // Populate Table Rows
    const tableBody = document.getElementById('registerTableBody');
    const tableFoot = document.getElementById('registerTableFoot');
    if (!tableBody) return;
    tableBody.innerHTML = '';

    const [yearStr, monthStr] = yearMonth.split('-');
    const daysInMonth = new Date(parseInt(yearStr), parseInt(monthStr), 0).getDate();
    const records = this.getActiveRecords();

    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${yearMonth}-${String(day).padStart(2, '0')}`;
      const rec = records[dateStr] || this.calculateEmptyDay(dateStr);
      const isHoliday = rec.isHoliday || rec.children === 0;

      const q = rec.quantities || {};
      const pulseDaily = (q.moong_dal || 0) + (q.masoor_dal || 0) + (q.matki || 0) + 
                         (q.moong || 0) + (q.chavali || 0) + (q.chana || 0) + 
                         (q.vatana || 0) + (q.soyavadi || 0) + (q.tur_dal || 0);

      const tr = document.createElement('tr');
      if (isHoliday) tr.className = 'holiday-row';

      tr.innerHTML = `
        <td class="text-center"><strong>${day}</strong></td>
        <td>${rec.dayName}</td>
        <td class="text-center">${rec.dayCode}</td>
        <td>${isHoliday ? 'सुट्टी' : this.getDisplayMenuName(rec)}</td>
        <td class="text-center">${rec.children}</td>
        <td class="text-center">${rec.plates}</td>
        <td class="text-right">${isHoliday ? '0' : (q.rice || 0).toFixed(3)}</td>
        <td class="text-right">${!isHoliday && q.moong_dal ? q.moong_dal.toFixed(3) : '—'}</td>
        <td class="text-right">${!isHoliday && q.tur_dal ? q.tur_dal.toFixed(3) : '—'}</td>
        <td class="text-right">${!isHoliday && q.masoor_dal ? q.masoor_dal.toFixed(3) : '—'}</td>
        <td class="text-right">${!isHoliday && q.matki ? q.matki.toFixed(3) : '—'}</td>
        <td class="text-right">${!isHoliday && q.moong ? q.moong.toFixed(3) : '—'}</td>
        <td class="text-right">${!isHoliday && q.chavali ? q.chavali.toFixed(3) : '—'}</td>
        <td class="text-right">${!isHoliday && q.chana ? q.chana.toFixed(3) : '—'}</td>
        <td class="text-right">${!isHoliday && q.vatana ? q.vatana.toFixed(3) : '—'}</td>
        <td class="text-right">${!isHoliday && q.soyavadi ? q.soyavadi.toFixed(3) : '—'}</td>
        <td class="text-right"><strong>${isHoliday ? '0' : pulseDaily.toFixed(3)}</strong></td>
        <td class="text-right">${!isHoliday && q.cumin ? (q.cumin * 1000).toFixed(1) : '—'}</td>
        <td class="text-right">${!isHoliday && q.mustard ? (q.mustard * 1000).toFixed(1) : '—'}</td>
        <td class="text-right">${!isHoliday && q.turmeric ? (q.turmeric * 1000).toFixed(1) : '—'}</td>
        <td class="text-right">${!isHoliday && q.chilli ? (q.chilli * 1000).toFixed(1) : '—'}</td>
        <td class="text-right">${!isHoliday && q.oil ? (q.oil * 1000).toFixed(0) : '—'}</td>
        <td class="text-right">${!isHoliday && q.salt ? (q.salt * 1000).toFixed(1) : '—'}</td>
        <td class="text-right">${!isHoliday && q.masala ? (q.masala * 1000).toFixed(1) : '—'}</td>
        <td class="text-right">${isHoliday ? '0' : rec.fuelCost}</td>
        <td><small>${rec.remarks || ''}</small></td>
        <td class="no-print text-center" style="white-space: nowrap;">
          <button class="btn btn-sm btn-outline-primary" style="padding: 2px 6px; font-size: 0.75rem;" onclick="app.editDayRecord('${dateStr}', '${this.activeSection}')" title="या दिवसाची नोंद बदला">✏️ बदल</button>
          <button class="btn btn-sm btn-outline-danger" style="padding: 2px 6px; font-size: 0.75rem; margin-left: 4px;" onclick="app.deleteDayRecordFromRegister('${dateStr}', '${this.activeSection}')" title="या दिवसाची नोंद हटवा">🗑️ हटवा</button>
        </td>
      `;
      tableBody.appendChild(tr);
    }

    // Foot summary row
    if (tableFoot) {
      tableFoot.innerHTML = `
        <tr style="background: #f1f5f9; font-weight: 800;">
          <td colspan="4" class="text-center">एकूण महिना बेरीज:</td>
          <td class="text-center">${summary.totalPlates}</td>
          <td class="text-center">${summary.totalPlates}</td>
          <td class="text-right">${(summary.consumed.rice || 0).toFixed(3)}</td>
          <td class="text-right">${(summary.consumed.moong_dal || 0).toFixed(3)}</td>
          <td class="text-right">${(summary.consumed.tur_dal || 0).toFixed(3)}</td>
          <td class="text-right">${(summary.consumed.masoor_dal || 0).toFixed(3)}</td>
          <td class="text-right">${(summary.consumed.matki || 0).toFixed(3)}</td>
          <td class="text-right">${(summary.consumed.moong || 0).toFixed(3)}</td>
          <td class="text-right">${(summary.consumed.chavali || 0).toFixed(3)}</td>
          <td class="text-right">${(summary.consumed.chana || 0).toFixed(3)}</td>
          <td class="text-right">${(summary.consumed.vatana || 0).toFixed(3)}</td>
          <td class="text-right">${(summary.consumed.soyavadi || 0).toFixed(3)}</td>
          <td class="text-right">${pulseTotal.toFixed(3)}</td>
          <td class="text-right">${((summary.consumed.cumin || 0) * 1000).toFixed(1)}</td>
          <td class="text-right">${((summary.consumed.mustard || 0) * 1000).toFixed(1)}</td>
          <td class="text-right">${((summary.consumed.turmeric || 0) * 1000).toFixed(1)}</td>
          <td class="text-right">${((summary.consumed.chilli || 0) * 1000).toFixed(1)}</td>
          <td class="text-right">${((summary.consumed.oil || 0) * 1000).toFixed(0)}</td>
          <td class="text-right">${((summary.consumed.salt || 0) * 1000).toFixed(1)}</td>
          <td class="text-right">${((summary.consumed.masala || 0) * 1000).toFixed(1)}</td>
          <td class="text-right">रु. ${summary.totalFuel}</td>
          <td colspan="2"></td>
        </tr>
      `;
    }
  },

  editDayRecord(dateStr, targetSection = null) {
    if (targetSection && (targetSection === 'primary' || targetSection === 'upper')) {
      this.switchSection(targetSection);
    }
    const dateInput = document.getElementById('entryDate');
    if (dateInput) {
      dateInput.value = dateStr;
    }
    this.switchTab('daily');
    if (dateInput) {
      this.onDateChanged();
    }
    const formBox = document.getElementById('dailyEntryForm');
    if (formBox) {
      formBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    this.showToast(`दि. ${dateStr} ची ${this.getActiveSectionName()} नोंद संपादनासाठी उघडली आहे.`, 'info');
  },

  /**
   * Delete day record directly from Daily Register view with cloud sync
   */
  async deleteDayRecordFromRegister(dateStr, targetSection = null) {
    if (this.isViewOnlyMode()) {
      this.showContactAdminModal();
      return;
    }
    const sec = targetSection || this.activeSection || 'primary';
    const secName = (sec === 'upper') ? 'इ. ६ ते ८' : 'इ. १ ते ५';
    if (!confirm(`⚠️ खात्री करा:\n\nदि. ${dateStr} ची (${secName}) दैनिक आहार नोंद कायमची हटवायची आहे का?`)) {
      return;
    }

    const curUdise = this.getActiveUdise();

    // 1. Delete locally from memory & record tombstone
    const nowIso = new Date().toISOString();
    if (sec === 'upper') {
      if (this.data.recordsUpper && this.data.recordsUpper[dateStr]) {
        delete this.data.recordsUpper[dateStr];
      }
      if (!this.data.deletedRecordDatesUpper) this.data.deletedRecordDatesUpper = [];
      if (!this.data.deletedRecordDatesUpper.includes(dateStr)) {
        this.data.deletedRecordDatesUpper.push(dateStr);
      }
      if (!this.data.deletedRecordTimestampsUpper) this.data.deletedRecordTimestampsUpper = {};
      this.data.deletedRecordTimestampsUpper[dateStr] = nowIso;
      if (typeof cloudSync !== 'undefined' && typeof cloudSync.markQueueDirty === 'function') {
        cloudSync.markQueueDirty('recordsUpper', dateStr);
      }
    } else {
      if (this.data.records && this.data.records[dateStr]) {
        delete this.data.records[dateStr];
      }
      if (!this.data.deletedRecordDates) this.data.deletedRecordDates = [];
      if (!this.data.deletedRecordDates.includes(dateStr)) {
        this.data.deletedRecordDates.push(dateStr);
      }
      if (!this.data.deletedRecordTimestamps) this.data.deletedRecordTimestamps = {};
      this.data.deletedRecordTimestamps[dateStr] = nowIso;
      if (typeof cloudSync !== 'undefined' && typeof cloudSync.markQueueDirty === 'function') {
        cloudSync.markQueueDirty('records', dateStr);
      }
    }

    // 2. Persist local storage
    this.saveState();

    // 3. Delete directly from Firebase Cloud
    if (typeof cloudSync !== 'undefined' && cloudSync.deleteDayRecordFromCloud) {
      try {
        await cloudSync.deleteDayRecordFromCloud(curUdise, dateStr, sec);
      } catch (err) {
        console.warn('Cloud delete notice:', err);
      }
      if (cloudSync.pushToCloud) {
        cloudSync.pushToCloud(true, curUdise);
      }
    }

    // 4. Re-render UI
    this.renderDailyRegister();
    if (typeof this.renderCurrentTab === 'function') this.renderCurrentTab();
    this.showToast(`🗑️ दि. ${dateStr} ची (${secName}) नोंद यशस्वीपणे हटवली!`, 'success');
  },

  printDailyRegister() {
    this.switchTab('register');
    const ymInp = document.getElementById('registerMonthSelect') || document.getElementById('monthlyExcelPicker');
    const ym = (ymInp && ymInp.value) ? ymInp.value : (this.currentMonth || new Date().toISOString().substring(0, 7));
    const [yrS] = ym.split('-');
    const mName = this.getMonthNameMarathi(ym);
    const reportTitle = `दैनिक_नोंदवही_${mName}_${yrS}`;
    this.preparePrintReportTitle('दैनिक_नोंदवही', `${mName}_${yrS}`);

    const isMobile = (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || window.innerWidth <= 768);
    const isEmbedded = (window.self !== window.top);

    if (isMobile || isEmbedded) {
      this.openMobilePrintWindow({
        title: reportTitle,
        reportType: 'register',
        orientation: 'landscape',
        paperSize: 'A4',
        elementId: 'registerTable',
        customMargin: '5mm 8mm 5mm 8mm'
      });
      return;
    }

    this.setPrintPageOrientation('landscape');
    document.body.classList.remove('print-portrait', 'print-formb', 'print-yearly', 'print-monthly');
    document.body.classList.add('print-register', 'print-landscape');
    setTimeout(() => {
      window.print();
    }, 150);
  },

  // =========================================================================
  // TAB 3: MONTHLY EXCEL SHEET VIEW (हुबेहूब मूळ एक्सेल फॉरमॅट)
  // =========================================================================

  onMonthlyExcelChange() {
    const picker = document.getElementById('monthlyExcelPicker');
    if (picker && picker.value) {
      const ym = picker.value;
      const [yearStr, monthStr] = ym.split('-');
      const year = parseInt(yearStr);
      const month = parseInt(monthStr);

      const acadStartYear = (month >= 4) ? year : (year - 1);
      const acadEndYear = acadStartYear + 1;
      const finYearVal = `${acadStartYear}-${acadEndYear}`;

      const yearlySelect = document.getElementById('yearlyYearSelect');
      if (yearlySelect && Array.from(yearlySelect.options).some(o => o.value === finYearVal)) {
        yearlySelect.value = finYearVal;
      }

      const regPicker = document.getElementById('registerMonthSelect');
      if (regPicker) regPicker.value = ym;
      const fbPicker = document.getElementById('formbMonthPicker');
      if (fbPicker) fbPicker.value = ym;
      const expPicker = document.getElementById('exportMonthSelect');
      if (expPicker) expPicker.value = ym;
    }
    this.renderMonthlyExcelSheet();
  },

  openYearlyFromMonthly() {
    const picker = document.getElementById('monthlyExcelPicker');
    const yearMonth = picker ? picker.value : '2024-04';
    const [yearStr, monthStr] = yearMonth.split('-');
    const year = parseInt(yearStr);
    const month = parseInt(monthStr);

    const acadStartYear = (month >= 4) ? year : (year - 1);
    const acadEndYear = acadStartYear + 1;
    const finYear = `${acadStartYear}-${acadEndYear}`;

    const yearlySelect = document.getElementById('yearlyYearSelect');
    if (yearlySelect) {
      if (Array.from(yearlySelect.options).some(o => o.value === finYear)) {
        yearlySelect.value = finYear;
      }
    }

    this.switchTab('yearly');
    this.renderYearlyReport();
    this.showToast(`📅 सन ${acadStartYear}-${acadEndYear} चा वार्षिक अहवाल उघडला आहे.`, 'info');
  },

  renderMonthlyExcelSheet() {
    const picker = document.getElementById('monthlyExcelPicker');
    if (!picker) return;
    const yearMonth = picker.value;

    const [yearStr, monthStr] = yearMonth.split('-');
    const year = parseInt(yearStr);
    const month = parseInt(monthStr);
    const daysInMonth = new Date(year, month, 0).getDate();

    const monthNamesMarathi = [
      '', 'जानेवारी', 'फेब्रुवारी', 'मार्च', 'एप्रिल', 'मे', 'जून',
      'जुलै', 'ऑगस्ट', 'सप्टेंबर', 'ऑक्टोबर', 'नोव्हेंबर', 'डिसेंबर'
    ];

    const acadStartYear = (month >= 4) ? year : (year - 1);
    const acadEndYear = acadStartYear + 1;
    const secTitle = this.activeSection === 'upper' ? 'इ. 6 वी ते 8 वी' : 'इ. 1 ली ते 5 वी';
    document.getElementById('excelHeaderTitle').textContent = `शालेय पोषण आहार सन ${acadStartYear}-${acadEndYear} ${secTitle}`;
    document.getElementById('exSchoolName').textContent = this.data.settings.schoolName;
    document.getElementById('exCentre').textContent = this.data.settings.centre;
    document.getElementById('exTaluka').textContent = this.data.settings.taluka;
    document.getElementById('exDistrict').textContent = this.data.settings.district;
    document.getElementById('exMonthText').textContent = `${monthNamesMarathi[month]} ${year}`;
    
    // Update section toggle buttons
    const btnMonP = document.getElementById('monTogglePrimary');
    const btnMonU = document.getElementById('monToggleUpper');
    if (btnMonP && btnMonU) {
      btnMonP.classList.toggle('active', this.activeSection === 'primary');
      btnMonU.classList.toggle('active', this.activeSection === 'upper');
    }

    const exRateFuel = document.getElementById('exRateFuel');
    if (exRateFuel) exRateFuel.textContent = this.getActiveFuelRate();

    // Dynamically update all 20 column headers and rates from FORM_B_ITEMS
    this.FORM_B_ITEMS.forEach(item => {
      const nameEl = document.getElementById(`exColName_${item.key}`);
      if (nameEl) {
        const ing = (this.data.ingredients && this.data.ingredients[item.key]) || item;
        nameEl.textContent = ing.name || item.name;
      }
      const rateEl = document.getElementById(`exRate_${item.key}`);
      if (rateEl) {
        rateEl.textContent = this.getIngredientRate(item.key, this.activeSection, yearMonth);
      }
    });

    const summary = this.computeMonthlyStock(yearMonth, this.activeSection);
    const op = summary.opening || {};
    const rc = summary.received || {};
    const totAvail = summary.totalAvailable || {};
    const con = summary.consumed || {};
    const clo = summary.closing || {};

    const tableBody = document.getElementById('officialExcelTableBody');
    if (!tableBody) return;
    tableBody.innerHTML = '';

    const formatStockCell = (key, val) => {
      const v = val || 0;
      if (['cumin', 'mustard', 'turmeric', 'chilli', 'oil', 'salt', 'masala', 'gul_sakhar', 'doodh_powder'].includes(key)) {
        return v.toFixed(3);
      }
      return v.toFixed(2);
    };

    const formatDailyCell = (key, val) => {
      if (val === undefined || val === null || val === 0) return '';
      if (['cumin', 'mustard', 'turmeric', 'chilli', 'salt', 'masala'].includes(key)) {
        return (val * 1000).toFixed(2);
      }
      if (key === 'oil') {
        return (val * 1000).toFixed(1);
      }
      return val.toFixed(2);
    };

    // Row 7: Opening Stock
    const trOpen = document.createElement('tr');
    trOpen.style.background = '#f8fafc';
    const openColsHtml = this.FORM_B_ITEMS.map(item => `<td>${formatStockCell(item.key, op[item.key])}</td>`).join('');
    trOpen.innerHTML = `
      <td></td>
      <td colspan="4" style="text-align: left; font-weight: 700;">मागील शिल्लक धान्य/किराणा :-</td>
      ${openColsHtml}
      <td></td>
    `;
    tableBody.appendChild(trOpen);

    // Row 8: Received Stock
    const trRec = document.createElement('tr');
    trRec.style.background = '#f8fafc';
    const recColsHtml = this.FORM_B_ITEMS.map(item => `<td>${formatStockCell(item.key, rc[item.key])}</td>`).join('');
    trRec.innerHTML = `
      <td></td>
      <td colspan="4" style="text-align: left; font-weight: 700;">प्राप्त धान्य/किराणा :-</td>
      ${recColsHtml}
      <td></td>
    `;
    tableBody.appendChild(trRec);

    // Row 9: Total Available
    const trTot = document.createElement('tr');
    trTot.style.background = '#e2e8f0';
    const totColsHtml = this.FORM_B_ITEMS.map(item => `<td>${formatStockCell(item.key, totAvail[item.key])}</td>`).join('');
    trTot.innerHTML = `
      <td></td>
      <td colspan="4" style="text-align: left; font-weight: 800;">एकूण प्राप्त धान्य/किराणा :-</td>
      ${totColsHtml}
      <td></td>
    `;
    tableBody.appendChild(trTot);

    // Daily Rows 10 to 40
    const records = this.getActiveRecords();
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${yearMonth}-${String(day).padStart(2, '0')}`;
      const rec = records[dateStr] || this.calculateEmptyDay(dateStr);
      const isHoliday = rec.isHoliday || rec.children === 0;
      const q = rec.quantities || {};

      const tr = document.createElement('tr');
      if (isHoliday) tr.style.background = '#fef2f2';

      const dailyColsHtml = this.FORM_B_ITEMS.map(item => {
        if (isHoliday) {
          return item.key === 'rice' ? `<td>0</td>` : `<td></td>`;
        }
        if (item.key === 'rice') {
          return `<td>${(q.rice || 0).toFixed(2)}</td>`;
        }
        return `<td>${formatDailyCell(item.key, q[item.key])}</td>`;
      }).join('');

      tr.innerHTML = `
        <td>${day}</td>
        <td>${rec.dayName}</td>
        <td>${isHoliday ? '' : this.getDisplayMenuName(rec)}</td>
        <td>${rec.children}</td>
        <td>${rec.plates}</td>
        ${dailyColsHtml}
        <td>${isHoliday ? '' : rec.fuelCost}</td>
      `;
      tableBody.appendChild(tr);
    }

    // Row 41: Consumed Row
    const trCon = document.createElement('tr');
    trCon.style.background = '#f1f5f9';
    trCon.style.fontWeight = '800';
    const conColsHtml = this.FORM_B_ITEMS.map(item => {
      const v = con[item.key] || 0;
      if (['cumin', 'mustard', 'turmeric', 'chilli', 'salt', 'masala'].includes(item.key)) {
        return `<td>${(v * 1000).toFixed(2)}</td>`;
      }
      if (item.key === 'oil') {
        return `<td>${(v * 1000).toFixed(1)}</td>`;
      }
      return `<td>${v.toFixed(2)}</td>`;
    }).join('');

    trCon.innerHTML = `
      <td colspan="4" style="text-align: left;">एकूण वापरलेले धान्य/किराणा :-</td>
      <td>${summary.totalPlates}</td>
      ${conColsHtml}
      <td>${summary.totalFuel}</td>
    `;
    tableBody.appendChild(trCon);

    // Row 42: Closing Balance Row
    const trClo = document.createElement('tr');
    trClo.style.background = '#fef08a';
    trClo.style.fontWeight = '800';
    const cloColsHtml = this.FORM_B_ITEMS.map(item => {
      const v = clo[item.key] || 0;
      if (['cumin', 'mustard', 'turmeric', 'chilli', 'salt', 'masala'].includes(item.key)) {
        return `<td>${(v * 1000).toFixed(2)}</td>`;
      }
      if (item.key === 'oil') {
        return `<td>${(v * 1000).toFixed(1)}</td>`;
      }
      return `<td>${v.toFixed(2)}</td>`;
    }).join('');

    trClo.innerHTML = `
      <td colspan="4" style="text-align: left;">शिल्लक धान्य/किराणा :-</td>
      <td></td>
      ${cloColsHtml}
      <td></td>
    `;
    tableBody.appendChild(trClo);

    // Footer stats
    document.getElementById('exFooterPlates').textContent = summary.totalPlates;
    document.getElementById('exFooterWorkingDays').textContent = summary.workingDays;
    document.getElementById('exFooterPat').textContent = this.getActivePat();
    const signCentre = document.getElementById('exSignCentre');
    if (signCentre) signCentre.textContent = this.data.settings.centre;
  },

  printMonthlyReport() {
    this.switchTab('monthly');
    const picker = document.getElementById('monthlyExcelPicker');
    const ym = (picker && picker.value) ? picker.value : (this.currentMonth || new Date().toISOString().substring(0, 7));
    const [yrS] = ym.split('-');
    const mName = this.getMonthNameMarathi(ym);
    const reportTitle = `मासिक_अहवाल_${mName}_${yrS}`;
    this.preparePrintReportTitle('मासिक_अहवाल', `${mName}_${yrS}`);

    const isMobile = (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || window.innerWidth <= 768);
    const isEmbedded = (window.self !== window.top);

    if (isMobile || isEmbedded) {
      this.openMobilePrintWindow({
        title: reportTitle,
        reportType: 'monthly',
        orientation: 'landscape',
        paperSize: 'A4',
        elementId: 'printableExcelSheet',
        customMargin: '4mm 6mm 4mm 6mm'
      });
      return;
    }

    this.setPrintPageOrientation('landscape', 'A4', '4mm 6mm 4mm 6mm');
    document.body.classList.remove('print-portrait', 'print-formb', 'print-yearly', 'print-register', 'print-taste');
    document.body.classList.add('print-monthly', 'print-landscape');
    setTimeout(() => {
      window.print();
    }, 150);
  },

  // =========================================================================
  // TAB 4: FORM B (प्रपत्र ब)
  // =========================================================================

  // Official 20 Form B Items in Exact Proforma Sequence (१ ते २०)
  FORM_B_ITEMS: [
    { key: "rice", name: "तांदूळ", defaultRate: 0.10, ratePrimary: 0.10, rateUpper: 0.15, unit: "kg", category: "grain" },
    { key: "moong_dal", name: "मुगडाळ", defaultRate: 0.02, ratePrimary: 0.02, rateUpper: 0.03, unit: "kg", category: "pulse" },
    { key: "tur_dal", name: "तुरडाळ", defaultRate: 0.02, ratePrimary: 0.02, rateUpper: 0.03, unit: "kg", category: "pulse" },
    { key: "masoor_dal", name: "मसूरडाळ", defaultRate: 0.02, ratePrimary: 0.02, rateUpper: 0.03, unit: "kg", category: "pulse" },
    { key: "moong", name: "मुग", defaultRate: 0.02, ratePrimary: 0.02, rateUpper: 0.03, unit: "kg", category: "pulse" },
    { key: "matki", name: "मटकी", defaultRate: 0.02, ratePrimary: 0.02, rateUpper: 0.03, unit: "kg", category: "pulse" },
    { key: "chavali", name: "चवळी", defaultRate: 0.02, ratePrimary: 0.02, rateUpper: 0.03, unit: "kg", category: "pulse" },
    { key: "chana", name: "हरभरा", defaultRate: 0.02, ratePrimary: 0.02, rateUpper: 0.03, unit: "kg", category: "pulse" },
    { key: "vatana", name: "वाटाणा", defaultRate: 0.02, ratePrimary: 0.02, rateUpper: 0.03, unit: "kg", category: "pulse" },
    { key: "cumin", name: "जिरे", defaultRate: 0.00020, ratePrimary: 0.00020, rateUpper: 0.00030, unit: "kg", category: "spice" },
    { key: "mustard", name: "मोहरी", defaultRate: 0.00015, ratePrimary: 0.00015, rateUpper: 0.000225, unit: "kg", category: "spice" },
    { key: "turmeric", name: "हळद", defaultRate: 0.00015, ratePrimary: 0.00015, rateUpper: 0.000225, unit: "kg", category: "spice" },
    { key: "chilli", name: "मिरची", defaultRate: 0.00300, ratePrimary: 0.00300, rateUpper: 0.00450, unit: "kg", category: "spice" },
    { key: "oil", name: "तेल", defaultRate: 0.00500, ratePrimary: 0.00500, rateUpper: 0.00750, unit: "kg", category: "oil" },
    { key: "salt", name: "मीठ", defaultRate: 0.00070, ratePrimary: 0.00070, rateUpper: 0.00105, unit: "kg", category: "salt" },
    { key: "masala", name: "कांदा म.", defaultRate: 0.00090, ratePrimary: 0.00090, rateUpper: 0.00135, unit: "kg", category: "spice" },
    { key: "purak_ahar", name: "पूरक आहार", defaultRate: 0.00, ratePrimary: 0.00, rateUpper: 0.00, unit: "kg", category: "grain" },
    { key: "soyavadi", name: "सोया वडी", defaultRate: 0.02, ratePrimary: 0.02, rateUpper: 0.03, unit: "kg", category: "pulse" },
    { key: "gul_sakhar", name: "गुळ साखर", defaultRate: 0.010, ratePrimary: 0.010, rateUpper: 0.015, unit: "kg", category: "grain" },
    { key: "doodh_powder", name: "दूध पावडर", defaultRate: 0.015, ratePrimary: 0.015, rateUpper: 0.020, unit: "kg", category: "grain" }
  ],

  ensureFormBIngredients() {
    if (!this.data) return;
    if (!this.data.ingredients || typeof this.data.ingredients !== 'object') {
      this.data.ingredients = {};
    }
    this.FORM_B_ITEMS.forEach(item => {
      if (!this.data.ingredients[item.key]) {
        this.data.ingredients[item.key] = {
          id: item.key,
          name: item.name,
          defaultRate: item.defaultRate,
          ratePrimary: item.ratePrimary,
          rateUpper: item.rateUpper,
          unit: item.unit,
          category: item.category
        };
      } else {
        if (item.key === 'chana' && this.data.ingredients[item.key].name === 'चना') {
          this.data.ingredients[item.key].name = 'हरभरा';
        }
        if (item.key === 'masala' && this.data.ingredients[item.key].name === 'मसाला') {
          this.data.ingredients[item.key].name = 'कांदा म.';
        }
        if (item.key === 'soyavadi' && this.data.ingredients[item.key].name === 'सोयाबीन') {
          this.data.ingredients[item.key].name = 'सोया वडी';
        }
      }
    });
  },

  ensureStandardMenus() {
    if (!this.data) return;
    if (!Array.isArray(this.data.menus)) this.data.menus = [];

    const standardMenus = [
      { id: "veg_pulav", name: "व्हेजिटेबल पुलाव (वाटाणा)", pulseKey: "vatana", dayCode: 2, dayName: "सोमवार (आठवडा 1, 3)" },
      { id: "moong_khichdi", name: "मूगडाळ खिचडी (मूगडाळ)", pulseKey: "moong_dal", dayCode: 3, dayName: "मंगळवार / शुक्रवार" },
      { id: "moog_shevga_varan", name: "मूग शेवग्याचे वरण (तूरडाळ व मूग)", pulseKey: "tur_dal", pulseKeys: ["moong", "tur_dal"], pulseSplit: { moong: 0.010, tur_dal: 0.010 }, dayCode: 4, dayName: "बुधवार" },
      { id: "chavali_khichdi", name: "चवळी खिचडी (चवळी)", pulseKey: "chavali", dayCode: 5, dayName: "गुरुवार (आठवडा 1, 3)" },
      { id: "matki_usal", name: "मटकी उसळभात (मटकी)", pulseKey: "matki", dayCode: 6, dayName: "शुक्रवार / शनिवार" },
      { id: "masale_bhat", name: "मसालेभात (तूरडाळ)", pulseKey: "tur_dal", dayCode: 7, dayName: "शनिवार (आठवडा 1, 3)" },
      { id: "soya_pulav", name: "सोयाबीन पुलाव (सोयावडी)", pulseKey: "soyavadi", dayCode: 2, dayName: "सोमवार (आठवडा 2, 4)" },
      { id: "masoori_pulav", name: "मसूरी पुलाव (मसूरडाळ)", pulseKey: "masoor_dal", dayCode: 3, dayName: "मंगळवार (आठवडा 2, 4)" },
      { id: "matar_pulav", name: "मटार पुलाव (वाटाणा)", pulseKey: "vatana", dayCode: 5, dayName: "गुरुवार (आठवडा 2, 4)" },
      { id: "god_bhat", name: "गोड भात (गुळ साखर)", pulseKey: "gul_sakhar", dayCode: 0, dayName: "विशेष मेन्यू" },
      { id: "purak_ahar", name: "पूरक आहार (अंडी / केळी)", pulseKey: "purak_ahar", dayCode: 0, dayName: "विशेष मेन्यू" },
      { id: "doodh_kheer", name: "दूध / खीर", pulseKey: "doodh_powder", dayCode: 0, dayName: "विशेष मेन्यू" },
      { id: "non_veg", name: "नॉन व्हेज / अंडी", pulseKey: "nil", dayCode: 0, dayName: "विशेष मेन्यू" },
      { id: "varan_bhat", name: "वरणभात (तूरडाळ)", pulseKey: "tur_dal", dayCode: 0, dayName: "विशेष मेन्यू" },
      { id: "chana_usal", name: "हरभरा उसळभात (हरभरा)", pulseKey: "chana", dayCode: 0, dayName: "विशेष मेन्यू" },
      { id: "holiday", name: "सुट्टी", pulseKey: null, dayCode: 0, dayName: "सुट्टी" }
    ];

    let hasChanged = false;
    standardMenus.forEach(sMenu => {
      const existing = this.data.menus.find(m => {
        if (m.id && sMenu.id && m.id === sMenu.id) return true;
        if (m.name === sMenu.name) return true;
        const cleanM = (m.name || '').replace(/\s*\(.*?\)/, '').trim();
        const cleanS = (sMenu.name || '').replace(/\s*\(.*?\)/, '').trim();
        return cleanM === cleanS;
      });

      if (!existing) {
        this.data.menus.push(Object.assign({}, sMenu));
        hasChanged = true;
      } else {
        // Anti-revert: Never overwrite custom user menu names!
        if (!existing.name) {
          existing.name = sMenu.name;
          hasChanged = true;
        }
        if (sMenu.id && existing.id !== sMenu.id) {
          existing.id = sMenu.id;
          hasChanged = true;
        }
        if (sMenu.id === 'god_bhat' && (!existing.pulseKey || existing.pulseKey === 'nil')) {
          existing.pulseKey = 'gul_sakhar';
          hasChanged = true;
        }
        if (sMenu.pulseSplit && JSON.stringify(existing.pulseSplit) !== JSON.stringify(sMenu.pulseSplit)) {
          existing.pulseSplit = sMenu.pulseSplit;
          hasChanged = true;
        }
        if (sMenu.pulseKeys && JSON.stringify(existing.pulseKeys) !== JSON.stringify(sMenu.pulseKeys)) {
          existing.pulseKeys = sMenu.pulseKeys;
          hasChanged = true;
        }
      }
    });

    if (hasChanged && typeof this.saveState === 'function') {
      try {
        this.saveState(false, true);
      } catch (e) {}
    }
  },

  /**
   * Recalculate daily calculations for strictly the selected month only
   * Guarantees past historical months are 100% frozen and untouched
   */
  recalculateCurrentMonth(confirmUser = true) {
    const picker = document.getElementById('monthlyExcelPicker');
    const yearMonth = (picker && picker.value) ? picker.value : (this.currentMonth || new Date().toISOString().substring(0, 7));
    if (!yearMonth) return;

    const [yearStr, monthStr] = yearMonth.split('-');
    const mName = this.getMonthNameMarathi ? this.getMonthNameMarathi(yearMonth) : `${monthStr}/${yearStr}`;

    if (confirmUser && typeof confirm === 'function') {
      const msg = `केवळ चालू महिना (${mName} ${yearStr}) मधील दैनंदिन नोंदींची नवीन दरांनुसार पुनर्गणना करायची आहे का?\n\n(महत्त्वाची नोंद: मागील सर्व महिन्यांचा ताळेबंद १००% सुरक्षित व अपरिवर्तित राहील.)`;
      if (!confirm(msg)) return;
    }

    const year = parseInt(yearStr);
    const month = parseInt(monthStr);
    const daysInMonth = new Date(year, month, 0).getDate();

    let updatedCountPrimary = 0;
    let updatedCountUpper = 0;

    // Strict safety guarantee: ONLY update dates within yearMonth
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${yearMonth}-${String(day).padStart(2, '0')}`;

      // 1. Primary records
      if (this.data.records && this.data.records[dateStr]) {
        const oldRec = this.data.records[dateStr];
        const isHol = oldRec.isHoliday || oldRec.children === 0;
        const newRec = this.calculateDay(
          dateStr,
          isHol ? 0 : oldRec.children,
          oldRec.menuName,
          isHol ? 0 : oldRec.plates,
          (oldRec.grainSelectMode === 'manual' && Array.isArray(oldRec.selectedGrains)) ? oldRec.selectedGrains : null,
          'primary'
        );
        newRec.remarks = oldRec.remarks || '';
        this.data.records[dateStr] = newRec;
        updatedCountPrimary++;
      }

      // 2. Upper records
      if (this.data.recordsUpper && this.data.recordsUpper[dateStr]) {
        const oldRec = this.data.recordsUpper[dateStr];
        const isHol = oldRec.isHoliday || oldRec.children === 0;
        const newRec = this.calculateDay(
          dateStr,
          isHol ? 0 : oldRec.children,
          oldRec.menuName,
          isHol ? 0 : oldRec.plates,
          (oldRec.grainSelectMode === 'manual' && Array.isArray(oldRec.selectedGrains)) ? oldRec.selectedGrains : null,
          'upper'
        );
        newRec.remarks = oldRec.remarks || '';
        this.data.recordsUpper[dateStr] = newRec;
        updatedCountUpper++;
      }
    }

    this.saveState();
    this.renderMonthlyExcelSheet();
    if (typeof this.renderDailyRegister === 'function') this.renderDailyRegister();
    if (typeof this.renderFormBTable === 'function') this.renderFormBTable();

    // Trigger cloud sync if online
    if (typeof cloudSync !== 'undefined' && typeof cloudSync.schedulePush === 'function') {
      cloudSync.schedulePush();
    }

    if (typeof this.showToast === 'function') {
      this.showToast(`✅ ${mName} ${yearStr} मधील हिशोब नवीन दरांनुसार यशस्वीरीत्या पुनर्गणना झाला! (इतर महिने सुरक्षित)`, 'success');
    }
  },

  onFormBMonthChange() {
    this.renderFormB();
  },

  renderFormB() {
    const picker = document.getElementById('formbMonthPicker');
    if (!picker) return;
    const yearMonth = picker.value;

    const [yearStr, monthStr] = yearMonth.split('-');
    const year = parseInt(yearStr);
    const month = parseInt(monthStr);

    const monthNamesMarathi = [
      '', 'जानेवारी', 'फेब्रुवारी', 'मार्च', 'एप्रिल', 'मे', 'जून',
      'जुलै', 'ऑगस्ट', 'सप्टेंबर', 'ऑक्टोबर', 'नोव्हेंबर', 'डिसेंबर'
    ];

    const isUpper = this.activeSection === 'upper';
    const secName = this.getActiveSectionName();

    // Update section toggle buttons and badges
    const btnFbP = document.getElementById('fbTogglePrimary');
    const btnFbU = document.getElementById('fbToggleUpper');
    if (btnFbP && btnFbU) {
      btnFbP.classList.toggle('active', !isUpper);
      btnFbU.classList.toggle('active', isUpper);
    }
    const fbSecBadge = document.getElementById('fbSectionBadge');
    if (fbSecBadge) fbSecBadge.textContent = secName;
    const sectionText = isUpper ? '(इ. 6 ते 8)' : '(इ. 1 ते 5)';
    const fbTitleSection = document.getElementById('fbTitleSection');
    if (fbTitleSection) fbTitleSection.textContent = sectionText;
    const fbPrintTitleSection = document.getElementById('fbPrintTitleSection');
    if (fbPrintTitleSection) fbPrintTitleSection.textContent = sectionText;
    if (typeof document !== 'undefined' && document.querySelectorAll) {
      document.querySelectorAll('.banner-title-section').forEach(el => { el.textContent = sectionText; });
    }

    const pat = this.getActivePat();
    const fuelRate = this.getActiveFuelRate();

    const talukaName = (this.data && this.data.settings && this.data.settings.taluka) || 'कर्जत';
    const districtName = (this.data && this.data.settings && this.data.settings.district) || 'रायगड';
    const schoolName = (this.data && this.data.settings && this.data.settings.schoolName) || '';
    const centreName = (this.data && this.data.settings && this.data.settings.centre) || '';

    const fbSchoolNameEl = document.getElementById('fbSchoolName');
    if (fbSchoolNameEl) fbSchoolNameEl.textContent = schoolName;

    const fbCentreEl = document.getElementById('fbCentre');
    if (fbCentreEl) fbCentreEl.textContent = centreName;

    const fbTalukaEl = document.getElementById('fbTaluka');
    if (fbTalukaEl) fbTalukaEl.textContent = talukaName;

    const fbDistrictEl = document.getElementById('fbDistrict');
    if (fbDistrictEl) fbDistrictEl.textContent = districtName;

    // Dynamic Panchayat Samiti Taluka binding (updates if user edits taluka in Settings!)
    const fbPanchayatSamitiEl = document.getElementById('fbPanchayatSamiti');
    if (fbPanchayatSamitiEl) fbPanchayatSamitiEl.textContent = talukaName;

    const fbDistrictDisplayEl = document.getElementById('fbDistrictDisplay');
    if (fbDistrictDisplayEl) fbDistrictDisplayEl.textContent = districtName;

    const fbMonthYearEl = document.getElementById('fbMonthYear');
    if (fbMonthYearEl) fbMonthYearEl.textContent = `${monthNamesMarathi[month]} ${year}`;

    const fbMonthOnlyEl = document.getElementById('fbMonthOnly');
    if (fbMonthOnlyEl) fbMonthOnlyEl.textContent = monthNamesMarathi[month];

    const fbYearOnlyEl = document.getElementById('fbYearOnly');
    if (fbYearOnlyEl) fbYearOnlyEl.textContent = year;

    const fbYearOnly2El = document.getElementById('fbYearOnly2');
    if (fbYearOnly2El) fbYearOnly2El.textContent = year;

    const fbLevelTextEl = document.getElementById('fbLevelText');
    if (fbLevelTextEl) fbLevelTextEl.textContent = isUpper ? 'इ. ६ वी ते ८ वी' : 'इ. १ ली ते ५ वी';

    const fbPatEl = document.getElementById('fbPat');
    if (fbPatEl) fbPatEl.textContent = pat;

    const summary = this.computeMonthlyStock(yearMonth, this.activeSection);
    const fbTotalPlatesEl = document.getElementById('fbTotalPlates');
    if (fbTotalPlatesEl) fbTotalPlatesEl.textContent = summary.totalPlates;

    const fbWorkingDaysEl = document.getElementById('fbWorkingDays');
    if (fbWorkingDaysEl) fbWorkingDaysEl.textContent = summary.workingDays;

    const fbMealDaysEl = document.getElementById('fbMealDays');
    if (fbMealDaysEl) fbMealDaysEl.textContent = summary.workingDays;

    const fbFootPlatesEl = document.getElementById('fbFootPlates');
    if (fbFootPlatesEl) fbFootPlatesEl.textContent = summary.totalPlates;

    const fbCalcPlatesEl = document.getElementById('fbCalcPlates');
    if (fbCalcPlatesEl) fbCalcPlatesEl.textContent = summary.totalPlates;

    const effectiveFuelRate = (summary.totalPlates > 0 && summary.totalFuel > 0) 
      ? +(summary.totalFuel / summary.totalPlates).toFixed(2) 
      : fuelRate;
    const fbFuelRateEl = document.getElementById('fbFuelRate');
    if (fbFuelRateEl) fbFuelRateEl.textContent = effectiveFuelRate;

    const fuelAmt = Math.round(summary.totalFuel);
    const fbFuelTotalEl = document.getElementById('fbFuelTotal');
    if (fbFuelTotalEl) fbFuelTotalEl.textContent = fuelAmt;

    const cookRate = this.data.settings.cookHonorarium || 2500;
    const cookCount = this.data.settings.cookCount || 1;
    const cookAmt = cookRate * cookCount;
    const fbCookHonorariumEl = document.getElementById('fbCookHonorarium');
    if (fbCookHonorariumEl) fbCookHonorariumEl.textContent = cookAmt;

    const fbCookRateEl = document.getElementById('fbCookRate');
    if (fbCookRateEl) fbCookRateEl.textContent = cookRate;

    const fbCookCountEl = document.getElementById('fbCookCount');
    if (fbCookCountEl) fbCookCountEl.textContent = cookCount;

    // Check receipts for this month to populate separate rice and grocery receipt dates
    const activeReceipts = this.getActiveReceipts() || [];
    const receiptsInMonth = activeReceipts.filter(r => r.date && r.date.startsWith(yearMonth));

    const riceReceipts = receiptsInMonth.filter(r => r.items && Number(r.items.rice) > 0);
    const groceryReceipts = receiptsInMonth.filter(r => {
      if (!r.items) return false;
      return Object.keys(r.items).some(k => k !== 'rice' && Number(r.items[k]) > 0);
    });

    const formatReceipts = (arr) => {
      if (!arr || arr.length === 0) return 'निरंक / —';
      return arr.map(r => {
        const [yr, mo, dy] = r.date.split('-');
        const dmy = `${dy}/${mo}/${yr}`;
        return r.billNo ? `${dmy} (${r.billNo})` : dmy;
      }).join(', ');
    };

    const fbReceiptDateRiceEl = document.getElementById('fbReceiptDateRice');
    if (fbReceiptDateRiceEl) fbReceiptDateRiceEl.textContent = formatReceipts(riceReceipts);

    const fbReceiptDateGroceryEl = document.getElementById('fbReceiptDateGrocery');
    if (fbReceiptDateGroceryEl) fbReceiptDateGroceryEl.textContent = formatReceipts(groceryReceipts);

    const legacyReceiptEl = document.getElementById('fbReceiptDate');
    if (legacyReceiptEl) legacyReceiptEl.textContent = formatReceipts(receiptsInMonth);

    // 4 Activity Dates: Load and bind
    const actDates = (this.data.formBActivityDates && this.data.formBActivityDates[yearMonth]) || {};
    const actFields = ['snehBhojan', 'healthCheckup', 'deworming', 'folicAcid'];
    actFields.forEach(fld => {
      const inp = document.getElementById(`fbActInput_${fld}`);
      if (inp) inp.value = actDates[fld] || '';
      const prt = document.getElementById(`fbPrint_${fld}`);
      if (prt) prt.textContent = (actDates[fld] && actDates[fld].trim()) ? actDates[fld].trim() : '_________________';
    });

    // Signatures info
    const fbReportDateEl = document.getElementById('fbReportDate');
    if (fbReportDateEl) fbReportDateEl.textContent = this.formatDateEnglish(new Date());

    const fbSignSchoolEl = document.getElementById('fbSignSchool');
    if (fbSignSchoolEl) fbSignSchoolEl.textContent = schoolName;

    const fbSignSchoolTalukaEl = document.getElementById('fbSignSchoolTaluka');
    if (fbSignSchoolTalukaEl) fbSignSchoolTalukaEl.textContent = talukaName;

    const fbSignSchoolDistrictEl = document.getElementById('fbSignSchoolDistrict');
    if (fbSignSchoolDistrictEl) fbSignSchoolDistrictEl.textContent = districtName;

    const fbSignCentreEl = document.getElementById('fbSignCentre');
    if (fbSignCentreEl) fbSignCentreEl.textContent = centreName;

    const fbSignCentre2El = document.getElementById('fbSignCentre2');
    if (fbSignCentre2El) fbSignCentre2El.textContent = centreName;

    const fbSignCentreTalukaEl = document.getElementById('fbSignCentreTaluka');
    if (fbSignCentreTalukaEl) fbSignCentreTalukaEl.textContent = talukaName;

    const fbSignCentreDistrictEl = document.getElementById('fbSignCentreDistrict');
    if (fbSignCentreDistrictEl) fbSignCentreDistrictEl.textContent = districtName;

    const tableBody = document.getElementById('formbTableBody');
    if (!tableBody) return;
    tableBody.innerHTML = '';

    const customDemands = this.getActiveCustomDemands();

    // Render canonical 20 items in exact proforma sequence
    this.FORM_B_ITEMS.forEach((item, idx) => {
      const ing = (this.data.ingredients && this.data.ingredients[item.key]) || item;
      const itemName = ing.name || item.name;
      const rate = this.getIngredientRate(item.key, this.activeSection, yearMonth);

      const opQty = summary.opening[item.key] || 0;
      const recQty = summary.received[item.key] || 0;
      const totQty = summary.totalAvailable[item.key] || 0;
      const conQty = summary.consumed[item.key] || 0;
      const cloQty = summary.closing[item.key] || 0;

      const dec = rate < 0.001 ? 3 : 2;
      const dec4 = rate < 0.001 ? 4 : 2;

      const defaultDemand = 0;
      const demandVal = (customDemands && customDemands[yearMonth] && customDemands[yearMonth][item.key] !== undefined)
        ? customDemands[yearMonth][item.key]
        : 0;

      const remarkVal = (this.data.formBRemarks && this.data.formBRemarks[yearMonth] && this.data.formBRemarks[yearMonth][item.key])
        ? this.data.formBRemarks[yearMonth][item.key]
        : '';

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td class="text-center font-weight-bold">${idx + 1}</td>
        <td><strong>${itemName}</strong></td>
        <td class="text-right fb-cell-op">${opQty.toFixed(dec)}</td>
        <td class="text-right fb-cell-rec">${recQty.toFixed(dec)}</td>
        <td class="text-right fb-cell-tot">${totQty.toFixed(dec)}</td>
        <td class="text-right fb-cell-con"><strong>${conQty.toFixed(dec4)}</strong></td>
        <td class="text-right fb-cell-clo"><strong>${cloQty.toFixed(dec)}</strong></td>
        <td class="text-right fb-cell-demand font-weight-bold" style="background: #faf5ff;">
          <input type="number" 
                 step="${rate < 0.001 ? '0.001' : '0.01'}" 
                 min="0" 
                 class="form-control form-control-sm fb-input-demand" 
                 value="${demandVal}" 
                 data-key="${item.key}"
                 oninput="app.onFormBDemandChange('${yearMonth}', '${item.key}', this.value)"
                 title="मागणी संपादित करा">
          <span class="print-val">${demandVal}</span>
        </td>
        <td class="text-center fb-cell-shera">
          <input type="text" 
                 class="form-control form-control-sm fb-input-shera" 
                 value="${remarkVal}" 
                 placeholder="शेरा..." 
                 data-key="${item.key}"
                 oninput="app.onFormBRemarkChange('${yearMonth}', '${item.key}', this.value)"
                 title="शेरा संपादित करा">
          <span class="print-val">${remarkVal}</span>
        </td>
      `;
      tableBody.appendChild(tr);
    });

    const dmgBox = document.getElementById('fbDamagedNoteBox');
    const damagedKeys = Object.keys(summary.damaged || {}).filter(k => summary.damaged[k] > 0);
    if (dmgBox) {
      if (damagedKeys.length > 0) {
        const details = damagedKeys.map(k => `${this.data.ingredients[k]?.name || k}: ${summary.damaged[k]} kg`).join(', ');
        dmgBox.innerHTML = `<strong>⚠️ खराब / नासाडी धान्य नोंद:</strong> या महिन्यात खराब / मुदत संपलेले धान्य (<strong>${details}</strong>) एकूण वापर / शिजवलेल्या धान्यात समाविष्ट करून साठ्याचा ताळेबंद पूर्ण केला आहे.`;
        dmgBox.style.display = 'block';
      } else {
        dmgBox.style.display = 'none';
      }
    }
  },

  /**
   * Handle real-time demand editing in Form B
   */
  onFormBDemandChange(yearMonth, key, val) {
    const isUpper = this.activeSection === 'upper';
    if (isUpper) {
      if (!this.data.customDemandsUpper) this.data.customDemandsUpper = {};
      if (!this.data.customDemandsUpper[yearMonth]) this.data.customDemandsUpper[yearMonth] = {};
      const parsedVal = val === '' ? 0 : parseFloat(val);
      this.data.customDemandsUpper[yearMonth][key] = isNaN(parsedVal) ? 0 : parsedVal;
    } else {
      if (!this.data.customDemands) this.data.customDemands = {};
      if (!this.data.customDemands[yearMonth]) this.data.customDemands[yearMonth] = {};
      const parsedVal = val === '' ? 0 : parseFloat(val);
      this.data.customDemands[yearMonth][key] = isNaN(parsedVal) ? 0 : parsedVal;
    }
    this.saveState();

    // Update corresponding print value in real time
    const input = document.querySelector(`.fb-input-demand[data-key="${key}"]`);
    if (input && input.parentElement) {
      const span = input.parentElement.querySelector('.print-val');
      if (span) span.textContent = isNaN(parsedVal) ? '0' : parsedVal;
    }
  },

  /**
   * Handle real-time remark editing in Form B
   */
  onFormBRemarkChange(yearMonth, key, val) {
    if (!this.data.formBRemarks) this.data.formBRemarks = {};
    if (!this.data.formBRemarks[yearMonth]) this.data.formBRemarks[yearMonth] = {};
    this.data.formBRemarks[yearMonth][key] = val;
    this.saveState();

    // Update corresponding print value in real time
    const input = document.querySelector(`.fb-input-shera[data-key="${key}"]`);
    if (input && input.parentElement) {
      const span = input.parentElement.querySelector('.print-val');
      if (span) span.textContent = val;
    }
  },

  /**
   * Handle activity date change in Form B (स्नेह भोजन, तपासणी, इ.)
   */
  onFormBActivityDateChange(field, val) {
    const picker = document.getElementById('formbMonthPicker');
    if (!picker || !picker.value) return;
    const yearMonth = picker.value;
    if (!this.data.formBActivityDates) this.data.formBActivityDates = {};
    if (!this.data.formBActivityDates[yearMonth]) this.data.formBActivityDates[yearMonth] = {};
    this.data.formBActivityDates[yearMonth][field] = val;
    this.saveState();

    const span = document.getElementById(`fbPrint_${field}`);
    if (span) {
      span.textContent = (val && val.trim()) ? val.trim() : '_________________';
    }
  },

  /**
   * Reset Form B demands to 20-day default rule
   */
  resetFormBDemandToDefault() {
    const picker = document.getElementById('formbMonthPicker');
    if (!picker || !picker.value) return;
    const yearMonth = picker.value;
    const isUpper = this.activeSection === 'upper';
    if (isUpper) {
      if (this.data.customDemandsUpper && this.data.customDemandsUpper[yearMonth]) {
        delete this.data.customDemandsUpper[yearMonth];
        this.saveState(false, true);
      }
    } else {
      if (this.data.customDemands && this.data.customDemands[yearMonth]) {
        delete this.data.customDemands[yearMonth];
        this.saveState(false, true);
      }
    }
    this.renderFormB();
    this.showToast('✅ पुढील महिन्याची धान्य मागणी शून्य (०) पूर्ववत केली!', 'success');
  },

  printFormB() {
    const printContainer = document.getElementById('printSlipContainer');
    if (printContainer) printContainer.innerHTML = '';
    this.switchTab('formb');
    this.renderFormB();
    const picker = document.getElementById('formbMonthPicker');
    const ym = (picker && picker.value) ? picker.value : (this.currentMonth || new Date().toISOString().substring(0, 7));
    const [yrS] = ym.split('-');
    const mName = this.getMonthNameMarathi(ym);
    const secLabel = (this.activeSection === 'upper') ? 'इ_६ते८' : 'इ_१ते५';
    const reportTitle = `प्रपत्र_ब_${secLabel}_${mName}_${yrS}`;
    this.preparePrintReportTitle(`प्रपत्र_ब_${secLabel}`, `${mName}_${yrS}`);

    const isMobile = (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || window.innerWidth <= 768);
    const isEmbedded = (window.self !== window.top);

    if (isMobile || isEmbedded) {
      this.openMobilePrintWindow({
        title: reportTitle,
        reportType: 'formb',
        orientation: 'portrait',
        paperSize: 'A4',
        elementId: 'printableFormB',
        customMargin: '6mm 10mm 6mm 10mm'
      });
      return;
    }

    this.setPrintPageOrientation('portrait', 'A4', '6mm 10mm 6mm 10mm');
    document.body.classList.remove('print-landscape', 'print-monthly', 'print-yearly', 'print-register', 'print-legal', 'print-slip');
    document.body.classList.add('print-formb', 'print-portrait');
    setTimeout(() => {
      window.print();
    }, 150);
  },

  // =========================================================================
  // TAB 4.5: YEARLY REPORT (1 APRIL TO 31 MARCH)
  // =========================================================================

  onYearlyYearChange() {
    const yearSelect = document.getElementById('yearlyYearSelect');
    const finYear = yearSelect ? yearSelect.value : this.getCurrentAcademicYear();
    const [startYear] = finYear.split('-');

    // Synchronize monthly pickers to first active month
    const defaultYm = `${startYear}-04`;
    const picker = document.getElementById('monthlyExcelPicker');
    if (picker) picker.value = defaultYm;
    const regPicker = document.getElementById('registerMonthSelect');
    if (regPicker) regPicker.value = defaultYm;
    const fbPicker = document.getElementById('formbMonthPicker');
    if (fbPicker) fbPicker.value = defaultYm;
    const expPicker = document.getElementById('exportMonthSelect');
    if (expPicker) expPicker.value = defaultYm;

    this.renderYearlyReport();
    this.renderMonthlyExcelSheet();
  },

  openMonthlyExcelFor(yearMonth) {
    const picker = document.getElementById('monthlyExcelPicker');
    if (picker) picker.value = yearMonth;
    const regPicker = document.getElementById('registerMonthSelect');
    if (regPicker) regPicker.value = yearMonth;
    const fbPicker = document.getElementById('formbMonthPicker');
    if (fbPicker) fbPicker.value = yearMonth;
    const expPicker = document.getElementById('exportMonthSelect');
    if (expPicker) expPicker.value = yearMonth;

    this.switchTab('monthly');
    this.renderMonthlyExcelSheet();

    const [y, m] = yearMonth.split('-');
    const monthNames = ['', 'जानेवारी', 'फेब्रुवारी', 'मार्च', 'एप्रिल', 'मे', 'जून', 'जुलै', 'ऑगस्ट', 'सप्टेंबर', 'ऑक्टोबर', 'नोव्हेंबर', 'डिसेंबर'];
    this.showToast(`📊 ${monthNames[parseInt(m)]} ${y} चा मासिक अहवाल उघडला आहे.`, 'info');
  },

  /**
   * Compute 12-month data for Financial/Academic Year (1 April to 31 March)
   * @param {string} finYear - e.g. '2026-2027' or '2024-2025'
   * @param {string} section - 'primary' | 'upper' | 'combined'
   */
  computeYearlyData(finYear, section = this.activeSection) {
    const curAcadYear = this.getCurrentAcademicYear();
    const parts = (finYear || curAcadYear).split('-');
    const startYear = parseInt(parts[0]) || parseInt(curAcadYear.split('-')[0]) || 2026;
    const endYear = parseInt(parts[1]) || (startYear + 1);

    // 12 months sequence: Apr, May, Jun, Jul, Aug, Sep, Oct, Nov, Dec, Jan, Feb, Mar
    const monthConfigs = [
      { num: '04', name: 'एप्रिल', year: startYear },
      { num: '05', name: 'मे', year: startYear },
      { num: '06', name: 'जून', year: startYear },
      { num: '07', name: 'जुलै', year: startYear },
      { num: '08', name: 'ऑगस्ट', year: startYear },
      { num: '09', name: 'सप्टेंबर', year: startYear },
      { num: '10', name: 'ऑक्टोबर', year: startYear },
      { num: '11', name: 'नोव्हेंबर', year: startYear },
      { num: '12', name: 'डिसेंबर', year: startYear },
      { num: '01', name: 'जानेवारी', year: endYear },
      { num: '02', name: 'फेब्रुवारी', year: endYear },
      { num: '03', name: 'मार्च', year: endYear }
    ];

    const monthlySummaries = [];
    const workingDays = [];
    const beneficiaries = [];
    const fuelSubsidy = [];
    const cookHonorarium = [];

    monthConfigs.forEach(m => {
      const yearMonth = `${m.year}-${m.num}`;
      const summary = this.computeMonthlyStock(yearMonth, section);
      monthlySummaries.push(summary);

      workingDays.push(summary.workingDays || 0);
      beneficiaries.push(summary.totalPlates || 0);
      fuelSubsidy.push(summary.totalFuel || 0);
      
      const cookTotal = summary.workingDays > 0 ? ((this.data.settings.cookHonorarium || 2500) * (this.data.settings.cookCount || 1)) : 0;
      cookHonorarium.push(cookTotal);
    });

    const totalWorkingDays = workingDays.reduce((a, b) => a + b, 0);
    const totalBeneficiaries = beneficiaries.reduce((a, b) => a + b, 0);
    const totalFuelSubsidy = +fuelSubsidy.reduce((a, b) => a + b, 0).toFixed(2);
    const totalCookHonorarium = cookHonorarium.reduce((a, b) => a + b, 0);

    // Prepare matrix per ingredient
    // Initial stock is taken from first month opening (April)
    const ingredientMatrix = {};

    Object.keys(this.data.ingredients).forEach(key => {
      const ing = this.data.ingredients[key];
      const initialOpening = monthlySummaries[0]?.opening[key] || 0;
      
      const monthsData = [];
      let annualRec = 0;
      let annualCon = 0;

      monthlySummaries.forEach((ms) => {
        const rec = ms.received[key] || 0;
        const con = ms.consumed[key] || 0;
        const clo = ms.closing[key] || 0;

        annualRec += rec;
        annualCon += con;

        monthsData.push({
          received: rec,
          consumed: con,
          closing: clo
        });
      });

      const finalClosing = monthlySummaries[11]?.closing[key] !== undefined ? monthlySummaries[11].closing[key] : (initialOpening + annualRec - annualCon);

      ingredientMatrix[key] = {
        id: key,
        name: ing.name,
        unit: ing.unit,
        category: ing.category,
        rate: this.getIngredientRate(key, section),
        opening: initialOpening,
        months: monthsData,
        annualReceived: +annualRec.toFixed(3),
        annualConsumed: +annualCon.toFixed(4),
        finalClosing: +finalClosing.toFixed(3)
      };
    });

    return {
      finYear,
      startYear,
      endYear,
      monthConfigs,
      workingDays,
      beneficiaries,
      fuelSubsidy,
      cookHonorarium,
      totalWorkingDays,
      totalBeneficiaries,
      totalFuelSubsidy,
      totalCookHonorarium,
      totalExpenses: +(totalFuelSubsidy + totalCookHonorarium).toFixed(2),
      ingredientMatrix,
      monthlySummaries
    };
  },

  renderYearlyReport() {
    const yearSelect = document.getElementById('yearlyYearSelect');
    const finYear = yearSelect ? yearSelect.value : this.getCurrentAcademicYear();

    // Update section toggle buttons and badge
    const btnYrP = document.getElementById('yrTogglePrimary');
    const btnYrU = document.getElementById('yrToggleUpper');
    if (btnYrP && btnYrU) {
      btnYrP.classList.toggle('active', this.activeSection === 'primary');
      btnYrU.classList.toggle('active', this.activeSection === 'upper');
    }
    const yrSecBadge = document.getElementById('yrSectionBadge');
    if (yrSecBadge) yrSecBadge.textContent = this.getActiveSectionName();

    const data = this.computeYearlyData(finYear, this.activeSection);

    // Update Header metadata
    const yrYearTitle = document.getElementById('yrYearTitle');
    if (yrYearTitle) yrYearTitle.textContent = `सन ${data.startYear}-${String(data.endYear).slice(-2)}`;

    const yrTaluka = document.getElementById('yrTaluka');
    if (yrTaluka) yrTaluka.textContent = this.data.settings.taluka;

    const yrDistrict = document.getElementById('yrDistrict');
    if (yrDistrict) yrDistrict.textContent = this.data.settings.district;

    const yrSchoolName = document.getElementById('yrSchoolName');
    if (yrSchoolName) yrSchoolName.textContent = this.data.settings.schoolName;

    const yrCentre = document.getElementById('yrCentre');
    if (yrCentre) yrCentre.textContent = this.data.settings.centre;

    const yrUdise = document.getElementById('yrUdise');
    if (yrUdise) yrUdise.textContent = this.data.settings.udise;

    const yrCurrentDate = document.getElementById('yrCurrentDate');
    if (yrCurrentDate) {
      const today = new Date();
      yrCurrentDate.textContent = this.formatDateEnglish(today, true);
    }

    const yrSignTaluka = document.getElementById('yrSignTaluka');
    if (yrSignTaluka) yrSignTaluka.textContent = this.data.settings.taluka;

    // Render Dynamic Table Header with Clickable Month Links
    const tableEl = document.getElementById('yearlyReportTable');
    if (tableEl) {
      let thead = tableEl.querySelector('thead');
      if (thead) {
        let monthHeadersHtml = '';
        data.monthConfigs.forEach(m => {
          const ym = `${m.year}-${m.num}`;
          const shortYr = String(m.year).slice(-2);
          monthHeadersHtml += `
            <th colspan="3" class="month-header" style="cursor: pointer; user-select: none;" title="क्लिक करा: ${m.name} चा मासिक अहवाल उघडा" onclick="app.openMonthlyExcelFor('${ym}')">
              🔗 ${m.name} '${shortYr}
            </th>
          `;
        });

        let subHeadersHtml = '';
        for (let i = 0; i < 12; i++) {
          subHeadersHtml += `<th>प्राप्त</th><th>शिज.</th><th>शिल्लक</th>`;
        }

        thead.innerHTML = `
          <tr>
            <th rowspan="2" class="sticky-col" style="width: 32px;">अ.<br>क्र.</th>
            <th rowspan="2" class="sticky-col-2" style="min-width: 140px;">वस्तूचे नांव</th>
            <th rowspan="2" style="min-width: 75px; background: #fef9c3; color: #854d0e;">मागील<br>शिल्लक<br>(1 एप्रिल)</th>
            ${monthHeadersHtml}
            <th colspan="3" class="total-header">वार्षिक एकूण (Yearly Total)</th>
          </tr>
          <tr>
            ${subHeadersHtml}
            <th style="background: #fef08a;">एकूण प्राप्त</th>
            <th style="background: #fef08a;">एकूण शिज.</th>
            <th style="background: #fef08a;">अखेर शिल्लक</th>
          </tr>
        `;
      }
    }

    const tableBody = document.getElementById('yearlyReportTableBody');
    if (!tableBody) return;
    tableBody.innerHTML = '';

    // Row 1: Beneficiaries Count
    const trBen = document.createElement('tr');
    trBen.className = 'summary-row';
    let benCols = `<td class="sticky-col">-</td><td class="sticky-col-2"><strong>उपस्थित लाभार्थी संख्या</strong></td><td>-</td>`;
    data.beneficiaries.forEach(b => {
      benCols += `<td colspan="3" class="text-center"><strong>${b || '0'}</strong></td>`;
    });
    benCols += `<td colspan="3" class="text-center" style="background: #fef08a; font-weight:800; font-size: 0.88rem;">${data.totalBeneficiaries}</td>`;
    trBen.innerHTML = benCols;
    tableBody.appendChild(trBen);

    // Row 2: Working Days
    const trDays = document.createElement('tr');
    trDays.className = 'summary-row';
    let daysCols = `<td class="sticky-col">-</td><td class="sticky-col-2"><strong>कामाचे दिवस</strong></td><td>-</td>`;
    data.workingDays.forEach(d => {
      daysCols += `<td colspan="3" class="text-center"><strong>${d || '0'}</strong></td>`;
    });
    daysCols += `<td colspan="3" class="text-center" style="background: #fef08a; font-weight:800; font-size: 0.88rem;">${data.totalWorkingDays}</td>`;
    trDays.innerHTML = daysCols;
    tableBody.appendChild(trDays);

    // Ingredient Rows
    let srNo = 1;
    Object.keys(data.ingredientMatrix).forEach(key => {
      const item = data.ingredientMatrix[key];
      const tr = document.createElement('tr');

      const isSpice = item.category === 'spice';
      const decDigits = isSpice ? 3 : 2;

      let rowHtml = `
        <td class="sticky-col text-center">${srNo++}</td>
        <td class="sticky-col-2">${item.name}</td>
        <td class="text-right" style="background: #fef9c3; font-weight:600;">${item.opening.toFixed(decDigits)}</td>
      `;

      item.months.forEach(m => {
        const recText = m.received > 0 ? m.received.toFixed(decDigits) : '-';
        const conText = m.consumed > 0 ? m.consumed.toFixed(isSpice ? 3 : 2) : '-';
        const cloText = m.closing.toFixed(decDigits);

        rowHtml += `
          <td class="text-right">${recText}</td>
          <td class="text-right" style="font-weight:600; color: #1e40af;">${conText}</td>
          <td class="text-right">${cloText}</td>
        `;
      });

      // Annual Totals
      rowHtml += `
        <td class="text-right" style="background: #fef08a; font-weight:700;">${item.annualReceived > 0 ? item.annualReceived.toFixed(decDigits) : '-'}</td>
        <td class="text-right" style="background: #fef08a; font-weight:700; color:#1e40af;">${item.annualConsumed.toFixed(isSpice ? 3 : 2)}</td>
        <td class="text-right" style="background: #fef08a; font-weight:800;">${item.finalClosing.toFixed(decDigits)}</td>
      `;

      tr.innerHTML = rowHtml;
      tableBody.appendChild(tr);
    });

    // Financial Rows
    // 1. Fuel Subsidy Row
    const trFuel = document.createElement('tr');
    trFuel.className = 'financial-row';
    let fuelCols = `<td class="sticky-col">₹</td><td class="sticky-col-2"><strong>इंधन व भाजीपाला खर्च रु.</strong></td><td>-</td>`;
    data.fuelSubsidy.forEach(f => {
      fuelCols += `<td colspan="3" class="text-right"><strong>${f > 0 ? '₹' + f.toFixed(2) : '-'}</strong></td>`;
    });
    fuelCols += `<td colspan="3" class="text-right" style="background: #a7f3d0; font-weight:800; font-size:0.86rem;">₹${data.totalFuelSubsidy.toFixed(2)}</td>`;
    trFuel.innerHTML = fuelCols;
    tableBody.appendChild(trFuel);

    // 2. Cook Honorarium Row
    const trCook = document.createElement('tr');
    trCook.className = 'financial-row';
    let cookCols = `<td class="sticky-col">₹</td><td class="sticky-col-2"><strong>स्वयंपाकी मानधन रु.</strong></td><td>-</td>`;
    data.cookHonorarium.forEach(c => {
      cookCols += `<td colspan="3" class="text-right"><strong>${c > 0 ? '₹' + c : '-'}</strong></td>`;
    });
    cookCols += `<td colspan="3" class="text-right" style="background: #a7f3d0; font-weight:800; font-size:0.86rem;">₹${data.totalCookHonorarium}</td>`;
    trCook.innerHTML = cookCols;
    tableBody.appendChild(trCook);

    // 3. Total Financial Expenses Row
    const trTotExp = document.createElement('tr');
    trTotExp.className = 'financial-row';
    let totExpCols = `<td class="sticky-col">₹</td><td class="sticky-col-2"><strong>एकूण खर्च रु. (Total Exp)</strong></td><td>-</td>`;
    data.fuelSubsidy.forEach((f, idx) => {
      const sum = +(f + data.cookHonorarium[idx]).toFixed(2);
      totExpCols += `<td colspan="3" class="text-right" style="font-weight:800;">${sum > 0 ? '₹' + sum.toFixed(2) : '-'}</td>`;
    });
    totExpCols += `<td colspan="3" class="text-right" style="background: #6ee7b7; font-weight:900; font-size:0.92rem; color: #064e3b;">₹${data.totalExpenses.toFixed(2)}</td>`;
    trTotExp.innerHTML = totExpCols;
    tableBody.appendChild(trTotExp);
  },

  printYearlyReport() {
    this.switchTab('yearly');
    const yearSelect = document.getElementById('yearlyYearSelect');
    const finYear = yearSelect ? yearSelect.value : this.getCurrentAcademicYear();
    const reportTitle = `वार्षिक_अहवाल_${finYear}`;
    this.preparePrintReportTitle('वार्षिक_अहवाल', finYear);

    const isMobile = (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || window.innerWidth <= 768);
    const isEmbedded = (window.self !== window.top);

    if (isMobile || isEmbedded) {
      this.openMobilePrintWindow({
        title: reportTitle,
        reportType: 'yearly',
        orientation: 'landscape',
        paperSize: 'legal',
        elementId: 'yearlyReportPrintArea',
        customMargin: '4mm 6mm 4mm 6mm'
      });
      return;
    }

    this.setPrintPageOrientation('landscape', 'legal');
    document.body.classList.remove('print-portrait', 'print-formb', 'print-monthly', 'print-register');
    document.body.classList.add('print-yearly', 'print-landscape', 'print-legal');
    setTimeout(() => {
      window.print();
    }, 150);
  },

  openMobilePrintWindow(options) {
    const {
      title = 'अहवाल',
      reportType = 'monthly',
      orientation = 'landscape',
      paperSize = 'A4',
      elementId = null,
      contentHtml = '',
      customMargin = null
    } = options;

    let htmlToPrint = contentHtml;
    if (!htmlToPrint && elementId) {
      const el = document.getElementById(elementId);
      if (el) {
        htmlToPrint = el.outerHTML;
      }
    }

    if (!htmlToPrint) {
      window.print();
      return;
    }

    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = htmlToPrint;
    tempDiv.querySelectorAll('.no-print, .mobile-scroll-hint, .btn, .filter-actions, .panel-header, select, input, textarea').forEach(n => {
      if (n.classList && n.classList.contains('no-print')) {
        n.remove();
      } else if (n.tagName === 'SELECT') {
        const span = document.createElement('span');
        span.textContent = n.options && n.options[n.selectedIndex] ? n.options[n.selectedIndex].text : n.value;
        span.style.fontWeight = 'bold';
        n.parentNode.replaceChild(span, n);
      } else if (n.tagName === 'INPUT' || n.tagName === 'TEXTAREA') {
        const pSibling = n.parentElement ? n.parentElement.querySelector('.print-val') : null;
        if (pSibling) {
          if (n.value && n.value !== '0' && (!pSibling.textContent || pSibling.textContent === '_________________')) {
            pSibling.textContent = n.value;
          }
          n.remove();
        } else {
          const span = document.createElement('span');
          span.textContent = n.value || '';
          span.style.fontWeight = 'bold';
          n.parentNode.replaceChild(span, n);
        }
      } else {
        n.remove();
      }
    });
    htmlToPrint = tempDiv.innerHTML;

    const margin = customMargin || ((paperSize && paperSize.toLowerCase() === 'legal') ? '5mm 10mm 5mm 10mm' : (orientation === 'landscape' ? '6mm 10mm 6mm 10mm' : '8mm 11mm 8mm 11mm'));
    const printDocHtml = `<!DOCTYPE html>
<html lang="mr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
      color-adjust: exact !important;
    }
    html, body {
      margin: 0;
      padding: 0;
      background: #f8fafc;
      font-family: 'Noto Sans Devanagari', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #0f172a;
      -webkit-font-smoothing: antialiased;
    }
    @page {
      size: ${paperSize} ${orientation};
      margin: ${margin};
    }
    @media print {
      html, body {
        background: #ffffff !important;
        margin: 0 !important;
        padding: 0 !important;
        width: 100% !important;
      }
      .no-print, .mobile-print-header {
        display: none !important;
      }
      .print-wrapper {
        padding: 0 !important;
        margin: 0 !important;
        box-shadow: none !important;
        border: none !important;
        background: #ffffff !important;
        width: 100% !important;
        max-width: none !important;
      }
    }
    .mobile-print-header {
      position: sticky;
      top: 0;
      left: 0;
      right: 0;
      z-index: 99999;
      background: #091e42;
      color: #ffffff;
      padding: 10px 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      box-shadow: 0 4px 12px rgba(0,0,0,0.25);
    }
    .mobile-print-title {
      font-size: 13.5px;
      font-weight: 700;
      color: #f8fafc;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 55%;
    }
    .mobile-print-actions {
      display: flex;
      gap: 8px;
    }
    .btn-m-print {
      background: #2563eb;
      color: #ffffff;
      border: none;
      padding: 7px 14px;
      border-radius: 6px;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
    }
    .btn-m-close {
      background: #ef4444;
      color: #ffffff;
      border: none;
      padding: 7px 12px;
      border-radius: 6px;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
    }
    .print-wrapper {
      padding: 10px;
      margin: 0 auto;
      background: #ffffff;
      box-sizing: border-box;
      width: 100%;
      overflow-x: auto;
    }
    .formb-card, .taste-printable-sheet, .rice-print-card {
      width: 100% !important;
      max-width: 188mm !important;
      background: #ffffff !important;
      border: none !important;
      box-shadow: none !important;
      margin: 0 auto !important;
      padding: 0 !important;
    }
    .excel-sheet-card, .rice-yearly-card {
      width: 100% !important;
      max-width: 277mm !important;
      background: #ffffff !important;
      border: none !important;
      box-shadow: none !important;
      margin: 0 auto !important;
      padding: 0 !important;
    }
    .yearly-sheet-card {
      width: 100% !important;
      max-width: 335mm !important;
      background: #ffffff !important;
      border: none !important;
      box-shadow: none !important;
      margin: 0 auto !important;
      padding: 0 !important;
    }
    table {
      width: 100% !important;
      border-collapse: collapse !important;
      table-layout: auto !important;
    }
    th, td {
      border: 0.65pt solid #475569 !important;
      padding: 3.5px 1.5px !important;
      text-align: center !important;
      vertical-align: middle !important;
      font-size: 7.8pt !important;
      line-height: 1.25 !important;
    }
    th {
      background: #e2e8f0 !important;
      font-weight: 700 !important;
      color: #0f172a !important;
      font-size: 7.8pt !important;
    }
    .col-num-row th {
      background: #f1f5f9 !important;
      font-size: 6.8pt !important;
      color: #64748b !important;
      padding: 1.5px 0.5px !important;
    }
    .rate-row th {
      background: #fef08a !important;
      color: #854d0e !important;
      font-weight: 800 !important;
      font-size: 7.8pt !important;
    }
    .excel-title {
      font-size: 13pt !important;
      font-weight: 800 !important;
      text-align: center !important;
      color: #1e3a8a !important;
      margin: 0 0 4px 0 !important;
    }
    .excel-school-row {
      font-size: 8.8pt !important;
      margin-bottom: 4px !important;
      padding-bottom: 3px !important;
      border-bottom: 1.2pt solid #1e293b !important;
      display: flex !important;
      justify-content: space-between !important;
      font-weight: 600 !important;
    }
    .footer-stats-row {
      font-size: 8.8pt !important;
      padding: 5px 0 !important;
      margin-top: 6px !important;
      margin-bottom: 6px !important;
      border-top: 1.2pt solid #1e293b !important;
      border-bottom: 1.2pt solid #1e293b !important;
      font-weight: 700 !important;
      display: flex !important;
      justify-content: space-between !important;
    }
    .footer-sign-row {
      display: flex !important;
      justify-content: space-between !important;
      margin-top: 10px !important;
      padding-top: 4px !important;
      font-size: 9pt !important;
      page-break-inside: avoid !important;
    }
    .sign-box {
      text-align: center !important;
      font-size: 8.8pt !important;
      width: 240px !important;
    }
    .official-formb-table th, .official-formb-table td {
      font-size: 8.8pt !important;
      padding: 4.5px 4px !important;
    }
    /* Specific Form B Single Page A4 Portrait Fit */
    .formb-card {
      width: 100% !important;
      max-width: 188mm !important;
      margin: 0 auto !important;
      padding: 0 !important;
      border: none !important;
      box-shadow: none !important;
      page-break-inside: avoid !important;
    }
    .formb-title-banner {
      background: #fef08a !important;
      border: 1.5pt solid #000 !important;
      font-size: 13pt !important;
      font-weight: 900 !important;
      padding: 3px 8px !important;
      margin-bottom: 3px !important;
      text-align: center !important;
      box-shadow: none !important;
    }
    .formb-sub-title {
      font-size: 8.5pt !important;
      font-weight: 700 !important;
      margin-bottom: 2px !important;
      text-align: center !important;
    }
    .formb-samiti-line {
      font-size: 11pt !important;
      font-weight: 900 !important;
      margin-bottom: 2px !important;
      text-align: center !important;
    }
    .formb-school-info-line {
      font-size: 9pt !important;
      font-weight: 700 !important;
      margin-bottom: 4px !important;
      padding-bottom: 2px !important;
      border-bottom: 1.2pt solid #000 !important;
      display: flex !important;
      justify-content: center !important;
      gap: 14px !important;
    }
    .formb-meta-box-grid {
      display: grid !important;
      grid-template-columns: 1.05fr 0.95fr !important;
      gap: 3px !important;
      margin-bottom: 4px !important;
      font-size: 8pt !important;
    }
    .formb-meta-col {
      border: 1.2pt solid #000 !important;
      padding: 3px 6px !important;
      display: flex !important;
      flex-direction: column !important;
      gap: 2px !important;
      background: transparent !important;
    }
    .meta-row {
      display: flex !important;
      justify-content: space-between !important;
      border-bottom: 0.5pt dashed #94a3b8 !important;
      padding: 1.5px 0 !important;
      font-size: 8pt !important;
    }
    .meta-box-val {
      border: 1pt solid #000 !important;
      padding: 1px 4px !important;
      font-weight: 900 !important;
      min-width: 38px !important;
      font-size: 8pt !important;
      text-align: center !important;
    }
    .formb-table {
      width: 100% !important;
      max-width: 188mm !important;
      border-collapse: collapse !important;
      table-layout: fixed !important;
      margin: 2px auto 3px auto !important;
    }
    .formb-table th:nth-child(1), .formb-table td:nth-child(1) { width: 6% !important; text-align: center !important; }
    .formb-table th:nth-child(2), .formb-table td:nth-child(2) { width: 20% !important; text-align: left !important; padding-left: 5px !important; }
    .formb-table th:nth-child(3), .formb-table td:nth-child(3) { width: 10% !important; text-align: right !important; }
    .formb-table th:nth-child(4), .formb-table td:nth-child(4) { width: 10% !important; text-align: right !important; }
    .formb-table th:nth-child(5), .formb-table td:nth-child(5) { width: 11% !important; text-align: right !important; }
    .formb-table th:nth-child(6), .formb-table td:nth-child(6) { width: 11% !important; text-align: right !important; }
    .formb-table th:nth-child(7), .formb-table td:nth-child(7) { width: 11% !important; text-align: right !important; }
    .formb-table th:nth-child(8), .formb-table td:nth-child(8) { width: 11% !important; text-align: right !important; }
    .formb-table th:nth-child(9), .formb-table td:nth-child(9) { width: 10% !important; text-align: center !important; }
    .formb-table th, .formb-table td {
      border: 1pt solid #000 !important;
      padding: 2px 2.5px !important;
      font-size: 8pt !important;
      line-height: 1.2 !important;
      height: 17px !important;
      vertical-align: middle !important;
      color: #000000 !important;
    }
    .formb-table th {
      background: #f1f5f9 !important;
      font-weight: 800 !important;
      font-size: 8pt !important;
      text-align: center !important;
      padding: 3px 2px !important;
    }
    .fb-cell-demand .print-val {
      font-weight: 900 !important;
      font-size: 8.2pt !important;
      text-align: right !important;
      display: block !important;
    }
    .fb-cell-shera .print-val {
      font-size: 7.8pt !important;
      text-align: center !important;
      display: block !important;
    }
    .formb-notes {
      font-size: 7.5pt !important;
      line-height: 1.2 !important;
      margin-top: 3px !important;
    }
    .formb-warning-note {
      font-style: italic !important;
      font-size: 7.8pt !important;
      margin: 3px 0 4px 0 !important;
      font-weight: 600 !important;
    }
    .formb-bottom-summary {
      border: 1pt solid #000 !important;
      padding: 3px 8px !important;
      margin: 4px 0 !important;
      font-size: 8pt !important;
      background: transparent !important;
    }
    .summary-line {
      margin-bottom: 2px !important;
      display: flex !important;
      align-items: center !important;
      gap: 4px !important;
    }
    .summary-box-val {
      border: 1pt solid #000 !important;
      padding: 1px 4px !important;
      font-size: 8pt !important;
      font-weight: 800 !important;
    }
    .formb-activities-grid {
      display: grid !important;
      grid-template-columns: 1fr 1fr !important;
      gap: 3px 10px !important;
      font-size: 8pt !important;
      margin: 4px 0 !important;
    }
    .formb-cert-line {
      font-size: 8pt !important;
      font-weight: 800 !important;
      text-align: center !important;
      border-top: 1pt solid #000 !important;
      margin: 4px 0 !important;
      padding-top: 3px !important;
    }
    .formb-signatures {
      display: flex !important;
      justify-content: space-between !important;
      margin-top: 6px !important;
      font-size: 9pt !important;
      font-weight: 800 !important;
      page-break-inside: avoid !important;
    }
    .sign-title {
      font-weight: 900 !important;
      margin-bottom: 18px !important;
      font-size: 9pt !important;
    }
    .fb-input-demand, .fb-input-shera, .fb-act-input {
      display: none !important;
    }
    .print-val {
      display: inline-block !important;
    }

    /* Rice Special Reports Styling */
    .rice-print-card {
      width: 100% !important;
      max-width: 188mm !important;
      margin: 0 auto !important;
      padding: 0 !important;
      border: none !important;
      box-shadow: none !important;
    }
    .rice-reg-title {
      font-size: 13pt !important;
      font-weight: 800 !important;
      text-align: center !important;
      margin: 0 0 2px 0 !important;
    }
    .rice-reg-sub, .rice-reg-meta {
      font-size: 8pt !important;
      text-align: center !important;
      margin-bottom: 4px !important;
    }
    .rice-monthly-table {
      width: 100% !important;
      max-width: 188mm !important;
      border-collapse: collapse !important;
      table-layout: fixed !important;
      margin: 2px auto 4px auto !important;
    }
    .rice-monthly-table th, .rice-monthly-table td {
      border: 0.75pt solid #000 !important;
      padding: 3px 2px !important;
      font-size: 7.8pt !important;
      line-height: 1.2 !important;
      vertical-align: middle !important;
    }
    .rice-monthly-table th {
      background: #e2e8f0 !important;
      font-weight: 800 !important;
      text-align: center !important;
    }
    .rice-monthly-table th:nth-child(1), .rice-monthly-table td:nth-child(1) { width: 6% !important; text-align: center !important; }
    .rice-monthly-table th:nth-child(2), .rice-monthly-table td:nth-child(2) { width: 8% !important; text-align: center !important; }
    .rice-monthly-table th:nth-child(3), .rice-monthly-table td:nth-child(3) { width: 7% !important; text-align: center !important; }
    .rice-monthly-table th:nth-child(4), .rice-monthly-table td:nth-child(4) { width: 12% !important; text-align: right !important; }
    .rice-monthly-table th:nth-child(5), .rice-monthly-table td:nth-child(5) { width: 12% !important; text-align: right !important; }
    .rice-monthly-table th:nth-child(6), .rice-monthly-table td:nth-child(6) { width: 12% !important; text-align: right !important; }
    .rice-monthly-table th:nth-child(7), .rice-monthly-table td:nth-child(7) { width: 8% !important; text-align: center !important; }
    .rice-monthly-table th:nth-child(8), .rice-monthly-table td:nth-child(8) { width: 13% !important; text-align: right !important; }
    .rice-monthly-table th:nth-child(9), .rice-monthly-table td:nth-child(9) { width: 13% !important; text-align: right !important; }
    .rice-monthly-table th:nth-child(10), .rice-monthly-table td:nth-child(10) { width: 9% !important; text-align: center !important; }

    .rice-yearly-card {
      width: 100% !important;
      max-width: 277mm !important;
      margin: 0 auto !important;
      padding: 0 !important;
      border: none !important;
      box-shadow: none !important;
    }
    .rice-yr-title {
      font-size: 13pt !important;
      font-weight: 800 !important;
      text-align: center !important;
      margin: 0 0 2px 0 !important;
    }
    .rice-yr-subtitle {
      font-size: 14pt !important;
      font-weight: 900 !important;
      color: #1e3a8a !important;
      text-align: center !important;
      margin: 0 0 4px 0 !important;
    }
    .rice-yr-meta {
      font-size: 8.5pt !important;
      text-align: center !important;
      margin: 3px 0 !important;
    }
    .rice-yearly-table {
      width: 100% !important;
      border-collapse: collapse !important;
      table-layout: fixed !important;
      margin: 2px auto 4px auto !important;
    }
    .rice-yearly-table th, .rice-yearly-table td {
      border: 0.75pt solid #000 !important;
      padding: 3px 1.5px !important;
      font-size: 7.5pt !important;
      vertical-align: middle !important;
    }
    .rice-yearly-table th {
      background: #e2e8f0 !important;
      font-weight: 800 !important;
      text-align: center !important;
    }
    .rice-yearly-table th:nth-child(1), .rice-yearly-table td:nth-child(1) { width: 4% !important; text-align: center !important; }
    .rice-yearly-table th:nth-child(2), .rice-yearly-table td:nth-child(2) { width: 9% !important; text-align: center !important; }
    .rice-yearly-table th:nth-child(3), .rice-yearly-table td:nth-child(3) { width: 6% !important; text-align: center !important; }
    .rice-yearly-table th:nth-child(4), .rice-yearly-table td:nth-child(4) { width: 6% !important; text-align: center !important; }
    .rice-yearly-table th:nth-child(5), .rice-yearly-table td:nth-child(5) { width: 8% !important; text-align: right !important; }
    .rice-yearly-table th:nth-child(6), .rice-yearly-table td:nth-child(6) { width: 8% !important; text-align: right !important; }
    .rice-yearly-table th:nth-child(7), .rice-yearly-table td:nth-child(7) { width: 7% !important; text-align: right !important; }
    .rice-yearly-table th:nth-child(8), .rice-yearly-table td:nth-child(8) { width: 7% !important; text-align: right !important; }
    .rice-yearly-table th:nth-child(9), .rice-yearly-table td:nth-child(9) { width: 8% !important; text-align: right !important; }
    .rice-yearly-table th:nth-child(10), .rice-yearly-table td:nth-child(10) { width: 7% !important; text-align: center !important; }
    .rice-yearly-table th:nth-child(11), .rice-yearly-table td:nth-child(11) { width: 8% !important; text-align: right !important; }
    .rice-yearly-table th:nth-child(12), .rice-yearly-table td:nth-child(12) { width: 8% !important; text-align: right !important; }
    .rice-yearly-table th:nth-child(13), .rice-yearly-table td:nth-child(13) { width: 9% !important; text-align: right !important; }
    .rice-yearly-table th:nth-child(14), .rice-yearly-table td:nth-child(14) { width: 5% !important; text-align: center !important; }

    .rice-goashwara-section {
      margin-top: 6px !important;
    }
    .rice-goashwara-table {
      width: 100% !important;
      border-collapse: collapse !important;
      font-size: 7.8pt !important;
    }
    .rice-goashwara-table td {
      border: 0.75pt solid #000 !important;
      padding: 2.5px 5px !important;
    }

    /* Universal Flexbox Alignment for Rice Signatures in Mobile Print Window */
    .rice-footer-signatures, .rice-yearly-signatures {
      width: 100% !important;
      margin-top: 10px !important;
      page-break-inside: avoid !important;
    }
    .rice-footer-signatures > div, .rice-yearly-signatures > div {
      display: flex !important;
      flex-direction: row !important;
      justify-content: space-between !important;
      align-items: flex-end !important;
      width: 100% !important;
      flex-wrap: nowrap !important;
      gap: 10px !important;
    }
    .rice-footer-signatures > div > div, .rice-yearly-signatures > div > div {
      flex: 1 1 0 !important;
      min-width: 0 !important;
      text-align: center !important;
    }
    .rice-footer-signatures p, .rice-yearly-signatures p {
      margin: 0 !important;
      font-weight: 800 !important;
      font-size: 8.8pt !important;
    }
    .rice-footer-signatures small, .rice-yearly-signatures small {
      font-size: 7.8pt !important;
      display: block !important;
    }

    /* Universal Single-Page A4 Portrait Taste Register Styling (Mobile & Embedded) */
    .print-only {
      display: inline-block !important;
    }
    .taste-printable-sheet {
      width: 100% !important;
      max-width: 100% !important;
      min-height: 274mm !important;
      display: flex !important;
      flex-direction: column !important;
      justify-content: space-between !important;
      margin: 0 auto !important;
      padding: 0 !important;
      border: none !important;
      box-shadow: none !important;
      page-break-inside: avoid !important;
      break-inside: avoid !important;
    }
    .taste-school-header {
      text-align: center !important;
      margin-bottom: 4px !important;
      padding-bottom: 3px !important;
      border-bottom: 1.5pt solid #0f172a !important;
    }
    .taste-school-header .school-gov-title {
      font-size: 8pt !important;
      font-weight: 700 !important;
      color: #334155 !important;
      line-height: 1.2 !important;
    }
    .taste-school-header .school-main-name {
      font-size: 13pt !important;
      font-weight: 800 !important;
      color: #0f172a !important;
      margin: 2px 0 !important;
      line-height: 1.2 !important;
    }
    .taste-school-header .school-sub-details {
      font-size: 7.5pt !important;
      color: #475569 !important;
      margin-bottom: 2px !important;
      line-height: 1.2 !important;
    }
    .taste-school-header .taste-register-title {
      font-size: 14pt !important;
      font-weight: 900 !important;
      color: #1e3a8a !important;
      background: transparent !important;
      border: none !important;
      padding: 0 !important;
      margin-top: 2px !important;
      line-height: 1.25 !important;
      display: block !important;
    }
    .taste-school-header .taste-period-badge {
      font-size: 8.4pt !important;
      margin-top: 2px !important;
      color: #0f172a !important;
      font-weight: 700 !important;
      line-height: 1.2 !important;
    }
    .taste-printable-sheet .table-responsive {
      flex: 1 1 auto !important;
      overflow: visible !important;
    }
    .taste-register-table {
      width: 100% !important;
      border-collapse: collapse !important;
      table-layout: fixed !important;
      margin: 0 0 4px 0 !important;
    }
    .taste-register-table th,
    .taste-register-table td {
      border: 0.6pt solid #334155 !important;
      padding: 2px 3px !important;
      font-size: 8pt !important;
      line-height: 1.2 !important;
      vertical-align: middle !important;
      height: var(--taste-row-h, 7mm) !important;
      word-wrap: break-word !important;
      overflow-wrap: break-word !important;
    }
    .taste-register-table th {
      background: #f1f5f9 !important;
      font-weight: 800 !important;
      color: #0f172a !important;
      text-align: center !important;
      font-size: 8.4pt !important;
      padding: 3px 3px !important;
      border-bottom: 1.4pt solid #0f172a !important;
      height: 8mm !important;
    }
    .taste-register-table th:nth-child(1), .taste-register-table td:nth-child(1) { width: 5% !important; text-align: center !important; }
    .taste-register-table th:nth-child(2), .taste-register-table td:nth-child(2) { width: 13% !important; text-align: center !important; }
    .taste-register-table th:nth-child(3), .taste-register-table td:nth-child(3) { width: 25% !important; text-align: left !important; padding-left: 4px !important; }
    .taste-register-table th:nth-child(4), .taste-register-table td:nth-child(4) { width: 9% !important; text-align: center !important; }
    .taste-register-table th:nth-child(5), .taste-register-table td:nth-child(5) { width: 22% !important; text-align: left !important; padding-left: 4px !important; }
    .taste-register-table th:nth-child(6), .taste-register-table td:nth-child(6) { width: 12% !important; text-align: center !important; }
    .taste-register-table th:nth-child(7), .taste-register-table td:nth-child(7) { width: 14% !important; text-align: center !important; }
    .taste-register-table tr.sunday-row td {
      background-color: #fff1f2 !important;
      color: #9f1239 !important;
    }
    .taste-register-table tr.holiday-row td {
      background-color: #f8fafc !important;
      color: #475569 !important;
    }
    .taste-badge-quality {
      display: inline-block !important;
      padding: 1px 4px !important;
      border-radius: 3px !important;
      font-weight: 800 !important;
      font-size: 7.2pt !important;
      color: #0f172a !important;
      background: #f8fafc !important;
      border: 0.5pt solid #cbd5e1 !important;
    }
    .taste-badge-quality.excellent { color: #15803d !important; background: #f0fdf4 !important; border-color: #86efac !important; }
    .taste-badge-quality.good { color: #0369a1 !important; background: #f0f9ff !important; border-color: #7dd3fc !important; }
    .taste-badge-quality.tasty { color: #b45309 !important; background: #fffbeb !important; border-color: #fcd34d !important; }
    .taste-badge-quality.satisfactory { color: #4338ca !important; background: #eef2ff !important; border-color: #c7d2fe !important; }
    .taste-signatures-row {
      margin-top: 8px !important;
      padding-top: 5px !important;
      border-top: 1pt solid #94a3b8 !important;
      display: flex !important;
      flex-direction: row !important;
      flex-wrap: nowrap !important;
      justify-content: space-between !important;
      align-items: flex-end !important;
      width: 100% !important;
      gap: 6px !important;
      page-break-inside: avoid !important;
      break-inside: avoid !important;
    }
    .taste-sign-col {
      flex: 1 1 0 !important;
      min-width: 0 !important;
      text-align: center !important;
    }
    .taste-sign-col .sign-space {
      height: 28px !important;
    }
    .taste-sign-col strong {
      font-size: 8.5pt !important;
      color: #0f172a !important;
      display: block !important;
      line-height: 1.2 !important;
    }
    .taste-sign-col span {
      font-size: 7.4pt !important;
      color: #475569 !important;
      display: block !important;
      line-height: 1.15 !important;
    }
  </style>
</head>
<body class="print-${orientation}">
  <div class="mobile-print-header no-print">
    <div class="mobile-print-title">🖨️ ${title}</div>
    <div class="mobile-print-actions">
      <button class="btn-m-print" onclick="window.print()">🖨️ प्रिंट / PDF सेव्ह करा</button>
      <button class="btn-m-close" onclick="window.close()">✕ बंद करा</button>
    </div>
  </div>
  <div class="print-wrapper">
    ${htmlToPrint}
  </div>
  <script>
    function fitTasteToOnePage() {
      try {
        if ('${reportType}' !== 'taste') return;
        const sheet = document.querySelector('.taste-printable-sheet');
        if (!sheet) return;
        sheet.style.zoom = '';
        const maxH = 1045; // Full A4 printable height budget (287mm @ 96dpi ~ 1084px)
        const h = sheet.scrollHeight;
        if (h > maxH) {
          const scale = Math.max(0.75, Math.min(1, maxH / h));
          sheet.style.zoom = scale.toFixed(3);
        }
      } catch(e) {}
    }
    window.addEventListener('beforeprint', fitTasteToOnePage);
    window.addEventListener('load', () => {
      fitTasteToOnePage();
      setTimeout(() => {
        try {
          fitTasteToOnePage();
          window.focus();
          window.print();
        } catch(e) {}
      }, 450);
    });
  <\/script>
</body>
</html>`;

    // Create Blob URL for Safari/Mobile seamless opening
    let blobUrl = null;
    try {
      const blob = new Blob([printDocHtml], { type: 'text/html;charset=utf-8' });
      blobUrl = URL.createObjectURL(blob);
    } catch(e) {}

    let printWin = null;
    try {
      if (blobUrl) {
        printWin = window.open(blobUrl, '_blank');
      } else {
        printWin = window.open('', '_blank');
      }
    } catch(e) {}

    if (printWin) {
      if (!blobUrl) {
        try {
          printWin.document.open();
          printWin.document.write(printDocHtml);
          printWin.document.close();
        } catch(e) {}
      }
      return;
    }

    // Fallback for iPhone Safari / popup blocked: in-page fullscreen print preview sheet
    this.showInPagePrintModal({
      title: title,
      orientation: orientation,
      paperSize: paperSize,
      margin: margin,
      htmlContent: htmlToPrint,
      blobUrl: blobUrl
    });
  },

  showInPagePrintModal(options) {
    const { title, orientation, paperSize, margin, htmlContent, blobUrl } = options;

    let existingModal = document.getElementById('ezyschoolMobilePrintModal');
    if (existingModal) existingModal.remove();

    this.setPrintPageOrientation(orientation, paperSize, margin);

    const modal = document.createElement('div');
    modal.id = 'ezyschoolMobilePrintModal';
    modal.className = 'ezyschool-mobile-print-modal';
    modal.innerHTML = `
      <div class="ezyschool-mp-header no-print">
        <div class="ezyschool-mp-title">🖨️ ${title}</div>
        <div class="ezyschool-mp-actions">
          <button type="button" class="btn-mp-print" onclick="window.print()">🖨️ प्रिंट / PDF</button>
          ${blobUrl ? `<a href="${blobUrl}" target="_blank" class="btn-mp-open">🌐 नवीन टॅब</a>` : ''}
          <button type="button" class="btn-mp-close" onclick="document.body.classList.remove('has-mobile-print-active'); document.getElementById('ezyschoolMobilePrintModal').remove();">✕ बंद</button>
        </div>
      </div>
      <div class="ezyschool-mp-body print-wrapper">
        ${htmlContent}
      </div>
    `;

    document.body.appendChild(modal);
    document.body.classList.add('has-mobile-print-active');

    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: 'EZYSCHOOL_TRIGGER_PRINT', orientation: orientation, paperSize: paperSize }, '*');
      }
    } catch(e) {}
  },

  setPrintPageOrientation(orientation, paperSize = 'A4', customMargin = null) {
    let style = document.getElementById('dynamicPrintPageStyle');
    if (!style) {
      style = document.createElement('style');
      style.id = 'dynamicPrintPageStyle';
      document.head.appendChild(style);
    }
    const margin = customMargin || ((paperSize.toLowerCase() === 'legal')
      ? '5mm 10mm 5mm 10mm'
      : (orientation === 'portrait' ? '8mm 11mm 8mm 11mm' : '6mm 10mm 6mm 10mm'));
    style.innerHTML = `@media print { @page { size: ${paperSize} ${orientation}; margin: ${margin}; } }`;
  },

  exportYearlyExcel() {
    const yearSelect = document.getElementById('yearlyYearSelect');
    const finYear = yearSelect ? yearSelect.value : this.getCurrentAcademicYear();
    excelEngine.generateYearlyExcel(finYear);
  },

  // =========================================================================
  // RICE SPECIAL REPORTS (तांदूळ विशेष अहवाल - मासिक नोंदवही व वार्षिक उपयोगिता)
  // =========================================================================

  onRiceMonthlyMonthChange() {
    this.renderRiceMonthlyRegister();
  },

  renderRiceMonthlyRegister() {
    const picker = document.getElementById('riceMonthlyPicker');
    if (!picker) return;
    let yearMonth = picker.value;
    if (!yearMonth) {
      yearMonth = this.currentMonth || new Date().toISOString().substring(0, 7);
      picker.value = yearMonth;
    }

    const [yearStr, monthStr] = yearMonth.split('-');
    const year = parseInt(yearStr, 10);
    const month = parseInt(monthStr, 10);
    const daysInMonth = new Date(year, month, 0).getDate();

    const monthName = this.getMonthNameMarathi(yearMonth);
    const section = this.activeSection || 'primary';
    const secTitle = section === 'upper' ? 'इ. ६ वी ते ८ वी (उच्च प्राथमिक)' : 'इ. १ ली ते ५ वी (प्राथमिक)';
    const riceRate = this.getIngredientRate('rice', section);
    const riceRateGrams = Math.round(riceRate * 1000);
    const pat = this.getActivePat(section);
    const cleanUdise = this.data?.settings?.udise || '';

    // Header labels
    const elMonth = document.getElementById('riceMonHeaderMonth');
    if (elMonth) elMonth.textContent = `${monthName} ${year}`;
    const elSchool = document.getElementById('riceMonHeaderSchool');
    if (elSchool) elSchool.textContent = this.data.settings.schoolName || '';
    const elCentre = document.getElementById('riceMonHeaderCentre');
    if (elCentre) elCentre.textContent = this.data.settings.centre || '';
    const elTaluka = document.getElementById('riceMonHeaderTaluka');
    if (elTaluka) elTaluka.textContent = this.data.settings.taluka || '';
    const elDist = document.getElementById('riceMonHeaderDistrict');
    if (elDist) elDist.textContent = this.data.settings.district || '';
    const elUdise = document.getElementById('riceMonHeaderUdise');
    if (elUdise) elUdise.textContent = cleanUdise;
    const elSec = document.getElementById('riceMonHeaderSection');
    if (elSec) elSec.textContent = secTitle;
    const elRate = document.getElementById('riceMonHeaderRate');
    if (elRate) elRate.textContent = riceRateGrams;
    const elFooterSchool = document.getElementById('riceMonFooterSchool');
    if (elFooterSchool) elFooterSchool.textContent = this.data.settings.schoolName || '';

    // Update section toggle buttons and badge
    const btnP = document.getElementById('riceMonTogglePrimary');
    const btnU = document.getElementById('riceMonToggleUpper');
    if (btnP && btnU) {
      btnP.classList.toggle('active', section === 'primary');
      btnU.classList.toggle('active', section === 'upper');
    }
    const badge = document.getElementById('riceMonSectionBadge');
    if (badge) {
      badge.textContent = section === 'upper' ? '🎓 इ. ६ ते ८ (उच्च प्राथमिक)' : '🎒 इ. १ ते ५ (प्राथमिक)';
      badge.className = section === 'upper' ? 'badge bg-primary text-white' : 'badge bg-success text-white';
    }

    const firstDateOfMonth = `${yearMonth}-01`;
    const openingStock = +(this.computeStockForDate(firstDateOfMonth, section).rice || 0);

    const records = this.getActiveRecords(section) || {};
    const receipts = this.getActiveReceipts(section) || [];
    const damagedStock = this.getActiveDamaged(section) || [];
    const transfers = this.data.stockTransfers || [];

    const tbody = document.getElementById('riceMonthlyTableBody');
    const tfoot = document.getElementById('riceMonthlyTableFoot');
    if (!tbody || !tfoot) return;
    tbody.innerHTML = '';
    tfoot.innerHTML = '';

    const dayNames = ['रविवार', 'सोमवार', 'मंगळवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'];

    let runningStock = openingStock;
    let totalReceived = 0;
    let totalBeneficiaries = 0;
    let totalConsumed = 0;

    for (let day = 1; day <= daysInMonth; day++) {
      const dayStr = String(day).padStart(2, '0');
      const dateStr = `${yearMonth}-${dayStr}`;
      const dateObj = new Date(year, month - 1, day);
      const dayOfWeek = dayNames[dateObj.getDay()];
      const isSunday = (dateObj.getDay() === 0);

      // Check receipts on this date for rice
      let dayRec = 0;
      receipts.forEach(r => {
        if (r.date === dateStr && r.items && r.items.rice) {
          dayRec += parseFloat(r.items.rice) || 0;
        }
      });
      // Transfers on this date
      transfers.forEach(t => {
        if (t.date === dateStr && t.items && t.items.rice) {
          const amt = parseFloat(t.items.rice) || 0;
          if (t.toSection === section) dayRec += amt;
          if (t.fromSection === section) dayRec -= amt;
        }
      });

      // Check damaged rice on this date
      let dayDamaged = 0;
      damagedStock.forEach(d => {
        if (d.date === dateStr && d.items && d.items.rice) {
          dayDamaged += parseFloat(d.items.rice) || 0;
        }
      });

      const rec = records[dateStr];
      const isHoliday = rec ? !!rec.isHoliday : isSunday;
      const holidayReason = (rec && rec.isHoliday) ? (rec.holidayReason || 'सुट्टी') : (isSunday ? 'रविवार' : '');

      let beneficiaries = 0;
      let consumedRice = 0;

      if (!isHoliday && rec && rec.children > 0) {
        beneficiaries = parseInt(rec.children, 10) || 0;
        if (rec.quantities && rec.quantities.rice !== undefined) {
          consumedRice = parseFloat(rec.quantities.rice) || 0;
        } else {
          consumedRice = +(beneficiaries * riceRate).toFixed(3);
        }
      }

      const dayOpening = runningStock;
      const dayAvailable = +(dayOpening + dayRec).toFixed(3);
      const dayClosing = +(dayAvailable - consumedRice - dayDamaged).toFixed(3);
      runningStock = dayClosing;

      totalReceived += dayRec;
      totalBeneficiaries += beneficiaries;
      totalConsumed += (consumedRice + dayDamaged);

      const tr = document.createElement('tr');
      if (isHoliday) {
        tr.classList.add('table-light', 'text-muted');
        tr.style.backgroundColor = isSunday ? '#fef2f2' : '#f8fafc';
      }

      const dayRecDisplay = dayRec > 0 ? dayRec.toFixed(3) : '-';
      const dayBenDisplay = beneficiaries > 0 ? beneficiaries : (isHoliday ? `<span class="badge bg-secondary" style="font-size:0.75rem;">${holidayReason}</span>` : '-');
      let dayConDisplay = '-';
      if (consumedRice > 0 && dayDamaged > 0) {
        dayConDisplay = `${consumedRice.toFixed(3)} <span class="badge bg-danger" style="font-size:0.65rem;" title="खराब धान्य">-खराब ${dayDamaged.toFixed(3)}</span>`;
      } else if (consumedRice > 0) {
        dayConDisplay = consumedRice.toFixed(3);
      } else if (dayDamaged > 0) {
        dayConDisplay = `<span class="badge bg-danger" style="font-size:0.75rem;">खराब ${dayDamaged.toFixed(3)}</span>`;
      }

      tr.innerHTML = `
        <td class="text-center fw-bold">${day}</td>
        <td class="text-center">${dayOfWeek}</td>
        <td class="text-center">${pat}</td>
        <td class="text-end font-monospace">${dayOpening.toFixed(3)}</td>
        <td class="text-end font-monospace ${dayRec > 0 ? 'text-success fw-bold' : ''}">${dayRecDisplay}</td>
        <td class="text-end font-monospace fw-semibold">${dayAvailable.toFixed(3)}</td>
        <td class="text-center ${beneficiaries > 0 ? 'fw-bold' : ''}">${dayBenDisplay}</td>
        <td class="text-end font-monospace ${consumedRice > 0 || dayDamaged > 0 ? 'text-primary fw-bold' : ''}">${dayConDisplay}</td>
        <td class="text-end font-monospace fw-bold text-dark">${dayClosing.toFixed(3)}</td>
        <td class="text-center text-muted" style="font-size:0.8rem;">${(rec && !isHoliday && beneficiaries > 0) ? 'स्वाक्षरी' : ''}</td>
      `;
      tbody.appendChild(tr);
    }

    // Totals Footer Row
    const totalAvailableAll = +(openingStock + totalReceived).toFixed(3);
    const trFoot = document.createElement('tr');
    trFoot.classList.add('table-warning', 'fw-bold', 'align-middle');
    trFoot.style.borderTop = '2px solid #0f172a';
    trFoot.innerHTML = `
      <td class="text-center" colspan="2">एकूण</td>
      <td class="text-center">${pat}</td>
      <td class="text-end font-monospace">${openingStock.toFixed(3)}</td>
      <td class="text-end font-monospace text-success">${totalReceived > 0 ? totalReceived.toFixed(3) : '0.000'}</td>
      <td class="text-end font-monospace text-primary">${totalAvailableAll.toFixed(3)}</td>
      <td class="text-center text-dark">${totalBeneficiaries}</td>
      <td class="text-end font-monospace text-primary">${totalConsumed.toFixed(3)}</td>
      <td class="text-end font-monospace text-dark">${runningStock.toFixed(3)}</td>
      <td class="text-center">-</td>
    `;
    tfoot.appendChild(trFoot);
  },

  printRiceMonthlyRegister() {
    this.switchTab('reports');
    this.switchReportsSubtab('ricemonthly');
    const picker = document.getElementById('riceMonthlyPicker');
    const ym = (picker && picker.value) ? picker.value : (this.currentMonth || new Date().toISOString().substring(0, 7));
    const [yrS] = ym.split('-');
    const mName = this.getMonthNameMarathi(ym);
    const reportTitle = `तांदूळ_दैनिक_नोंदवही_${mName}_${yrS}`;
    this.preparePrintReportTitle('तांदूळ_दैनिक_नोंदवही', `${mName}_${yrS}`);

    const isMobile = (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || window.innerWidth <= 768);
    const isEmbedded = (window.self !== window.top);

    if (isMobile || isEmbedded) {
      this.openMobilePrintWindow({
        title: reportTitle,
        reportType: 'ricemonthly',
        orientation: 'portrait',
        paperSize: 'A4',
        elementId: 'riceMonthlyPrintArea',
        customMargin: '8mm 11mm 8mm 11mm'
      });
      return;
    }

    this.setPrintPageOrientation('portrait', 'A4', '8mm 11mm 8mm 11mm');
    document.body.classList.remove('print-landscape', 'print-monthly', 'print-yearly', 'print-register', 'print-taste', 'print-formb', 'print-rice-yearly');
    document.body.classList.add('print-rice-monthly', 'print-portrait');
    setTimeout(() => {
      window.print();
    }, 150);
  },

  exportRiceMonthlyExcel() {
    const picker = document.getElementById('riceMonthlyPicker');
    const ym = (picker && picker.value) ? picker.value : (this.currentMonth || new Date().toISOString().substring(0, 7));
    const [yearStr, monthStr] = ym.split('-');
    const year = parseInt(yearStr, 10);
    const month = parseInt(monthStr, 10);
    const daysInMonth = new Date(year, month, 0).getDate();
    const mName = this.getMonthNameMarathi(ym);
    const section = this.activeSection || 'primary';
    const secTitle = section === 'upper' ? 'इ. ६ ते ८ (उच्च प्राथमिक)' : 'इ. १ ते ५ (प्राथमिक)';
    const riceRate = this.getIngredientRate('rice', section);
    const pat = this.getActivePat(section);
    const cleanUdise = this.data?.settings?.udise || '';
    const fileBase = `तांदूळ_नोंदवही_${mName}_${yearStr}_${cleanUdise}`;

    const headers = [
      'दिनांक', 'वार', 'पटसंख्या', 'मागील महिना शिल्लक तांदूळ (कि.ग्रॅ.)',
      'चालू महिना प्राप्त तांदूळ (कि.ग्रॅ.)', 'एकूण तांदूळ (कि.ग्रॅ.)', 'लाभार्थी संख्या',
      'शिजवलेला सर्व तांदूळ एकत्रित (कि.ग्रॅ.)', 'महिना अखेर शिल्लक तांदूळ (कि.ग्रॅ.)', 'शेरा'
    ];

    const firstDateOfMonth = `${ym}-01`;
    const openingStock = +(this.computeStockForDate(firstDateOfMonth, section).rice || 0);
    const records = this.getActiveRecords(section) || {};
    const receipts = this.getActiveReceipts(section) || [];
    const damagedStock = this.getActiveDamaged(section) || [];
    const transfers = this.data.stockTransfers || [];
    const dayNames = ['रविवार', 'सोमवार', 'मंगळवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'];

    let runningStock = openingStock;
    let totalRec = 0;
    let totalBen = 0;
    let totalCon = 0;
    const rows = [];

    for (let day = 1; day <= daysInMonth; day++) {
      const dayStr = String(day).padStart(2, '0');
      const dateStr = `${ym}-${dayStr}`;
      const dateObj = new Date(year, month - 1, day);
      const dayOfWeek = dayNames[dateObj.getDay()];
      const isSunday = (dateObj.getDay() === 0);

      let dayRec = 0;
      receipts.forEach(r => {
        if (r.date === dateStr && r.items && r.items.rice) {
          dayRec += parseFloat(r.items.rice) || 0;
        }
      });
      transfers.forEach(t => {
        if (t.date === dateStr && t.items && t.items.rice) {
          const amt = parseFloat(t.items.rice) || 0;
          if (t.toSection === section) dayRec += amt;
          if (t.fromSection === section) dayRec -= amt;
        }
      });

      let dayDamaged = 0;
      damagedStock.forEach(d => {
        if (d.date === dateStr && d.items && d.items.rice) {
          dayDamaged += parseFloat(d.items.rice) || 0;
        }
      });

      const rec = records[dateStr];
      const isHoliday = rec ? !!rec.isHoliday : isSunday;
      const holidayReason = (rec && rec.isHoliday) ? (rec.holidayReason || 'सुट्टी') : (isSunday ? 'रविवार' : '');

      let ben = 0;
      let con = 0;
      if (!isHoliday && rec && rec.children > 0) {
        ben = parseInt(rec.children, 10) || 0;
        con = (rec.quantities && rec.quantities.rice !== undefined) ? parseFloat(rec.quantities.rice) || 0 : +(ben * riceRate).toFixed(3);
      }

      const dayOpen = runningStock;
      const dayAvail = +(dayOpen + dayRec).toFixed(3);
      const dayClose = +(dayAvail - con - dayDamaged).toFixed(3);
      runningStock = dayClose;

      totalRec += dayRec;
      totalBen += ben;
      totalCon += (con + dayDamaged);

      const conDisplayVal = (con > 0 || dayDamaged > 0) ? +(con + dayDamaged).toFixed(3) : 0;
      const remarkNote = isHoliday ? holidayReason : (dayDamaged > 0 ? `खराब तांदूळ: ${dayDamaged.toFixed(3)} kg` : '');

      rows.push([
        day,
        dayOfWeek,
        pat,
        +dayOpen.toFixed(3),
        dayRec > 0 ? +dayRec.toFixed(3) : 0,
        +dayAvail.toFixed(3),
        isHoliday ? holidayReason : ben,
        conDisplayVal,
        +dayClose.toFixed(3),
        remarkNote
      ]);
    }

    // Totals row
    rows.push([
      'एकूण',
      '-',
      pat,
      +openingStock.toFixed(3),
      +totalRec.toFixed(3),
      +(openingStock + totalRec).toFixed(3),
      totalBen,
      +totalCon.toFixed(3),
      +runningStock.toFixed(3),
      '-'
    ]);

    if (typeof XLSX !== 'undefined') {
      const wb = XLSX.utils.book_new();
      const wsData = [
        ["महाराष्ट्र शासन — शालेय शिक्षण व क्रीडा विभाग"],
        [`${this.data.settings.schoolName || 'शाळा'} | UDISE: ${cleanUdise} | केंद्र: ${this.data.settings.centre || ''} | तालुका: ${this.data.settings.taluka || ''}`],
        [`भाग - १ तांदळाचे हिशोब (दैनिक नोंदवही) — माहे ${mName} ${yearStr} (${secTitle})`],
        [],
        headers,
        ...rows,
        [],
        ["टोल फ्री क्र. १८००२३३९९८८", "", "", "", "मुख्याध्यापक स्वाक्षरी", "", "", "अध्यक्ष शाळा व्यवस्थापन समिती"]
      ];
      const ws = XLSX.utils.aoa_to_sheet(wsData);
      XLSX.utils.book_append_sheet(wb, ws, "तांदूळ नोंदवही");
      XLSX.writeFile(wb, `${fileBase}.xlsx`);
    } else {
      let csvContent = "\uFEFF";
      csvContent += `"${this.data.settings.schoolName || 'शाळा'}"\n`;
      csvContent += `"भाग - १ तांदळाचे हिशोब — माहे ${mName} ${yearStr} (${secTitle})"\n\n`;
      csvContent += headers.map(h => `"${h}"`).join(',') + '\n';
      rows.forEach(r => {
        csvContent += r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',') + '\n';
      });
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${fileBase}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  },

  onRiceYearlyYearChange() {
    this.renderRiceYearlyReport();
  },

  renderRiceYearlyReport() {
    const yearSelect = document.getElementById('riceYearlyYearSelect');
    const finYear = yearSelect ? yearSelect.value : this.getCurrentAcademicYear();
    const section = this.activeSection || 'primary';
    const secTitle = section === 'upper' ? 'इ. ६ वी ते ८ वी (उच्च प्राथमिक)' : 'इ. १ ली ते ५ वी (प्राथमिक)';
    const pat = this.getActivePat(section);
    const cleanUdise = this.data?.settings?.udise || '';

    // Header meta
    const elYear = document.getElementById('riceYrHeaderYear');
    if (elYear) elYear.textContent = finYear;
    const elSchool = document.getElementById('riceYrHeaderSchool');
    if (elSchool) elSchool.textContent = this.data.settings.schoolName || '';
    const elUdise = document.getElementById('riceYrHeaderUdise');
    if (elUdise) elUdise.textContent = cleanUdise;
    const elCentre = document.getElementById('riceYrHeaderCentre');
    if (elCentre) elCentre.textContent = this.data.settings.centre || '';
    const elTaluka = document.getElementById('riceYrHeaderTaluka');
    if (elTaluka) elTaluka.textContent = this.data.settings.taluka || '';
    const elDist = document.getElementById('riceYrHeaderDistrict');
    if (elDist) elDist.textContent = this.data.settings.district || '';
    const elSec = document.getElementById('riceYrHeaderSection');
    if (elSec) elSec.textContent = secTitle;

    // Signatures
    const signSchool = document.getElementById('riceYrSignSchool');
    if (signSchool) signSchool.textContent = this.data.settings.schoolName || '';
    const signCentre = document.getElementById('riceYrSignCentre');
    if (signCentre) signCentre.textContent = this.data.settings.centre || '';
    const signTaluka = document.getElementById('riceYrSignTaluka');
    if (signTaluka) signTaluka.textContent = this.data.settings.taluka || '';

    // Update section toggles & badge
    const btnP = document.getElementById('riceYrTogglePrimary');
    const btnU = document.getElementById('riceYrToggleUpper');
    if (btnP && btnU) {
      btnP.classList.toggle('active', section === 'primary');
      btnU.classList.toggle('active', section === 'upper');
    }
    const badge = document.getElementById('riceYrSectionBadge');
    if (badge) {
      badge.textContent = section === 'upper' ? '🎓 इ. ६ ते ८ (उच्च प्राथमिक)' : '🎒 इ. १ ते ५ (प्राथमिक)';
      badge.className = section === 'upper' ? 'badge bg-primary text-white' : 'badge bg-success text-white';
    }

    // Calculate annual data using computeYearlyData
    const yearlyData = this.computeYearlyData(finYear, section);
    const riceData = (yearlyData.ingredientMatrix && yearlyData.ingredientMatrix.rice) ? yearlyData.ingredientMatrix.rice : { opening: 0, months: [] };
    const monthConfigs = yearlyData.monthConfigs || [];
    const summaries = yearlyData.monthlySummaries || [];

    const tbody = document.getElementById('riceYearlyTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';

    let annualWorkingDays = 0;
    let annualBeneficiaries = 0;
    let annualReceived = 0;
    let annualBorrowIn = 0;
    let annualBorrowOut = 0;
    let annualConsumed = 0;
    let annualFuel = 0;

    let currentOpening = riceData.opening || 0;

    monthConfigs.forEach((m, idx) => {
      const ms = summaries[idx];
      const recMonth = (riceData.months && riceData.months[idx]) ? riceData.months[idx] : { received: 0, consumed: 0, closing: 0 };
      const wDays = yearlyData.workingDays[idx] || 0;
      const ben = yearlyData.beneficiaries[idx] || 0;
      const fuel = yearlyData.fuelSubsidy[idx] || 0;

      const mRec = recMonth.received || 0;
      const mBorrowIn = (ms && ms.transfersIn && ms.transfersIn.rice) ? ms.transfersIn.rice : 0;
      const mBorrowOut = (ms && ms.transfersOut && ms.transfersOut.rice) ? ms.transfersOut.rice : 0;
      const mAvail = +(currentOpening + mRec + mBorrowIn - mBorrowOut).toFixed(3);
      const mCon = recMonth.consumed || 0;
      const mClose = +(mAvail - mCon).toFixed(3);

      annualWorkingDays += wDays;
      annualBeneficiaries += ben;
      annualReceived += mRec;
      annualBorrowIn += mBorrowIn;
      annualBorrowOut += mBorrowOut;
      annualConsumed += mCon;
      annualFuel += fuel;

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td class="text-center fw-bold">${idx + 1}</td>
        <td class="text-start fw-semibold">${m.name}</td>
        <td class="text-center">${pat}</td>
        <td class="text-center">${wDays}</td>
        <td class="text-end font-monospace">${currentOpening.toFixed(3)}</td>
        <td class="text-end font-monospace ${mRec > 0 ? 'text-success fw-bold' : ''}">${mRec > 0 ? mRec.toFixed(3) : '-'}</td>
        <td class="text-end font-monospace ${mBorrowIn > 0 ? 'text-primary fw-bold' : ''}">${mBorrowIn > 0 ? mBorrowIn.toFixed(3) : '-'}</td>
        <td class="text-end font-monospace ${mBorrowOut > 0 ? 'text-danger fw-bold' : ''}">${mBorrowOut > 0 ? mBorrowOut.toFixed(3) : '-'}</td>
        <td class="text-end font-monospace fw-semibold">${mAvail.toFixed(3)}</td>
        <td class="text-center ${ben > 0 ? 'fw-bold' : ''}">${ben > 0 ? ben : '-'}</td>
        <td class="text-end font-monospace ${mCon > 0 ? 'text-primary fw-bold' : ''}">${mCon > 0 ? mCon.toFixed(3) : '-'}</td>
        <td class="text-end font-monospace fw-bold text-dark">${mClose.toFixed(3)}</td>
        <td class="text-end font-monospace">${fuel > 0 ? '₹ ' + fuel.toFixed(2) : '-'}</td>
        <td class="text-center text-muted" style="font-size:0.8rem;">-</td>
      `;
      tbody.appendChild(tr);

      currentOpening = mClose;
    });

    // Total Row
    const aprilOpening = riceData.opening || 0;
    const marchClosing = currentOpening;
    const totalAvailable = +(aprilOpening + annualReceived + annualBorrowIn - annualBorrowOut).toFixed(3);

    const trTotal = document.createElement('tr');
    trTotal.classList.add('table-warning', 'fw-bold', 'align-middle');
    trTotal.style.borderTop = '2px solid #0f172a';
    trTotal.innerHTML = `
      <td class="text-center" colspan="2">एकूण</td>
      <td class="text-center">${pat}</td>
      <td class="text-center text-dark">${annualWorkingDays}</td>
      <td class="text-end font-monospace">${aprilOpening.toFixed(3)}</td>
      <td class="text-end font-monospace text-success">${annualReceived.toFixed(3)}</td>
      <td class="text-end font-monospace text-primary">${annualBorrowIn > 0 ? annualBorrowIn.toFixed(3) : '0.000'}</td>
      <td class="text-end font-monospace text-danger">${annualBorrowOut > 0 ? annualBorrowOut.toFixed(3) : '0.000'}</td>
      <td class="text-end font-monospace text-primary">${totalAvailable.toFixed(3)}</td>
      <td class="text-center text-dark">${annualBeneficiaries}</td>
      <td class="text-end font-monospace text-primary">${annualConsumed.toFixed(3)}</td>
      <td class="text-end font-monospace text-dark">${marchClosing.toFixed(3)}</td>
      <td class="text-end font-monospace text-dark">₹ ${annualFuel.toFixed(2)}</td>
      <td class="text-center">-</td>
    `;
    tbody.appendChild(trTotal);

    // Populate Goashwara (गोषवारा) Box
    const elGOpen = document.getElementById('riceGoashOpening');
    if (elGOpen) elGOpen.textContent = `${aprilOpening.toFixed(3)} कि.ग्रॅ.`;
    const elGRec = document.getElementById('riceGoashReceived');
    if (elGRec) elGRec.textContent = `${annualReceived.toFixed(3)} कि.ग्रॅ.`;
    const elGBorrowIn = document.getElementById('riceGoashBorrowIn');
    if (elGBorrowIn) elGBorrowIn.textContent = `${annualBorrowIn.toFixed(3)} कि.ग्रॅ.`;
    const elGBorrowOut = document.getElementById('riceGoashBorrowOut');
    if (elGBorrowOut) elGBorrowOut.textContent = `${annualBorrowOut.toFixed(3)} कि.ग्रॅ.`;
    const elGAvail = document.getElementById('riceGoashTotalAvail');
    if (elGAvail) elGAvail.textContent = `${totalAvailable.toFixed(3)} कि.ग्रॅ.`;
    const elGCon = document.getElementById('riceGoashConsumed');
    if (elGCon) elGCon.textContent = `${annualConsumed.toFixed(3)} कि.ग्रॅ.`;
    const elGClo = document.getElementById('riceGoashClosing');
    if (elGClo) elGClo.textContent = `${marchClosing.toFixed(3)} कि.ग्रॅ.`;
    const elGFuel = document.getElementById('riceGoashFuelTotal');
    if (elGFuel) elGFuel.textContent = `₹ ${annualFuel.toFixed(2)}`;
  },

  printRiceYearlyReport() {
    this.switchTab('reports');
    this.switchReportsSubtab('riceyearly');
    const yearSelect = document.getElementById('riceYearlyYearSelect');
    const finYear = yearSelect ? yearSelect.value : this.getCurrentAcademicYear();
    const reportTitle = `वार्षिक_तांदूळ_उपयोगिता_${finYear}`;
    this.preparePrintReportTitle('वार्षिक_तांदूळ_उपयोगिता', finYear);

    const isMobile = (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || window.innerWidth <= 768);
    const isEmbedded = (window.self !== window.top);

    if (isMobile || isEmbedded) {
      this.openMobilePrintWindow({
        title: reportTitle,
        reportType: 'riceyearly',
        orientation: 'landscape',
        paperSize: 'A4',
        elementId: 'riceYearlyPrintArea',
        customMargin: '4mm 6mm 4mm 6mm'
      });
      return;
    }

    this.setPrintPageOrientation('landscape', 'A4');
    document.body.classList.remove('print-portrait', 'print-formb', 'print-monthly', 'print-yearly', 'print-register', 'print-taste', 'print-rice-monthly');
    document.body.classList.add('print-rice-yearly', 'print-landscape');
    setTimeout(() => {
      window.print();
    }, 150);
  },

  exportRiceYearlyExcel() {
    const yearSelect = document.getElementById('riceYearlyYearSelect');
    const finYear = yearSelect ? yearSelect.value : this.getCurrentAcademicYear();
    const section = this.activeSection || 'primary';
    const secTitle = section === 'upper' ? 'इ. ६ वी ते ८ वी (उच्च प्राथमिक)' : 'इ. १ ली ते ५ वी (प्राथमिक)';
    const pat = this.getActivePat(section);
    const cleanUdise = this.data?.settings?.udise || '';
    const fileBase = `वार्षिक_तांदूळ_उपयोगिता_${finYear}_${cleanUdise}`;

    const headers = [
      'अ.क्र.', 'महिना', 'पट', 'शिजविलेले दिवस', 'मागील शिल्लक तांदूळ (कि.ग्रॅ.)',
      'प्राप्त तांदूळ (कि.ग्रॅ.)', 'उसनवार तांदूळ (+) घेतलेला', 'उसनवार तांदूळ (-) दिलेला',
      'एकूण तांदूळ (कि.ग्रॅ.)', 'लाभार्थी संख्या', 'शिजवलेला तांदूळ (कि.ग्रॅ.)',
      'अखेर शिल्लक तांदूळ (कि.ग्रॅ.)', 'इंधन भाजीपाला खर्च (रु.)', 'शेरा'
    ];

    const yearlyData = this.computeYearlyData(finYear, section);
    const riceData = (yearlyData.ingredientMatrix && yearlyData.ingredientMatrix.rice) ? yearlyData.ingredientMatrix.rice : { opening: 0, months: [] };
    const monthConfigs = yearlyData.monthConfigs || [];
    const summaries = yearlyData.monthlySummaries || [];

    let annualWorkingDays = 0;
    let annualBeneficiaries = 0;
    let annualReceived = 0;
    let annualBorrowIn = 0;
    let annualBorrowOut = 0;
    let annualConsumed = 0;
    let annualFuel = 0;

    let currentOpening = riceData.opening || 0;
    const rows = [];

    monthConfigs.forEach((m, idx) => {
      const ms = summaries[idx];
      const recMonth = (riceData.months && riceData.months[idx]) ? riceData.months[idx] : { received: 0, consumed: 0, closing: 0 };
      const wDays = yearlyData.workingDays[idx] || 0;
      const ben = yearlyData.beneficiaries[idx] || 0;
      const fuel = yearlyData.fuelSubsidy[idx] || 0;

      const mRec = recMonth.received || 0;
      const mBorrowIn = (ms && ms.transfersIn && ms.transfersIn.rice) ? ms.transfersIn.rice : 0;
      const mBorrowOut = (ms && ms.transfersOut && ms.transfersOut.rice) ? ms.transfersOut.rice : 0;
      const mAvail = +(currentOpening + mRec + mBorrowIn - mBorrowOut).toFixed(3);
      const mCon = recMonth.consumed || 0;
      const mClose = +(mAvail - mCon).toFixed(3);

      annualWorkingDays += wDays;
      annualBeneficiaries += ben;
      annualReceived += mRec;
      annualBorrowIn += mBorrowIn;
      annualBorrowOut += mBorrowOut;
      annualConsumed += mCon;
      annualFuel += fuel;

      rows.push([
        idx + 1,
        m.name,
        pat,
        wDays,
        +currentOpening.toFixed(3),
        mRec > 0 ? +mRec.toFixed(3) : 0,
        mBorrowIn > 0 ? +mBorrowIn.toFixed(3) : 0,
        mBorrowOut > 0 ? +mBorrowOut.toFixed(3) : 0,
        +mAvail.toFixed(3),
        ben,
        mCon > 0 ? +mCon.toFixed(3) : 0,
        +mClose.toFixed(3),
        fuel > 0 ? +fuel.toFixed(2) : 0,
        ''
      ]);

      currentOpening = mClose;
    });

    const aprilOpening = riceData.opening || 0;
    const marchClosing = currentOpening;
    const totalAvailable = +(aprilOpening + annualReceived + annualBorrowIn - annualBorrowOut).toFixed(3);

    // Total row
    rows.push([
      'एकूण',
      '-',
      pat,
      annualWorkingDays,
      +aprilOpening.toFixed(3),
      +annualReceived.toFixed(3),
      +annualBorrowIn.toFixed(3),
      +annualBorrowOut.toFixed(3),
      +totalAvailable.toFixed(3),
      annualBeneficiaries,
      +annualConsumed.toFixed(3),
      +marchClosing.toFixed(3),
      +annualFuel.toFixed(2),
      '-'
    ]);

    const goashwaraRows = [
      [],
      ["*** गोषवारा (वार्षिक तांदूळ ताळेबंद / विवरण) ***"],
      ["१. मागील वर्ष अखेर शिल्लक तांदूळ (१ एप्रिल शिल्लक)", `${aprilOpening.toFixed(3)} कि.ग्रॅ.`],
      ["२. चालू वर्ष एकूण प्राप्त तांदूळ (शासनाकडून)", `${annualReceived.toFixed(3)} कि.ग्रॅ.`],
      ["३. चालू वर्ष उसनवार घेतलेला तांदूळ (+)", `${annualBorrowIn.toFixed(3)} कि.ग्रॅ.`],
      ["४. चालू वर्ष उसनवार दिलेला तांदूळ (-)", `${annualBorrowOut.toFixed(3)} कि.ग्रॅ.`],
      ["५. चालू वर्ष एकूण उपलब्ध तांदूळ (१+२+३-४)", `${totalAvailable.toFixed(3)} कि.ग्रॅ.`],
      ["६. चालू वर्ष एकूण शिजवण्यात आलेला तांदूळ", `${annualConsumed.toFixed(3)} कि.ग्रॅ.`],
      ["७. ३१ मार्च अखेर शिल्लक तांदूळ (५ - ६)", `${marchClosing.toFixed(3)} कि.ग्रॅ.`],
      ["८. चालू वर्ष एकूण इंधन व भाजीपाला खर्च", `₹ ${annualFuel.toFixed(2)}`],
      [],
      ["मुख्याध्यापक / सचिव (शाळा)", "", "केंद्रप्रमुख (केंद्र)", "", "गटशिक्षणाधिकारी / प्रशासन अधिकारी (पं.स.)"]
    ];

    if (typeof XLSX !== 'undefined') {
      const wb = XLSX.utils.book_new();
      const wsData = [
        ["महाराष्ट्र शासन — शालेय शिक्षण व क्रीडा विभाग"],
        [`${this.data.settings.schoolName || 'शाळा'} | UDISE: ${cleanUdise} | केंद्र: ${this.data.settings.centre || ''} | तालुका: ${this.data.settings.taluka || ''} | जिल्हा: ${this.data.settings.district || ''}`],
        [`प्रधानमंत्री पोषण शक्ती निर्माण योजना (PM POSHAN) — वार्षिक तांदूळ उपयोगिता प्रमाणपत्र (उचल व वाटप पत्रक) सन ${finYear} (${secTitle})`],
        [],
        headers,
        ...rows,
        ...goashwaraRows
      ];
      const ws = XLSX.utils.aoa_to_sheet(wsData);
      XLSX.utils.book_append_sheet(wb, ws, "वार्षिक तांदूळ उपयोगिता");
      XLSX.writeFile(wb, `${fileBase}.xlsx`);
    } else {
      let csvContent = "\uFEFF";
      csvContent += `"${this.data.settings.schoolName || 'शाळा'}"\n`;
      csvContent += `"वार्षिक तांदूळ उपयोगिता प्रमाणपत्र — सन ${finYear} (${secTitle})"\n\n`;
      csvContent += headers.map(h => `"${h}"`).join(',') + '\n';
      rows.forEach(r => {
        csvContent += r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',') + '\n';
      });
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${fileBase}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  },

  // =========================================================================
  // TAB: TASTE REGISTER (पोषण आहार चव नोंदवही)
  // =========================================================================

  onTasteTabOpen() {
    this.populateTasteMonthSelect();
    const sel = document.getElementById('tasteMonthSelect');
    const monthKey = sel ? sel.value : (new Date().toISOString().substring(0, 7));
    this.renderTasteRegister(monthKey);
  },

  populateTasteMonthSelect() {
    const sel = document.getElementById('tasteMonthSelect');
    if (!sel) return;

    const currentVal = sel.value;
    const months = new Set();

    if (this.data.records) {
      Object.keys(this.data.records).forEach(d => {
        if (d && d.length >= 7) months.add(d.substring(0, 7));
      });
    }

    if (this.data.tasteRecords) {
      Object.keys(this.data.tasteRecords).forEach(d => {
        if (d && d.length >= 7) months.add(d.substring(0, 7));
      });
    }

    const curMonth = new Date().toISOString().substring(0, 7);
    months.add(curMonth);

    const sortedMonths = Array.from(months).sort().reverse();

    sel.innerHTML = '';
    sortedMonths.forEach(m => {
      const opt = document.createElement('option');
      opt.value = m;
      opt.textContent = this.formatMonthDisplay(m);
      sel.appendChild(opt);
    });

    if (currentVal && sortedMonths.includes(currentVal)) {
      sel.value = currentVal;
    } else {
      sel.value = sortedMonths[0];
    }
  },

  onTasteMonthChange() {
    const sel = document.getElementById('tasteMonthSelect');
    const monthKey = sel ? sel.value : (new Date().toISOString().substring(0, 7));
    this.renderTasteRegister(monthKey);
  },

  refreshTasteRegister() {
    this.populateTasteMonthSelect();
    this.onTasteMonthChange();
    this.showToast('चव नोंदवही रीफ्रेश झाली.', 'info');
  },

  formatMonthDisplay(ym) {
    if (!ym || ym.length < 7) return ym;
    const parts = ym.split('-');
    const year = parts[0];
    const month = parseInt(parts[1], 10);
    const names = [
      "", "जानेवारी", "फेब्रुवारी", "मार्च", "एप्रिल", "मे", "जून",
      "जुलै", "ऑगस्ट", "सप्टेंबर", "ऑक्टोबर", "नोव्हेंबर", "डिसेंबर"
    ];
    return `${names[month] || parts[1]} ${year}`;
  },

  renderTasteRegister(monthKey) {
    if (!monthKey) {
      const sel = document.getElementById('tasteMonthSelect');
      monthKey = sel ? sel.value : (new Date().toISOString().substring(0, 7));
    }

    const set = this.data.settings || {};
    const nameEl = document.getElementById('tasteSchoolName');
    const udiseEl = document.getElementById('tasteSchoolUdise');
    const kendraEl = document.getElementById('tasteSchoolKendra');
    const talukaEl = document.getElementById('tasteSchoolTaluka');
    const distEl = document.getElementById('tasteSchoolDist');
    const monthTextEl = document.getElementById('tasteRegisterMonthText');
    const signSchoolEl = document.getElementById('tasteSignSchoolName');

    // Update section toggle buttons and badge
    const btnTasteP = document.getElementById('tasteTogglePrimary');
    const btnTasteU = document.getElementById('tasteToggleUpper');
    if (btnTasteP && btnTasteU) {
      btnTasteP.classList.toggle('active', this.activeSection === 'primary');
      btnTasteU.classList.toggle('active', this.activeSection === 'upper');
    }
    const tasteSecBadge = document.getElementById('tasteSectionBadge');
    if (tasteSecBadge) tasteSecBadge.textContent = this.getActiveSectionName();

    if (nameEl) nameEl.textContent = set.schoolName || 'शाळेचे नाव';
    if (udiseEl) udiseEl.textContent = set.udise || '—';
    if (kendraEl) kendraEl.textContent = set.kendra || '—';
    if (talukaEl) talukaEl.textContent = set.taluka || '—';
    if (distEl) distEl.textContent = set.district || '—';
    if (monthTextEl) monthTextEl.textContent = this.formatMonthDisplay(monthKey);
    if (signSchoolEl) signSchoolEl.textContent = set.schoolName || 'शाळेचे नाव';

    const tableBody = document.getElementById('tasteRegisterTableBody');
    if (!tableBody) return;
    tableBody.innerHTML = '';

    const parts = monthKey.split('-');
    const year = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10);
    const daysInMonth = new Date(year, month, 0).getDate();

    // Auto-compute exact row height so 28/29/30/31 days fill 100% of 1 A4 page without leftover space
    const sheetEl = document.getElementById('tastePrintableArea');
    if (sheetEl && sheetEl.style && typeof sheetEl.style.setProperty === 'function') {
      const rowHmm = Math.max(6.4, Math.min(8.2, +(216 / Math.max(28, daysInMonth)).toFixed(2)));
      sheetEl.style.setProperty('--taste-row-h', `${rowHmm}mm`);
    }

    let workingDaysCount = 0;
    let serialNum = 1;

    const defaultTesters = [
      { name: set.headmaster || 'मुख्याध्यापक', role: 'मुख्याध्यापक' },
      { name: 'श्री. पी. आर. देशमुख', role: 'सहशिक्षक' },
      { name: 'सौ. एस. एम. कांबळे', role: 'माता पालक गट प्रतिनिधी' },
      { name: 'श्री. ए. के. शिंदे', role: 'SMC अध्यक्ष' },
      { name: 'श्री. डी. बी. पवार', role: 'SMC सदस्य' }
    ];

    const feedbackOptions = ["उत्कृष्ट", "चांगला", "उत्तम", "चविष्ट"];
    const getQualityClass = (val) => {
      if (val === 'उत्कृष्ट') return 'excellent';
      if (val === 'उत्तम') return 'good';
      if (val === 'चविष्ट') return 'tasty';
      return 'satisfactory';
    };

    const escapeStr = (s) => {
      if (!s) return '';
      return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    };

    const records = this.getActiveRecords();
    const tasteRecords = this.getActiveTasteRecords();

    for (let d = 1; d <= daysInMonth; d++) {
      const dayPad = String(d).padStart(2, '0');
      const dateStr = `${monthKey}-${dayPad}`;
      const dayOfWeek = new Date(dateStr + "T12:00:00").getDay();
      const dayName = this.getDayNameMarathi(dateStr);

      const rec = records ? records[dateStr] : null;
      const isSunday = (dayOfWeek === 0);

      // 1. रविवार सुट्टी (Sunday)
      if (isSunday) {
        const tr = document.createElement('tr');
        tr.className = 'holiday-row sunday-row';
        tr.innerHTML = `
          <td class="text-center">${serialNum++}</td>
          <td class="text-center" style="white-space: nowrap;"><strong>${dayPad}/${parts[1]}</strong> <span class="text-muted" style="font-size:0.85em;">(${this.getDayShortMarathi(dateStr)})</span></td>
          <td class="text-center text-muted">—</td>
          <td class="text-center text-muted">—</td>
          <td class="text-center text-muted">—</td>
          <td class="text-center"><span class="badge bg-danger text-white" style="font-size:0.68rem; padding: 1px 4px;">रविवार सुट्टी</span></td>
          <td class="text-center text-muted">—</td>
          <td class="text-center no-print text-muted">—</td>
        `;
        tableBody.appendChild(tr);
        continue;
      }

      // 2. घोषित शासकीय सुट्टी किंवा 0 लाभार्थी
      if (rec && (rec.isHoliday || rec.children === 0)) {
        const hReason = (rec.remarks && rec.remarks.trim()) ? rec.remarks.trim() : 'सुट्टी';
        const tr = document.createElement('tr');
        tr.className = 'holiday-row';
        tr.innerHTML = `
          <td class="text-center">${serialNum++}</td>
          <td class="text-center" style="white-space: nowrap;"><strong>${dayPad}/${parts[1]}</strong> <span class="text-muted" style="font-size:0.85em;">(${this.getDayShortMarathi(dateStr)})</span></td>
          <td class="text-center text-muted">—</td>
          <td class="text-center text-muted">—</td>
          <td class="text-center text-muted">—</td>
          <td class="text-center"><span class="badge bg-warning text-dark" style="font-size:0.68rem; padding: 1px 4px;">${escapeStr(hReason)}</span></td>
          <td class="text-center text-muted">—</td>
          <td class="text-center no-print text-muted">—</td>
        `;
        tableBody.appendChild(tr);
        continue;
      }

      // 3. ज्या दिवशी पोषण आहार भरला आहे (Meal served in daily records)
      const isMealServed = rec && !rec.isHoliday && Number(rec.children || 0) > 0;
      let taste = (tasteRecords && tasteRecords[dateStr]) ? tasteRecords[dateStr] : null;

      // ज्या दिवशी पोषण आहार भरला नाही, त्या दिवशीचा चव रजिस्टर पूर्णपणे कोरा (BLANK) ठेवणे
      if (!isMealServed) {
        const tr = document.createElement('tr');
        tr.className = 'empty-meal-row';
        tr.innerHTML = `
          <td class="text-center">${serialNum++}</td>
          <td class="text-center" style="white-space: nowrap;"><strong>${dayPad}/${parts[1]}</strong> <span class="text-muted" style="font-size:0.85em;">(${this.getDayShortMarathi(dateStr)})</span></td>
          <td>&nbsp;</td>
          <td>&nbsp;</td>
          <td>&nbsp;</td>
          <td>&nbsp;</td>
          <td>&nbsp;</td>
          <td class="text-center no-print">
            <button type="button" class="btn btn-sm btn-outline-secondary" onclick="app.openTasteModal('${dateStr}')" title="नोंदवा">✏️ नोंदवा</button>
          </td>
        `;
        tableBody.appendChild(tr);
        continue;
      }

      workingDaysCount++;
      let menuName = this.getDisplayMenuName(rec);

      // फक्त ज्या दिवशी दैनिक मध्ये नोंद आहे तिथेच चव ऑटो ने भरणे
      if (!taste) {
        const optIdx = (d - 1) % feedbackOptions.length;
        const autoFeedback = feedbackOptions[optIdx];
        taste = {
          date: dateStr,
          time: this.getDefaultTasteTime(dateStr),
          menuName: menuName,
          testerName: set.headmaster || 'मुख्याध्यापक',
          testerRole: 'मुख्याध्यापक',
          quality: autoFeedback,
          tasteRemark: autoFeedback,
          isAuto: true
        };
      } else {
        if (!taste.menuName || taste.menuName === 'सुट्टी' || taste.isAuto) {
          taste.menuName = menuName;
        }
      }

      const qVal = this.normalizeTasteFeedback(taste.quality || taste.tasteRemark);
      const qualityClass = getQualityClass(qVal);

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td class="text-center"><strong>${serialNum++}</strong></td>
        <td class="text-center" style="white-space: nowrap;">
          <strong>${dayPad}/${parts[1]}</strong> <span class="text-muted" style="font-size:0.85em;">(${this.getDayShortMarathi(dateStr)})</span>
        </td>
        <td>
          <strong class="text-primary">${escapeStr(taste.menuName || menuName)}</strong>
        </td>
        <td class="text-center" style="white-space: nowrap;">${escapeStr(taste.time || '12:00 PM')}</td>
        <td>
          <strong>${escapeStr(taste.testerName || set.headmaster || 'मुख्याध्यापक')}</strong>
        </td>
        <td class="text-center">
          <select class="taste-inline-select no-print ${qualityClass}" aria-label="चव अभिप्राय" onchange="app.onInlineTasteFeedbackChange('${dateStr}', this.value)">
            ${feedbackOptions.map(opt => `<option value="${opt}" ${qVal === opt ? 'selected' : ''}>${opt}</option>`).join('')}
          </select>
          <span class="taste-badge-quality print-only ${qualityClass}">${escapeStr(qVal)}</span>
        </td>
        <td class="text-center" style="vertical-align: middle;">
          <div style="min-height: 11px; border-bottom: 0.75pt dashed #475569; width: 85%; margin: 2px auto;"></div>
        </td>
        <td class="text-center no-print">
          <button type="button" class="btn btn-sm btn-outline-primary" onclick="app.openTasteModal('${dateStr}')" title="बदला / संपादित करा">
            ✏️ नोंदवा
          </button>
        </td>
      `;
      tableBody.appendChild(tr);
    }

    const statsBadge = document.getElementById('tasteMonthStatsBadge');
    if (statsBadge) {
      statsBadge.innerHTML = `📅 <strong>कामाचे दिवस:</strong> ${workingDaysCount} | <strong>नोंदवही पूर्ण:</strong> ${workingDaysCount > 0 ? '100%' : '0%'}`;
    }
  },

  /**
   * Inline dropdown handler inside Taste Register table ('चव अभिप्राय' column)
   */
  onInlineTasteFeedbackChange(dateStr, newVal) {
    if (!dateStr) return;
    const normalized = this.normalizeTasteFeedback(newVal);
    const set = (this.data && this.data.settings) || {};
    const records = this.getActiveRecords();
    const rec = records ? records[dateStr] : null;
    const tasteRecords = this.getActiveTasteRecords();
    const existing = tasteRecords[dateStr];
    const menuName = rec ? this.getDisplayMenuName(rec) : ((existing && existing.menuName) || this.getDefaultMenuForDay(dateStr));

    tasteRecords[dateStr] = {
      date: dateStr,
      section: this.activeSection || 'primary',
      time: (existing && existing.time) ? existing.time : this.getDefaultTasteTime(dateStr),
      menuName: menuName,
      testerName: (existing && existing.testerName) ? existing.testerName : (set.headmaster || 'मुख्याध्यापक'),
      testerRole: (existing && existing.testerRole) ? existing.testerRole : 'मुख्याध्यापक',
      quality: normalized,
      tasteRemark: normalized,
      isAuto: false
    };

    this.saveState(false, true);
    this.renderTasteRegister(dateStr.substring(0, 7));
    this.showToast(`✅ ${dateStr}: चव अभिप्राय "${normalized}" जतन केला!`, 'success');
  },

  openTasteModal(dateStr) {
    const modal = document.getElementById('tasteModal');
    if (!modal) return;

    const dateInput = document.getElementById('tasteFormDate');
    const timeInput = document.getElementById('tasteFormTime');
    const menuInput = document.getElementById('tasteFormMenu');
    const testerSelect = document.getElementById('tasteFormTesterSelect');
    const roleInput = document.getElementById('tasteFormTesterRole');
    const nameInput = document.getElementById('tasteFormTesterName');
    const qualitySelect = document.getElementById('tasteFormQuality');

    let targetDate = dateStr;
    if (!targetDate) {
      const entryDateEl = document.getElementById('entryDate');
      targetDate = entryDateEl ? entryDateEl.value : this.getTodayDateString();
    }

    if (dateInput) dateInput.value = targetDate;
    if (timeInput) timeInput.value = this.getDefaultTasteTime(targetDate);

    const records = this.getActiveRecords();
    const rec = records ? records[targetDate] : null;
    const defMenu = rec ? this.getDisplayMenuName(rec) : this.getDefaultMenuForDay(targetDate);
    if (menuInput) menuInput.value = defMenu;

    const set = this.data.settings || {};
    const tasteRecords = this.getActiveTasteRecords();
    const existing = tasteRecords ? tasteRecords[targetDate] : null;

    if (existing) {
      if (timeInput && existing.time) timeInput.value = existing.time;
      if (menuInput && existing.menuName) menuInput.value = existing.menuName;
      if (roleInput && existing.testerRole) roleInput.value = existing.testerRole;
      if (nameInput && existing.testerName) nameInput.value = existing.testerName;
      if (qualitySelect) qualitySelect.value = this.normalizeTasteFeedback(existing.quality || existing.tasteRemark);

      if (testerSelect) {
        if (existing.testerRole === 'मुख्याध्यापक') testerSelect.value = 'headmaster';
        else if (existing.testerRole === 'सहशिक्षक') testerSelect.value = 'assistantTeacher';
        else if (existing.testerRole === 'SMC अध्यक्ष') testerSelect.value = 'president';
        else if (existing.testerRole === 'स्वयंपाकी') testerSelect.value = 'cook';
        else testerSelect.value = 'manual';
      }
    } else {
      // By default: Mukhyadhyapak!
      if (testerSelect) testerSelect.value = 'headmaster';
      if (roleInput) roleInput.value = 'मुख्याध्यापक';
      if (nameInput) nameInput.value = set.headmaster || 'मुख्याध्यापक';
      if (qualitySelect) qualitySelect.value = 'उत्कृष्ट';
    }

    modal.style.display = 'flex';
  },

  closeTasteModal() {
    const modal = document.getElementById('tasteModal');
    if (modal) modal.style.display = 'none';
  },

  onTasteFormDateChange() {
    const dateInput = document.getElementById('tasteFormDate');
    if (!dateInput || !dateInput.value) return;
    const dt = dateInput.value;

    const menuInput = document.getElementById('tasteFormMenu');
    const records = this.getActiveRecords();
    const rec = records ? records[dt] : null;
    const defMenu = rec ? this.getDisplayMenuName(rec) : this.getDefaultMenuForDay(dt);
    if (menuInput) menuInput.value = defMenu;

    const tasteRecords = this.getActiveTasteRecords();
    const existing = tasteRecords ? tasteRecords[dt] : null;
    if (existing) {
      const timeInput = document.getElementById('tasteFormTime');
      const testerSelect = document.getElementById('tasteFormTesterSelect');
      const roleInput = document.getElementById('tasteFormTesterRole');
      const nameInput = document.getElementById('tasteFormTesterName');
      const qualitySelect = document.getElementById('tasteFormQuality');

      if (timeInput && existing.time) timeInput.value = existing.time;
      if (roleInput && existing.testerRole) roleInput.value = existing.testerRole;
      if (nameInput && existing.testerName) nameInput.value = existing.testerName;
      if (qualitySelect) qualitySelect.value = this.normalizeTasteFeedback(existing.quality || existing.tasteRemark);

      if (testerSelect) {
        if (existing.testerRole === 'मुख्याध्यापक') testerSelect.value = 'headmaster';
        else if (existing.testerRole === 'सहशिक्षक') testerSelect.value = 'assistantTeacher';
        else if (existing.testerRole === 'SMC अध्यक्ष') testerSelect.value = 'president';
        else if (existing.testerRole === 'स्वयंपाकी') testerSelect.value = 'cook';
        else testerSelect.value = 'manual';
      }
    }
  },

  onTasteTesterSelectChange() {
    const sel = document.getElementById('tasteFormTesterSelect');
    const nameInput = document.getElementById('tasteFormTesterName');
    const roleInput = document.getElementById('tasteFormTesterRole');
    if (!sel || !nameInput) return;

    const set = this.data.settings || {};
    const val = sel.value;

    if (val === 'headmaster') {
      nameInput.value = set.headmaster || 'मुख्याध्यापक';
      if (roleInput) roleInput.value = 'मुख्याध्यापक';
      nameInput.readOnly = false;
    } else if (val === 'assistantTeacher') {
      nameInput.value = set.assistantTeacher || 'सहशिक्षक';
      if (roleInput) roleInput.value = 'सहशिक्षक';
      nameInput.readOnly = false;
    } else if (val === 'president') {
      nameInput.value = set.president || 'SMC अध्यक्ष';
      if (roleInput) roleInput.value = 'SMC अध्यक्ष';
      nameInput.readOnly = false;
    } else if (val === 'cook') {
      nameInput.value = set.cookName || 'सौ. स्वयंपाकी / मदतनीस';
      if (roleInput) roleInput.value = 'स्वयंपाकी';
      nameInput.readOnly = false;
    } else if (val === 'manual') {
      nameInput.value = '';
      if (roleInput) roleInput.value = 'इतर';
      nameInput.readOnly = false;
      nameInput.placeholder = 'येथे नवीन नाव टाका...';
      nameInput.focus();
    }
  },

  onTasteRemarkSelectChange() {
    const sel = document.getElementById('tasteFormRemarkSelect');
    const remarkText = document.getElementById('tasteFormRemark');
    const qualitySelect = document.getElementById('tasteFormQuality');
    if (!sel || !remarkText) return;

    const val = sel.value;
    if (val === 'चांगली') {
      remarkText.value = 'चांगली: अन्नाचा दर्जा चांगला असून चव समाधानकारक आहे.';
      if (qualitySelect) qualitySelect.value = 'चांगला';
    } else if (val === 'उत्तम') {
      remarkText.value = 'उत्तम: आहार ताजा, स्वच्छ आणि अत्यंत उत्तम प्रकारे शिजलेला आहे.';
      if (qualitySelect) qualitySelect.value = 'उत्तम';
    } else if (val === 'चविष्ट') {
      remarkText.value = 'चविष्ट: आहार अत्यंत चविष्ट असून सर्व मसाले व साहित्य व्यवस्थित शिजले आहे.';
      if (qualitySelect) qualitySelect.value = 'उत्कृष्ट';
    } else if (val === 'आळणी') {
      remarkText.value = 'आळणी: मिठाचे प्रमाण थोडे कमी असून आहार आळणी झाला आहे, पुढील वेळी काळजी घ्यावी.';
      if (qualitySelect) qualitySelect.value = 'समाधानकारक';
    } else if (val === 'manual') {
      remarkText.value = '';
      remarkText.placeholder = 'येथे मॅन्युअली चव अभिप्राय / शेरा लिहा...';
      remarkText.focus();
    }
  },

  setQuickRemark(text) {
    const remarkText = document.getElementById('tasteFormRemark');
    const remarkSelect = document.getElementById('tasteFormRemarkSelect');
    if (remarkText) {
      remarkText.value = text;
      remarkText.focus();
    }
    if (remarkSelect) {
      if (text.includes('चांगली')) remarkSelect.value = 'चांगली';
      else if (text.includes('उत्तम')) remarkSelect.value = 'उत्तम';
      else if (text.includes('चविष्ट')) remarkSelect.value = 'चविष्ट';
      else if (text.includes('आळणी')) remarkSelect.value = 'आळणी';
      else remarkSelect.value = 'manual';
    }
  },

  saveTasteEntryFromForm() {
    const dateInput = document.getElementById('tasteFormDate');
    const timeInput = document.getElementById('tasteFormTime');
    const menuInput = document.getElementById('tasteFormMenu');
    const roleInput = document.getElementById('tasteFormTesterRole');
    const nameInput = document.getElementById('tasteFormTesterName');
    const qualitySelect = document.getElementById('tasteFormQuality');

    if (!dateInput || !dateInput.value) {
      alert('कृपया दिनांक निवडा.');
      return;
    }

    const dt = dateInput.value;
    const testerName = nameInput ? nameInput.value.trim() : '';
    if (!testerName) {
      alert('कृपया चव घेणाऱ्याचे नाव भरा.');
      if (nameInput) nameInput.focus();
      return;
    }

    const chosenFeedback = this.normalizeTasteFeedback(qualitySelect ? qualitySelect.value : 'उत्कृष्ट');
    const tasteRecords = this.getActiveTasteRecords();

    tasteRecords[dt] = {
      date: dt,
      section: this.activeSection || 'primary',
      time: timeInput ? timeInput.value.trim() : '12:00 PM',
      menuName: menuInput ? menuInput.value.trim() : 'मासिक आहार',
      testerRole: roleInput ? roleInput.value.trim() : 'मुख्याध्यापक',
      testerName: testerName,
      quality: chosenFeedback,
      tasteRemark: chosenFeedback,
      isAuto: false
    };

    this.saveState(false, true);
    this.closeTasteModal();

    const monthKey = dt.substring(0, 7);
    const sel = document.getElementById('tasteMonthSelect');
    if (sel) sel.value = monthKey;

    this.renderTasteRegister(monthKey);
    this.showToast(`✅ ${dt} ची चव तपासणी नोंद जतन झाली!`, 'success');
  },

  autoFillMonthTasteRecords() {
    const sel = document.getElementById('tasteMonthSelect');
    const monthKey = sel ? sel.value : (new Date().toISOString().substring(0, 7));

    const set = this.data.settings || {};
    const parts = monthKey.split('-');
    const year = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10);
    const daysInMonth = new Date(year, month, 0).getDate();

    const feedbackOptions = ["उत्कृष्ट", "चांगला", "उत्तम", "चविष्ट"];

    const records = this.getActiveRecords();
    const tasteRecords = this.getActiveTasteRecords();
    let addedCount = 0;

    for (let d = 1; d <= daysInMonth; d++) {
      const dayPad = String(d).padStart(2, '0');
      const dateStr = `${monthKey}-${dayPad}`;
      const dayOfWeek = new Date(dateStr + "T12:00:00").getDay();

      const rec = records ? records[dateStr] : null;
      const isMealServed = rec && !rec.isHoliday && Number(rec.children || 0) > 0;

      // रविवारी किंवा ज्या दिवशी आहार भरला नाही, त्या दिवशीची चव नोंद काढून टाका (कोरा ठेवा)
      if (dayOfWeek === 0 || !isMealServed) {
        if (tasteRecords && tasteRecords[dateStr]) {
          delete tasteRecords[dateStr];
        }
        continue;
      }

      const menuName = this.getDisplayMenuName(rec);
      if (menuName === 'सुट्टी') {
        if (tasteRecords && tasteRecords[dateStr]) {
          delete tasteRecords[dateStr];
        }
        continue;
      }

      const optIdx = (d - 1) % feedbackOptions.length;
      const existing = tasteRecords[dateStr];
      const existingVal = existing ? this.normalizeTasteFeedback(existing.quality || existing.tasteRemark) : feedbackOptions[optIdx];

      tasteRecords[dateStr] = {
        date: dateStr,
        time: (existing && existing.time) ? existing.time : this.getDefaultTasteTime(dateStr),
        menuName: menuName,
        testerName: (existing && existing.testerName) ? existing.testerName : (set.headmaster || 'मुख्याध्यापक'),
        testerRole: (existing && existing.testerRole) ? existing.testerRole : 'मुख्याध्यापक',
        quality: existingVal,
        tasteRemark: existingVal,
        isAuto: !existing || existing.isAuto
      };
      addedCount++;
    }

    this.saveState(false, true);
    this.renderTasteRegister(monthKey);
    this.showToast(`🎉 दैनिक नोंद असलेल्या ${addedCount} दिवसांसाठी चव नोंदवही स्वयंचलित भरली (इतर दिवस कोरे ठेवले)!`, 'success');
  },

  printTasteRegister() {
    const printContainer = document.getElementById('printSlipContainer');
    if (printContainer) printContainer.innerHTML = '';
    this.switchTab('taste');
    const sel = document.getElementById('tasteMonthSelect');
    const ym = (sel && sel.value) ? sel.value : (this.currentMonth || new Date().toISOString().substring(0, 7));
    const [yrS] = ym.split('-');
    const mName = this.getMonthNameMarathi(ym);
    const reportTitle = `दैनिक_भोजन_चव_नोंदवही_${mName}_${yrS}`;
    this.preparePrintReportTitle('दैनिक_भोजन_चव_नोंदवही', `${mName}_${yrS}`);

    const isMobile = (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || window.innerWidth <= 768);
    const isEmbedded = (window.self !== window.top);

    if (isMobile || isEmbedded) {
      this.openMobilePrintWindow({
        title: reportTitle,
        reportType: 'taste',
        orientation: 'portrait',
        paperSize: 'A4',
        elementId: 'tastePrintableArea',
        customMargin: '5mm 6mm 5mm 6mm'
      });
      return;
    }

    this.setPrintPageOrientation('portrait', 'A4', '5mm 6mm 5mm 6mm');
    document.body.classList.remove('print-landscape', 'print-monthly', 'print-yearly', 'print-register', 'print-legal', 'print-slip', 'print-formb');
    document.body.classList.add('print-taste', 'print-portrait');
    const sheetEl = document.getElementById('tastePrintableArea');
    const cleanupZoom = () => {
      if (sheetEl) sheetEl.style.zoom = '';
      window.removeEventListener('afterprint', cleanupZoom);
    };
    window.addEventListener('afterprint', cleanupZoom);
    setTimeout(() => {
      try {
        if (sheetEl) {
          sheetEl.style.zoom = '';
          if (sheetEl.scrollHeight > 1045) {
            const scale = Math.max(0.75, Math.min(1, 1045 / sheetEl.scrollHeight));
            sheetEl.style.zoom = scale.toFixed(3);
          }
        }
      } catch(e) {}
      window.print();
    }, 150);
  },

  exportTasteRegisterExcel() {
    const sel = document.getElementById('tasteMonthSelect');
    const monthKey = sel ? sel.value : (new Date().toISOString().substring(0, 7));

    const parts = monthKey.split('-');
    const year = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10);
    const daysInMonth = new Date(year, month, 0).getDate();

    const headers = [
      "अ. क्र.", "दिनांक", "वार", "तयार केलेला आहार (मेन्यू)", 
      "चव घेतल्याची वेळ", "चव घेणाऱ्याचे नाव", "पद", 
      "चव अभिप्राय", "स्वाक्षरी"
    ];

    const rows = [];
    let serialNum = 1;
    const records = this.getActiveRecords();
    const tasteRecords = this.getActiveTasteRecords();

    for (let d = 1; d <= daysInMonth; d++) {
      const dayPad = String(d).padStart(2, '0');
      const dateStr = `${monthKey}-${dayPad}`;
      const dayOfWeek = new Date(dateStr + "T12:00:00").getDay();
      const dayName = this.getDayNameMarathi(dateStr);

      if (dayOfWeek === 0) {
        rows.push([
          serialNum++,
          `${dayPad}/${parts[1]}/${year}`,
          dayName,
          "—",
          "—",
          "—",
          "—",
          "रविवार सुट्टी",
          "—"
        ]);
        continue;
      }

      const rec = records ? records[dateStr] : null;
      if (rec && (rec.isHoliday || rec.children === 0)) {
        const hReason = (rec.remarks && rec.remarks.trim()) ? rec.remarks.trim() : 'सुट्टी';
        rows.push([
          serialNum++,
          `${dayPad}/${parts[1]}/${year}`,
          dayName,
          "—",
          "—",
          "—",
          "—",
          hReason,
          "—"
        ]);
        continue;
      }

      const isMealServed = rec && !rec.isHoliday && Number(rec.children || 0) > 0;
      let taste = (tasteRecords && tasteRecords[dateStr]) ? tasteRecords[dateStr] : null;

      // ज्या दिवशी पोषण आहार भरला नाही, त्या दिवशी सर्व चव रकाने कोरे (BLANK) ठेवणे
      if (!isMealServed) {
        rows.push([
          serialNum++,
          `${dayPad}/${parts[1]}/${year}`,
          dayName,
          "",
          "",
          "",
          "",
          "",
          ""
        ]);
        continue;
      }

      const menuName = this.getDisplayMenuName(rec);
      const qVal = taste ? this.normalizeTasteFeedback(taste.quality || taste.tasteRemark) : 'उत्कृष्ट';
      if (!taste) {
        taste = {
          time: '12:00 PM',
          menuName: menuName,
          testerName: this.data.settings.headmaster || 'मुख्याध्यापक',
          testerRole: 'मुख्याध्यापक',
          quality: 'उत्कृष्ट'
        };
      }

      rows.push([
        serialNum++,
        `${dayPad}/${parts[1]}/${year}`,
        dayName,
        taste.menuName || menuName,
        taste.time || '12:00 PM',
        taste.testerName || '',
        taste.testerRole || '',
        qVal,
        ""
      ]);
    }

    const [yrS] = monthKey.split('-');
    const mName = this.getMonthNameMarathi(monthKey);
    const cleanUdise = (this.data && this.data.settings && this.data.settings.udise) || this.getActiveUdise() || '';
    const fileBase = `${mName}_${yrS}_दैनिक_भोजन_चव_नोंदवही_${cleanUdise}`;

    if (typeof XLSX !== 'undefined') {
      const wb = XLSX.utils.book_new();
      const wsData = [
        ["महाराष्ट्र शासन — शालेय शिक्षण व क्रीडा विभाग"],
        [this.data.settings.schoolName || 'शाळेचे नाव'],
        [`दैनिक भोजन चव नोंदवही (${this.formatMonthDisplay(monthKey)})`],
        [],
        headers,
        ...rows
      ];
      const ws = XLSX.utils.aoa_to_sheet(wsData);
      XLSX.utils.book_append_sheet(wb, ws, "चव नोंदवही");
      XLSX.writeFile(wb, `${fileBase}.xlsx`);
    } else {
      let csvContent = "\uFEFF";
      csvContent += `"${this.data.settings.schoolName || 'शाळेचे नाव'}"\n`;
      csvContent += `"दैनिक भोजन चव नोंदवही (${this.formatMonthDisplay(monthKey)})"\n\n`;
      csvContent += headers.map(h => `"${h}"`).join(',') + '\n';
      rows.forEach(r => {
        csvContent += r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',') + '\n';
      });
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${fileBase}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  },

  // =========================================================================
  // TAB 5: STOCK MANAGEMENT
  // =========================================================================

  setStockFilter(filter) {
    this.stockViewFilter = filter;
    this.renderStockView();
  },

  /**
   * Compute deterministic signature for stock receipts
   */
  getStockReceiptSignature(item) {
    if (!item || typeof item !== 'object') return '';
    const dateSig = (item.date || '').trim();
    const billSig = (item.billNo || '').trim().toLowerCase();
    const secSig = item.section || 'primary';
    const itemsKeys = Object.keys(item.items || {}).filter(k => !isNaN(parseFloat(item.items[k])) && parseFloat(item.items[k]) !== 0).sort();
    const itemsSig = itemsKeys.map(k => `${k}:${parseFloat(item.items[k])}`).join('|');
    return `${dateSig}#${billSig}#${secSig}#${itemsSig}`;
  },

  /**
   * Deduplicate stock receipts list by normalized content signature & id, respecting tombstones
   */
  deduplicateStockReceipts(receiptsList) {
    if (!Array.isArray(receiptsList) || receiptsList.length === 0) return receiptsList || [];
    const delIds = new Set((this.data && this.data.deletedStockReceiptIds) || []);
    const delSigs = new Set((this.data && this.data.deletedStockReceiptSigs) || []);
    const seenSigs = new Set();
    const seenIds = new Set();
    const clean = [];
    receiptsList.forEach((r, idx) => {
      if (!r || typeof r !== 'object') return;
      if (r.id && delIds.has(r.id)) return;
      const sig = this.getStockReceiptSignature(r);
      if (sig && delSigs.has(sig)) return;

      if (!r.id) {
        const cleanBill = (r.billNo || '').trim().replace(/\W/g, '');
        r.id = 'rcp_' + (r.date ? r.date.replace(/-/g, '') : 'old') + '_' + idx + '_' + (cleanBill || 'nobill') + '_' + (r.section || 'pri');
      }
      if (delIds.has(r.id)) return;
      if (seenIds.has(r.id)) return;
      if (sig && seenSigs.has(sig)) return;

      seenIds.add(r.id);
      if (sig) seenSigs.add(sig);
      clean.push(r);
    });
    return clean;
  },

  renderStockView() {
    const grid = document.getElementById('stockCardsGrid');
    if (!grid) return;
    grid.innerHTML = '';

    // Deduplicate any historic duplicate receipts
    if (this.data.stockReceipts) {
      this.data.stockReceipts = this.deduplicateStockReceipts(this.data.stockReceipts);
    }
    if (this.data.stockReceiptsUpper) {
      this.data.stockReceiptsUpper = this.deduplicateStockReceipts(this.data.stockReceiptsUpper);
    }

    const filter = this.stockViewFilter || this.activeSection; // 'primary', 'upper', or 'combined'
    const btnStockP = document.getElementById('stockTogglePrimary');
    const btnStockU = document.getElementById('stockToggleUpper');
    const btnStockC = document.getElementById('stockToggleCombined');
    if (btnStockP) btnStockP.classList.toggle('active', filter === 'primary');
    if (btnStockU) btnStockU.classList.toggle('active', filter === 'upper');
    if (btnStockC) btnStockC.classList.toggle('active', filter === 'combined');

    const stockSecBadge = document.getElementById('stockSectionBadge');
    if (stockSecBadge) {
      stockSecBadge.textContent = filter === 'combined' ? '📦 एकत्रित साठा (१ ते ८)' : (filter === 'upper' ? '🎓 इ. ६ ते ८ साठा' : '🎒 इ. १ ते ५ साठा');
    }

    const todayStr = new Date().toISOString().substring(0, 10);
    const balances = this.computeStockForDate(todayStr, filter);
    const pat = filter === 'combined' ? (this.getActivePat('primary') + this.getActivePat('upper')) : this.getActivePat(filter);

    Object.keys(this.data.ingredients).forEach(key => {
      const ing = this.data.ingredients[key];
      const bal = balances[key] || 0;
      const isNegative = bal < 0;
      const rate = filter === 'combined' ? (this.getIngredientRate(key, 'primary') + this.getIngredientRate(key, 'upper')) / 2 : this.getIngredientRate(key, filter);
      const isLow = !isNegative && bal < (rate * pat * 3); // less than 3 days

      const card = document.createElement('div');
      card.className = `stock-card ${isNegative ? 'negative-stock' : (isLow ? 'warning-stock' : '')}`;
      card.innerHTML = `
        <div class="stock-card-name">${ing.name}</div>
        <div class="stock-card-rate">प्रमाण: ${rate.toFixed(ing.category === 'spice' ? 5 : 3)} ${ing.unit}/विद्यार्थी</div>
        <div class="stock-card-balance">${bal.toFixed(ing.category === 'spice' ? 3 : 2)} kg</div>
        <div class="stock-metrics">
          <span>${isNegative ? '⚠️ ऋण / वजा शिल्लक साठा' : `दैनिक गरज: ~${(rate * pat).toFixed(3)} kg`}</span>
        </div>
      `;
      grid.appendChild(card);
    });

    // Render stock receipts table
    const tableBody = document.getElementById('stockReceiptsTableBody');
    const badge = document.getElementById('receiptCountBadge');
    if (tableBody) {
      tableBody.innerHTML = '';
      const receipts = this.getActiveReceipts(filter);
      if (badge) badge.textContent = `${receipts.length} नोंदी`;

      if (receipts.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="5" class="text-center p-3 text-muted">कोणतीही नवीन धान्य पावती नोंदवलेली नाही. 'नवीन धान्य प्राप्त नोंद' बटण वापरून नोंद करा.</td></tr>`;
      } else {
        receipts.forEach((r, idx) => {
          if (!r.id) {
            r.id = 'rcp_' + (r.date ? r.date.replace(/-/g, '') : 'old') + '_' + idx + '_' + Math.random().toString(36).substr(2, 6);
          }
          const itemsList = Object.keys(r.items || {})
            .filter(k => !isNaN(parseFloat(r.items[k])) && parseFloat(r.items[k]) !== 0)
            .map(k => `${this.data.ingredients[k]?.name || k}: ${r.items[k]} kg`)
            .join(', ');

          const rSec = r.section || (filter === 'upper' ? 'upper' : 'primary');
          const tr = document.createElement('tr');
          tr.innerHTML = `
            <td><strong>${r.date}</strong></td>
            <td>${r.billNo || '—'}</td>
            <td>${itemsList}</td>
            <td>${r.recordedBy || 'मुख्याध्यापक'}</td>
            <td class="text-center no-print">
              <button class="btn btn-sm btn-outline-primary" style="margin-right: 4px;" onclick="app.openEditStockReceiptModal('${r.id}', '${rSec}')">✏️ बदल</button>
              <button class="btn btn-sm btn-outline-danger" onclick="app.deleteStockReceipt('${r.id}', '${rSec}')">🗑️ हटवा</button>
            </td>
          `;
          tableBody.appendChild(tr);
        });
      }
    }

    // Render damaged stock table
    const dmgTableBody = document.getElementById('damagedStockTableBody');
    const dmgBadge = document.getElementById('damagedCountBadge');
    if (dmgTableBody) {
      dmgTableBody.innerHTML = '';
      const dmgs = this.getActiveDamaged(filter);
      if (dmgBadge) dmgBadge.textContent = `${dmgs.length} नोंदी`;

      if (dmgs.length === 0) {
        dmgTableBody.innerHTML = `<tr><td colspan="5" class="text-center p-3 text-muted">कोणतीही खराब/मुदत संपलेल्या धान्याची नोंद नाही. आवश्यकता असल्यास '⚠️ खराब / नासाडी धान्य नोंद' बटण वापरा.</td></tr>`;
      } else {
        dmgs.forEach((d, idx) => {
          if (!d.id) {
            const itemsKeys = Object.keys(d.items || {}).filter(k => parseFloat(d.items[k]) > 0).sort();
            const itemsSig = itemsKeys.map(k => `${k}_${parseFloat(d.items[k])}`).join('_');
            d.id = 'dmg_' + (d.date ? d.date.replace(/-/g, '') : 'old') + '_' + (d.section || filter || 'primary') + '_' + (itemsSig || idx);
          }
          const itemsList = Object.keys(d.items || {})
            .filter(k => parseFloat(d.items[k]) > 0)
            .map(k => `${this.data.ingredients[k]?.name || k}: ${d.items[k]} kg`)
            .join(', ');

          const dSec = d.section || (filter === 'upper' ? 'upper' : 'primary');
          const tr = document.createElement('tr');
          tr.innerHTML = `
            <td><strong>${d.date}</strong></td>
            <td><span class="badge badge-warning" style="font-size: 0.82rem;">${d.reason}</span></td>
            <td><strong>${itemsList}</strong></td>
            <td>${d.recordedBy || 'मुख्याध्यापक'}</td>
            <td class="text-center no-print">
              <button class="btn btn-sm btn-outline-danger" onclick="app.deleteDamagedStock('${d.id}', '${dSec}')">🗑️ हटवा</button>
            </td>
          `;
          dmgTableBody.appendChild(tr);
        });
      }
    }

    // Render Inter-Section Stock Transfers (उचल / उसनवारी) table
    const trfTableBody = document.getElementById('stockTransfersTableBody');
    const trfBadge = document.getElementById('transferCountBadge');
    if (trfTableBody) {
      trfTableBody.innerHTML = '';
      const allTransfers = this.data.stockTransfers || [];
      const filteredTransfers = allTransfers.map((t, originalIdx) => ({ ...t, originalIdx })).filter(t => {
        if (filter === 'combined') return true;
        if (filter === 'primary') return (t.fromSection === 'primary' || t.toSection === 'primary');
        if (filter === 'upper') return (t.fromSection === 'upper' || t.toSection === 'upper');
        return true;
      });

      if (trfBadge) trfBadge.textContent = `${filteredTransfers.length} नोंदी`;

      if (filteredTransfers.length === 0) {
        trfTableBody.innerHTML = `<tr><td colspan="6" class="text-center p-3 text-muted">कोणतीही धान्य उचल किंवा उसनवारी नोंदवलेली नाही. १ ते ५ व ६ ते ८ मधील देवाणघेवाणीसाठी '🔄 उचल / उसनवारी नोंद' बटण वापरा.</td></tr>`;
      } else {
        filteredTransfers.forEach(t => {
          const itemsList = Object.keys(t.items || {})
            .filter(k => parseFloat(t.items[k]) > 0)
            .map(k => `${this.data.ingredients[k]?.name || k}: ${t.items[k]} kg`)
            .join(', ');

          let badgeClass = 'transfer-direction-upper-to-primary';
          if (t.direction === 'primary_to_upper') badgeClass = 'transfer-direction-primary-to-upper';
          if (t.direction && t.direction.startsWith('repay')) badgeClass = 'transfer-direction-repay';

          const tr = document.createElement('tr');
          tr.innerHTML = `
            <td><strong>${t.date}</strong></td>
            <td><span class="transfer-direction-badge ${badgeClass}">${t.typeLabel || 'उचल / उसनवारी'}</span></td>
            <td><strong>${itemsList}</strong></td>
            <td><span class="text-dark">${t.reason || '—'}</span></td>
            <td>${t.recordedBy || 'मुख्याध्यापक'}</td>
            <td class="text-center no-print">
              <button class="btn btn-sm btn-outline-danger" onclick="app.deleteStockTransfer('${t.id || t.originalIdx}')">🗑️ हटवा</button>
            </td>
          `;
          trfTableBody.appendChild(tr);
        });
      }
    }
  },

  /**
   * Print Current Stock Inventory (शिल्लक साठा अहवाल / नोंदवही)
   */
  printCurrentStock() {
    const filter = this.stockViewFilter || this.activeSection || 'primary';
    const cleanUdise = (this.data && this.data.settings && this.data.settings.udise) || this.getActiveUdise() || '27240304501';
    const today = new Date().toISOString().substring(0, 10);
    const todayFormatted = today.split('-').reverse().join('/');
    const s = this.data.settings || {};
    const schoolName = s.schoolName || 'शाळा';
    const centre = s.centre || '';
    const taluka = s.taluka || '';
    const district = s.district || '';

    const filterName = filter === 'combined' ? 'एकत्रित साठा (इ. १ ते ८)' : (filter === 'upper' ? 'उच्च प्राथमिक (इ. ६ ते ८)' : 'प्राथमिक (इ. १ ते ५)');

    // 1. Live Available Balances
    const balances = this.computeCurrentLiveStock(filter);

    // 2. Initial Stock (1st April)
    let initStock = {};
    if (filter === 'combined') {
      const pInit = this.getActiveInitialStock('primary');
      const uInit = this.getActiveInitialStock('upper');
      Object.keys(this.data.ingredients || {}).forEach(k => {
        initStock[k] = +((pInit[k] || 0) + (uInit[k] || 0)).toFixed(4);
      });
    } else {
      initStock = this.getActiveInitialStock(filter) || {};
    }

    // 3. Total Received per ingredient
    const receipts = (filter === 'combined') 
      ? [...(this.data.stockReceipts || []), ...(this.data.stockReceiptsUpper || [])]
      : this.getActiveReceipts(filter);
    const totalReceived = {};
    (receipts || []).forEach(r => {
      Object.keys(r.items || {}).forEach(k => {
        totalReceived[k] = (totalReceived[k] || 0) + (parseFloat(r.items[k]) || 0);
      });
    });

    // 4. Total Consumed per ingredient
    const records = (filter === 'combined')
      ? { ...(this.data.records || {}), ...(this.data.recordsUpper || {}) }
      : this.getActiveRecords(filter);
    const totalConsumed = {};
    Object.keys(records || {}).forEach(d => {
      const rec = records[d];
      if (rec && !rec.isHoliday && (parseInt(rec.children) || 0) > 0 && rec.quantities) {
        Object.keys(rec.quantities).forEach(k => {
          totalConsumed[k] = (totalConsumed[k] || 0) + (parseFloat(rec.quantities[k]) || 0);
        });
      }
    });

    // 5. Total Damaged per ingredient
    const damaged = (filter === 'combined')
      ? [...(this.data.damagedStock || []), ...(this.data.damagedStockUpper || [])]
      : this.getActiveDamaged(filter);
    const totalDamaged = {};
    (damaged || []).forEach(d => {
      Object.keys(d.items || {}).forEach(k => {
        totalDamaged[k] = (totalDamaged[k] || 0) + (parseFloat(d.items[k]) || 0);
      });
    });

    this.preparePrintReportTitle('शिल्लक_साठा', today, cleanUdise);

    const printContainer = document.getElementById('printSlipContainer');
    if (!printContainer) return;

    let rowsHtml = '';
    let serial = 1;
    let lowCount = 0;
    let negCount = 0;

    Object.keys(this.data.ingredients || {}).forEach(key => {
      const ing = this.data.ingredients[key];
      const bal = balances[key] !== undefined ? balances[key] : 0;
      const op = initStock[key] !== undefined ? initStock[key] : 0;
      const rec = totalReceived[key] || 0;
      const cons = totalConsumed[key] || 0;
      const dmg = totalDamaged[key] || 0;

      const pat = (filter === 'upper') ? (s.patUpper || 15) : (s.patPrimary || s.pat || 9);
      const rate = (filter === 'upper') ? (ing.rateUpper || +(ing.defaultRate * 1.5).toFixed(5)) : (ing.ratePrimary || ing.defaultRate);
      const dailyReq = rate * pat;
      const isNeg = bal < -0.001;
      const isLow = !isNeg && dailyReq > 0 && bal < (dailyReq * 3);

      if (isNeg) negCount++;
      if (isLow) lowCount++;

      const statusBadge = isNeg ? '⚠️ ऋण (मायनस)' : (isLow ? 'कमी साठा' : 'पुरेसा साठा');
      const catLabel = ing.category === 'spice' ? 'मसाले/किराणा' : (ing.category === 'grain' ? 'मुख्य धान्य' : (ing.category === 'pulse' ? 'कडधान्य/डाळ' : 'पूरक'));

      rowsHtml += `
        <tr>
          <td style="text-align: center;">${serial++}</td>
          <td><strong>${ing.name}</strong></td>
          <td style="text-align: center;">${catLabel}</td>
          <td style="text-align: right;">${op.toFixed(ing.category === 'spice' ? 3 : 2)}</td>
          <td style="text-align: right;">${rec.toFixed(ing.category === 'spice' ? 3 : 2)}</td>
          <td style="text-align: right;">${cons.toFixed(ing.category === 'spice' ? 3 : 2)}</td>
          <td style="text-align: right;">${dmg > 0 ? dmg.toFixed(ing.category === 'spice' ? 3 : 2) : '—'}</td>
          <td style="text-align: right; font-weight: 800; ${isNeg ? 'color: red;' : ''}">${bal.toFixed(ing.category === 'spice' ? 3 : 2)} ${ing.unit}</td>
          <td style="text-align: right;">${rate.toFixed(ing.category === 'spice' ? 5 : 3)}</td>
          <td style="text-align: center;">${statusBadge}</td>
        </tr>
      `;
    });

    printContainer.innerHTML = `
      <div class="stock-print-doc">
        <div class="stock-print-header">
          <p class="stock-print-gov">महाराष्ट्र शासन • शालेय पोषण आहार योजना (PM POSHAN)</p>
          <h2 class="stock-print-title">धान्य व किराणा शिल्लक साठा नोंदवही</h2>
          <div class="stock-print-meta">
            <span><strong>शाळा:</strong> ${schoolName}</span>
            <span><strong>UDISE:</strong> ${cleanUdise}</span>
            <span><strong>केंद्र:</strong> ${centre}</span>
            <span><strong>तालुका:</strong> ${taluka}</span>
            <span><strong>जिल्हा:</strong> ${district}</span>
            <span><strong>विभाग:</strong> ${filterName}</span>
            <span><strong>दिनांक:</strong> ${todayFormatted}</span>
          </div>
        </div>

        <table class="stock-print-table">
          <thead>
            <tr>
              <th style="width: 5%;">अ.क्र.</th>
              <th style="width: 20%;">धान्य / साहित्य नाव</th>
              <th style="width: 12%;">प्रवर्ग</th>
              <th style="width: 10%;">१ एप्रिल शिल्लक</th>
              <th style="width: 9%;">चालू आवक</th>
              <th style="width: 9%;">चालू वापर</th>
              <th style="width: 8%;">खराब</th>
              <th style="width: 12%;">आज अखेर शिल्लक</th>
              <th style="width: 7%;">प्रमाण दर</th>
              <th style="width: 8%;">स्थिती</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>

        <div class="stock-print-summary">
          <strong>गोषवारा / टिप्पणी:</strong> एकूण साहित्य प्रकार: <strong>${Object.keys(this.data.ingredients || {}).length}</strong> | 
          कमी साठा असलेल्या वस्तू: <strong>${lowCount}</strong> | ऋण (मायनस) साठा: <strong>${negCount}</strong>.
          शाळेकडील भौतिक साठा व नोंदवहीतील साठ्याची प्रत्यक्ष पडताळणी करण्यात आली असून नोंद अचूक आहे.
        </div>

        <div class="stock-print-signatures">
          <div class="stock-print-sig-col">
            <div class="sig-space"></div>
            <div class="sig-line"></div>
            <div>स्वाक्षरी: ${s.cookName || 'स्वयंपाकी / मदतनीस'}</div>
            <div style="font-size: 11px; font-weight: normal;">स्वयंपाकी / मदतनीस</div>
          </div>
          <div class="stock-print-sig-col">
            <div class="sig-space"></div>
            <div class="sig-line"></div>
            <div>स्वाक्षरी: ${s.president || 'अध्यक्ष'}</div>
            <div style="font-size: 11px; font-weight: normal;">अध्यक्ष, शाळा व्यवस्थापन समिती</div>
          </div>
          <div class="stock-print-sig-col">
            <div class="sig-space"></div>
            <div class="sig-line"></div>
            <div>स्वाक्षरी: ${s.headmaster || 'मुख्याध्यापक'}</div>
            <div style="font-size: 11px; font-weight: normal;">मुख्याध्यापक / सचिव (शा.व्य.स.) व शिक्का</div>
          </div>
        </div>
      </div>
    `;

    if (typeof this.setPrintPageOrientation === 'function') {
      this.setPrintPageOrientation('landscape', 'A4', '12mm 15mm 12mm 15mm');
    }

    const isMobile = (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || window.innerWidth <= 768);
    const isEmbedded = (window.self !== window.top);
    if (isMobile || isEmbedded) {
      this.openMobilePrintWindow({
        title: `वर्तमान_साठा_नोंदवही_${todayFormatted.replace(/\//g, '-')}`,
        reportType: 'stock',
        orientation: 'landscape',
        paperSize: 'A4',
        contentHtml: printContainer.innerHTML,
        customMargin: '8mm 10mm 8mm 10mm'
      });
      return;
    }

    document.body.classList.remove('print-portrait', 'print-monthly', 'print-yearly', 'print-register', 'print-taste', 'print-formb');
    document.body.classList.add('print-slip', 'print-landscape');
    setTimeout(() => {
      window.print();
    }, 250);
  },

  /**
   * Print Stock Receipts Register (आलेले धान्य पावती नोंदवही - सुटसुटीत सिंगल टेबल)
   */
  printStockReceipts() {
    const filter = this.stockViewFilter || this.activeSection || 'primary';
    const cleanUdise = (this.data && this.data.settings && this.data.settings.udise) || this.getActiveUdise() || '27240304501';
    const s = this.data.settings || {};
    const schoolName = s.schoolName || 'शाळा';
    const centre = s.centre || '';
    const taluka = s.taluka || '';
    const district = s.district || '';
    const ym = this.currentMonth || new Date().toISOString().substring(0, 7);
    const [yrS] = ym.split('-');
    const mName = (typeof this.getMonthNameMarathi === 'function') ? this.getMonthNameMarathi(ym) : ym;

    const filterName = filter === 'combined' ? 'एकत्रित (इ. १ ते ८)' : (filter === 'upper' ? 'उच्च प्राथमिक (इ. ६ ते ८)' : 'प्राथमिक (इ. १ ते ५)');

    const receipts = (filter === 'combined') 
      ? [...(this.data.stockReceipts || []), ...(this.data.stockReceiptsUpper || [])]
      : this.getActiveReceipts(filter);

    this.preparePrintReportTitle('आवक_धान्य_नोंदवही', `${mName}_${yrS}`, cleanUdise);

    const printContainer = document.getElementById('printSlipContainer');
    if (!printContainer) return;

    let rowsHtml = '';

    if (!receipts || receipts.length === 0) {
      rowsHtml = `<tr><td colspan="6" style="text-align: center; padding: 25px; font-weight: 600;">कोणतीही आवक धान्य नोंद उपलब्ध नाही. (निल)</td></tr>`;
    } else {
      receipts.forEach((r, idx) => {
        let itemsRows = '';
        Object.keys(r.items || {}).forEach(k => {
          const qty = parseFloat(r.items[k]) || 0;
          if (qty > 0) {
            const ingName = (this.data.ingredients && this.data.ingredients[k] && this.data.ingredients[k].name) || k;
            const ingUnit = (this.data.ingredients && this.data.ingredients[k] && this.data.ingredients[k].unit) || 'kg';
            itemsRows += `
              <tr>
                <td style="font-weight: 600;">${ingName}</td>
                <td style="text-align: right; font-weight: 700; white-space: nowrap;">${qty.toFixed(2)} ${ingUnit}</td>
              </tr>
            `;
          }
        });

        const rDate = r.date ? r.date.split('-').reverse().join('/') : '—';
        const itemsTableHtml = itemsRows
          ? `
            <table class="stock-item-subtable">
              <thead>
                <tr>
                  <th style="text-align: left; width: 62%;">साहित्य नाव</th>
                  <th style="text-align: right; width: 38%;">प्रमाण / वजन</th>
                </tr>
              </thead>
              <tbody>
                ${itemsRows}
              </tbody>
            </table>
          `
          : '—';

        rowsHtml += `
          <tr>
            <td style="text-align: center; font-weight: 700; vertical-align: middle;">${idx + 1}</td>
            <td style="text-align: center; font-weight: 600; vertical-align: middle;">${rDate}</td>
            <td style="text-align: center; font-weight: 700; vertical-align: middle;">${r.billNo || '—'}</td>
            <td style="padding: 4px; vertical-align: middle;">${itemsTableHtml}</td>
            <td style="text-align: center; vertical-align: middle;">${r.recordedBy || 'मुख्याध्यापक'}</td>
            <td style="text-align: center; min-width: 80px; vertical-align: middle;"></td>
          </tr>
        `;
      });
    }

    printContainer.innerHTML = `
      <div class="stock-print-doc">
        <div class="stock-print-header">
          <p class="stock-print-gov">महाराष्ट्र शासन • शालेय पोषण आहार योजना (PM POSHAN)</p>
          <h2 class="stock-print-title">आवक धान्य व साहित्य पावती नोंदवही (Stock Receipts Register)</h2>
          <div class="stock-print-meta">
            <span><strong>शाळा:</strong> ${schoolName}</span>
            <span><strong>UDISE:</strong> ${cleanUdise}</span>
            <span><strong>केंद्र:</strong> ${centre}</span>
            <span><strong>तालुका:</strong> ${taluka}</span>
            <span><strong>जिल्हा:</strong> ${district}</span>
            <span><strong>विभाग:</strong> ${filterName}</span>
            <span><strong>माहे:</strong> ${mName} ${yrS}</span>
            <span><strong>एकूण नोंदी:</strong> ${receipts ? receipts.length : 0}</span>
          </div>
        </div>

        <table class="stock-print-table">
          <thead>
            <tr>
              <th style="width: 5%;">अ.क्र.</th>
              <th style="width: 14%;">पावती / चलन दिनांक</th>
              <th style="width: 15%;">पावती / चलन क्र.</th>
              <th style="width: 44%;">प्राप्त धान्य व साहित्य तपशील</th>
              <th style="width: 12%;">नोंद घेणारा अधिकारी</th>
              <th style="width: 10%;">स्वाक्षरी</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>

        <div class="stock-print-signatures">
          <div class="stock-print-sig-col">
            <div class="sig-space"></div>
            <div class="sig-line"></div>
            <div>स्वाक्षरी: ${s.cookName || 'स्वयंपाकी / मदतनीस'}</div>
            <div style="font-size: 11px; font-weight: normal;">स्वयंपाकी / मदतनीस</div>
          </div>
          <div class="stock-print-sig-col">
            <div class="sig-space"></div>
            <div class="sig-line"></div>
            <div>स्वाक्षरी: ${s.president || 'अध्यक्ष'}</div>
            <div style="font-size: 11px; font-weight: normal;">अध्यक्ष, शाळा व्यवस्थापन समिती</div>
          </div>
          <div class="stock-print-sig-col">
            <div class="sig-space"></div>
            <div class="sig-line"></div>
            <div>स्वाक्षरी: ${s.headmaster || 'मुख्याध्यापक'}</div>
            <div style="font-size: 11px; font-weight: normal;">मुख्याध्यापक / सचिव (शा.व्य.स.) व शिक्का</div>
          </div>
        </div>
      </div>
    `;

    if (typeof this.setPrintPageOrientation === 'function') {
      this.setPrintPageOrientation('landscape', 'A4', '12mm 15mm 12mm 15mm');
    }

    const isMobile = (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || window.innerWidth <= 768);
    const isEmbedded = (window.self !== window.top);
    if (isMobile || isEmbedded) {
      this.openMobilePrintWindow({
        title: `वर्तमान_साठा_नोंदवही_${todayFormatted.replace(/\//g, '-')}`,
        reportType: 'stock',
        orientation: 'landscape',
        paperSize: 'A4',
        contentHtml: printContainer.innerHTML,
        customMargin: '8mm 10mm 8mm 10mm'
      });
      return;
    }

    document.body.classList.remove('print-portrait', 'print-monthly', 'print-yearly', 'print-register', 'print-taste', 'print-formb');
    document.body.classList.add('print-slip', 'print-landscape');
    setTimeout(() => {
      window.print();
    }, 250);
  },

  /**
   * Print Damaged Stock Register / Panchanama (खराब धान्य नोंदवही व पंचनामा - सुटसुटीत सिंगल टेबल)
   */
  printDamagedStock() {
    const filter = this.stockViewFilter || this.activeSection || 'primary';
    const cleanUdise = (this.data && this.data.settings && this.data.settings.udise) || this.getActiveUdise() || '27240304501';
    const s = this.data.settings || {};
    const schoolName = s.schoolName || 'शाळा';
    const centre = s.centre || '';
    const taluka = s.taluka || '';
    const district = s.district || '';
    const ym = this.currentMonth || new Date().toISOString().substring(0, 7);
    const [yrS] = ym.split('-');
    const mName = (typeof this.getMonthNameMarathi === 'function') ? this.getMonthNameMarathi(ym) : ym;

    const filterName = filter === 'combined' ? 'एकत्रित (इ. १ ते ८)' : (filter === 'upper' ? 'उच्च प्राथमिक (इ. ६ ते ८)' : 'प्राथमिक (इ. १ ते ५)');

    const damaged = (filter === 'combined') 
      ? [...(this.data.damagedStock || []), ...(this.data.damagedStockUpper || [])]
      : this.getActiveDamaged(filter);

    this.preparePrintReportTitle('खराब_धान्य_नोंदवही', `${mName}_${yrS}`, cleanUdise);

    const printContainer = document.getElementById('printSlipContainer');
    if (!printContainer) return;

    let rowsHtml = '';

    if (!damaged || damaged.length === 0) {
      rowsHtml = `<tr><td colspan="6" style="text-align: center; padding: 25px; font-weight: 600;">कोणतीही खराब किंवा नासाडी धान्य नोंद उपलब्ध नाही. (निल / शून्य नुकसान)</td></tr>`;
    } else {
      damaged.forEach((d, idx) => {
        let itemsRows = '';
        Object.keys(d.items || {}).forEach(k => {
          const qty = parseFloat(d.items[k]) || 0;
          if (qty > 0) {
            const ingName = (this.data.ingredients && this.data.ingredients[k] && this.data.ingredients[k].name) || k;
            const ingUnit = (this.data.ingredients && this.data.ingredients[k] && this.data.ingredients[k].unit) || 'kg';
            itemsRows += `
              <tr>
                <td style="font-weight: 600;">${ingName}</td>
                <td style="text-align: right; font-weight: 700; white-space: nowrap;">${qty.toFixed(2)} ${ingUnit}</td>
              </tr>
            `;
          }
        });

        const dDate = d.date ? d.date.split('-').reverse().join('/') : '—';
        const itemsTableHtml = itemsRows
          ? `
            <table class="stock-item-subtable">
              <thead>
                <tr>
                  <th style="text-align: left; width: 62%;">साहित्य नाव</th>
                  <th style="text-align: right; width: 38%;">प्रमाण / वजन</th>
                </tr>
              </thead>
              <tbody>
                ${itemsRows}
              </tbody>
            </table>
          `
          : '—';

        rowsHtml += `
          <tr>
            <td style="text-align: center; font-weight: 700; vertical-align: middle;">${idx + 1}</td>
            <td style="text-align: center; font-weight: 600; vertical-align: middle;">${dDate}</td>
            <td style="padding: 4px; vertical-align: middle;">${itemsTableHtml}</td>
            <td style="font-weight: 600; vertical-align: middle;">${d.reason || 'कीड लागणे / मुदत संपणे / सांडणे'}</td>
            <td style="text-align: center; vertical-align: middle;">${d.recordedBy || 'मुख्याध्यापक'}</td>
            <td style="text-align: center; min-width: 80px; vertical-align: middle;"></td>
          </tr>
        `;
      });
    }

    printContainer.innerHTML = `
      <div class="stock-print-doc">
        <div class="stock-print-header">
          <p class="stock-print-gov">महाराष्ट्र शासन • शालेय पोषण आहार योजना (PM POSHAN)</p>
          <h2 class="stock-print-title">खराब / मुदत संपलेले धान्य निर्लेखन व पंचनामा नोंदवही</h2>
          <div class="stock-print-meta">
            <span><strong>शाळा:</strong> ${schoolName}</span>
            <span><strong>UDISE:</strong> ${cleanUdise}</span>
            <span><strong>केंद्र:</strong> ${centre}</span>
            <span><strong>तालुका:</strong> ${taluka}</span>
            <span><strong>जिल्हा:</strong> ${district}</span>
            <span><strong>विभाग:</strong> ${filterName}</span>
            <span><strong>माहे:</strong> ${mName} ${yrS}</span>
            <span><strong>नोंदी संख्या:</strong> ${damaged ? damaged.length : 0}</span>
          </div>
        </div>

        <table class="stock-print-table">
          <thead>
            <tr>
              <th style="width: 5%;">अ.क्र.</th>
              <th style="width: 13%;">नोंद दिनांक</th>
              <th style="width: 38%;">खराब / निर्लेखित धान्य व साहित्य तपशील</th>
              <th style="width: 22%;">नुकसान / निर्लेखन कारण व शेरा</th>
              <th style="width: 12%;">नोंद घेणारा अधिकारी</th>
              <th style="width: 10%;">स्वाक्षरी</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>

        <div class="stock-print-summary" style="margin-top: 14px;">
          <strong>पंचनामा शेरा:</strong> वरील नमूद धान्य खराब / मुदत संपलेले / खाण्यास अयोग्य झाल्याची प्रत्यक्ष खात्री करून शाळा व्यवस्थापन समिती समक्ष पंचनामा करून योग्य त्या कारणास्तव निर्लेखित (write-off) करण्यात आले आहे.
        </div>

        <div class="stock-print-signatures">
          <div class="stock-print-sig-col">
            <div class="sig-space"></div>
            <div class="sig-line"></div>
            <div>स्वाक्षरी: ${s.cookName || 'स्वयंपाकी / मदतनीस'}</div>
            <div style="font-size: 11px; font-weight: normal;">स्वयंपाकी / मदतनीस</div>
          </div>
          <div class="stock-print-sig-col">
            <div class="sig-space"></div>
            <div class="sig-line"></div>
            <div>स्वाक्षरी: ग्रामपंचायत / स्थानिक प्रतिनिधी</div>
            <div style="font-size: 11px; font-weight: normal;">पंच / ग्रामपंचायत सदस्य</div>
          </div>
          <div class="stock-print-sig-col">
            <div class="sig-space"></div>
            <div class="sig-line"></div>
            <div>स्वाक्षरी: ${s.president || 'अध्यक्ष'}</div>
            <div style="font-size: 11px; font-weight: normal;">अध्यक्ष, शाळा व्यवस्थापन समिती</div>
          </div>
          <div class="stock-print-sig-col">
            <div class="sig-space"></div>
            <div class="sig-line"></div>
            <div>स्वाक्षरी: ${s.headmaster || 'मुख्याध्यापक'}</div>
            <div style="font-size: 11px; font-weight: normal;">मुख्याध्यापक / सचिव (शा.व्य.स.) व शिक्का</div>
          </div>
        </div>
      </div>
    `;

    if (typeof this.setPrintPageOrientation === 'function') {
      this.setPrintPageOrientation('landscape', 'A4', '12mm 15mm 12mm 15mm');
    }

    const isMobile = (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || window.innerWidth <= 768);
    const isEmbedded = (window.self !== window.top);
    if (isMobile || isEmbedded) {
      this.openMobilePrintWindow({
        title: `वर्तमान_साठा_नोंदवही_${todayFormatted.replace(/\//g, '-')}`,
        reportType: 'stock',
        orientation: 'landscape',
        paperSize: 'A4',
        contentHtml: printContainer.innerHTML,
        customMargin: '8mm 10mm 8mm 10mm'
      });
      return;
    }

    document.body.classList.remove('print-portrait', 'print-monthly', 'print-yearly', 'print-register', 'print-taste', 'print-formb');
    document.body.classList.add('print-slip', 'print-landscape');
    setTimeout(() => {
      window.print();
    }, 250);
  },

  // -------------------------------------------------------------------------
  // DAMAGED STOCK MODAL LOGIC (खराब धान्य)
  // -------------------------------------------------------------------------
  currentDamagedStockModalSection: 'primary',

  openAddDamagedStockModal(section) {
    const modal = document.getElementById('addDamagedStockModal');
    const dateInput = document.getElementById('damagedStockDate');
    const reasonInput = document.getElementById('damagedStockReason');
    const grid = document.getElementById('damagedStockInputsGrid');
    if (!modal || !grid) return;

    const sLevel = (this.data && this.data.settings && this.data.settings.schoolLevel) || 'both';
    if (sLevel === 'primary') {
      this.currentDamagedStockModalSection = 'primary';
    } else if (sLevel === 'upper') {
      this.currentDamagedStockModalSection = 'upper';
    } else {
      this.currentDamagedStockModalSection = (section === 'upper' || this.stockViewFilter === 'upper' || (this.activeSection === 'upper' && this.stockViewFilter !== 'primary')) ? 'upper' : 'primary';
    }
    this.updateDamagedStockModalUI();

    const currentFbMonth = document.getElementById('formbMonthPicker')?.value || document.getElementById('monthlyExcelPicker')?.value;
    const todayStr = new Date().toISOString().substring(0, 10);
    if (dateInput) {
      dateInput.value = (currentFbMonth && todayStr.startsWith(currentFbMonth)) ? todayStr : (currentFbMonth ? `${currentFbMonth}-15` : todayStr);
    }
    if (reasonInput) reasonInput.value = '';

    grid.innerHTML = '';
    Object.keys(this.data.ingredients).forEach(key => {
      const ing = this.data.ingredients[key];
      const div = document.createElement('div');
      div.className = 'form-group';
      div.innerHTML = `
        <label class="form-label font-sm" style="font-weight: 600;">${ing.name} (${ing.unit})</label>
        <input type="number" step="any" min="0" class="form-control damaged-item-input" data-key="${key}" placeholder="0.00">
      `;
      grid.appendChild(div);
    });

    modal.style.display = 'flex';
  },

  setDamagedStockModalSection(sec) {
    const sLevel = (this.data && this.data.settings && this.data.settings.schoolLevel) || 'both';
    if (sLevel === 'primary' && sec === 'upper') return;
    if (sLevel === 'upper' && sec === 'primary') return;
    this.currentDamagedStockModalSection = (sec === 'upper') ? 'upper' : 'primary';
    this.updateDamagedStockModalUI();
  },

  updateDamagedStockModalUI() {
    const sec = this.currentDamagedStockModalSection;
    const btnP = document.getElementById('modalDamagedSecPrimary');
    const btnU = document.getElementById('modalDamagedSecUpper');
    if (btnP) btnP.classList.toggle('active', sec === 'primary');
    if (btnU) btnU.classList.toggle('active', sec === 'upper');
  },

  closeAddDamagedStockModal() {
    const modal = document.getElementById('addDamagedStockModal');
    if (modal) modal.style.display = 'none';
  },

  saveDamagedStock() {
    const dateInput = document.getElementById('damagedStockDate');
    const reasonInput = document.getElementById('damagedStockReason');
    if (!dateInput || !dateInput.value) {
      alert('कृपया दिनांक निवडा.');
      return;
    }

    const items = {};
    document.querySelectorAll('.damaged-item-input').forEach(inp => {
      const key = inp.dataset.key;
      const val = parseFloat(inp.value) || 0;
      if (val > 0) items[key] = val;
    });

    if (Object.keys(items).length === 0) {
      alert('कृपया किमान एका खराब धान्याचे प्रमाण (कि.ग्रॅ.) भरा.');
      return;
    }

    const sec = this.currentDamagedStockModalSection;
    const targetDamaged = this.getActiveDamaged(sec);
    const dateVal = dateInput.value;
    const itemsKeys = Object.keys(items).sort();
    const itemsSig = itemsKeys.map(k => `${k}:${items[k]}`).join('|');
    const autoId = `dmg_${dateVal.replace(/-/g, '')}_${sec}_${Date.now()}`;

    targetDamaged.push({
      id: autoId,
      section: sec,
      date: dateVal,
      reason: reasonInput ? (reasonInput.value.trim() || 'खराब / मुदत संपलेले धान्य') : 'खराब धान्य',
      items: items,
      recordedBy: this.data.settings.headmaster || 'मुख्याध्यापक',
      createdAt: new Date().toISOString()
    });

    this.saveState(false, true);
    if (typeof cloudSync !== 'undefined' && typeof cloudSync.pushToCloud === 'function') {
      cloudSync.pushToCloud(true);
    }
    this.closeAddDamagedStockModal();
    this.refreshAllViews();
    this.showToast(`✅ ${sec === 'upper' ? 'इ. ६ ते ८' : 'इ. १ ते ५'} खराब धान्य नोंदवले गेले व वापरात आपोआप जोडले गेले!`, 'success');
  },

  async deleteDamagedStock(idOrIdx, section = this.stockViewFilter || this.activeSection) {
    if (confirm('तुम्हाला खात्री आहे का? ही खराब धान्याची नोंद हटवायची आहे?')) {
      const getDamagedSig = (item, secName) => {
        if (typeof cloudSync !== 'undefined' && typeof cloudSync.getDamagedSignature === 'function') {
          return cloudSync.getDamagedSignature(item, secName);
        }
        if (!item) return '';
        const dDate = (item.date || '').trim();
        const dSec = item.section || secName || 'primary';
        const dKeys = Object.keys(item.items || {}).filter(k => parseFloat(item.items[k]) > 0).sort();
        const dItems = dKeys.map(k => `${k}:${parseFloat(item.items[k])}`).join('|');
        return `${dDate}#${dSec}#${dItems}`;
      };

      let targetSec = (section === 'upper') ? 'upper' : 'primary';
      let targetDamaged = (targetSec === 'upper') ? this.data.damagedStockUpper : this.data.damagedStock;
      if (!targetDamaged) targetDamaged = [];

      let index = -1;
      if (typeof idOrIdx === 'string' && isNaN(Number(idOrIdx))) {
        index = targetDamaged.findIndex(d => d.id === idOrIdx);
      } else {
        const numIdx = Number(idOrIdx);
        if (targetDamaged[numIdx]) {
          index = numIdx;
        } else {
          index = targetDamaged.findIndex(d => d.id === idOrIdx);
        }
      }

      // Check alternate section if not found in primary target section
      if (index === -1) {
        const altSec = (targetSec === 'upper') ? 'primary' : 'upper';
        const altDamaged = (altSec === 'upper') ? this.data.damagedStockUpper : this.data.damagedStock;
        if (altDamaged) {
          const aIdx = altDamaged.findIndex(d => d.id === idOrIdx);
          if (aIdx !== -1) {
            targetSec = altSec;
            targetDamaged = altDamaged;
            index = aIdx;
          }
        }
      }

      if (index === -1 || !targetDamaged[index]) {
        console.warn('Damaged stock record not found for deletion:', idOrIdx);
        return;
      }

      const delItem = targetDamaged[index];
      const delId = delItem.id || ('dmg_' + (delItem.date || ''));
      const delDate = (delItem.date || '').trim();
      const dKeys = Object.keys(delItem.items || {}).filter(k => parseFloat(delItem.items[k]) > 0).sort();
      const itemsSig = dKeys.map(k => `${k}:${parseFloat(delItem.items[k])}`).join('|');
      const delSig = getDamagedSig(delItem, targetSec);
      const delRelSig = `${delDate}#${itemsSig}`;
      const primSig = `${delDate}#primary#${itemsSig}`;
      const upperSig = `${delDate}#upper#${itemsSig}`;

      if (!this.data.deletedDamagedIds) this.data.deletedDamagedIds = [];
      if (!this.data.deletedDamagedIds.includes(delId)) {
        this.data.deletedDamagedIds.push(delId);
      }
      if (!this.data.deletedDamagedSigs) this.data.deletedDamagedSigs = [];
      [delSig, delRelSig, primSig, upperSig].forEach(s => {
        if (s && !this.data.deletedDamagedSigs.includes(s)) {
          this.data.deletedDamagedSigs.push(s);
        }
      });

      targetDamaged.splice(index, 1);
      this.saveState(false, true);

      const activeU = this.getActiveUdise();
      if (typeof cloudSync !== 'undefined') {
        if (typeof cloudSync.deleteDamagedStockFromCloud === 'function') {
          try {
            await cloudSync.deleteDamagedStockFromCloud(activeU, delId, delSig, delRelSig);
          } catch (e) {
            console.warn('Cloud delete damaged stock error:', e);
          }
        }
        if (typeof cloudSync.pushToCloud === 'function') {
          try {
            await cloudSync.pushToCloud(true);
          } catch (e) {
            console.warn('Cloud push after delete error:', e);
          }
        }
      }

      this.refreshAllViews();
      this.showToast('खराब धान्याची नोंद हटवण्यात आली.', 'warning');
    }
  },

  // -------------------------------------------------------------------------
  // RECEIVED STOCK MODAL LOGIC (नवीन धान्य प्राप्त / संपादन)
  // -------------------------------------------------------------------------
  currentAddStockModalSection: 'primary',
  editingStockReceiptId: null,

  openAddStockModal(section) {
    this.editingStockReceiptId = null;
    const modal = document.getElementById('addStockModal');
    const dateInput = document.getElementById('stockReceiptDate');
    const billInput = document.getElementById('stockReceiptBillNo');
    const grid = document.getElementById('stockInputsGrid');
    if (!modal || !grid) return;

    const modalTitle = modal.querySelector('.modal-title');
    if (modalTitle) modalTitle.textContent = '➕ नवीन धान्य / किराणा प्राप्त नोंद';
    const submitBtn = modal.querySelector('button[type="submit"] span') || modal.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.textContent = '💾 साठा जतन करा';

    const sLevel = (this.data && this.data.settings && this.data.settings.schoolLevel) || 'both';
    if (sLevel === 'primary') {
      this.currentAddStockModalSection = 'primary';
    } else if (sLevel === 'upper') {
      this.currentAddStockModalSection = 'upper';
    } else {
      this.currentAddStockModalSection = (section === 'upper' || this.stockViewFilter === 'upper' || (this.activeSection === 'upper' && this.stockViewFilter !== 'primary')) ? 'upper' : 'primary';
    }
    this.updateAddStockModalUI();

    if (dateInput) dateInput.value = new Date().toISOString().substring(0, 10);
    if (billInput) billInput.value = '';

    grid.innerHTML = '';
    Object.keys(this.data.ingredients).forEach(key => {
      const ing = this.data.ingredients[key];
      const div = document.createElement('div');
      div.className = 'form-group';
      div.innerHTML = `
        <label class="form-label font-sm">${ing.name} (${ing.unit})</label>
        <input type="number" step="any" class="form-control stock-item-input" data-key="${key}" placeholder="0.00 (ऋण - नोंद शक्य)">
      `;
      grid.appendChild(div);
    });

    modal.style.display = 'flex';
  },

  openEditStockReceiptModal(receiptId, section) {
    const modal = document.getElementById('addStockModal');
    const dateInput = document.getElementById('stockReceiptDate');
    const billInput = document.getElementById('stockReceiptBillNo');
    const grid = document.getElementById('stockInputsGrid');
    if (!modal || !grid) return;

    let targetReceipt = null;
    let targetSec = section || 'primary';

    const primaryReceipts = this.data.stockReceipts || [];
    const upperReceipts = this.data.stockReceiptsUpper || [];

    targetReceipt = (targetSec === 'upper')
      ? (upperReceipts.find(r => r.id === receiptId) || primaryReceipts.find(r => r.id === receiptId))
      : (primaryReceipts.find(r => r.id === receiptId) || upperReceipts.find(r => r.id === receiptId));

    if (!targetReceipt) {
      this.showToast('संपादनासाठी पावती नोंद सापडली नाही.', 'warning');
      return;
    }

    if (targetReceipt.section) {
      targetSec = targetReceipt.section;
    } else if (upperReceipts.includes(targetReceipt)) {
      targetSec = 'upper';
    } else {
      targetSec = 'primary';
    }

    this.editingStockReceiptId = receiptId;
    this.currentAddStockModalSection = targetSec;
    this.updateAddStockModalUI();

    const modalTitle = modal.querySelector('.modal-title');
    if (modalTitle) modalTitle.textContent = '✏️ धान्य प्राप्त नोंद संपादन (Edit Stock Receipt)';
    const submitBtn = modal.querySelector('button[type="submit"] span') || modal.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.textContent = '💾 बदल जतन करा';

    if (dateInput) dateInput.value = targetReceipt.date || '';
    if (billInput) billInput.value = targetReceipt.billNo || '';

    grid.innerHTML = '';
    Object.keys(this.data.ingredients).forEach(key => {
      const ing = this.data.ingredients[key];
      const div = document.createElement('div');
      div.className = 'form-group';
      const curVal = (targetReceipt.items && targetReceipt.items[key] !== undefined) ? targetReceipt.items[key] : '';
      div.innerHTML = `
        <label class="form-label font-sm">${ing.name} (${ing.unit})</label>
        <input type="number" step="any" class="form-control stock-item-input" data-key="${key}" value="${curVal !== '' ? curVal : ''}" placeholder="0.00">
      `;
      grid.appendChild(div);
    });

    modal.style.display = 'flex';
  },

  setAddStockModalSection(sec) {
    const sLevel = (this.data && this.data.settings && this.data.settings.schoolLevel) || 'both';
    if (sLevel === 'primary' && sec === 'upper') return;
    if (sLevel === 'upper' && sec === 'primary') return;
    this.currentAddStockModalSection = (sec === 'upper') ? 'upper' : 'primary';
    this.updateAddStockModalUI();
  },

  updateAddStockModalUI() {
    const sec = this.currentAddStockModalSection;
    const btnP = document.getElementById('modalAddStockSecPrimary');
    const btnU = document.getElementById('modalAddStockSecUpper');
    if (btnP) btnP.classList.toggle('active', sec === 'primary');
    if (btnU) btnU.classList.toggle('active', sec === 'upper');
  },

  closeAddStockModal() {
    this.editingStockReceiptId = null;
    const modal = document.getElementById('addStockModal');
    if (modal) modal.style.display = 'none';
  },

  saveStockReceipt() {
    if (this.isViewOnlyMode()) {
      this.closeAddStockModal();
      this.showContactAdminModal();
      return;
    }
    const dateInput = document.getElementById('stockReceiptDate');
    const billInput = document.getElementById('stockReceiptBillNo');
    if (!dateInput || !dateInput.value) {
      this.showToast('कृपया दिनांक निवडा.', 'warning');
      return;
    }

    const items = {};
    document.querySelectorAll('.stock-item-input').forEach(inp => {
      const key = inp.dataset.key;
      const val = parseFloat(inp.value);
      if (!isNaN(val) && val !== 0) items[key] = val;
    });

    if (Object.keys(items).length === 0) {
      this.showToast('कृपया किमान एका धान्याचे प्रमाण भरा.', 'warning');
      return;
    }

    const sec = this.currentAddStockModalSection || 'primary';
    const billNoVal = billInput ? billInput.value.trim() : '';
    const nowIso = new Date().toISOString();

    if (this.editingStockReceiptId) {
      // Editing existing receipt
      let foundReceipt = null;
      let fromSec = null;
      let pIdx = (this.data.stockReceipts || []).findIndex(r => r.id === this.editingStockReceiptId);
      if (pIdx !== -1) {
        foundReceipt = this.data.stockReceipts[pIdx];
        fromSec = 'primary';
      } else {
        let uIdx = (this.data.stockReceiptsUpper || []).findIndex(r => r.id === this.editingStockReceiptId);
        if (uIdx !== -1) {
          foundReceipt = this.data.stockReceiptsUpper[uIdx];
          fromSec = 'upper';
        }
      }

      if (foundReceipt) {
        foundReceipt.date = dateInput.value;
        foundReceipt.billNo = billNoVal;
        foundReceipt.items = items;
        foundReceipt.section = sec;
        foundReceipt.updatedAt = nowIso;

        // Move across primary/upper if user modified section
        if (fromSec && fromSec !== sec) {
          if (fromSec === 'primary') {
            this.data.stockReceipts.splice(pIdx, 1);
            if (!this.data.stockReceiptsUpper) this.data.stockReceiptsUpper = [];
            this.data.stockReceiptsUpper.push(foundReceipt);
          } else {
            const uIdx = (this.data.stockReceiptsUpper || []).findIndex(r => r.id === this.editingStockReceiptId);
            if (uIdx !== -1) this.data.stockReceiptsUpper.splice(uIdx, 1);
            if (!this.data.stockReceipts) this.data.stockReceipts = [];
            this.data.stockReceipts.push(foundReceipt);
          }
        }

        this.editingStockReceiptId = null;
        this.saveState(false, true);
        if (typeof cloudSync !== 'undefined' && typeof cloudSync.pushToCloud === 'function') {
          cloudSync.pushToCloud(true);
        }
        this.closeAddStockModal();
        this.showToast('✅ धान्य पावती नोंद यशस्वीरित्या अद्ययावत झाली!', 'success');
        this.renderStockView();
        return;
      }
    }

    // Creating new receipt
    const targetReceipts = this.getActiveReceipts(sec);
    targetReceipts.push({
      id: 'rcp_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6),
      section: sec,
      date: dateInput.value,
      billNo: billNoVal,
      items: items,
      recordedBy: (this.data.settings && this.data.settings.headmaster) || 'मुख्याध्यापक',
      createdAt: nowIso,
      updatedAt: nowIso
    });

    this.editingStockReceiptId = null;
    this.saveState(false, true);
    if (typeof cloudSync !== 'undefined' && typeof cloudSync.pushToCloud === 'function') {
      cloudSync.pushToCloud(true);
    }
    this.closeAddStockModal();
    this.showToast(`✅ ${sec === 'upper' ? 'इ. ६ ते ८' : 'इ. १ ते ५'} धान्य प्राप्त नोंद यशस्वीरित्या जतन झाली!`, 'success');
    this.renderStockView();
  },

  async deleteStockReceipt(receiptIdOrIdx, section = this.stockViewFilter || this.activeSection) {
    if (this.isViewOnlyMode()) {
      this.showContactAdminModal();
      return;
    }
    if (confirm('ही धान्य पावती नोंद हटवायची आहे का?')) {
      const targetReceipts = (section === 'upper') ? this.data.stockReceiptsUpper : this.data.stockReceipts;
      if (!targetReceipts) return;

      let index = -1;
      if (typeof receiptIdOrIdx === 'string' && isNaN(Number(receiptIdOrIdx))) {
        index = targetReceipts.findIndex(r => r.id === receiptIdOrIdx);
      } else {
        const numIdx = Number(receiptIdOrIdx);
        if (targetReceipts[numIdx]) {
          index = numIdx;
        } else {
          index = targetReceipts.findIndex(r => r.id === receiptIdOrIdx);
        }
      }

      // Check alternate section if not found in current
      if (index === -1) {
        const altSec = (section === 'upper') ? 'primary' : 'upper';
        const altReceipts = (altSec === 'upper') ? this.data.stockReceiptsUpper : this.data.stockReceipts;
        if (altReceipts) {
          const aIdx = altReceipts.findIndex(r => r.id === receiptIdOrIdx);
          if (aIdx !== -1) {
            const delItem = altReceipts[aIdx];
            const cleanBill = (delItem.billNo || '').trim().replace(/\W/g, '');
            const delId = delItem.id || ('rcp_' + (delItem.date ? delItem.date.replace(/-/g, '') : 'old') + '_' + (cleanBill || 'nobill') + '_' + altSec);
            const delSig = (typeof cloudSync !== 'undefined' && typeof cloudSync.getStockReceiptSignature === 'function')
              ? cloudSync.getStockReceiptSignature(delItem)
              : '';

            if (!this.data.deletedStockReceiptIds) this.data.deletedStockReceiptIds = [];
            if (!this.data.deletedStockReceiptIds.includes(delId)) {
              this.data.deletedStockReceiptIds.push(delId);
            }
            if (!this.data.deletedStockReceiptTimestamps) this.data.deletedStockReceiptTimestamps = {};
            this.data.deletedStockReceiptTimestamps[delId] = new Date().toISOString();
            if (delSig) {
              if (!this.data.deletedStockReceiptSigs) this.data.deletedStockReceiptSigs = [];
              if (!this.data.deletedStockReceiptSigs.includes(delSig)) {
                this.data.deletedStockReceiptSigs.push(delSig);
              }
              this.data.deletedStockReceiptTimestamps[delSig] = new Date().toISOString();
            }
            altReceipts.splice(aIdx, 1);
            this.saveState(false, true);

            const activeU = this.getActiveUdise();
            if (typeof cloudSync !== 'undefined' && typeof cloudSync.markQueueDirty === 'function') {
              cloudSync.markQueueDirty('stockReceipts');
            }
            if (typeof cloudSync !== 'undefined' && typeof cloudSync.deleteStockReceiptFromCloud === 'function') {
              try {
                await cloudSync.deleteStockReceiptFromCloud(activeU, delId, delSig, altSec);
              } catch (err) {
                console.warn('Cloud delete notice:', err);
              }
            }
            if (typeof cloudSync !== 'undefined' && typeof cloudSync.pushToCloud === 'function') {
              cloudSync.pushToCloud(true);
            }
            this.showToast('पावती नोंद हटवण्यात आली.', 'warning');
            this.renderStockView();
            return;
          }
        }
      }

      if (index !== -1 && targetReceipts[index]) {
        const delItem = targetReceipts[index];
        const cleanBill = (delItem.billNo || '').trim().replace(/\W/g, '');
        const delId = delItem.id || ('rcp_' + (delItem.date ? delItem.date.replace(/-/g, '') : 'old') + '_' + (cleanBill || 'nobill') + '_' + section);
        const delSig = (typeof cloudSync !== 'undefined' && typeof cloudSync.getStockReceiptSignature === 'function')
          ? cloudSync.getStockReceiptSignature(delItem)
          : '';

        if (!this.data.deletedStockReceiptIds) this.data.deletedStockReceiptIds = [];
        if (!this.data.deletedStockReceiptIds.includes(delId)) {
          this.data.deletedStockReceiptIds.push(delId);
        }
        if (!this.data.deletedStockReceiptTimestamps) this.data.deletedStockReceiptTimestamps = {};
        this.data.deletedStockReceiptTimestamps[delId] = new Date().toISOString();
        if (delSig) {
          if (!this.data.deletedStockReceiptSigs) this.data.deletedStockReceiptSigs = [];
          if (!this.data.deletedStockReceiptSigs.includes(delSig)) {
            this.data.deletedStockReceiptSigs.push(delSig);
          }
          this.data.deletedStockReceiptTimestamps[delSig] = new Date().toISOString();
        }
        targetReceipts.splice(index, 1);
        this.saveState(false, true);

        const activeU = this.getActiveUdise();
        if (typeof cloudSync !== 'undefined' && typeof cloudSync.markQueueDirty === 'function') {
          cloudSync.markQueueDirty('stockReceipts');
        }
        if (typeof cloudSync !== 'undefined' && typeof cloudSync.deleteStockReceiptFromCloud === 'function') {
          try {
            await cloudSync.deleteStockReceiptFromCloud(activeU, delId, delSig, section);
          } catch (err) {
            console.warn('Cloud delete notice:', err);
          }
        }
        if (typeof cloudSync !== 'undefined' && typeof cloudSync.pushToCloud === 'function') {
          cloudSync.pushToCloud(true);
        }
        this.showToast('पावती नोंद हटवण्यात आली.', 'warning');
        this.renderStockView();
      }
    }
  },

  // -------------------------------------------------------------------------
  // EDIT OLD / OPENING STOCK MODAL (मागील शिल्लक संपादन)
  // -------------------------------------------------------------------------
  currentOldStockModalSection: 'primary',

  openEditOldStockModal(section) {
    const modal = document.getElementById('editOldStockModal');
    const grid = document.getElementById('oldStockInputsGrid');
    if (!modal || !grid) return;

    const sLevel = (this.data && this.data.settings && this.data.settings.schoolLevel) || 'both';
    if (sLevel === 'primary') {
      this.currentOldStockModalSection = 'primary';
    } else if (sLevel === 'upper') {
      this.currentOldStockModalSection = 'upper';
    } else {
      this.currentOldStockModalSection = (section === 'upper' || this.stockViewFilter === 'upper' || (this.activeSection === 'upper' && this.stockViewFilter !== 'primary')) ? 'upper' : 'primary';
    }
    this.renderOldStockModalInputs();
    modal.style.display = 'flex';
  },

  switchOldStockModalSection(section) {
    const sLevel = (this.data && this.data.settings && this.data.settings.schoolLevel) || 'both';
    if (sLevel === 'primary' && section === 'upper') return;
    if (sLevel === 'upper' && section === 'primary') return;
    this.currentOldStockModalSection = (section === 'upper') ? 'upper' : 'primary';
    this.renderOldStockModalInputs();
  },

  renderOldStockModalInputs() {
    const grid = document.getElementById('oldStockInputsGrid');
    if (!grid) return;
    grid.innerHTML = '';

    const sec = this.currentOldStockModalSection;
    const btnP = document.getElementById('modalOldStockSecPrimary');
    const btnU = document.getElementById('modalOldStockSecUpper');
    if (btnP) btnP.classList.toggle('active', sec === 'primary');
    if (btnU) btnU.classList.toggle('active', sec === 'upper');

    const stockData = this.getActiveInitialStock(sec);
    Object.keys(this.data.ingredients).forEach(key => {
      const ing = this.data.ingredients[key];
      const curVal = stockData[key] !== undefined ? stockData[key] : 0;
      const div = document.createElement('div');
      div.className = 'form-group';
      div.innerHTML = `
        <label class="form-label font-sm" style="font-weight: 600;">${ing.name} (${ing.unit})</label>
        <input type="number" step="any" class="form-control old-stock-modal-input" data-key="${key}" value="${curVal}" placeholder="0.00 (ऋण - नोंद शक्य)">
      `;
      grid.appendChild(div);
    });
  },

  closeEditOldStockModal() {
    const modal = document.getElementById('editOldStockModal');
    if (modal) modal.style.display = 'none';
  },

  saveOldStockFromModal() {
    const sec = this.currentOldStockModalSection;
    const targetStock = (sec === 'upper') ? (this.data.initialStockUpper = this.data.initialStockUpper || {}) : (this.data.initialStock = this.data.initialStock || {});

    document.querySelectorAll('.old-stock-modal-input').forEach(inp => {
      const key = inp.dataset.key;
      const val = parseFloat(inp.value);
      if (key && !isNaN(val)) {
        targetStock[key] = val;
      }
    });

    const nowIso = new Date().toISOString();
    targetStock._updatedAt = nowIso;
    if (sec === 'upper') {
      this.data.initialStockUpperUpdatedAt = nowIso;
    } else {
      this.data.initialStockUpdatedAt = nowIso;
    }

    this.saveState(false, true);
    if (typeof cloudSync !== 'undefined' && typeof cloudSync.pushToCloud === 'function') {
      cloudSync.pushToCloud(true);
    }
    this.closeEditOldStockModal();
    this.refreshAllViews();
    this.showToast(`✅ १ एप्रिल रोजी शिल्लक धान्य साठा (${sec === 'upper' ? 'इ. ६ ते ८' : 'इ. १ ते ५'}) यशस्वीरित्या जतन झाला!`, 'success');
  },

  // -------------------------------------------------------------------------
  // INTER-SECTION STOCK LOANS / TRANSFERS (१ ते ५ व ६ ते ८ उचल/उसनवारी)
  // -------------------------------------------------------------------------
  openStockTransferModal() {
    const sLevel = (this.data && this.data.settings && this.data.settings.schoolLevel) || 'both';
    if (sLevel !== 'both') {
      this.showToast('⚠️ ही शाळा संयुक्त (१ ते ८) नाही. उसनवारी/उचल नोंद फक्त १ ते ८ संयुक्त शाळेसाठी उपलब्ध आहे.', 'warning');
      return;
    }
    const modal = document.getElementById('stockTransferModal');
    const dateInput = document.getElementById('stockTransferDate');
    const reasonInput = document.getElementById('stockTransferReason');
    const dirSelect = document.getElementById('stockTransferDirection');
    const grid = document.getElementById('stockTransferInputsGrid');
    if (!modal || !grid) return;

    if (dateInput) dateInput.value = new Date().toISOString().substring(0, 10);
    if (reasonInput) reasonInput.value = '';
    if (dirSelect) dirSelect.value = 'upper_to_primary';
    this.onTransferDirectionChange();

    grid.innerHTML = '';
    Object.keys(this.data.ingredients).forEach(key => {
      const ing = this.data.ingredients[key];
      const div = document.createElement('div');
      div.className = 'form-group';
      div.innerHTML = `
        <label class="form-label font-sm" style="font-weight: 600;">${ing.name} (${ing.unit})</label>
        <input type="number" step="any" min="0" class="form-control stock-transfer-item-input" data-key="${key}" placeholder="0.00">
      `;
      grid.appendChild(div);
    });

    modal.style.display = 'flex';
  },

  closeStockTransferModal() {
    const modal = document.getElementById('stockTransferModal');
    if (modal) modal.style.display = 'none';
  },

  onTransferDirectionChange() {
    const dirSelect = document.getElementById('stockTransferDirection');
    const hint = document.getElementById('transferDirectionHint');
    if (!dirSelect || !hint) return;

    const val = dirSelect.value;
    if (val === 'upper_to_primary') {
      hint.textContent = '🎒 १ ते ५ साठ्यात जमा (+) होईल आणि 🎓 ६ ते ८ साठ्यातून वजा (-) होईल.';
      hint.style.background = '#e0f2fe';
      hint.style.color = '#0369a1';
      hint.style.borderColor = '#7dd3fc';
    } else if (val === 'primary_to_upper') {
      hint.textContent = '🎓 ६ ते ८ साठ्यात जमा (+) होईल आणि 🎒 १ ते ५ साठ्यातून वजा (-) होईल.';
      hint.style.background = '#ede9fe';
      hint.style.color = '#5b21b6';
      hint.style.borderColor = '#c4b5fd';
    } else if (val === 'repay_primary_to_upper') {
      hint.textContent = '🤝 १ ते ५ ने उसनवारी परत केली: १ ते ५ साठ्यातून वजा (-) होईल व ६ ते ८ साठ्यात परत जमा (+) होईल.';
      hint.style.background = '#f0fdf4';
      hint.style.color = '#166534';
      hint.style.borderColor = '#86efac';
    } else if (val === 'repay_upper_to_primary') {
      hint.textContent = '🤝 ६ ते ८ ने उसनवारी परत केली: ६ ते ८ साठ्यातून वजा (-) होईल व १ ते ५ साठ्यात परत जमा (+) होईल.';
      hint.style.background = '#f0fdf4';
      hint.style.color = '#166534';
      hint.style.borderColor = '#86efac';
    }
  },

  saveStockTransfer() {
    if (this.isViewOnlyMode()) {
      if (typeof this.closeStockTransferModal === 'function') this.closeStockTransferModal();
      this.showContactAdminModal();
      return;
    }
    const dateInput = document.getElementById('stockTransferDate');
    const dirSelect = document.getElementById('stockTransferDirection');
    const reasonInput = document.getElementById('stockTransferReason');
    if (!dateInput || !dateInput.value) {
      alert('कृपया दिनांक निवडा.');
      return;
    }

    const items = {};
    document.querySelectorAll('.stock-transfer-item-input').forEach(inp => {
      const key = inp.dataset.key;
      const val = parseFloat(inp.value) || 0;
      if (val > 0) items[key] = val;
    });

    if (Object.keys(items).length === 0) {
      alert('कृपया उचल/उसनवारीसाठी किमान एका धान्याचे प्रमाण भरा.');
      return;
    }

    const dir = dirSelect ? dirSelect.value : 'upper_to_primary';
    let fromSection = 'upper';
    let toSection = 'primary';
    let typeLabel = '६ ते ८ ➔ १ ते ५ उचल';

    if (dir === 'upper_to_primary') {
      fromSection = 'upper';
      toSection = 'primary';
      typeLabel = '🎒 ६ ते ८ ➔ १ ते ५ उचल';
    } else if (dir === 'primary_to_upper') {
      fromSection = 'primary';
      toSection = 'upper';
      typeLabel = '🎓 १ ते ५ ➔ ६ ते ८ उचल';
    } else if (dir === 'repay_primary_to_upper') {
      fromSection = 'primary';
      toSection = 'upper';
      typeLabel = '🤝 १ ते ५ ➔ ६ ते ८ परतफेड';
    } else if (dir === 'repay_upper_to_primary') {
      fromSection = 'upper';
      toSection = 'primary';
      typeLabel = '🤝 ६ ते ८ ➔ १ ते ५ परतफेड';
    }

    if (!this.data.stockTransfers) this.data.stockTransfers = [];

    const autoId = 'trf_' + dateInput.value.replace(/-/g, '') + '_' + Date.now();
    this.data.stockTransfers.push({
      id: autoId,
      date: dateInput.value,
      direction: dir,
      typeLabel: typeLabel,
      fromSection: fromSection,
      toSection: toSection,
      items: items,
      reason: reasonInput ? (reasonInput.value.trim() || 'उचल / उसनवारी नोंद') : 'उचल / उसनवारी नोंद',
      recordedBy: this.data.settings.headmaster || 'मुख्याध्यापक',
      createdAt: new Date().toISOString()
    });

    // If previously tombstoned, remove so new addition persists
    const itemsKeys = Object.keys(items).sort();
    const itemsSig = itemsKeys.map(k => `${k}:${items[k]}`).join('|');
    const relSigNew = `${dateInput.value}#${itemsSig}`;
    if (this.data.deletedStockTransferSigs) {
      this.data.deletedStockTransferSigs = this.data.deletedStockTransferSigs.filter(s =>
        s !== relSigNew && !s.startsWith(`${dateInput.value}#`)
      );
    }

    this.saveState(false, true);
    if (typeof cloudSync !== 'undefined' && typeof cloudSync.pushToCloud === 'function') {
      cloudSync.pushToCloud(true);
    }
    this.closeStockTransferModal();
    this.refreshAllViews();
    this.showToast('✅ धान्य उचल/उसनवारी यशस्वीरित्या नोंदवली गेली व दोन्ही साठ्यांमध्ये समायोजित झाली!', 'success');
  },

  async deleteStockTransfer(idOrIdx) {
    if (confirm('ही धान्य उचल / उसनवारी नोंद हटवायची आहे का? नोंद हटवल्यास दोन्ही वर्गांचा साठा पूर्ववत होईल.')) {
      if (!this.data.stockTransfers || this.data.stockTransfers.length === 0) return;

      const getTransferSig = (item) => {
        if (typeof cloudSync !== 'undefined' && typeof cloudSync.getTransferSignature === 'function') {
          return cloudSync.getTransferSignature(item);
        }
        if (!item) return '';
        const dDate = (item.date || '').trim();
        const dirSig = item.direction || `${item.fromSection || ''}_to_${item.toSection || ''}`;
        const dKeys = Object.keys(item.items || {}).filter(k => parseFloat(item.items[k]) > 0).sort();
        const dItems = dKeys.map(k => `${k}:${parseFloat(item.items[k])}`).join('|');
        return `${dDate}#${dirSig}#${dItems}`;
      };

      let index = -1;
      if (typeof idOrIdx === 'string' && isNaN(Number(idOrIdx))) {
        index = this.data.stockTransfers.findIndex(t => t.id === idOrIdx);
      } else {
        const numIdx = Number(idOrIdx);
        if (this.data.stockTransfers[numIdx]) {
          index = numIdx;
        } else {
          index = this.data.stockTransfers.findIndex(t => t.id === idOrIdx);
        }
      }

      if (index === -1 || !this.data.stockTransfers[index]) {
        console.warn('Stock transfer not found for deletion:', idOrIdx);
        return;
      }

      const delItem = this.data.stockTransfers[index];
      const delId = delItem.id || ('trf_' + (delItem.date || '').replace(/-/g, '') + '_' + index);
      const delDate = (delItem.date || '').trim();
      const dKeys = Object.keys(delItem.items || {}).filter(k => parseFloat(delItem.items[k]) > 0).sort();
      const itemsSig = dKeys.map(k => `${k}:${parseFloat(delItem.items[k])}`).join('|');
      const delSig = getTransferSig(delItem);
      const delRelSig = `${delDate}#${itemsSig}`;

      if (!this.data.deletedStockTransferIds) this.data.deletedStockTransferIds = [];
      if (!this.data.deletedStockTransferIds.includes(delId)) {
        this.data.deletedStockTransferIds.push(delId);
      }
      if (!this.data.deletedStockTransferSigs) this.data.deletedStockTransferSigs = [];
      [delSig, delRelSig].forEach(s => {
        if (s && !this.data.deletedStockTransferSigs.includes(s)) {
          this.data.deletedStockTransferSigs.push(s);
        }
      });

      this.data.stockTransfers.splice(index, 1);
      this.saveState(false, true);

      const activeU = this.getActiveUdise();
      if (typeof cloudSync !== 'undefined') {
        if (typeof cloudSync.deleteStockTransferFromCloud === 'function') {
          try {
            await cloudSync.deleteStockTransferFromCloud(activeU, delId, delSig, delRelSig);
          } catch (e) {
            console.warn('Cloud delete stock transfer error:', e);
          }
        }
        if (typeof cloudSync.pushToCloud === 'function') {
          try {
            await cloudSync.pushToCloud(true);
          } catch (e) {
            console.warn('Cloud push after transfer delete error:', e);
          }
        }
      }

      this.refreshAllViews();
      this.showToast('उचल/उसनवारी नोंद हटवण्यात आली व साठा पूर्ववत झाला.', 'warning');
    }
  },

  renderOldStockInSettings() {
    const grid = document.getElementById('oldStockSettingsGrid');
    if (!grid) return;
    grid.innerHTML = '';

    Object.keys(this.data.ingredients).forEach(key => {
      const ing = this.data.ingredients[key];
      const curVal = this.data.initialStock[key] !== undefined ? this.data.initialStock[key] : 0;
      const div = document.createElement('div');
      div.className = 'form-group';
      div.innerHTML = `
        <label class="form-label font-sm" style="font-weight: 600;">${ing.name} (${ing.unit})</label>
        <input type="number" step="any" class="form-control old-stock-settings-input" data-key="${key}" value="${curVal}" placeholder="0.00 (ऋण - नोंद शक्य)" oninput="app.onOldStockSettingChange('${key}')">
      `;
      grid.appendChild(div);
    });
  },

  saveOldStockFromSettings() {
    document.querySelectorAll('.old-stock-settings-input').forEach(inp => {
      const key = inp.dataset.key;
      const val = parseFloat(inp.value);
      if (key && !isNaN(val)) {
        this.data.initialStock[key] = val;
      }
    });

    const nowIso = new Date().toISOString();
    this.data.initialStock._updatedAt = nowIso;
    this.data.initialStockUpdatedAt = nowIso;

    this.saveState(false, true);
    if (typeof cloudSync !== 'undefined' && typeof cloudSync.pushToCloud === 'function') {
      cloudSync.pushToCloud(true);
    }
    this.refreshAllViews();
    this.showToast('✅ सेटिंग्जमधून १ एप्रिल रोजी शिल्लक साठा सर्व पानांवर यशस्वीरित्या जतन झाला!', 'success');
  },

  // =========================================================================
  // TAB 6: EXCEL IMPORT & EXPORT
  // =========================================================================

  exportExcelCurrentMonth() {
    const monthPicker = document.getElementById('monthlyExcelPicker') || document.getElementById('registerMonthSelect') || document.getElementById('formbMonthPicker');
    const yearMonth = monthPicker ? monthPicker.value : new Date().toISOString().substring(0, 7);
    excelEngine.exportOfficialExcel(yearMonth, this.data);
  },

  exportFormBExcel() {
    const picker = document.getElementById('formbMonthPicker');
    const yearMonth = (picker && picker.value) ? picker.value : (document.getElementById('monthlyExcelPicker')?.value || new Date().toISOString().substring(0, 7));
    excelEngine.generateFormBExcel(yearMonth, this.data);
  },

  handleExcelFileUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const progressBox = document.getElementById('importProgressBox');
    if (progressBox) progressBox.style.display = 'block';

    excelEngine.importExcelFile(file, (err, res) => {
      if (progressBox) progressBox.style.display = 'none';

      if (err) {
        alert('Excel फाईल वाचताना त्रुटी आली: ' + err.message);
        return;
      }

      // Merge imported records
      Object.assign(this.data.records, res.records);
      this.saveState(false, true);

      this.showToast(`🎉 Sheet '${res.sheetName}' मधून ${res.importedCount} दैनंदिन नोंदी यशस्वीरित्या आयात झाल्या!`, 'success');
      
      // Update month pickers to imported month
      const regMonth = document.getElementById('registerMonthSelect');
      if (regMonth) regMonth.value = res.yearMonth;
      const exMonth = document.getElementById('monthlyExcelPicker');
      if (exMonth) exMonth.value = res.yearMonth;

      this.renderCurrentTab();
    });
  },

  exportJsonBackup() {
    const cleanUdise = (this.data && this.data.settings && this.data.settings.udise) || this.getActiveUdise() || '27240304501';
    const today = new Date().toISOString().substring(0, 10);

    // Auto-save current screen inputs quietly to guarantee 100% data fidelity
    if (typeof this.autoSaveSchoolSettings === 'function') {
      this.autoSaveSchoolSettings();
    }

    // Self-healing: if settings or schoolName is missing or empty, restore from registered schools
    if (!this.data.settings) this.data.settings = {};
    if (!this.data.settings.schoolName || this.data.settings.schoolName.trim() === '' || this.data.settings.schoolName.includes('(UDISE:')) {
      const regList = (typeof this.getRegisteredSchools === 'function') ? this.getRegisteredSchools() : [];
      const found = regList.find(s => s.udise === cleanUdise);
      if (found && found.schoolName && !found.schoolName.includes('(UDISE:')) {
        this.data.settings.schoolName = found.schoolName;
        if (found.centre && !this.data.settings.centre) this.data.settings.centre = found.centre;
        if (found.taluka && !this.data.settings.taluka) this.data.settings.taluka = found.taluka;
        if (found.district && !this.data.settings.district) this.data.settings.district = found.district;
      }
    }

    // Deep copy ingredients with synchronized defaultRate, ratePrimary, rateUpper
    const exportedIngredients = {};
    const srcIngs = this.data.ingredients || {};
    Object.keys(srcIngs).forEach(k => {
      const ing = Object.assign({}, srcIngs[k]);
      const defR = (ing.defaultRate !== undefined) ? ing.defaultRate : (ing.ratePrimary !== undefined ? ing.ratePrimary : 0.02);
      ing.defaultRate = defR;
      if (ing.ratePrimary === undefined) ing.ratePrimary = defR;
      if (ing.rateUpper === undefined) ing.rateUpper = +(defR * 1.5).toFixed(5);
      exportedIngredients[k] = ing;
    });

    const exportedMenus = Array.isArray(this.data.menus) ? JSON.parse(JSON.stringify(this.data.menus)) : [];

    const authData = (typeof this.getSchoolAuth === 'function') ? this.getSchoolAuth(cleanUdise) : null;
    const licenseData = (typeof this.getSchoolLicense === 'function') ? this.getSchoolLicense(cleanUdise) : null;

    const backupPayload = {
      backupVersion: "2.1",
      backupType: "MDM_SCHOOL_FULL_BACKUP",
      exportedAt: new Date().toISOString(),
      exportDate: today,
      schoolUdise: cleanUdise,
      schoolName: (this.data && this.data.settings && this.data.settings.schoolName) || '',
      settings: Object.assign({}, this.data.settings || {}),
      initialStock: Object.assign({}, this.data.initialStock || {}),
      initialStockUpper: Object.assign({}, this.data.initialStockUpper || {}),
      menus: exportedMenus,
      ingredients: exportedIngredients,
      stockReceipts: this.data.stockReceipts || [],
      stockReceiptsUpper: this.data.stockReceiptsUpper || [],
      damagedStock: this.data.damagedStock || [],
      damagedStockUpper: this.data.damagedStockUpper || [],
      stockTransfers: this.data.stockTransfers || [],
      records: this.data.records || {},
      recordsUpper: this.data.recordsUpper || {},
      tasteRecords: this.data.tasteRecords || {},
      tasteRecordsUpper: this.data.tasteRecordsUpper || {},
      formBRemarks: this.data.formBRemarks || {},
      formBActivityDates: this.data.formBActivityDates || {},
      customDemands: this.data.customDemands || {},
      customDemandsUpper: this.data.customDemandsUpper || {},
      auth: authData || undefined,
      license: licenseData || undefined
    };

    const jsonStr = JSON.stringify(backupPayload, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${cleanUdise}_${today}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    this.showToast(`डेटा बॅकअप फाईल सेव्ह झाली: ${cleanUdise}_${today}.json`, 'success');
  },

  exportSchoolJsonBackup() {
    return this.exportJsonBackup();
  },

  /**
   * Intelligently extract 11-digit school UDISE from imported JSON or file metadata
   */
  extractUdiseFromBackup(parsed, file = null) {
    if (!parsed || typeof parsed !== 'object') return '';
    const dataObj = parsed.appData || parsed;
    const sett = dataObj.settings || parsed.settings || {};

    const candidates = [
      parsed.schoolUdise,
      parsed.schoolCode,
      parsed.udise,
      sett.udise,
      sett.uDise,
      dataObj.schoolUdise,
      dataObj.schoolCode,
      dataObj.udise
    ];

    for (const c of candidates) {
      if (c && /^\d{11}$/.test(String(c).trim())) {
        return String(c).trim();
      }
    }

    // Check if schoolName contains 11-digit UDISE, e.g. "शाळा (UDISE: 27211210902)" or "(27211210902)"
    const sName = sett.schoolName || parsed.schoolName || '';
    if (sName) {
      const matchName = sName.match(/(?:^|[^0-9])(\d{11})(?:[^0-9]|$)/);
      if (matchName && /^\d{11}$/.test(matchName[1])) {
        return matchName[1];
      }
    }

    // Check filename (e.g. 27211210902_2026-10-03.json or mdm_27211210902.json)
    if (file && file.name) {
      const matchFile = file.name.trim().match(/(?:^|[^0-9])(\d{11})(?:[^0-9]|$)/);
      if (matchFile && /^\d{11}$/.test(matchFile[1])) {
        return matchFile[1];
      }
    }

    return '';
  },

  handleJsonRestore(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        if (!parsed) {
          alert('अवैध बॅकअप फाईल फॉरमॅट.');
          return;
        }

        const isAdminMode = (sessionStorage.getItem('MDM_ADMIN_LOGGED_IN') === 'true') || (this.isAdminLoggedIn === true);

        // Case A: All Schools Combined Backup
        if (parsed.backupType === 'ALL_SCHOOLS_COMBINED' && Array.isArray(parsed.schools)) {
          let count = 0;
          for (const sch of parsed.schools) {
            const u = sch.udise;
            const sData = sch.appData || sch;
            if (u && sData) {
              if (this.isSchoolTombstoned(u)) {
                this.clearTombstone(u);
              }
              const storageKey = this.getSchoolStorageKey(u);
              const backupKey = this.getSchoolBackupKey(u);
              localStorage.setItem(storageKey, JSON.stringify(sData));
              localStorage.setItem(backupKey, JSON.stringify(sData));
              localStorage.setItem('MDM_SAFE_BACKUP_' + u, JSON.stringify(sData));

              if (sch.auth) {
                const existingAuth = this.getSchoolAuth(u) || {};
                localStorage.setItem(`MDM_SCHOOL_AUTH_${u}`, JSON.stringify(Object.assign({}, existingAuth, sch.auth)));
              }
              if (sch.license) {
                localStorage.setItem(`MDM_SCHOOL_LICENSE_${u}`, JSON.stringify(sch.license));
              }

              const schSettings = sData.settings || {};
              this.registerSchool({
                udise: u,
                schoolName: sch.schoolName || schSettings.schoolName || '',
                centre: sch.centre || schSettings.centre || '',
                taluka: sch.taluka || schSettings.taluka || '',
                district: sch.district || schSettings.district || '',
                pat: sch.pat || schSettings.pat || 9,
                patPrimary: sch.patPrimary || schSettings.patPrimary || 9,
                patUpper: sch.patUpper || schSettings.patUpper || 15,
                schoolLevel: sch.schoolLevel || schSettings.schoolLevel || 'both'
              });

              if (typeof cloudSync !== 'undefined' && cloudSync.getEffectiveFirebaseUrl()) {
                await cloudSync.pushToCloud(true, u);
                await cloudSync.pushSchoolToRegistry(u, schSettings);
              }
              count++;
            }
          }

          if (isAdminMode) {
            this.showToast(`✅ एकत्रित बॅकअपमधून सर्व ${count} शाळांचा संपूर्ण डेटा यशस्वीरित्या रिस्टोअर व क्लाऊडवर सिंक झाला!`, 'success');
            if (typeof this.renderAdminSchoolsList === 'function') {
              await this.renderAdminSchoolsList(true);
            }
            if (typeof this.populateAdminBackupSchoolSelect === 'function') {
              await this.populateAdminBackupSchoolSelect();
            }
          } else {
            const curU = this.getActiveUdise();
            this.loadState(curU);
            this.showToast(`✅ एकत्रित बॅकअपमधून सर्व ${count} शाळांचा संपूर्ण डेटा यशस्वीरित्या रिस्टोअर झाला!`, 'success');
            this.refreshAllViews();
          }
          return;
        }

        // Case B: Single School Backup
        const dataToRestore = parsed.appData || parsed;
        const targetSettings = dataToRestore.settings || {};
        let targetUdise = this.extractUdiseFromBackup(parsed, file);

        if (!targetUdise || targetUdise.length !== 11) {
          const userPrompt = prompt('⚠️ बॅकअप फाईलमध्ये UDISE कोड थेट आढळला नाही.\nकृपया या शाळेचा ११ अंकी अचूक UDISE कोड प्रविष्ट करा:', this.getActiveUdise());
          if (userPrompt && /^\d{11}$/.test(userPrompt.trim())) {
            targetUdise = userPrompt.trim();
          }
        }

        if (!targetUdise || targetUdise.length !== 11) {
          alert('❌ अवैध बॅकअप: वैध ११ अंकी UDISE कोड मिळाला नाही. रिस्टोअर रद्द करण्यात आले.');
          return;
        }

        // If school was tombstoned, clear tombstone so user's explicit restore resurrects it properly
        if (this.isSchoolTombstoned(targetUdise)) {
          this.clearTombstone(targetUdise);
        }

        // Build clean school data object without leaking from previous active school
        const cleanBase = this.createDefaultSchoolData(targetUdise, targetSettings.schoolName || parsed.schoolName || '');
        const cleanTargetSettings = {};
        for (const [k, v] of Object.entries(targetSettings)) {
          if (v !== undefined && v !== null && v !== '') {
            cleanTargetSettings[k] = v;
          }
        }
        const restoredSettings = Object.assign({}, cleanBase.settings, cleanTargetSettings);
        restoredSettings.udise = targetUdise;

        // If schoolName was placeholder like "शाळा (UDISE: ...)", see if real registered name exists
        if (!restoredSettings.schoolName || restoredSettings.schoolName.trim() === '' || restoredSettings.schoolName.includes('(UDISE:')) {
          const regList = this.getRegisteredSchools();
          const existingSch = regList.find(s => s.udise === targetUdise);
          if (existingSch && existingSch.schoolName && !existingSch.schoolName.includes('(')) {
            restoredSettings.schoolName = existingSch.schoolName;
            if (existingSch.centre && !restoredSettings.centre) restoredSettings.centre = existingSch.centre;
            if (existingSch.taluka && !restoredSettings.taluka) restoredSettings.taluka = existingSch.taluka;
            if (existingSch.district && !restoredSettings.district) restoredSettings.district = existingSch.district;
          }
        }

        // Restored ingredients with dual rates synchronization
        const restoredIngredients = Object.assign({}, cleanBase.ingredients);
        if (dataToRestore.ingredients && typeof dataToRestore.ingredients === 'object') {
          Object.keys(dataToRestore.ingredients).forEach(k => {
            const inc = dataToRestore.ingredients[k];
            const base = restoredIngredients[k] || {};
            restoredIngredients[k] = Object.assign({}, base, inc);
            const cur = restoredIngredients[k];
            const defR = (cur.defaultRate !== undefined) ? cur.defaultRate : (cur.ratePrimary !== undefined ? cur.ratePrimary : 0.02);
            cur.defaultRate = defR;
            if (cur.ratePrimary === undefined) cur.ratePrimary = defR;
            if (cur.rateUpper === undefined) cur.rateUpper = +(defR * 1.5).toFixed(5);
          });
        }

        const restoredMenus = (dataToRestore.menus && Array.isArray(dataToRestore.menus) && dataToRestore.menus.length > 0)
          ? JSON.parse(JSON.stringify(dataToRestore.menus))
          : cleanBase.menus;

        const restoredData = {
          settings: restoredSettings,
          initialStock: dataToRestore.initialStock ? Object.assign({}, dataToRestore.initialStock) : cleanBase.initialStock,
          initialStockUpper: dataToRestore.initialStockUpper ? Object.assign({}, dataToRestore.initialStockUpper) : {},
          menus: restoredMenus,
          ingredients: restoredIngredients,
          stockReceipts: dataToRestore.stockReceipts || [],
          stockReceiptsUpper: dataToRestore.stockReceiptsUpper || [],
          damagedStock: dataToRestore.damagedStock || [],
          damagedStockUpper: dataToRestore.damagedStockUpper || [],
          stockTransfers: dataToRestore.stockTransfers || [],
          records: dataToRestore.records || {},
          recordsUpper: dataToRestore.recordsUpper || {},
          tasteRecords: dataToRestore.tasteRecords || {},
          tasteRecordsUpper: dataToRestore.tasteRecordsUpper || {},
          formBRemarks: dataToRestore.formBRemarks || {},
          formBActivityDates: dataToRestore.formBActivityDates || {},
          customDemands: dataToRestore.customDemands || {},
          customDemandsUpper: dataToRestore.customDemandsUpper || {},
          initialSampleLoaded: true,
          savedAt: new Date().toISOString()
        };

        // Also restore auth & license if present
        if (parsed.auth) {
          const existingAuth = (typeof this.getSchoolAuth === 'function') ? (this.getSchoolAuth(targetUdise) || {}) : {};
          localStorage.setItem(`MDM_SCHOOL_AUTH_${targetUdise}`, JSON.stringify(Object.assign({}, existingAuth, parsed.auth)));
        }
        if (parsed.license) {
          localStorage.setItem(`MDM_SCHOOL_LICENSE_${targetUdise}`, JSON.stringify(parsed.license));
        }

        // 1. Save state locally for targetUdise
        const storageKey = this.getSchoolStorageKey(targetUdise);
        const backupKey = this.getSchoolBackupKey(targetUdise);
        localStorage.setItem(storageKey, JSON.stringify(restoredData));
        localStorage.setItem(backupKey, JSON.stringify(restoredData));
        localStorage.setItem('MDM_SAFE_BACKUP_' + targetUdise, JSON.stringify(restoredData));

        // 2. Register school in local registry
        this.registerSchool({
          udise: targetUdise,
          schoolName: restoredSettings.schoolName || `शाळा (${targetUdise})`,
          centre: restoredSettings.centre || 'खांडस',
          taluka: restoredSettings.taluka || 'कर्जत',
          district: restoredSettings.district || 'रायगड',
          pat: restoredSettings.pat || 9,
          patPrimary: restoredSettings.patPrimary || 9,
          patUpper: restoredSettings.patUpper || 15,
          schoolLevel: restoredSettings.schoolLevel || 'both'
        });

        // 3. Update active school in memory if not in admin mode OR if targetUdise was already active
        if (!isAdminMode || this.getActiveUdise() === targetUdise) {
          localStorage.setItem(this.ACTIVE_UDISE_STORAGE_KEY, targetUdise);
          this.data = restoredData;
        }

        // 4. Guaranteed Immediate Push to Google Firebase Realtime Database & Central Registry
        if (typeof cloudSync !== 'undefined' && cloudSync.getEffectiveFirebaseUrl()) {
          await cloudSync.pushToCloud(true, targetUdise);
          await cloudSync.pushSchoolToRegistry(targetUdise, restoredSettings);
        }

        this.showToast(`✅ शाळा "${restoredSettings.schoolName}" (UDISE: ${targetUdise}) ची सर्व माहिती (नोंदी, १ एप्रिल शिल्लक साठा, मेन्यू) यशस्वीरित्या रिस्टोअर व क्लाऊडवर सेव्ह झाली!`, 'success');

        // 5. Update UI views safely without duplicate event listener bindings
        if (isAdminMode) {
          if (typeof this.renderAdminSchoolsList === 'function') {
            await this.renderAdminSchoolsList(true);
          }
          if (typeof this.populateAdminBackupSchoolSelect === 'function') {
            await this.populateAdminBackupSchoolSelect();
          }
        } else {
          this.saveState(false, true);
          this.applyGlobalConfig();
          this.setupDatePickers();
          this.populateMenuDropdown();
          try {
            if (typeof this.populateSchoolSelector === 'function') {
              this.populateSchoolSelector();
            } else if (typeof this.renderRegisteredSchoolsList === 'function') {
              this.renderRegisteredSchoolsList();
            }
          } catch (selErr) {
            console.warn("populateSchoolSelector warning:", selErr);
          }
          this.updateHeaderMeta();
          this.renderSettingsView();
          this.renderStockView();
          this.onDateChanged();
          this.refreshAllViews();
          this.renderCurrentTab();
        }
      } catch (err) {
        alert('JSON फाईल वाचताना त्रुटी: ' + err.message);
      }
    };
    reader.readAsText(file);
    if (event.target) event.target.value = '';
  },

  /**
   * Clear all daily records and receipts to start fresh from 0 data
   * (Keeps school settings intact)
   */
  clearAllDataAndStartZero() {
    const isConfirmed = confirm(
      "⚠️ खात्री करा (Clear All Records to Zero Data):\n\nतुम्हाला सर्व जुन्या दैनिक नोंदी आणि पावत्या क्लिअर करून 'शून्य (0) डेटा' पासून नव्याने सुरुवात करायची आहे का?\n\n(शाळेचे नाव व सेटिंग्ज सुरक्षित राहतील, फक्त दैनंदिन नोंदी 0 होतील.)"
    );
    if (!isConfirmed) return;

    const pwd = prompt("🔐 सुरक्षितता पडताळणी: डेटा क्लिअर करण्यासाठी पासवर्ड टाका (Enter Password):");
    if (pwd !== "Ican@123") {
      alert("❌ चुकीचा पासवर्ड! डेटा क्लिअर करणे रद्द करण्यात आले आहे.");
      return;
    }

    this.data.records = {};
    this.data.stockReceipts = [];
    this.data.initialSampleLoaded = true;

    this.saveState();
    this.refreshAllViews();
    this.switchTab('daily');
    this.showToast('✨ सर्व जुना डेटा क्लिअर झाला! आता तुम्ही 0 नोंदीपासून नव्याने सुरुवात करू शकता.', 'success');
  },

  /**
   * Full Factory Reset (All data, opening stock, settings reset to blank)
   */
  /**
   * Factory Reset: Clears records and stock to 0, but ALWAYS PRESERVES saved school & officer details
   */
  confirmFactoryReset() {
    const isConfirmed = confirm(
      "🚨 फॅक्टरी रीसेट (Reset Records & Stock to Zero):\n\nतुम्ही सर्व दैनिक नोंदी आणि साठा 0 (Zero) करून नव्याने सुरुवात करू इच्छिता का?\n\n(टीप: शाळेचे नाव व अधिकाऱ्यांचे सेव्ह केलेले सर्व तपशील 100% सुरक्षित राहतील, ते रीसेट होणार नाहीत.)"
    );
    if (!isConfirmed) return;

    const pwd = prompt("🔐 सुरक्षितता पडताळणी: फॅक्टरी रीसेट करण्यासाठी पासवर्ड टाका (Enter Password):");
    if (pwd !== "Ican@123") {
      alert("❌ चुकीचा पासवर्ड! फॅक्टरी रीसेट रद्द करण्यात आले आहे.");
      return;
    }

    // Strictly preserve saved school settings, officers details, and ingredient rules
    const preservedSettings = Object.assign({}, this.data.settings);
    const preservedIngredients = Object.assign({}, this.data.ingredients);
    const preservedMenus = Array.isArray(this.data.menus) ? JSON.parse(JSON.stringify(this.data.menus)) : this.data.menus;

    this.data.records = {};
    this.data.stockReceipts = [];
    this.data.initialSampleLoaded = true;
    Object.keys(this.data.initialStock).forEach(k => {
      this.data.initialStock[k] = 0.0;
    });

    this.data.settings = preservedSettings;
    this.data.ingredients = preservedIngredients;
    this.data.menus = preservedMenus;

    this.saveState();
    this.refreshAllViews();
    this.switchTab('daily');
    this.showToast('✨ दैनिक नोंदी व साठा 0 झाला. शाळेचे नाव व तपशील सुरक्षित ठेवण्यात आले आहेत!', 'success');
  },

  confirmResetAllData() {
    this.clearAllDataAndStartZero();
  },

  // =========================================================================
  // TAB: MONTHLY BULK ENTRY (मासिक जलद नोंद - संपूर्ण महिना बॅक डेटा)
  // =========================================================================

  onBulkMonthChange() {
    const inp = document.getElementById('bulkMonthInput');
    if (inp && inp.value) {
      this.renderBulkEntryView(inp.value);
    }
  },

  loadBulkMonthData() {
    const inp = document.getElementById('bulkMonthInput');
    const m = (inp && inp.value) ? inp.value : this.getCurrentMonthString();
    this.renderBulkEntryView(m);
  },

  renderBulkEntryView(monthStr = null) {
    let targetMonth = monthStr;
    const monthInput = document.getElementById('bulkMonthInput');
    if (!targetMonth) {
      targetMonth = (monthInput && monthInput.value) ? monthInput.value : this.getCurrentMonthString();
    }
    if (monthInput && monthInput.value !== targetMonth) {
      monthInput.value = targetMonth;
    }

    const [yrStr, moStr] = targetMonth.split('-');
    const year = parseInt(yrStr, 10);
    const month = parseInt(moStr, 10); // 1 to 12
    const totalDays = new Date(year, month, 0).getDate();

    const monthNames = [
      '', 'जानेवारी', 'फेब्रुवारी', 'मार्च', 'एप्रिल', 'मे', 'जून',
      'जुलै', 'ऑगस्ट', 'सप्टेंबर', 'ऑक्टोबर', 'नोव्हेंबर', 'डिसेंबर'
    ];
    const monthTitle = `${monthNames[month]} ${year}`;

    const labelEl = document.getElementById('bulkSelectedMonthLabel');
    if (labelEl) labelEl.textContent = monthTitle;
    const cardTitle = document.getElementById('bulkGridCardTitle');
    if (cardTitle) cardTitle.textContent = `📋 ${monthTitle} - दैनिक उपस्थिती व मेनू तक्ता`;

    // School level & Pat
    const sLevel = (this.data && this.data.settings && this.data.settings.schoolLevel) || 'both';
    const isDual = (sLevel === 'both');
    const isUpperOnly = (sLevel === 'upper');
    const patP = this.getActivePat('primary');
    const patU = this.getActivePat('upper');
    const patTotal = isDual ? (patP + patU) : (isUpperOnly ? patU : patP);

    const patPEl = document.getElementById('bulkPatPrimaryVal');
    const patUEl = document.getElementById('bulkPatUpperVal');
    const patTotEl = document.getElementById('bulkPatTotalVal');
    if (patPEl) patPEl.textContent = patP;
    if (patUEl) patUEl.textContent = patU;
    if (patTotEl) patTotEl.textContent = patTotal;

    const thPPat = document.getElementById('bulkThPrimaryPat');
    const thUPat = document.getElementById('bulkThUpperPat');
    if (thPPat) thPPat.textContent = `पट: ${patP}`;
    if (thUPat) thUPat.textContent = `पट: ${patU}`;

    // Show/hide upper columns based on dual
    document.querySelectorAll('#bulkUpperPatBadge, #bulkThUpper, .bulk-col-upper').forEach(el => {
      el.style.display = isDual ? '' : 'none';
    });

    const tbody = document.getElementById('bulkEntryTableBody');
    if (!tbody) return;

    const pRecords = (this.data && this.data.records) || {};
    const uRecords = (this.data && this.data.recordsUpper) || {};
    const menuOptions = (this.data && this.data.menus) || [];

    let rowsHtml = '';

    for (let d = 1; d <= totalDays; d++) {
      const dStr = String(d).padStart(2, '0');
      const dateStr = `${targetMonth}-${dStr}`;
      const dObj = new Date(dateStr + "T12:00:00");
      const dayOfWeek = dObj.getDay(); // 0 = Sun, 1 = Mon ... 6 = Sat
      const isSunday = (dayOfWeek === 0);
      const dayName = this.getDayNameMarathi(dateStr);
      const shortDay = dayName.slice(0, 3);

      const existingP = pRecords[dateStr];
      const existingU = uRecords[dateStr];

      let isHoliday = isSunday;
      let isCooked = !isSunday;
      let primaryAtt = isSunday ? 0 : patP; // 100% full pat by default (editable!)
      let upperAtt = isSunday ? 0 : patU;   // 100% full pat by default (editable!)
      let selectedMenu = this.getDefaultMenuForDay(dateStr);
      let remarks = isSunday ? 'रविवार' : '';

      if (existingP) {
        isHoliday = !!existingP.isHoliday;
        isCooked = !isHoliday && (existingP.children > 0);
        primaryAtt = existingP.children;
        if (existingP.menuName) selectedMenu = existingP.menuName;
        remarks = existingP.remarks || (isHoliday ? (isSunday ? 'रविवार' : 'सुट्टी') : '');
      }

      if (existingU) {
        upperAtt = existingU.children;
      }

      const rowClass = isSunday ? 'bulk-row-sunday' : (isHoliday ? 'bulk-row-holiday' : '');

      // Menu dropdown options HTML
      const menuOptsHtml = menuOptions.map(m => {
        const isSel = (m.name === selectedMenu || m.name.replace(/\s*\(.*?\)/, '').trim() === (selectedMenu || '').replace(/\s*\(.*?\)/, '').trim());
        return `<option value="${m.name}" ${isSel ? 'selected' : ''}>${m.name}</option>`;
      }).join('');

      // Live calculate initial row values
      const calcP = this.calculateDay(dateStr, isHoliday ? 0 : primaryAtt, selectedMenu, isHoliday ? 0 : primaryAtt, null, 'primary');
      const calcU = isDual ? this.calculateDay(dateStr, isHoliday ? 0 : upperAtt, selectedMenu, isHoliday ? 0 : upperAtt, null, 'upper') : null;

      const rowRice = +( (calcP.quantities?.rice || 0) + (calcU ? (calcU.quantities?.rice || 0) : 0) ).toFixed(3);
      const rowFuel = +( (calcP.fuelCost || 0) + (calcU ? (calcU.fuelCost || 0) : 0) ).toFixed(2);

      rowsHtml += `
        <tr id="bulkRow_${d}" class="${rowClass}" data-date="${dateStr}" data-day="${d}" data-sunday="${isSunday ? '1' : '0'}">
          <td class="text-center font-bold" style="padding: 6px;">
            <strong style="font-size: 0.92rem; color: #1e3a8a;">${d}</strong>
          </td>
          <td class="text-center" style="padding: 6px;">
            <span class="bulk-day-badge">${shortDay}</span>
          </td>
          <td class="text-center" style="padding: 4px;">
            <input type="checkbox" class="form-check-input bulk-cb-holiday" id="bulkHol_${d}" ${isHoliday ? 'checked' : ''} onchange="app.onBulkRowChanged(${d})">
          </td>
          <td class="text-center" style="padding: 4px;">
            <input type="checkbox" class="form-check-input bulk-cb-cooked" id="bulkCooked_${d}" ${isCooked ? 'checked' : ''} onchange="app.onBulkRowChanged(${d})">
          </td>
          <td style="padding: 4px;">
            <select class="form-select form-select-sm bulk-menu-select" id="bulkMenu_${d}" ${isHoliday ? 'disabled' : ''} onchange="app.onBulkRowChanged(${d})">
              <option value="-- मेनू निवडा --">-- मेनू निवडा --</option>
              ${menuOptsHtml}
            </select>
          </td>
          <td class="text-center" style="padding: 4px;">
            <input type="number" class="bulk-att-input bulk-inp-primary" id="bulkAttP_${d}" min="0" max="${patP}" value="${isHoliday ? 0 : primaryAtt}" ${isHoliday ? 'disabled' : ''} oninput="app.onBulkRowChanged(${d})">
          </td>
          <td class="text-center bulk-col-upper" style="padding: 4px; display: ${isDual ? '' : 'none'};">
            <input type="number" class="bulk-att-input bulk-inp-upper" id="bulkAttU_${d}" min="0" max="${patU}" value="${isHoliday ? 0 : upperAtt}" ${isHoliday ? 'disabled' : ''} oninput="app.onBulkRowChanged(${d})">
          </td>
          <td class="text-center" style="padding: 4px;">
            <span class="bulk-calc-badge-rice" id="bulkRice_${d}">${rowRice.toFixed(3)}</span>
          </td>
          <td class="text-center" style="padding: 4px;">
            <span class="bulk-calc-badge-fuel" id="bulkFuel_${d}">₹${rowFuel.toFixed(2)}</span>
          </td>
          <td style="padding: 4px;">
            <input type="text" class="form-control form-control-sm bulk-inp-remark" id="bulkRem_${d}" value="${remarks}" placeholder="शेरा / सुट्टी...">
          </td>
        </tr>
      `;
    }

    tbody.innerHTML = rowsHtml;
    this.updateBulkMonthStats();
  },

  onBulkRowChanged(dayNum) {
    const row = document.getElementById(`bulkRow_${dayNum}`);
    if (!row) return;

    const dateStr = row.dataset.date;
    const isSunday = row.dataset.sunday === '1';
    const holCb = document.getElementById(`bulkHol_${dayNum}`);
    const cookCb = document.getElementById(`bulkCooked_${dayNum}`);
    const menuSel = document.getElementById(`bulkMenu_${dayNum}`);
    const attPInp = document.getElementById(`bulkAttP_${dayNum}`);
    const attUInp = document.getElementById(`bulkAttU_${dayNum}`);
    const remInp = document.getElementById(`bulkRem_${dayNum}`);
    const riceBadge = document.getElementById(`bulkRice_${dayNum}`);
    const fuelBadge = document.getElementById(`bulkFuel_${dayNum}`);

    const isHoliday = holCb ? holCb.checked : false;

    if (isHoliday) {
      if (cookCb) cookCb.checked = false;
      if (menuSel) menuSel.disabled = true;
      if (attPInp) { attPInp.value = 0; attPInp.disabled = true; }
      if (attUInp) { attUInp.value = 0; attUInp.disabled = true; }
      if (remInp && (!remInp.value.trim() || remInp.value === '')) {
        remInp.value = isSunday ? 'रविवार' : 'सुट्टी';
      }
      row.className = isSunday ? 'bulk-row-sunday' : 'bulk-row-holiday';
    } else {
      if (cookCb && !cookCb.checked) cookCb.checked = true;
      if (menuSel) menuSel.disabled = false;
      if (attPInp) {
        attPInp.disabled = false;
        if (parseInt(attPInp.value, 10) === 0) attPInp.value = this.getActivePat('primary');
      }
      if (attUInp) {
        attUInp.disabled = false;
        if (parseInt(attUInp.value, 10) === 0) attUInp.value = this.getActivePat('upper');
      }
      if (remInp && (remInp.value === 'रविवार' || remInp.value === 'सुट्टी')) {
        remInp.value = '';
      }
      row.className = '';
    }

    // Recalculate row math
    const sLevel = (this.data && this.data.settings && this.data.settings.schoolLevel) || 'both';
    const isDual = (sLevel === 'both');
    const pVal = (!isHoliday && attPInp) ? Math.max(0, parseInt(attPInp.value, 10) || 0) : 0;
    const uVal = (!isHoliday && attUInp) ? Math.max(0, parseInt(attUInp.value, 10) || 0) : 0;
    const menuVal = (menuSel && menuSel.value !== '-- मेनू निवडा --') ? menuSel.value : this.getDefaultMenuForDay(dateStr);

    const calcP = this.calculateDay(dateStr, pVal, menuVal, pVal, null, 'primary');
    const calcU = isDual ? this.calculateDay(dateStr, uVal, menuVal, uVal, null, 'upper') : null;

    const rowRice = +( (calcP.quantities?.rice || 0) + (calcU ? (calcU.quantities?.rice || 0) : 0) ).toFixed(3);
    const rowFuel = +( (calcP.fuelCost || 0) + (calcU ? (calcU.fuelCost || 0) : 0) ).toFixed(2);

    if (riceBadge) riceBadge.textContent = rowRice.toFixed(3);
    if (fuelBadge) fuelBadge.textContent = `₹${rowFuel.toFixed(2)}`;

    this.updateBulkMonthStats();
  },

  updateBulkMonthStats() {
    const rows = document.querySelectorAll('#bulkEntryTableBody tr');
    let totalDays = rows.length;
    let workingDays = 0;
    let holidays = 0;
    let totalPlates = 0;
    let totalRice = 0;
    let totalFuel = 0;

    const sLevel = (this.data && this.data.settings && this.data.settings.schoolLevel) || 'both';
    const isDual = (sLevel === 'both');

    rows.forEach(tr => {
      const d = tr.dataset.day;
      const holCb = document.getElementById(`bulkHol_${d}`);
      const isHol = holCb ? holCb.checked : false;

      if (isHol) {
        holidays++;
      } else {
        workingDays++;
        const pInp = document.getElementById(`bulkAttP_${d}`);
        const uInp = document.getElementById(`bulkAttU_${d}`);
        const pAtt = pInp ? (parseInt(pInp.value, 10) || 0) : 0;
        const uAtt = (isDual && uInp) ? (parseInt(uInp.value, 10) || 0) : 0;
        totalPlates += (pAtt + uAtt);

        const rBadge = document.getElementById(`bulkRice_${d}`);
        const fBadge = document.getElementById(`bulkFuel_${d}`);
        if (rBadge) totalRice += (parseFloat(rBadge.textContent) || 0);
        if (fBadge) totalFuel += (parseFloat(fBadge.textContent.replace('₹', '')) || 0);
      }
    });

    const elTotalDays = document.getElementById('bulkStatTotalDays');
    const elWorkingDays = document.getElementById('bulkStatWorkingDays');
    const elHolidays = document.getElementById('bulkStatHolidays');
    const elTotalPlates = document.getElementById('bulkStatTotalPlates');
    const elTotalRice = document.getElementById('bulkStatTotalRice');
    const elTotalFuel = document.getElementById('bulkStatTotalFuel');

    if (elTotalDays) elTotalDays.textContent = totalDays;
    if (elWorkingDays) elWorkingDays.textContent = workingDays;
    if (elHolidays) elHolidays.textContent = holidays;
    if (elTotalPlates) elTotalPlates.textContent = totalPlates;
    if (elTotalRice) elTotalRice.textContent = `${totalRice.toFixed(3)} kg`;
    if (elTotalFuel) elTotalFuel.textContent = `₹${totalFuel.toFixed(2)}`;
  },

  bulkFill100Percent() {
    const patP = this.getActivePat('primary');
    const patU = this.getActivePat('upper');
    const rows = document.querySelectorAll('#bulkEntryTableBody tr');
    let count = 0;

    rows.forEach(tr => {
      const d = tr.dataset.day;
      const holCb = document.getElementById(`bulkHol_${d}`);
      if (holCb && !holCb.checked) {
        const attP = document.getElementById(`bulkAttP_${d}`);
        const attU = document.getElementById(`bulkAttU_${d}`);
        if (attP) attP.value = patP;
        if (attU) attU.value = patU;
        this.onBulkRowChanged(d);
        count++;
      }
    });

    this.showToast(`✅ सर्व ${count} कामकाजाच्या दिवसांसाठी १००% पट (${patP} विद्यार्थी) भरला!`, 'success');
  },

  bulkAutoSundaysHolidays() {
    const rows = document.querySelectorAll('#bulkEntryTableBody tr');
    let sundayCount = 0;

    rows.forEach(tr => {
      const d = tr.dataset.day;
      const isSunday = (tr.dataset.sunday === '1');
      if (isSunday) {
        const holCb = document.getElementById(`bulkHol_${d}`);
        const remInp = document.getElementById(`bulkRem_${d}`);
        if (holCb) holCb.checked = true;
        if (remInp && !remInp.value) remInp.value = 'रविवार';
        this.onBulkRowChanged(d);
        sundayCount++;
      }
    });

    this.showToast(`🔴 महिन्यातील सर्व ${sundayCount} रविवार सुट्टी म्हणून सेट केले!`, 'info');
  },

  bulkApplyWeeklyMenus() {
    const rows = document.querySelectorAll('#bulkEntryTableBody tr');
    let appliedCount = 0;

    rows.forEach(tr => {
      const d = tr.dataset.day;
      const dateStr = tr.dataset.date;
      const holCb = document.getElementById(`bulkHol_${d}`);
      if (holCb && !holCb.checked) {
        const menuSel = document.getElementById(`bulkMenu_${d}`);
        if (menuSel) {
          const defMenu = this.getDefaultMenuForDay(dateStr);
          menuSel.value = defMenu;
          this.onBulkRowChanged(d);
          appliedCount++;
        }
      }
    });

    this.showToast(`🟡 सर्व ${appliedCount} कामकाजाच्या दिवसांसाठी वारानुसार मेनू लावला!`, 'success');
  },

  bulkClearAll() {
    if (!confirm('आपणास या महिन्यातील सर्व भरलेली हजेरी व नोंदी रीसेट करायच्या आहेत का?')) return;
    const rows = document.querySelectorAll('#bulkEntryTableBody tr');
    rows.forEach(tr => {
      const d = tr.dataset.day;
      const isSunday = (tr.dataset.sunday === '1');
      const holCb = document.getElementById(`bulkHol_${d}`);
      const cookCb = document.getElementById(`bulkCooked_${d}`);
      const attP = document.getElementById(`bulkAttP_${d}`);
      const attU = document.getElementById(`bulkAttU_${d}`);
      const remInp = document.getElementById(`bulkRem_${d}`);

      if (isSunday) {
        if (holCb) holCb.checked = true;
        if (cookCb) cookCb.checked = false;
        if (attP) attP.value = 0;
        if (attU) attU.value = 0;
        if (remInp) remInp.value = 'रविवार';
      } else {
        if (holCb) holCb.checked = false;
        if (cookCb) cookCb.checked = false;
        if (attP) attP.value = 0;
        if (attU) attU.value = 0;
        if (remInp) remInp.value = '';
      }
      this.onBulkRowChanged(d);
    });

    this.showToast('⚪ सर्व नोंदी रीसेट करण्यात आल्या आहेत.', 'info');
  },

  saveBulkMonthRecords() {
    if (this.isViewOnlyMode()) {
      this.showContactAdminModal();
      return;
    }

    const rows = document.querySelectorAll('#bulkEntryTableBody tr');
    if (!rows || rows.length === 0) {
      this.showToast('❌ टेबलमध्ये कोणताही डेटा उपलब्ध नाही.', 'warning');
      return;
    }

    const sLevel = (this.data && this.data.settings && this.data.settings.schoolLevel) || 'both';
    const isDual = (sLevel === 'both');
    const isUpperOnly = (sLevel === 'upper');

    if (!this.data.records) this.data.records = {};
    if (!this.data.recordsUpper) this.data.recordsUpper = {};
    if (!this.data.tasteRecords) this.data.tasteRecords = {};
    if (!this.data.tasteRecordsUpper) this.data.tasteRecordsUpper = {};

    let savedDays = 0;
    let savedWorking = 0;
    let savedHolidays = 0;
    const nowIso = new Date().toISOString();
    const hmName = (this.data.settings && this.data.settings.headmaster) || 'मुख्याध्यापक';

    rows.forEach(tr => {
      const d = tr.dataset.day;
      const dateStr = tr.dataset.date;
      const isSunday = (tr.dataset.sunday === '1');

      const holCb = document.getElementById(`bulkHol_${d}`);
      const cookCb = document.getElementById(`bulkCooked_${d}`);
      const menuSel = document.getElementById(`bulkMenu_${d}`);
      const attP = document.getElementById(`bulkAttP_${d}`);
      const attU = document.getElementById(`bulkAttU_${d}`);
      const remInp = document.getElementById(`bulkRem_${d}`);

      const isHoliday = holCb ? holCb.checked : false;
      const isCooked = cookCb ? cookCb.checked : false;
      const pCount = (!isHoliday && attP) ? Math.max(0, parseInt(attP.value, 10) || 0) : 0;
      const uCount = (!isHoliday && attU) ? Math.max(0, parseInt(attU.value, 10) || 0) : 0;
      const menuVal = (menuSel && menuSel.value !== '-- मेनू निवडा --') ? menuSel.value : this.getDefaultMenuForDay(dateStr);
      const remarkVal = remInp ? remInp.value.trim() : '';

      if (isHoliday || (!isCooked && pCount === 0 && uCount === 0)) {
        // Save Holiday record
        savedHolidays++;
        const holMenu = isHoliday ? 'सुट्टी' : menuVal;
        const holRemark = remarkVal || (isSunday ? 'रविवार' : 'सुट्टी');

        const holRecP = this.calculateDay(dateStr, 0, holMenu, 0, null, 'primary');
        holRecP.isHoliday = true;
        holRecP.remarks = holRemark;
        holRecP.savedAt = nowIso;
        holRecP.updatedAt = nowIso;
        this.data.records[dateStr] = holRecP;

        if (isDual || isUpperOnly) {
          const holRecU = this.calculateDay(dateStr, 0, holMenu, 0, null, 'upper');
          holRecU.isHoliday = true;
          holRecU.remarks = holRemark;
          holRecU.savedAt = nowIso;
          holRecU.updatedAt = nowIso;
          this.data.recordsUpper[dateStr] = holRecU;
        }

        // Remove automatic taste record on holidays if any
        if (this.data.tasteRecords[dateStr] && this.data.tasteRecords[dateStr].isAuto) {
          delete this.data.tasteRecords[dateStr];
        }
        if (this.data.tasteRecordsUpper[dateStr] && this.data.tasteRecordsUpper[dateStr].isAuto) {
          delete this.data.tasteRecordsUpper[dateStr];
        }
      } else {
        // Save Working Day record
        savedWorking++;
        const recP = this.calculateDay(dateStr, pCount, menuVal, pCount, null, 'primary');
        recP.remarks = remarkVal;
        recP.savedAt = nowIso;
        recP.updatedAt = nowIso;
        this.data.records[dateStr] = recP;

        if (isDual || isUpperOnly) {
          const recU = this.calculateDay(dateStr, uCount, menuVal, uCount, null, 'upper');
          recU.remarks = remarkVal;
          recU.savedAt = nowIso;
          recU.updatedAt = nowIso;
          this.data.recordsUpper[dateStr] = recU;
        }

        // Automatic Taste record under Headmaster's name (01:00 PM on Mon-Fri, 09:30 AM on Sat)
        if (!this.data.tasteRecords[dateStr] || this.data.tasteRecords[dateStr].isAuto) {
          const feedbackOptions = ["उत्कृष्ट", "चांगला", "उत्तम", "चविष्ट"];
          const qVal = feedbackOptions[(Number(d) - 1) % feedbackOptions.length];
          const tasteTime = this.getDefaultTasteTime(dateStr);
          const tasteObj = {
            date: dateStr,
            time: tasteTime,
            menuName: recP.menuName || menuVal,
            testerRole: 'मुख्याध्यापक',
            testerName: hmName,
            quality: qVal,
            tasteRemark: qVal,
            isAuto: true
          };
          this.data.tasteRecords[dateStr] = tasteObj;
          if (isDual) {
            this.data.tasteRecordsUpper[dateStr] = Object.assign({}, tasteObj);
          }
        }
      }
      savedDays++;
    });

    // Remove tombstones if active records are restored
    if (this.data.deletedRecordDates) {
      this.data.deletedRecordDates = this.data.deletedRecordDates.filter(d => !this.data.records[d]);
    }
    if (this.data.deletedRecordDatesUpper) {
      this.data.deletedRecordDatesUpper = this.data.deletedRecordDatesUpper.filter(d => !this.data.recordsUpper[d]);
    }

    // Save state
    this.saveState();

    // Trigger cloud push
    if (typeof cloudSync !== 'undefined' && typeof cloudSync.scheduleDebouncedPush === 'function') {
      cloudSync.scheduleDebouncedPush(true);
    }

    // Refresh all views
    this.refreshAllViews();

    const mLabel = document.getElementById('bulkSelectedMonthLabel')?.textContent || '';
    this.showToast(`🎉 ${mLabel} मधील सर्व ${savedDays} दिवसांच्या नोंदी (कामाचे दिवस: ${savedWorking}, सुट्ट्या: ${savedHolidays}) यशस्वीरीत्या जतन झाल्या!`, 'success');
  },

  // =========================================================================
  // TAB 7: SETTINGS & RULES
  // =========================================================================

  onSchoolLevelChange(level) {
    if (!this.data.settings) this.data.settings = {};
    this.data.settings.schoolLevel = level;
    if (level === 'primary') {
      this.switchSection('primary');
    } else if (level === 'upper') {
      this.switchSection('upper');
    }
    this.applySchoolLevelMode(level);
    this.saveState(false, true);
    this.updateHeaderMeta();
    this.renderSettingsView();
    this.showToast(`शाळा स्तर सेट केला: ${level === 'both' ? 'दोन्ही (१ ते ५ व ६ ते ८)' : (level === 'upper' ? 'फक्त ६ ते ८' : 'फक्त १ ते ५')}`, 'info');
  },

  renderSettingsView() {
    document.getElementById('setSchoolName').value = this.data.settings.schoolName || '';
    document.getElementById('setUdise').value = this.data.settings.udise || '';
    document.getElementById('setCentre').value = this.data.settings.centre || '';
    document.getElementById('setTaluka').value = this.data.settings.taluka || '';
    document.getElementById('setDistrict').value = this.data.settings.district || '';
    
    // Dual Pat & Fuel Rates
    const setPatPrimary = document.getElementById('setPatPrimary');
    const patP = this.data.settings.patPrimary !== undefined ? this.data.settings.patPrimary : (this.data.settings.pat || 9);
    if (setPatPrimary) setPatPrimary.value = patP;

    const setPatUpper = document.getElementById('setPatUpper');
    const patU = this.data.settings.patUpper !== undefined ? this.data.settings.patUpper : 15;
    if (setPatUpper) setPatUpper.value = patU;

    const setPat = document.getElementById('setPat');
    if (setPat) setPat.value = this.activeSection === 'upper' ? patU : patP;

    document.getElementById('setHeadmaster').value = this.data.settings.headmaster || '';
    document.getElementById('setPresident').value = this.data.settings.president || '';
    const setAsst = document.getElementById('setAssistantTeacher');
    if (setAsst) setAsst.value = this.data.settings.assistantTeacher || '';
    const setCook = document.getElementById('setCookName');
    if (setCook) setCook.value = this.data.settings.cookName || '';

    const setFuelPrimary = document.getElementById('setFuelRatePrimary');
    const fuelP = this.data.settings.fuelRatePrimary !== undefined ? this.data.settings.fuelRatePrimary : (this.data.settings.fuelRate || 1.51);
    if (setFuelPrimary) setFuelPrimary.value = fuelP;

    const setFuelUpper = document.getElementById('setFuelRateUpper');
    const fuelU = this.data.settings.fuelRateUpper !== undefined ? this.data.settings.fuelRateUpper : 2.17;
    if (setFuelUpper) setFuelUpper.value = fuelU;

    const setFuel = document.getElementById('setFuelRate');
    if (setFuel) setFuel.value = this.activeSection === 'upper' ? fuelU : fuelP;

    document.getElementById('setCookHonorarium').value = this.data.settings.cookHonorarium || 2500;
    document.getElementById('setCookCount').value = this.data.settings.cookCount || 1;

    // School level radios
    const schoolLevel = this.data.settings.schoolLevel || 'both';
    this.applySchoolLevelMode(schoolLevel);
    const rBoth = document.getElementById('levelBoth');
    const rPri = document.getElementById('levelPrimary');
    const rUpp = document.getElementById('levelUpper');
    if (rBoth && schoolLevel === 'both') rBoth.checked = true;
    if (rPri && schoolLevel === 'primary') rPri.checked = true;
    if (rUpp && schoolLevel === 'upper') rUpp.checked = true;

    // Render Ingredient Rules Table with Editable Names and Dual Rates (1-5 and 6-8)
    const tableBody = document.getElementById('ingredientRulesTableBody');
    if (tableBody) {
      tableBody.innerHTML = '';
      Object.keys(this.data.ingredients).forEach(key => {
        const ing = this.data.ingredients[key];
        const tr = document.createElement('tr');
        const isCore = ['rice', 'tur_dal', 'moong_dal', 'masoor_dal', 'matki', 'chana', 'soyavadi', 'vatana', 'mustard', 'cumin', 'turmeric', 'chilli', 'masala', 'oil', 'salt'].includes(key);
        const rateP = ing.ratePrimary !== undefined ? ing.ratePrimary : ing.defaultRate;
        const rateU = ing.rateUpper !== undefined ? ing.rateUpper : +(rateP * 1.5).toFixed(5);

        tr.innerHTML = `
          <td><code>${ing.id}</code></td>
          <td>
            <input type="text" class="form-control form-control-sm rule-name-input" data-key="${key}" value="${ing.name}" style="font-weight: 600;" oninput="app.onIngredientRuleChange('${key}')" onchange="app.onIngredientRuleChange('${key}')">
          </td>
          <td class="primary-only">
            <input type="number" step="0.00001" class="form-control form-control-sm rule-rate-p-input" data-key="${key}" value="${rateP}" oninput="app.onIngredientRuleChange('${key}')" onchange="app.onIngredientRuleChange('${key}')" title="इ. १ ते ५ प्रमाण (kg)">
          </td>
          <td class="upper-only">
            <input type="number" step="0.00001" class="form-control form-control-sm rule-rate-u-input" data-key="${key}" value="${rateU}" oninput="app.onIngredientRuleChange('${key}')" onchange="app.onIngredientRuleChange('${key}')" title="इ. ६ ते ८ प्रमाण (kg)">
          </td>
          <td>${ing.unit}</td>
          <td><span class="badge badge-info">${ing.category === 'spice' ? 'सर्व दिवस' : (ing.category === 'grain' ? 'मुख्य धान्य' : (ing.category === 'pulse' ? 'कडधान्य/डाळ' : 'पूरक'))}</span></td>
          <td class="text-center">
            ${!isCore || ing.isCustom ? `
              <button type="button" class="btn btn-sm btn-outline-danger" onclick="app.deleteCustomIngredient('${key}')" title="हटवा">🗑️</button>
            ` : `<span class="text-muted font-xs">—</span>`}
          </td>
        `;
        tableBody.appendChild(tr);
      });
    }

    // Render Editable Menus in Settings
    this.renderMenusInSettings();

    // Render Opening / Old Stock inputs in Settings
    this.renderOldStockInSettings();
  },

  /**
   * Real-time reactive sync when ingredient rule (rate / name) is updated in Settings
   */
  onIngredientRuleChange(key) {
    const nameInput = document.querySelector(`.rule-name-input[data-key="${key}"]`);
    const ratePInput = document.querySelector(`.rule-rate-p-input[data-key="${key}"]`);
    const rateUInput = document.querySelector(`.rule-rate-u-input[data-key="${key}"]`);
    
    if (this.data.ingredients && this.data.ingredients[key]) {
      if (nameInput && nameInput.value.trim()) {
        this.data.ingredients[key].name = nameInput.value.trim();
      }
      if (ratePInput) {
        const valP = parseFloat(ratePInput.value);
        if (!isNaN(valP) && valP >= 0) {
          this.data.ingredients[key].ratePrimary = valP;
          this.data.ingredients[key].defaultRate = valP;
        }
      }
      if (rateUInput) {
        const valU = parseFloat(rateUInput.value);
        if (!isNaN(valU) && valU >= 0) {
          this.data.ingredients[key].rateUpper = valU;
        }
      }
    }

    this.saveState();
    
    // 1. Instantly update Daily Entry menu dropdown, checkboxes, and calculation
    this.populateMenuDropdown();
    this.renderManualGrainsCheckboxes();
    this.onInputsChanged();

    // 2. Instantly update other tabs
    this.renderDailyRegister();
    this.renderMonthlyExcelSheet();
    this.renderFormB();
    this.renderStockView();
    this.renderYearlyReport();

    // 3. Update pulse labels in menus settings table
    const pulses = Object.keys(this.data.ingredients).filter(k => this.data.ingredients[k].category === 'pulse');
    document.querySelectorAll('.menu-edit-pulse').forEach(sel => {
      const currentSel = sel.value;
      let pulseOptionsHtml = '';
      pulses.forEach(pk => {
        const ing = this.data.ingredients[pk];
        const isSel = (currentSel === pk) ? 'selected' : '';
        pulseOptionsHtml += `<option value="${pk}" ${isSel}>${ing.name} (${ing.defaultRate} kg)</option>`;
      });
      sel.innerHTML = pulseOptionsHtml;
    });
  },

  /**
   * Real-time reactive sync when old stock is changed in Settings
   */
  onOldStockSettingChange(key) {
    const input = document.querySelector(`.old-stock-settings-input[data-key="${key}"]`);
    if (input && this.data.initialStock) {
      const val = parseFloat(input.value);
      if (!isNaN(val)) {
        this.data.initialStock[key] = val;
        const nowIso = new Date().toISOString();
        this.data.initialStock._updatedAt = nowIso;
        this.data.initialStockUpdatedAt = nowIso;
        this.saveState(false, true);
        if (typeof cloudSync !== 'undefined' && typeof cloudSync.pushToCloud === 'function') {
          cloudSync.pushToCloud(true);
        }
        this.renderStockView();
        this.renderDailyRegister();
        this.renderMonthlyExcelSheet();
        this.renderFormB();
        this.renderYearlyReport();
        this.renderRiceMonthlyRegister();
        this.renderRiceYearlyReport();
      }
    }
  },

  /**
   * Auto-save school profile, officer metadata & fuel rate on input
   */
  autoSaveSchoolSettings() {
    const sName = document.getElementById('setSchoolName');
    const uDise = document.getElementById('setUdise');
    const sCentre = document.getElementById('setCentre');
    const sTaluka = document.getElementById('setTaluka');
    const sDist = document.getElementById('setDistrict');
    const sPatPrimary = document.getElementById('setPatPrimary');
    const sPatUpper = document.getElementById('setPatUpper');
    const sPat = document.getElementById('setPat');
    const sHead = document.getElementById('setHeadmaster');
    const sPres = document.getElementById('setPresident');
    const sAsst = document.getElementById('setAssistantTeacher');
    const sCook = document.getElementById('setCookName');
    const sFuelPrimary = document.getElementById('setFuelRatePrimary');
    const sFuelUpper = document.getElementById('setFuelRateUpper');
    const sFuel = document.getElementById('setFuelRate');
    const sCookH = document.getElementById('setCookHonorarium');
    const sCookC = document.getElementById('setCookCount');

    if (sName && sName.value.trim()) {
      const trimmedName = sName.value.trim();
      this.data.settings.schoolName = trimmedName;
      if (typeof window !== 'undefined' && window.MDM_CONFIG) {
        window.MDM_CONFIG.schoolName = trimmedName;
      }
    }
    // Guarantee active school UDISE cannot be mutated through standard input typing
    const activeU = this.getActiveUdise();
    if (activeU && activeU.length === 11) {
      this.data.settings.udise = activeU;
      if (uDise && uDise.value !== activeU) {
        uDise.value = activeU;
      }
    }
    if (sCentre && sCentre.value.trim()) this.data.settings.centre = sCentre.value.trim();
    if (sTaluka && sTaluka.value.trim()) this.data.settings.taluka = sTaluka.value.trim();
    if (sDist && sDist.value.trim()) this.data.settings.district = sDist.value.trim();
    const schLevel = this.data.settings.schoolLevel || 'both';

    if (sPatPrimary && sPatPrimary.value.trim()) {
      const val = parseInt(sPatPrimary.value) || 0;
      if (val > 0) this.data.settings.patPrimary = val;
    }
    if (sPatUpper && sPatUpper.value.trim()) {
      const val = parseInt(sPatUpper.value) || 0;
      if (val > 0) this.data.settings.patUpper = val;
    }
    if (sPat && !sPatPrimary && sPat.value.trim()) {
      const val = parseInt(sPat.value) || 0;
      if (val > 0) this.data.settings.pat = val;
    }

    if (schLevel === 'primary') {
      const p = parseInt(this.data.settings.patPrimary) || parseInt(this.data.settings.pat) || 0;
      if (p > 0) this.data.settings.pat = p;
      this.data.settings.patUpper = 0;
    } else if (schLevel === 'upper') {
      const u = parseInt(this.data.settings.patUpper) || parseInt(this.data.settings.pat) || 0;
      if (u > 0) this.data.settings.pat = u;
      this.data.settings.patPrimary = 0;
    } else {
      const p = parseInt(this.data.settings.patPrimary) || 0;
      const u = parseInt(this.data.settings.patUpper) || 0;
      this.data.settings.pat = (this.activeSection === 'upper') ? (u || p) : (p || u);
    }

    if (sHead && sHead.value.trim()) this.data.settings.headmaster = sHead.value.trim();
    if (sPres && sPres.value.trim()) this.data.settings.president = sPres.value.trim();
    if (sAsst && sAsst.value.trim()) this.data.settings.assistantTeacher = sAsst.value.trim();
    if (sCook && sCook.value.trim()) this.data.settings.cookName = sCook.value.trim();

    if (sFuelPrimary && sFuelPrimary.value.trim()) {
      const val = parseFloat(sFuelPrimary.value);
      if (!isNaN(val) && val > 0) this.data.settings.fuelRatePrimary = val;
    }
    if (sFuelUpper && sFuelUpper.value.trim()) {
      const val = parseFloat(sFuelUpper.value);
      if (!isNaN(val) && val > 0) this.data.settings.fuelRateUpper = val;
    }
    if (sFuel && !sFuelPrimary && sFuel.value.trim()) {
      const val = parseFloat(sFuel.value);
      if (!isNaN(val) && val > 0) this.data.settings.fuelRate = val;
    }

    if (schLevel === 'primary') {
      const fp = parseFloat(this.data.settings.fuelRatePrimary) || parseFloat(this.data.settings.fuelRate) || 0;
      if (fp > 0) this.data.settings.fuelRate = fp;
      this.data.settings.fuelRateUpper = 0;
    } else if (schLevel === 'upper') {
      const fu = parseFloat(this.data.settings.fuelRateUpper) || parseFloat(this.data.settings.fuelRate) || 0;
      if (fu > 0) this.data.settings.fuelRate = fu;
      this.data.settings.fuelRatePrimary = 0;
    } else {
      const fp = parseFloat(this.data.settings.fuelRatePrimary) || 0;
      const fu = parseFloat(this.data.settings.fuelRateUpper) || 0;
      this.data.settings.fuelRate = (this.activeSection === 'upper') ? (fu || fp) : (fp || fu);
    }
    if (sCookH && sCookH.value.trim()) {
      const val = parseInt(sCookH.value);
      if (!isNaN(val) && val > 0) this.data.settings.cookHonorarium = val;
    }
    if (sCookC && sCookC.value.trim()) {
      const val = parseInt(sCookC.value);
      if (!isNaN(val) && val > 0) this.data.settings.cookCount = val;
    }

    // Save School Level ('both' | 'primary' | 'upper')
    const rBoth = document.getElementById('levelBoth');
    const rPri = document.getElementById('levelPrimary');
    const rUpp = document.getElementById('levelUpper');
    let chosenLevel = 'both';
    if (rBoth && rBoth.checked) chosenLevel = 'both';
    else if (rPri && rPri.checked) chosenLevel = 'primary';
    else if (rUpp && rUpp.checked) chosenLevel = 'upper';
    this.data.settings.schoolLevel = chosenLevel;
    this.applySchoolLevelMode(chosenLevel);

    this.data.settings.updatedAt = new Date().toISOString();
    this.saveState();
    this.updateHeaderMeta();
    this.renderQuickAttendanceChips();
    this.onInputsChanged();
    this.renderDailyRegister();
    this.renderMonthlyExcelSheet();
    this.renderFormB();
    this.renderYearlyReport();
    this.renderRiceMonthlyRegister();
    this.renderRiceYearlyReport();
  },

  saveSchoolSettingsFromDOM() {
    this.autoSaveSchoolSettings();
  },

  openAddIngredientModal() {
    const modal = document.getElementById('addIngredientModal');
    if (modal) {
      modal.style.display = 'flex';
      const nameInput = document.getElementById('newIngName');
      if (nameInput) {
        nameInput.value = '';
        nameInput.focus();
      }
    }
  },

  closeAddIngredientModal() {
    const modal = document.getElementById('addIngredientModal');
    if (modal) modal.style.display = 'none';
  },

  saveNewIngredient() {
    const nameInput = document.getElementById('newIngName');
    const catSelect = document.getElementById('newIngCategory');
    const unitSelect = document.getElementById('newIngUnit');
    const rateInput = document.getElementById('newIngRate');
    const opStockInput = document.getElementById('newIngOpeningStock');

    if (!nameInput || !nameInput.value.trim()) {
      alert('कृपया धान्याचे किंवा घटकाचे नांव भरा.');
      return;
    }

    const name = nameInput.value.trim();
    const category = catSelect ? catSelect.value : 'pulse';
    const unit = unitSelect ? unitSelect.value : 'kg';
    const rate = parseFloat(rateInput ? rateInput.value : 0.02) || 0.02;
    const openingStock = parseFloat(opStockInput ? opStockInput.value : 0) || 0;

    // Generate unique slug / key
    const rawKey = 'ing_' + Date.now().toString(36);

    if (!this.data.ingredients) this.data.ingredients = {};
    if (!this.data.initialStock) this.data.initialStock = {};

    this.data.ingredients[rawKey] = {
      id: rawKey,
      name: name,
      defaultRate: rate,
      unit: unit,
      category: category,
      isCustom: true
    };

    this.data.initialStock[rawKey] = openingStock;

    this.saveState(false, true);
    this.closeAddIngredientModal();
    this.refreshAllViews();
    this.showToast(`✅ नवीन धान्य/घटक '${name}' यशस्वीरित्या जोडला गेला!`, 'success');
  },

  deleteCustomIngredient(key) {
    const ing = this.data.ingredients[key];
    if (!ing) return;

    if (confirm(`'${ing.name}' हा घटक खरोखर यादीतून हटवायचा आहे का?`)) {
      delete this.data.ingredients[key];
      delete this.data.initialStock[key];

      // Remove from custom demands or form b remarks if any
      if (this.data.customDemands) {
        Object.keys(this.data.customDemands).forEach(ym => {
          if (this.data.customDemands[ym]) delete this.data.customDemands[ym][key];
        });
      }

      this.saveState(false, true);
      this.refreshAllViews();
      this.showToast(`'${ing.name}' घटक हटवण्यात आला.`, 'warning');
    }
  },

  renderMenusInSettings() {
    const tableBody = document.getElementById('menusTableBody');
    if (!tableBody) return;
    tableBody.innerHTML = '';

    const pulses = Object.keys(this.data.ingredients).filter(k => this.data.ingredients[k].category === 'pulse');
    const others = Object.keys(this.data.ingredients).filter(k => k !== 'rice' && this.data.ingredients[k].category !== 'pulse');

    const dayOptions = [
      { code: 2, name: 'सोमवार' },
      { code: 3, name: 'मंगळवार' },
      { code: 4, name: 'बुधवार' },
      { code: 5, name: 'गुरुवार' },
      { code: 6, name: 'शुक्रवार' },
      { code: 7, name: 'शनिवार' },
      { code: 0, name: 'विशेष मेन्यू' }
    ];

    this.data.menus.forEach((m, idx) => {
      const isSystemHoliday = m.id === 'holiday';
      const tr = document.createElement('tr');
      
      let dayOptionsHtml = '';
      dayOptions.forEach(d => {
        const isSel = (m.dayCode === d.code) ? 'selected' : '';
        dayOptionsHtml += `<option value="${d.code}" ${isSel}>${d.name}</option>`;
      });

      const isNil = (!m.pulseKey || m.pulseKey === 'nil' || m.pulseKey === 'none');
      let pulseOptionsHtml = `<option value="nil" ${isNil ? 'selected' : ''}>— निरंक / nil (फक्त तांदूळ / डाळ नाही) —</option>`;
      
      pulseOptionsHtml += `<optgroup label="कडधान्ये / डाळी">`;
      pulses.forEach(pk => {
        const ing = this.data.ingredients[pk];
        const isSel = (!isNil && m.pulseKey === pk) ? 'selected' : '';
        pulseOptionsHtml += `<option value="${pk}" ${isSel}>${ing.name} (${ing.defaultRate} kg)</option>`;
      });
      pulseOptionsHtml += `</optgroup>`;

      if (others.length > 0) {
        pulseOptionsHtml += `<optgroup label="पूरक आहार व इतर साहित्य">`;
        others.forEach(ok => {
          const ing = this.data.ingredients[ok];
          const isSel = (!isNil && m.pulseKey === ok) ? 'selected' : '';
          pulseOptionsHtml += `<option value="${ok}" ${isSel}>${ing.name} (${ing.defaultRate} kg)</option>`;
        });
        pulseOptionsHtml += `</optgroup>`;
      }

      tr.innerHTML = `
        <td>
          ${isSystemHoliday ? '<strong>रविवार</strong>' : `
            <select class="form-select form-select-sm menu-edit-day" data-index="${idx}" onchange="app.saveMenusFromSettings()">
              ${dayOptionsHtml}
            </select>
          `}
        </td>
        <td>
          <input type="text" class="form-control form-control-sm menu-edit-name" data-index="${idx}" value="${m.name}" ${isSystemHoliday ? 'readonly' : ''} oninput="app.saveMenusFromSettings()">
        </td>
        <td>
          ${isSystemHoliday ? '<span class="badge badge-secondary">— (सुट्टी)</span>' : `
            <select class="form-select form-select-sm menu-edit-pulse" data-index="${idx}" onchange="app.saveMenusFromSettings()">
              ${pulseOptionsHtml}
            </select>
          `}
        </td>
        <td class="text-center">
          ${isSystemHoliday ? '' : `
            <button type="button" class="btn btn-sm btn-outline-danger" onclick="app.deleteMenuInSettings(${idx})" title="हटवा">🗑️</button>
          `}
        </td>
      `;
      tableBody.appendChild(tr);
    });
  },

  addNewMenuRowInSettings() {
    const name = prompt('नवीन मेन्यूचे नांव टाका (उदा. गोड भात, पूरक आहार, खीर/दूध, सोयावडी पुलाव, मूगडाळ खिचडी):');
    if (!name || !name.trim()) return;

    const trimmed = name.trim();
    const dayChoice = prompt('हा मेन्यू कोणत्या वारासाठी आहे?\n(2=सोमवार, 3=मंगळवार, 4=बुधवार, 5=गुरुवार, 6=शुक्रवार, 7=शनिवार, 0=विशेष मेन्यू):', '0');
    const dayCode = parseInt(dayChoice) || 0;
    const dayNames = { 2: "सोमवार", 3: "मंगळवार", 4: "बुधवार", 5: "गुरुवार", 6: "शुक्रवार", 7: "शनिवार", 0: "विशेष मेन्यू" };

    if (dayCode > 1) {
      // Reassign any previous menu on this weekday to special
      this.data.menus.forEach(m => {
        if (m.dayCode === dayCode) {
          m.dayCode = 0;
          m.dayName = "विशेष मेन्यू";
        }
      });
    }

    let defaultPulse = 'nil';
    if (trimmed.includes('पुलाव') || trimmed.includes('सोया')) {
      defaultPulse = 'soyavadi';
    } else if (trimmed.includes('मटकी')) {
      defaultPulse = 'matki';
    } else if (trimmed.includes('मूग')) {
      defaultPulse = 'moong_dal';
    } else if (trimmed.includes('तूर') || trimmed.includes('वरण')) {
      defaultPulse = 'tur_dal';
    } else if (trimmed.includes('मसूर')) {
      defaultPulse = 'masoor_dal';
    } else if (trimmed.includes('चवळी')) {
      defaultPulse = 'chavali';
    } else if (trimmed.includes('हरभरा')) {
      defaultPulse = 'chana';
    } else if (trimmed.includes('वाटाणा')) {
      defaultPulse = 'vatana';
    } else if (trimmed.includes('गोड')) {
      defaultPulse = 'gul_sakhar';
    } else if (trimmed.includes('पूरक आहार')) {
      defaultPulse = 'purak_ahar';
    } else if (trimmed.includes('दूध') || trimmed.includes('खीर')) {
      defaultPulse = 'doodh_powder';
    } else if (trimmed.includes('नॉन') || trimmed.includes('अंडी')) {
      defaultPulse = 'nil';
    }

    this.data.menus.push({
      id: `menu_${Date.now()}`,
      name: trimmed,
      pulseKey: defaultPulse,
      dayCode: dayCode,
      dayName: dayNames[dayCode] || "विशेष मेन्यू"
    });

    this.saveState(false, true);
    this.populateMenuDropdown();
    this.renderMenusInSettings();
    this.renderDailyRegister();
    this.renderMonthlyExcelSheet();
    this.showToast(`✅ '${trimmed}' मेन्यू जोडला गेला!`, 'success');
  },

  deleteMenuInSettings(idx) {
    const m = this.data.menus[idx];
    if (!m) return;
    if (confirm(`'${m.name}' मेन्यू खरोखर हटवायचा आहे का?`)) {
      this.data.menus.splice(idx, 1);
      this.saveState(false, true);
      this.populateMenuDropdown();
      this.renderMenusInSettings();
      this.renderDailyRegister();
      this.renderMonthlyExcelSheet();
      this.showToast('मेन्यू हटवण्यात आला.', 'warning');
    }
  },

  saveMenusFromSettings() {
    const dayNames = {
      2: "सोमवार",
      3: "मंगळवार",
      4: "बुधवार",
      5: "गुरुवार",
      6: "शुक्रवार",
      7: "शनिवार",
      0: "विशेष मेन्यू",
      1: "रविवार"
    };

    const oldMenus = JSON.parse(JSON.stringify(this.data.menus));

    document.querySelectorAll('.menu-edit-name').forEach(inp => {
      const idx = parseInt(inp.dataset.index);
      if (!isNaN(idx) && this.data.menus[idx]) {
        const val = inp.value.trim();
        if (val) this.data.menus[idx].name = val;
      }
    });

    document.querySelectorAll('.menu-edit-pulse').forEach(sel => {
      const idx = parseInt(sel.dataset.index);
      if (!isNaN(idx) && this.data.menus[idx]) {
        this.data.menus[idx].pulseKey = sel.value;
      }
    });

    document.querySelectorAll('.menu-edit-day').forEach(sel => {
      const idx = parseInt(sel.dataset.index);
      if (!isNaN(idx) && this.data.menus[idx]) {
        const dCode = parseInt(sel.value);
        this.data.menus[idx].dayCode = isNaN(dCode) ? 0 : dCode;
        this.data.menus[idx].dayName = dayNames[this.data.menus[idx].dayCode] || "विशेष मेन्यू";
      }
    });

    const nowIso = new Date().toISOString();
    // Also sync existing records that used the old name for this menu!
    this.data.menus.forEach((m, idx) => {
      const old = oldMenus[idx];
      if (old && (old.name !== m.name || old.pulseKey !== m.pulseKey || old.dayCode !== m.dayCode)) {
        m.updatedAt = nowIso;
        if (old.name && m.name && old.name !== m.name) {
          if (this.data.records) {
            Object.keys(this.data.records).forEach(dateStr => {
              const rec = this.data.records[dateStr];
              if (rec && rec.menuName === old.name) {
                rec.menuName = m.name;
                rec.updatedAt = nowIso;
              }
            });
          }
          if (this.data.recordsUpper) {
            Object.keys(this.data.recordsUpper).forEach(dateStr => {
              const rec = this.data.recordsUpper[dateStr];
              if (rec && rec.menuName === old.name) {
                rec.menuName = m.name;
                rec.updatedAt = nowIso;
              }
            });
          }
        }
      }
    });

    this.data.menusUpdatedAt = nowIso;
    if (this.data.settings) this.data.settings.updatedAt = nowIso;
    if (typeof cloudSync !== 'undefined' && typeof cloudSync.markQueueDirty === 'function') {
      cloudSync.markQueueDirty('menus');
    }
    this.saveState(false, true);
    this.populateMenuDropdown();
    this.renderManualGrainsCheckboxes();
    this.onInputsChanged();
    this.renderDailyRegister();
    this.renderMonthlyExcelSheet();
  },

  saveIngredientRulesFromSettings() {
    // Save ingredient names
    document.querySelectorAll('.rule-name-input').forEach(inp => {
      const key = inp.dataset.key;
      const name = inp.value.trim();
      if (key && name && this.data.ingredients[key]) {
        this.data.ingredients[key].name = name;
      }
    });

    // Save ingredient rates (Dual 1-5 and 6-8)
    document.querySelectorAll('.rule-rate-p-input').forEach(inp => {
      const key = inp.dataset.key;
      const rate = parseFloat(inp.value);
      if (key && !isNaN(rate) && this.data.ingredients[key]) {
        this.data.ingredients[key].ratePrimary = rate;
        this.data.ingredients[key].defaultRate = rate;
      }
    });

    document.querySelectorAll('.rule-rate-u-input').forEach(inp => {
      const key = inp.dataset.key;
      const rate = parseFloat(inp.value);
      if (key && !isNaN(rate) && this.data.ingredients[key]) {
        this.data.ingredients[key].rateUpper = rate;
      }
    });

    // Fallback for single rate input if present
    document.querySelectorAll('.rule-rate-input').forEach(inp => {
      const key = inp.dataset.key;
      const rate = parseFloat(inp.value);
      if (key && !isNaN(rate) && this.data.ingredients[key]) {
        this.data.ingredients[key].defaultRate = rate;
      }
    });

    if (this.data.settings) this.data.settings.updatedAt = new Date().toISOString();
    this.saveState(false, true);
    this.refreshAllViews();
    const sLevel = (this.data && this.data.settings && this.data.settings.schoolLevel) || 'both';
    const levelStr = sLevel === 'primary' ? 'इ. १ ते ५ चे दर' : (sLevel === 'upper' ? 'इ. ६ ते ८ चे दर' : '१ ते ५ आणि ६ ते ८ चे दर');
    this.showToast(`✅ घटक नावे व ${levelStr} यशस्वीरित्या जतन झाले!`, 'success');
  },

  saveSettingsFromUI() {
    this.autoSaveSchoolSettings();

    // Save ingredient names
    document.querySelectorAll('.rule-name-input').forEach(inp => {
      const key = inp.dataset.key;
      const name = inp.value.trim();
      if (key && name && this.data.ingredients[key]) {
        this.data.ingredients[key].name = name;
      }
    });

    // Save dual rates
    document.querySelectorAll('.rule-rate-p-input').forEach(inp => {
      const key = inp.dataset.key;
      const rate = parseFloat(inp.value);
      if (key && !isNaN(rate) && this.data.ingredients[key]) {
        this.data.ingredients[key].ratePrimary = rate;
        this.data.ingredients[key].defaultRate = rate;
      }
    });

    document.querySelectorAll('.rule-rate-u-input').forEach(inp => {
      const key = inp.dataset.key;
      const rate = parseFloat(inp.value);
      if (key && !isNaN(rate) && this.data.ingredients[key]) {
        this.data.ingredients[key].rateUpper = rate;
      }
    });

    document.querySelectorAll('.rule-rate-input').forEach(inp => {
      const key = inp.dataset.key;
      const rate = parseFloat(inp.value);
      if (key && !isNaN(rate) && this.data.ingredients[key]) {
        this.data.ingredients[key].defaultRate = rate;
      }
    });

    // Also save old stock if changed in settings
    document.querySelectorAll('.old-stock-settings-input').forEach(inp => {
      const key = inp.dataset.key;
      const val = parseFloat(inp.value);
      if (key && !isNaN(val)) {
        this.data.initialStock[key] = val;
      }
    });

    const nowIso = new Date().toISOString();
    this.data.settings.updatedAt = nowIso;
    if (this.data.initialStock) {
      this.data.initialStock._updatedAt = nowIso;
      this.data.initialStockUpdatedAt = nowIso;
    }
    if (this.data.initialStockUpper) {
      this.data.initialStockUpper._updatedAt = nowIso;
      this.data.initialStockUpperUpdatedAt = nowIso;
    }

    this.saveState(false, true);
    this.refreshAllViews();

    const activeU = this.getActiveUdise();
    const schoolEntry = {
      udise: activeU,
      schoolName: this.data.settings.schoolName,
      centre: this.data.settings.centre,
      taluka: this.data.settings.taluka,
      district: this.data.settings.district,
      pat: this.data.settings.pat,
      patPrimary: this.data.settings.patPrimary || this.data.settings.pat,
      patUpper: this.data.settings.patUpper || 15,
      schoolLevel: this.data.settings.schoolLevel || 'both',
      lastActive: nowIso,
      updatedAt: nowIso
    };

    // Update local registry list
    let list = this.getRegisteredSchools();
    const existingIdx = list.findIndex(s => s.udise === activeU);
    if (existingIdx >= 0) {
      list[existingIdx] = Object.assign({}, list[existingIdx], schoolEntry);
    } else {
      list.unshift(schoolEntry);
    }
    localStorage.setItem(this.REGISTERED_SCHOOLS_KEY, JSON.stringify(list));

    // Update local auth profile
    let auth = this.getSchoolAuth(activeU);
    if (auth) {
      auth.schoolName = this.data.settings.schoolName;
      auth.centre = this.data.settings.centre;
      auth.taluka = this.data.settings.taluka;
      auth.district = this.data.settings.district;
      auth.pat = this.data.settings.pat;
      auth.schoolLevel = this.data.settings.schoolLevel || 'both';
      this.saveSchoolAuth(activeU, auth);
    }

    // Direct immediate push to Google Firebase Realtime Database
    if (typeof cloudSync !== 'undefined' && cloudSync.getEffectiveFirebaseUrl()) {
      cloudSync.pushSchoolToRegistry(activeU, schoolEntry);
      if (auth && cloudSync.pushAuthToCloud) {
        cloudSync.pushAuthToCloud(activeU, auth);
      }
      cloudSync.pushToCloud(true, activeU);
    }

    this.showToast('✅ सर्व शाळा सेटिंग्ज, नियम व १ एप्रिल रोजी शिल्लक साठा सर्व पानांवर व डेटाबेसवर यशस्वीरित्या सेव्ह झाले!', 'success');
  },

  // =========================================================================
  // TOAST NOTIFICATIONS
  // =========================================================================

  showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => {
        if (toast && typeof toast.remove === 'function') {
          toast.remove();
        } else if (toast && toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 250);
    }, 3500);
  },

  // =========================================================================
  // CLOUD SYNC UI CONTROLLERS
  // =========================================================================

  async handleCloudStatusClick() {
    const hasFirebase = (typeof cloudSync !== 'undefined' && cloudSync.getEffectiveFirebaseUrl());
    if (!hasFirebase) {
      this.showToast('⚠️ Google Firebase URL सेट केलेली नाही.', 'warning');
      return;
    }

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      this.showToast('⚠️ इंटरनेट उपलब्ध नाही. कृपया इंटरनेट सुरू करून पुन्हा प्रयत्न करा.', 'warning');
      return;
    }

    try {
      this.showToast('🔄 क्लाऊड सिंक सुरू आहे... डेटा तपासत आहे...', 'info');
      const activeU = this.getActiveUdise();
      
      // 1. Pull fresh updates from cloud
      if (typeof cloudSync.pullFromCloud === 'function') {
        await cloudSync.pullFromCloud(true, activeU);
      }
      
      // 2. Push local state to cloud
      if (typeof cloudSync.pushToCloud === 'function') {
        await cloudSync.pushToCloud(true, activeU);
      }

      this.refreshAllViews();
      this.onDateChanged();
      this.showToast('✅ क्लाऊड सिंक यशस्वी! सर्व डेटा (साठा, दैनंदिन नोंदी, पावत्या) दोन्ही डिव्हाइसवर अद्ययावत झाला.', 'success');
    } catch (err) {
      console.warn('Manual cloud sync error:', err);
      this.showToast('⚠️ क्लाऊड सिंक करताना अडचण आली: ' + err.message, 'danger');
    }
  },

  openCloudSyncModal() {
    const cInp = document.getElementById('cloudFirebaseUrl');
    if (cInp) {
      cInp.value = (typeof cloudSync !== 'undefined' && cloudSync.getEffectiveFirebaseUrl) 
        ? cloudSync.getEffectiveFirebaseUrl() 
        : 'https://gvp-pm-poshan-f390e-default-rtdb.firebaseio.com';
    }
    const sInp = document.getElementById('cloudSchoolCode');
    if (sInp) sInp.value = this.getActiveUdise() || '';

    const isAdmin = (sessionStorage.getItem('MDM_ADMIN_LOGGED_IN') === 'true') || 
                    (this.isAdminLoggedIn === true) || 
                    (this.getActiveUdise() === '9226979531');
    if (!isAdmin) {
      this.handleCloudStatusClick();
      return;
    }
    this.openMasterAdminModal();
    this.switchAdminTab('cloud');
  },

  closeCloudSyncModal() {
    const modal = document.getElementById('cloudSyncModal');
    if (modal) modal.style.display = 'none';
  },

  async saveCloudSyncSettings() {
    const code = document.getElementById('cloudSchoolCode') ? document.getElementById('cloudSchoolCode').value.trim() : '';
    const pin = document.getElementById('cloudSecretPin') ? document.getElementById('cloudSecretPin').value.trim() : '';
    const fbUrl = document.getElementById('cloudFirebaseUrl') ? document.getElementById('cloudFirebaseUrl').value.trim() : '';
    
    if (!fbUrl) {
      alert('⚠️ कृपया प्रथम Google Firebase Realtime Database ची URL प्रविष्ट करा!\n\nउदा. https://your-project-default-rtdb.firebaseio.com/');
      const fbInput = document.getElementById('cloudFirebaseUrl');
      if (fbInput) fbInput.focus();
      return;
    }

    if (typeof cloudSync !== 'undefined') {
      const ok = await cloudSync.setupCloudSync(code, pin, fbUrl);
      if (ok) this.closeCloudSyncModal();
    }
  },

  async syncCloudNow() {
    if (typeof cloudSync === 'undefined') return;
    const urlInput = document.getElementById('cloudFirebaseUrl');
    const codeInput = document.getElementById('cloudSchoolCode');
    const pinInput = document.getElementById('cloudSecretPin');
    
    const url = (urlInput ? urlInput.value.trim() : '') || (cloudSync.getEffectiveFirebaseUrl ? cloudSync.getEffectiveFirebaseUrl() : (cloudSync.config ? cloudSync.config.firebaseUrl : ''));
    if (!url) {
      alert('⚠️ कृपया प्रथम Google Firebase Realtime Database ची URL प्रविष्ट करा!\n\nउदा. https://your-project-default-rtdb.firebaseio.com/');
      if (urlInput) urlInput.focus();
      return;
    }
    
    // Auto-save settings if user entered new URL
    if (urlInput && urlInput.value.trim()) {
      cloudSync.config.firebaseUrl = cloudSync.normalizeFirebaseUrl(urlInput.value.trim());
      if (codeInput && codeInput.value.trim()) cloudSync.config.schoolCode = codeInput.value.trim();
      if (pinInput && pinInput.value.trim()) cloudSync.config.secretPin = pinInput.value.trim();
      cloudSync.config.enabled = true;
      cloudSync.saveConfig();
    }
    
    const btn = document.getElementById('btnCloudSyncNow');
    const origText = btn ? btn.innerHTML : '';
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<span>⏳ डेटा पाठवत आहे...</span>';
    }
    
    try {
      await cloudSync.pushToCloud(false);
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = origText;
      }
    }
  },

  async pullCloudNow() {
    if (typeof cloudSync === 'undefined') return;
    const urlInput = document.getElementById('cloudFirebaseUrl');
    const codeInput = document.getElementById('cloudSchoolCode');
    const pinInput = document.getElementById('cloudSecretPin');
    
    const url = (urlInput ? urlInput.value.trim() : '') || (cloudSync.getEffectiveFirebaseUrl ? cloudSync.getEffectiveFirebaseUrl() : (cloudSync.config ? cloudSync.config.firebaseUrl : ''));
    if (!url) {
      alert('⚠️ कृपया प्रथम Google Firebase Realtime Database ची URL प्रविष्ट करा!\n\nउदा. https://your-project-default-rtdb.firebaseio.com/');
      if (urlInput) urlInput.focus();
      return;
    }
    
    // Auto-save settings if user entered new URL
    if (urlInput && urlInput.value.trim()) {
      cloudSync.config.firebaseUrl = cloudSync.normalizeFirebaseUrl(urlInput.value.trim());
      if (codeInput && codeInput.value.trim()) cloudSync.config.schoolCode = codeInput.value.trim();
      if (pinInput && pinInput.value.trim()) cloudSync.config.secretPin = pinInput.value.trim();
      cloudSync.config.enabled = true;
      cloudSync.saveConfig();
    }
    
    const btn = document.getElementById('btnCloudPullNow') || (typeof event !== 'undefined' && event && event.target ? event.target.closest('button') : null);
    const origText = btn ? btn.innerHTML : '';
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<span>⏳ डेटा आणत आहे...</span>';
    }
    
    try {
      await cloudSync.pullFromCloud(false);
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = origText;
      }
    }
  },

  async testFirebaseConnection() {
    if (typeof cloudSync === 'undefined') return;
    const urlInput = document.getElementById('cloudFirebaseUrl');
    const codeInput = document.getElementById('cloudSchoolCode');
    const url = (urlInput ? urlInput.value.trim() : '') || (cloudSync.getEffectiveFirebaseUrl ? cloudSync.getEffectiveFirebaseUrl() : (cloudSync.config ? cloudSync.config.firebaseUrl : ''));
    const code = (codeInput ? codeInput.value.trim() : '') || (cloudSync.config ? cloudSync.config.schoolCode : '');
    
    if (!url) {
      alert('⚠️ कृपया प्रथम Google Firebase Realtime Database ची URL प्रविष्ट करा!\n\nउदा. https://your-project-default-rtdb.firebaseio.com/');
      if (urlInput) urlInput.focus();
      return;
    }

    const btn = document.getElementById('btnTestFirebase') || (typeof event !== 'undefined' && event && event.target ? event.target.closest('button') : null);
    const origText = btn ? btn.innerHTML : '';
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<span>⏳ तपासत आहे...</span>';
    }

    try {
      await cloudSync.testFirebaseConnection(url, code);
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = origText;
      }
    }
  },

  shareFullDataViaWhatsApp() {
    this.openCloudSyncModal();
    this.showToast('ℹ️ सर्व उपकरणांवर डेटा सिंक करण्यासाठी कृपया Google Firebase क्लाऊड सिंक वापरा.', 'info');
  },

  shareTodayEntryViaWhatsApp(dateStr) {
    const targetDate = dateStr || (document.getElementById('entryDate') ? document.getElementById('entryDate').value : this.getTodayDateString());
    const rec = (this.data && this.data.records) ? this.data.records[targetDate] : null;
    if (!rec) {
      this.showToast('या दिनांकाची कोणतीही नोंद आढळली नाही.', 'warning');
      return;
    }

    const schoolName = (this.data.settings && this.data.settings.schoolName) || 'शाळा';
    const udise = this.getActiveUdise();
    const [yr, mo, dy] = targetDate.split('-');
    const stdGrp = (rec.standardGroup === '6-8') ? 'इयत्ता 6 ते 8 (उच्च प्राथमिक)' : 'इयत्ता 1 ते 5 (प्राथमिक)';

    let msg = `🍲 *शालेय पोषण आहार (PM POSHAN) दैनिक अहवाल*\n`;
    msg += `🏫 *शाळा:* ${schoolName}\n`;
    msg += `🆔 *UDISE:* ${udise}\n`;
    msg += `📅 *दिनांक:* ${dy}/${mo}/${yr}\n`;
    msg += `🎓 *गट:* ${stdGrp}\n`;
    msg += `👥 *लाभार्थी विद्यार्थी:* ${rec.children || 0}\n`;
    msg += `🍛 *मेन्यू:* ${rec.menuName || '-'}\n`;
    if (rec.riceKg) msg += `🍚 *तांदूळ वापर:* ${rec.riceKg} कि.ग्रॅ.\n`;
    if (rec.fuelCost) msg += `💰 *इंधन खर्च:* ₹${rec.fuelCost}\n`;
    msg += `\n_सादरकर्ता: मुख्याध्यापक / MDM प्रभारी_`;

    const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`;
    if (typeof window !== 'undefined') {
      window.open(waUrl, '_blank');
    }
  }

};

// Initialize Application when DOM is ready
if (typeof document !== 'undefined' && document.addEventListener) {
  document.addEventListener('DOMContentLoaded', () => {
    app.init();
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = app;
}
