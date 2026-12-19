// ==========================================
// SECTION 01: IMPORTS & ICON DEPENDENCIES
// ==========================================
import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Home,
  Key,
  Share,
  PlusSquare,
  Calculator,
  FolderLock,
  BookUser,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Circle,
  ChevronDown,
  ChevronRight,
  Plus,
  Search,
  Phone,
  MessageSquare,
  Calendar,
  Camera,
  FileText,
  Sparkles,
  Download,
  X,
  Info,
  Building2,
  Wrench,
  Droplets,
  Flame,
  Wind,
  Paintbrush,
  CloudHail,
  ArrowRightLeft,
  Bell,
  Scale,
  Smartphone,
  MapPin,
  DollarSign,
  Percent,
  Check,
  ExternalLink,
  QrCode,
  Mail,
  Bot,
  UserCheck,
  Sliders,
  Award,
  Receipt,
  Tag,
  TrendingUp,
  Send,
  RefreshCw,
  Eye,
  Sun,
  Moon,
  ThumbsUp,
  Flame as StreakIcon,
  PiggyBank,
  Target,
  BarChart3,
  Heart,
  Share2,
  Users,
  UserPlus,
  CreditCard,
  ChevronLeft,
  LogOut,
  Briefcase,
  Lock,
  KeyRound
} from 'lucide-react';
// ==========================================
// SECTION 02: PWA INSTALL PROMPT COMPONENT
// ==========================================

function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showBanner, setShowBanner] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;
    if (isStandalone) return;

    const userAgent = window.navigator.userAgent.toLowerCase();
    const iosDevice = /iphone|ipad|ipod/.test(userAgent);
    if (iosDevice) {
      setIsIOS(true);
    }
    setShowBanner(true);

    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowBanner(true);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
  }, []);

  const handleAndroidInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    setDeferredPrompt(null);
    setShowBanner(false);
  };

  const handleDismiss = () => {
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 w-[92%] max-w-[400px] z-[9999] bg-[#111827] text-white border border-[#D4AF37]/40 rounded-2xl p-3.5 shadow-2xl">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#059669] to-[#047857] flex items-center justify-center font-extrabold text-sm shrink-0">
          RH
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-bold">Install Responsible Homeowner</p>
            <button onClick={handleDismiss} className="text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
            
          {isIOS ? (
            <p className="text-[11px] text-slate-300 mt-1 leading-relaxed flex flex-wrap items-center gap-1">
              Tap <Share className="w-3.5 h-3.5 inline text-[#E5C158]" /> then{' '}
              <strong className="text-white inline-flex items-center gap-0.5">
                Add to Home Screen <PlusSquare className="w-3 h-3 inline" />
              </strong>
            </p>
          ) : (
            <button
              onClick={handleAndroidInstall}
              className="mt-2 w-full py-2 rounded-xl bg-[#D4AF37] text-[#0B0D10] font-bold text-xs flex items-center justify-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Add to Home Screen</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// SECTION 03: HOMEOWNER ENGINE (CORE APPLIANCES & XP TIERS)
// ==========================================
const CORE_APPLIANCES = [
  'HVAC',
  'Water Heater',
  'Roof',
  'Electrical / Plumbing',
  'Stove',
  'Microwave',
  'Refrigerator',
  'Dishwasher',
  'Washer',
  'Dryer',
];
// --- XP Tiers & Progression Thresholds ---
const XP_TIERS = [
  {
    id: 'foundation',
    name: 'Foundation',
    minXp: 0,
    maxXp: 149,
    summary: 'Verify your address and log your core home systems & appliances.',
  },
  {
    id: 'proactive',
    name: 'Proactive Owner',
    minXp: 150,
    maxXp: 399,
    summary: 'Unlocks deeper maintenance & equity planning insights.',
  },
  {
    id: 'steward',
    name: 'Steward / VIP',
    minXp: 400,
    maxXp: 999999,
    summary: 'Unlocks priority perk eligibility with verified local partners.',
  },
];

// ==========================================
// SECTION 04: PARTNER PERKS & OFFER CATALOG
// ==========================================
// Plug in verified local pros/offers later by flipping isActive to true
const PARTNER_PERKS = [
  {
    id: 'hvac-tuneup',
    tierRequired: 'proactive',
    category: 'HVAC',
    partnerName: 'Verified Partner (Coming Soon)',
    perkTitle: 'Annual Furnace & AC Tune-Up Discount',
    terms: 'Unlocks when partner offers go live.',
    isActive: false,
  },
  {
    id: 'refi-review',
    tierRequired: 'steward',
    category: 'Mortgage / Planning',
    partnerName: 'Verified Partner (Coming Soon)',
    perkTitle: 'Complimentary Equity & Rate Strategy Review',
    terms: 'Unlocks when partner offers go live.',
    isActive: false,
  },
];
// ==========================================
// SECTION 05: HOMEOWNER ENGINE HELPER FUNCTIONS
// ==========================================
function getXpTier(xp = 0) {
  return XP_TIERS.find((t) => xp >= t.minXp && xp <= t.maxXp) || XP_TIERS[0];
}

function getEffectiveHomeMetrics(home) {
  const effectiveValue =
    home?.overrides?.estimatedValue ?? home?.publicRecord?.estimatedValue ?? 0;
  const mortgageBalance = home?.overrides?.mortgageBalance ?? null;
  const hasMortgageData = mortgageBalance !== null && mortgageBalance !== '';
  const equity = hasMortgageData ? effectiveValue - Number(mortgageBalance) : null;
  const isUnderwater = equity !== null && equity < 0;

  return {
    effectiveValue,
    mortgageBalance: hasMortgageData ? Number(mortgageBalance) : 0,
    hasMortgageData,
    equity,
    isUnderwater,
  };
}

function getNextBestAction(appliances = []) {
  const loggedTypes = new Set(appliances.map((a) => (a.type || '').toLowerCase()));
  const missing = CORE_APPLIANCES.filter((item) => !loggedTypes.has(item.toLowerCase()));
  if (missing.length > 0) {
    return {
      isMissingCore: true,
      targetItem: missing[0],
      message: `Log your ${missing[0]} to unlock lifespan alerts and raise your Home Grade (+50 XP).`,
      remainingCount: missing.length,
    };
  }
  return {
    isMissingCore: false,
    targetItem: null,
    message: 'All core systems are logged! Review upcoming seasonal maintenance or check your equity.',
    remainingCount: 0,
  };
}

// ==========================================
// SECTION 06: AGENT PROFILES (WHITE-LABEL SAAS)
// ==========================================
const AGENT_PROFILES = {
  brandon: {
    id: 'brandon',
    isWhiteLabelDemo: false,
    name: 'Brandon Metoyer',
    initials: 'BM',
    roleLine1: 'CO Licensed Real Estate Broker • Metoyer Estate LLC (eXp Realty)',
    roleLine2: 'Mortgage Loan Originator • Central Park Mortgage (NMLS #2055356)',
    shortTitle: 'Brandon Metoyer • Broker & MLO',
    phone: '720-447-1580',
    directoryTitle: "Brandon's Black Book (Vetted Local Pros)",
    footerText:
      'Brandon Metoyer | Colorado Licensed Real Estate Broker, Metoyer Estate LLC with eXp Realty | Mortgage Loan Originator, Central Park Mortgage, NMLS #2055356 | Equal Housing Opportunity.'
  },
  // --- Generic White-Label Template (Replaced by Agent Onboarding) ---
  partner_template: {
    id: 'partner_template',
    isWhiteLabelDemo: true,
    name: 'Partner Agent',
    initials: 'PA',
    roleLine1: 'Licensed Real Estate Broker • Brokerage Name',
    roleLine2: 'Powered by The Responsible Homeowner Platform',
    shortTitle: 'Partner Agent • White-Label Portal',
    phone: '',
    directoryTitle: 'Vetted Local Pro Network',
    footerText:
      'Licensed Real Estate Broker | White-Label Client Portal powered by The Responsible Homeowner | Equal Housing Opportunity.'
  }
};

// ==========================================
// SECTION 07: INITIAL PROPERTIES (SEARCH-FIRST SEED — REMOVE HARDCODED DEFAULT AFTER LABELING)
// ==========================================
const INITIAL_PROPERTIES = [
  {
    id: 'prop-aurora-8th',
    address: '21943 E 8th Ave, Aurora, CO 80018',
    shortName: '21943 E 8th Ave',
    cityZip: 'Aurora, CO 80018',
    county: 'Arapahoe',
    taxRate: 0.0055,
    yearBuilt: 2023,
    sqft: 2490,
    estimatedValue: 538000,
    loanBalance: 442100,
    interestRate: 6.125,
    servicer: 'UWM (Your Mortgage Online)',
    servicerUrl: 'https://www.yourmortgageonline.com',
    escrowBalance: 3840,
    pmiMonthly: 118,
    pmiDropMonths: 14,
    healthScore: 92,
    aiGuessSummary: {
      buildEra: '2023 Modern Production Build (3 Yrs Old)',
      permitStatus: 'Original 2023 CO Certificate of Occupancy Verified • 0 Post-Close Structural Permits',
      roofInsight: 'Architectural Shingle Roof (~3 yrs old • ~22 yrs remaining life)',
      hvacInsight: 'High-Efficiency 96% Furnace & 14-SEER A/C (~3 yrs old • Active Mfr Parts Warranty)',
      exteriorInsight: 'Builder-grade exterior caulking & south/west trim nearing 3–5 yr UV touch-up window'
    },
    hailAlert: {
      active: false,
      distance: '4.1 mi',
      date: 'Weekly NOAA Sweep',
      maxHailSize: '0.25"',
      message: 'NOAA Radar Clear: No damaging hail swaths within 3 miles of 80018 in the past 7 days.'
    },
    recallMonitor: {
      lastSweep: 'Monday 6:00 AM MT (Cloud Grokbot)',
      watchedItems: '2023–2026 Whirlpool Gas Range, Rheem 50-Gal Heater, Carrier 96% Furnace',
      status: '0 Active CPSC Recalls Matched'
    },
    components: [
      {
        id: 'roof',
        name: 'Architectural Shingle Roof (2023)',
        icon: 'roof',
        ageYears: 3,
        lifespanYears: 25,
        estCostLow: 14200,
        estCostHigh: 17500,
        estAvg: 15800,
        status: 'Healthy',
        breakdown: [
          { item: 'Class 4 Impact Shingle Upgrade (Future)', cost: '$9,200' },
          { item: 'Tear-Off, Synthetic Felt & Ridge Vent', cost: '$4,100' },
          { item: 'Arapahoe County Permit & Disposal', cost: '$2,500' }
        ],
        note: '3 years into 25-year lifespan. Recommend annual post-hail drone check each June.'
      },
      {
        id: 'hvac',
        name: '96% AFUE Furnace & Central A/C',
        icon: 'hvac',
        ageYears: 3,
        lifespanYears: 16,
        estCostLow: 8200,
        estCostHigh: 10800,
        estAvg: 9500,
        status: 'Healthy',
        breakdown: [
          { item: 'High-Efficiency Two-Stage Furnace', cost: '$4,600' },
          { item: '3.5-Ton Condenser & Evaporator Coil', cost: '$3,400' },
          { item: 'Labor, Line Flush & Smart Thermostat', cost: '$1,500' }
        ],
        note: 'Builder 1-yr labor warranty expired; 10-yr manufacturer parts warranty active.'
      },
      {
        id: 'water-heater',
        name: '50-Gal Power Vent Water Heater',
        icon: 'water',
        ageYears: 3,
        lifespanYears: 12,
        estCostLow: 2100,
        estCostHigh: 2750,
        estAvg: 2400,
        status: 'Healthy',
        breakdown: [
          { item: '50-Gal Power Vent Unit + Expansion Tank', cost: '$1,550' },
          { item: 'Installation, Haul-Away & Permit', cost: '$850' }
        ],
        note: 'Annual tank flush keeps efficiency high and protects 6-yr manufacturer tank warranty.'
      },
      {
        id: 'paint',
        name: 'Exterior Trim & Caulking',
        icon: 'paint',
        ageYears: 3,
        lifespanYears: 7,
        estCostLow: 3800,
        estCostHigh: 4900,
        estAvg: 4350,
        status: 'Monitor',
        breakdown: [
          { item: 'South/West Window & Siding Re-Caulk', cost: '$950' },
          { item: 'Full 2-Coat UV Acrylic Exterior Paint', cost: '$3,400' }
        ],
        note: 'Builder-grade paint in Colorado sun typically needs preventive trim caulking around Year 3–4.'
      }
    ],
    checklist: [
      { id: 'c1', task: 'Install MERV-11 furnace filter (20x25x4) & log in HomeFax ($28)', due: 'Month 1', done: true },
      { id: 'c2', task: 'Attach Closing Gift QR tag to Main Water Shutoff Valve ($0)', due: 'Month 1', done: true },
      { id: 'c3', task: 'Swap fridge water filter & test sump pump float ($45)', due: 'Month 2', done: false },
      { id: 'c4', task: 'Flush 50-gal water heater sediment & inspect anode rod ($0–$140)', due: 'Month 2', done: false },
      { id: 'c5', task: 'Re-caulk south/west exterior window trim before winter ($180)', due: 'Month 3', done: false }
    ],
    homeFaxLedger: [
      {
        id: 'hf-1',
        tier: 'gold',
        tierLabel: 'Municipal Permit Verified',
        date: 'Aug 18, 2023',
        title: 'Certificate of Occupancy & Final Mechanical/Electrical Sign-Off',
        vendor: 'City of Aurora Building Division • Permit #2023-119402',
        cost: 'Included in Build',
        notes: '200-Amp service, radon passive stack, and Class-A roof assembly passed final inspection.'
      },
      {
        id: 'hf-2',
        tier: 'green',
        tierLabel: 'AI Receipt & Geo-Verified',
        date: 'Oct 04, 2026',
        title: 'Annual Fall Furnace Combustion & A/C Coil Service',
        vendor: 'High Plains Comfort HVAC • Invoice #HP-9941',
        cost: '$119',
        notes: 'Heat exchanger verified intact; static pressure 0.48 in WC; MERV-11 filter installed.'
      },
      {
        id: 'hf-3',
        tier: 'blue',
        tierLabel: 'Owner-Logged DIY',
        date: 'Apr 12, 2026',
        title: '6-Month HVAC MERV-11 Filter & Fridge Cartridge Swap',
        vendor: 'Homeowner Maintenance Log (Photo Attached)',
        cost: '$64',
        notes: 'Replaced 20x25x4 pleated media filter and Whirlpool Everydrop Filter 1.'
      }
    ],
    qrTags: [
      {
        id: 'tag-shutoff',
        tagNumber: 'TAG #01',
        location: 'Main Water Shutoff Valve',
        locationDetail: 'Basement Utility Room • North Wall behind Access Panel',
        emergencyAction: 'Turn red quarter-turn ball valve 90° clockwise until perpendicular to pipe.',
        recallStatus: 'No Active Recalls • Brass Quarter-Turn Valve',
        proName: 'High Plains Comfort Plumbing',
        proPhone: '303-555-0148'
      },
      {
        id: 'tag-furnace',
        tagNumber: 'TAG #02',
        location: 'Carrier 96% Gas Furnace',
        locationDetail: 'Basement Mechanical Closet • Model #59TP6B080V17',
        emergencyAction: 'Filter Size: 20x25x4 MERV-11 (Replace every 6 months). Red switch on side cuts power.',
        recallStatus: 'CPSC Recall Check: Clear (Last audited Mon 6:00 AM)',
        proName: 'High Plains Comfort HVAC',
        proPhone: '303-555-0148'
      },
      {
        id: 'tag-range',
        tagNumber: 'TAG #03',
        location: '2023 Whirlpool Gas Range',
        locationDetail: 'Kitchen Island • Model #WFG550S0LZ (2023–2026 Series)',
        emergencyAction: 'Gas shutoff valve located directly behind bottom warming drawer.',
        recallStatus: 'CPSC Weekly Sweep: Clear • 0 Recalls on 2023–2026 Series',
        proName: 'Whirlpool Warranty Concierge',
        proPhone: '866-698-2538'
      }
    ],
    documents: [
      {
        id: 'doc-1',
        category: 'Closing & Title',
        title: 'Final Closing Disclosure (CD) & Owner Title Policy',
        date: 'Sep 22, 2023',
        size: '1.6 MB • Offline Cached',
        summary: 'Purchase Price: $515,000 | Starting Loan: $463,500 | UWM Conventional 30-Yr Fixed at 6.125%.',
        highlights: ['Original ALTA Owner Title Policy #CO-992041 active', 'Builder 10-Yr Structural Warranty certificate attached']
      },
      {
        id: 'doc-2',
        category: 'Earnest & Wires',
        title: 'Earnest Money & Closing Wire Confirmation',
        date: 'Aug 29, 2023',
        size: '390 KB • Verified Receipt',
        summary: '$7,500 Earnest Money wire verified with Land Title Guarantee Company.',
        highlights: ['Credited in full on Closing Disclosure Page 3']
      },
      {
        id: 'doc-3',
        category: 'Inspection',
        title: '11-Month Builder Warranty & Sewer Scope Report',
        date: 'Aug 14, 2024',
        size: '5.4 MB • AI Parsed',
        summary: 'SDR-35 PVC main sewer line clear with zero bellies. Radon test: 1.8 pCi/L.',
        highlights: ['Builder re-graded east side yard swale under warranty', 'Roof flashing sealed and verified']
      },
      {
        id: 'doc-4',
        category: 'Appraisal',
        title: 'Uniform Residential Appraisal & Current Equity Update',
        date: 'Sep 12, 2023',
        size: '2.9 MB • Lender Copy',
        summary: 'Original Appraised Value: $518,000 | Current Est. Value: $538,000 (+$95,900 Gross Equity).',
        highlights: ['Projected 80% LTV PMI removal milestone in 14 months']
      }
    ],
    warranties: [
      {
        id: 'w-1',
        appliance: '2023 Whirlpool 5-Burner Gas Range',
        serial: 'WFG550S0LZ-23901',
        installed: 'Sep 2023',
        expires: 'Sep 2028',
        daysRemaining: 642,
        coverage: '5-Yr Extended Protection + CPSC Recall Watch',
        alertEnabled: true
      },
      {
        id: 'w-2',
        appliance: 'Carrier Performance 96% Gas Furnace',
        serial: 'CRR-59TP6-88412',
        installed: 'Aug 2023',
        expires: 'Aug 2033',
        daysRemaining: 2435,
        coverage: '10-Yr Registered Parts / Lifetime Heat Exchanger',
        alertEnabled: true
      },
      {
        id: 'w-3',
        appliance: 'Rheem 50-Gal Power Vent Water Heater',
        serial: 'RHN-2023-77410',
        installed: 'Aug 2023',
        expires: 'Aug 2029',
        daysRemaining: 974,
        coverage: '6-Yr Tank & Parts Warranty',
        alertEnabled: true
      }
    ]
  },
  {
    id: 'prop-castlerock',
    address: '277 S Larkspur Dr, Castle Rock, CO 80104',
    shortName: '277 S Larkspur Dr',
    cityZip: 'Castle Rock, CO 80104',
    county: 'Douglas',
    taxRate: 0.0058,
    yearBuilt: 2018,
    sqft: 3420,
    estimatedValue: 745000,
    loanBalance: 510000,
    interestRate: 5.75,
    servicer: 'UWM (Your Mortgage Online)',
    servicerUrl: 'https://www.yourmortgageonline.com',
    escrowBalance: 4920,
    pmiMonthly: 0,
    pmiDropMonths: 0,
    healthScore: 94,
    aiGuessSummary: {
      buildEra: '2018 Custom Two-Story (8 Yrs Old)',
      permitStatus: '2024 Tankless Water Heater Permit Verified • Roof Original 2018',
      roofInsight: 'Concrete Tile / Class 4 Roof (~8 yrs old • ~22 yrs remaining life)',
      hvacInsight: 'Dual-Zone HVAC (~8 yrs old • Mid-life peak efficiency)',
      exteriorInsight: 'Stucco & Elastomeric Trim sealed in 2022'
    },
    hailAlert: {
      active: true,
      distance: '1.9 mi',
      date: '48 Hrs Ago',
      maxHailSize: '1.25"',
      message: 'Hail swath tracked 1.9 mi north of 80104. Tap below for a complimentary drone & ridge-cap audit.'
    },
    recallMonitor: {
      lastSweep: 'Monday 6:00 AM MT (Cloud Grokbot)',
      watchedItems: 'Navien NPE-240A2 Tankless, Bosch 800 Dishwasher, Lennox Dual-Zone',
      status: '0 Active CPSC Recalls Matched'
    },
    components: [
      {
        id: 'roof',
        name: 'Class 4 Impact Shingle / Tile Roof',
        icon: 'roof',
        ageYears: 8,
        lifespanYears: 25,
        estCostLow: 21000,
        estCostHigh: 26500,
        estAvg: 23800,
        status: 'Monitor',
        breakdown: [
          { item: 'Ridge Cap & Flashing Hail Inspection', cost: '$0 (Free)' },
          { item: 'Full Class 4 Replacement Est.', cost: '$23,800' }
        ],
        note: 'Recent hail within 1.9 miles—document roof condition now while claim window is fresh.'
      },
      {
        id: 'hvac',
        name: 'Dual-Zone Lennox HVAC',
        icon: 'hvac',
        ageYears: 8,
        lifespanYears: 16,
        estCostLow: 11000,
        estCostHigh: 14500,
        estAvg: 12800,
        status: 'Healthy',
        breakdown: [{ item: 'Dual-Zone Damper & Furnace System', cost: '$12,800' }],
        note: 'Operating smoothly.'
      },
      {
        id: 'water-heater',
        name: 'Navien NPE-240A2 Tankless Heater',
        icon: 'water',
        ageYears: 2,
        lifespanYears: 20,
        estCostLow: 3800,
        estCostHigh: 4600,
        estAvg: 4200,
        status: 'Healthy',
        breakdown: [{ item: 'Condensing Tankless Unit + Descale Kit', cost: '$4,200' }],
        note: 'Installed 2024 with Douglas County permit.'
      }
    ],
    checklist: [
      { id: 'cr1', task: 'Schedule free hail drone check after 80104 storm swath ($0)', due: 'Immediate', done: false },
      { id: 'cr2', task: 'Annual vinegar flush on Navien tankless heater ($135)', due: 'Month 1', done: true }
    ],
    homeFaxLedger: [
      {
        id: 'hf-cr1',
        tier: 'gold',
        tierLabel: 'Municipal Permit Verified',
        date: 'May 19, 2024',
        title: 'Navien Tankless Water Heater & Gas Line Upgrade',
        vendor: 'Douglas County Building Dept • Permit #DG-2024-8821',
        cost: '$4,150',
        notes: 'Dedicated PVC intake/exhaust and recirculation loop inspected.'
      }
    ],
    qrTags: [
      {
        id: 'tag-cr1',
        tagNumber: 'TAG #01',
        location: 'Main Water Shutoff & PRV Valve',
        locationDetail: 'Finished Basement Utility Closet',
        emergencyAction: 'Close blue ball valve above pressure-reducing valve.',
        recallStatus: 'Clear • Replaced 2024',
        proName: 'High Plains Comfort Plumbing',
        proPhone: '303-555-0148'
      }
    ],
    documents: [
      {
        id: 'doc-cr1',
        category: 'Closing & Title',
        title: 'Douglas County Closing Disclosure & Deed',
        date: 'Jun 11, 2021',
        size: '2.1 MB • Offline Cached',
        summary: 'Purchase Price: $665,000 | Est. Current Value: $745,000 | Equity: $235,000.',
        highlights: ['No PMI (>31% equity verified)', 'HOA status letter archived']
      }
    ],
    warranties: [
      {
        id: 'w-cr1',
        appliance: 'Navien NPE-240A2 Tankless Water Heater',
        serial: 'NVN-2024-99410',
        installed: 'May 2024',
        expires: 'May 2039',
        daysRemaining: 4530,
        coverage: '15-Yr Heat Exchanger Warranty',
        alertEnabled: true
      }
    ]
  }
];

// --- AI CUSTOMER SERVICE TRIAGE INBOX SAMPLE DATA ---
const INITIAL_AI_INBOX = [
  {
    id: 'msg-1',
    clientName: 'Marcus & Elena T.',
    property: '21943 E 8th Ave, Aurora',
    timeAgo: '14 mins ago',
    status: 'auto_resolved',
    category: 'Routine Maintenance & Warranty',
    question:
      'Hey! What size furnace filter does our Aurora house take, and is our Whirlpool stove part of any recall?',
    aiReply:
      'Hi Marcus & Elena! Your Carrier 96% furnace at 21943 E 8th Ave uses a 20x25x4 MERV-11 pleated filter (last changed Apr 12, 2026). Also, our weekly CPSC recall sweep checked your 2023 Whirlpool Gas Range (Model WFG550S0LZ) this Monday—0 recalls found. Both specs are saved under Tag #02 and Tag #03 in your HomeFax Vault!'
  },
  {
    id: 'msg-2',
    clientName: 'Derrick H.',
    property: '19204 E Lehigh Pl, Aurora',
    timeAgo: '42 mins ago',
    status: 'auto_resolved',
    category: 'Mortgage Servicer & PMI Question',
    question: 'Where do I log in to pay my mortgage this month and how close am I to dropping PMI?',
    aiReply:
      'Hi Derrick! You can tap the "Pay Mortgage (UWM)" button right on your Home Pulse screen to open YourMortgageOnline.com directly. Based on your synced statement and current Arapahoe County valuation, you are ~11 months away from 80% LTV—we will automatically notify you when you are eligible to request PMI removal.'
  },
  {
    id: 'msg-3',
    clientName: 'Sarah & Devon K.',
    property: '277 S Larkspur Dr, Castle Rock',
    timeAgo: '1 hr ago',
    status: 'escalated',
    escalationReason: 'High-Value Transaction + Insurance Claim Strategy',
    question:
      'We got a $31,000 roof insurance estimate after the Castle Rock hailstorm, AND we are thinking about selling this spring to buy a $925k ranch in Parker. Should we finish the roof claim before listing or credit the buyer?',
    aiDraftSuggestion:
      'Drafted Note for Brandon: Client has $235k equity in 80104 + an active $31k RCV hail claim. Recommend completing Class 4 roof replacement prior to spring listing to maximize retail buyer appeal & insurance insurability, while pre-underwriting a bridge/move-up loan via Central Park Mortgage.'
  },
  {
    id: 'msg-4',
    clientName: 'Carlos M.',
    property: '4812 S Nucla St, Aurora',
    timeAgo: '3 hrs ago',
    status: 'escalated',
    escalationReason: 'Rate-and-Term Refi + HELOC Structuring',
    question:
      'We want to pull $65k out for a basement finish without losing our 3.25% first mortgage. Can you run a HELOC vs. cash-out refi comparison for us?',
    aiDraftSuggestion:
      'Drafted Note for Brandon: Preserve client’s 3.25% first lien; model a standalone fixed-rate second lien / HELOC through Central Park Mortgage and attach the 2026 basement permit valuation boost in their HomeFax ledger.'
  }
];

// --- VETTED LOCAL PROS ("BRANDON'S BLACK BOOK") ---
const LOCAL_PROS = [
  {
    id: 'pro-1',
    name: 'Front Range Summit Roofing',
    category: 'Roofing & Hail',
    contact: 'Marcus Vance, Lead Estimator',
    phone: '303-555-0192',
    serviceArea: 'Aurora, Centennial, Parker & Denver Metro',
    diagnosticFee: '$0 Drone & Hail Inspection',
    insuranceVerified: 'CO Reg #RF-88412 • $2M GL + Workers Comp',
    rating: '4.9 (142 Client Jobs)',
    notes: 'Specializes in Class 4 impact-resistant shingle upgrades and Xactimate insurance claim documentation.'
  },
  {
    id: 'pro-2',
    name: 'High Plains Comfort HVAC & Plumbing',
    category: 'HVAC & Plumbing',
    contact: 'David Kowalski, Master Plumber',
    phone: '303-555-0148',
    serviceArea: 'Arapahoe, Douglas & Denver Counties',
    diagnosticFee: '$69 Service Call (Waived w/ Repair)',
    insuranceVerified: 'CO Master Plumber #MP-194022 • Insured',
    rating: '4.9 (210 Client Jobs)',
    notes: 'Same-day water heater replacements, tankless descaling, and Xcel rebate-qualified heat pump/furnace installs.'
  },
  {
    id: 'pro-3',
    name: 'Mile High Volt & Panel Electric',
    category: 'Electrical',
    contact: 'Elena Rostova, Master Electrician',
    phone: '720-555-0174',
    serviceArea: 'Denver, Aurora, Littleton',
    diagnosticFee: '$85 Troubleshooting / Free Panel Quotes',
    insuranceVerified: 'DORA Licensed #EC-0104882 • Bonded',
    rating: '5.0 (89 Client Jobs)',
    notes: '200-Amp service upgrades, Level-2 EV charger installs, and inspection GFCI/AFCI punch-list repairs.'
  },
  {
    id: 'pro-4',
    name: 'Centennial Turf & Sprinkler Care',
    category: 'Lawn & Sprinkler',
    contact: 'Trevor Jenkins',
    phone: '720-555-0133',
    serviceArea: 'Aurora 80015–80018, Castle Rock, Highlands Ranch',
    diagnosticFee: '$55 Spring Activation / Blowout',
    insuranceVerified: 'CO Dept of Ag Licensed • $1M Liability',
    rating: '4.8 (115 Client Jobs)',
    notes: 'Backflow preventer testing, smart Rachio controller setups, and seasonal aeration.'
  },
  {
    id: 'pro-5',
    name: 'Rockies Radon & Structural Diagnostics',
    category: 'Foundation & Radon',
    contact: 'Grant Holloway, PE',
    phone: '303-555-0161',
    serviceArea: 'Front Range Corridor',
    diagnosticFee: '$150 Radon Mitigation Audit / $350 Structural',
    insuranceVerified: 'NRPP Certified • Licensed Structural PE',
    rating: '4.9 (64 Client Jobs)',
    notes: 'Expansive bentonite soil drainage grading, helical piers, and sub-slab radon mitigation.'
  }
];

const COUNTY_RATES = [
  { name: 'Arapahoe', rate: 0.0055, label: 'Arapahoe County (~0.55%)' },
  { name: 'Douglas', rate: 0.0058, label: 'Douglas County (~0.58%)' },
  { name: 'Denver', rate: 0.0052, label: 'Denver County (~0.52%)' },
  { name: 'Jefferson', rate: 0.0056, label: 'Jefferson County (~0.56%)' }
];

// Visual-only: editorial cover tones for the Social Design Feed (no data/logic impact)
const TAG_COVERS = {
  Kitchen: { from: '#7C2D12', to: '#C2410C', Icon: Flame },
  'Living Room': { from: '#1F2937', to: '#57534E', Icon: Paintbrush },
  Garage: { from: '#0F172A', to: '#475569', Icon: Wrench },
  Exterior: { from: '#064E3B', to: '#059669', Icon: Home },
  Appliance: { from: '#1E3A8A', to: '#3B82F6', Icon: Droplets }
};
const DEFAULT_COVER = { from: '#334155', to: '#64748B', Icon: Sparkles };

// --- 3-ROLE ONBOARDING (DEMO SIGN-IN) ---
const ROLE_OPTIONS = [
  {
    id: 'current',
    title: 'Current Homeowner',
    subtitle: 'Track equity, maintenance & your HomeFax record',
    Icon: Home,
    startTab: 'pulse',
    headline: 'Welcome home.',
    loginSub: 'Sign in to see your equity, Home Grade and next best action.',
    emailPlaceholder: 'you@example.com'
  },
  {
    id: 'future',
    title: 'Future Homeowner',
    subtitle: 'Build credit readiness & save toward the keys',
    Icon: KeyRound,
    startTab: 'credit',
    headline: 'Your path to the keys.',
    loginSub: 'Sign in to continue your credit & down-payment readiness plan.',
    emailPlaceholder: 'you@example.com'
  },
  {
    id: 'pro',
    title: 'Real Estate Professional',
    subtitle: 'AI client inbox, vetted pros & sponsor ROI',
    Icon: Briefcase,
    startTab: 'pros',
    headline: 'Your client command center.',
    loginSub: 'Sign in to review escalations and your Black Book.',
    emailPlaceholder: 'agent@brokerage.com'
  }
];

// --- APPLE-STYLE MOTION (pure CSS keyframes — no extra dependencies) ---
const MOTION_CSS = `
@keyframes rhFadeUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
@keyframes rhFade { from { opacity: 0; } to { opacity: 1; } }
@keyframes rhSheetUp { from { opacity: 0; transform: translateY(40px) scale(0.985); } to { opacity: 1; transform: none; } }
.rh-fade-up { animation: rhFadeUp 0.42s cubic-bezier(0.22, 1, 0.36, 1) both; }
.rh-fade { animation: rhFade 0.36s ease-out both; }
.rh-sheet-up { animation: rhSheetUp 0.46s cubic-bezier(0.22, 1, 0.36, 1) both; }
.rh-overlay { animation: rhFade 0.25s ease-out both; }
.rh-app button, .rh-app a, .rh-press {
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.2s, color 0.2s, box-shadow 0.2s, opacity 0.2s, border-color 0.2s;
  -webkit-tap-highlight-color: transparent;
}
.rh-app button:not(:disabled):active, .rh-app a:active, .rh-press:active { transform: scale(0.98); }
@media (prefers-reduced-motion: reduce) {
  .rh-fade-up, .rh-fade, .rh-sheet-up, .rh-overlay { animation: none; }
  .rh-app button:active, .rh-app a:active, .rh-press:active { transform: none; }
}
`;

// Utility formatter
const formatCurrency = (num) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(Math.round(num || 0));

export default function App() {
  // Navigation & Global State
  const [activeTab, setActiveTab] = useState('pulse'); // 'pulse' | 'credit' | 'cost' | 'vault' | 'social' | 'pros'
  const [themeMode, setThemeMode] = useState('light'); // 'light' (Quiet Luxury) | 'dark' (Midnight Obsidian)
  const [activeAgentKey, setActiveAgentKey] = useState('brandon'); // 'brandon' | 'jamie'
  const [properties, setProperties] = useState(INITIAL_PROPERTIES);
  const [selectedPropId, setSelectedPropId] = useState(null);
  const [showSearchScreen, setShowSearchScreen] = useState(false);
  const [ownershipByPropId, setOwnershipByPropId] = useState({});
  const [showOwnershipModal, setShowOwnershipModal] = useState(false);
  const [showPropDropdown, setShowPropDropdown] = useState(false);
  const [showInstallBanner, setShowInstallBanner] = useState(true);
  const [addressSearchInput, setAddressSearchInput] = useState('');
  const [searchError, setSearchError] = useState('');

  const currentOwnershipStatus = selectedPropId
  ? ownershipByPropId[selectedPropId] ?? null
  : null;
  const canEditProperty = currentOwnershipStatus === 'owned';

  // Dual-Score Engine: Rolling 0-100 Grade + Uncapped Lifetime XP & Streak (Zeroed Baseline)
  const [homeXp, setHomeXp] = useState(0);
  const [streakWeeks, setStreakWeeks] = useState(0);

  // User Overrides, Separate Researched Homes & First-Click Tips
  const [homeOverrides, setHomeOverrides] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('rh_home_overrides')) || {
        estimatedValue: null,
        mortgageBalance: null,
        yearBuilt: null,
      };
    } catch {
      return { estimatedValue: null, mortgageBalance: null, yearBuilt: null };
    }
  });

  const [researchedHomes, setResearchedHomes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('rh_researched_homes')) || [];
    } catch {
      return [];
    }
  });

  const [showResearchDrawer, setShowResearchDrawer] = useState(false);

  const [seenTips, setSeenTips] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('rh_seen_tips')) || {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem('rh_home_overrides', JSON.stringify(homeOverrides));
  }, [homeOverrides]);

  useEffect(() => {
    localStorage.setItem('rh_researched_homes', JSON.stringify(researchedHomes));
  }, [researchedHomes]);

  useEffect(() => {
    localStorage.setItem('rh_seen_tips', JSON.stringify(seenTips));
  }, [seenTips]);

  const triggerFirstClickTip = (tipKey, message, isReadyForTip = true) => {
    // Only surface micro-tips after user is signed in and on the Pulse screen
    if (!isReadyForTip || activeTab !== 'pulse' || seenTips[tipKey]) return;
    setSeenTips((prev) => ({ ...prev, [tipKey]: true }));
    alert(message);
  };
  const [dailyPulseIdx, setDailyPulseIdx] = useState(0);
  const [leadClicks, setLeadClicks] = useState(19);
  const [votedPostIds, setVotedPostIds] = useState([]);
  const [upgradeFeed, setUpgradeFeed] = useState([
    {
      id: 'up-1',
      author: 'Jordan & Taylor M.',
      area: 'Aurora 80018',
      title: 'Matte-Black Board & Batten Accent Wall',
      cost: '$240 DIY',
      xpEarned: 35,
      votes: 48,
      tag: 'Living Room',
      comments: [
        { id: 'cm-1', author: 'Sarah K.', text: 'Love the matte contrast! What paint sheen did you use?' },
        { id: 'cm-2', author: 'Jordan & Taylor M.', text: 'Sherwin-Williams Iron Ore in Eggshell!' }
      ]
    },
    {
      id: 'up-2',
      author: 'Chris D.',
      area: 'Castle Rock 80104',
      title: 'Full 3-Coat Epoxy Garage Floor + LED Strips',
      cost: '$1,850 Pro',
      xpEarned: 80,
      votes: 63,
      tag: 'Garage',
      comments: [
        { id: 'cm-3', author: 'Derrick H.', text: 'Cleanest garage on the block. Who did your epoxy?' }
      ]
    }
  ]);

  // V5 Social Hub: Comments, New Post & Phone Contact Sync
  const [socialSubView, setSocialSubView] = useState('feed'); // 'feed' | 'invite'
  const [expandedCommentsId, setExpandedCommentsId] = useState(null);
  const [commentDraft, setCommentDraft] = useState('');
  const [showNewPostModal, setShowNewPostModal] = useState(false);
  const [newPostForm, setNewPostForm] = useState({ title: '', tag: 'Kitchen', cost: '' });
  const [contactsSynced, setContactsSynced] = useState(false);
  const [invitedContactIds, setInvitedContactIds] = useState([]);
  const phoneContacts = [
    { id: 'ct-1', name: 'Devon Brooks', note: 'Homeowner • Aurora', phone: '720-555-0112' },
    { id: 'ct-2', name: 'Hannah Morales', note: 'First-Time Buyer • Denver', phone: '303-555-0167' },
    { id: 'ct-3', name: 'Trevor Nguyen', note: 'Homeowner • Parker', phone: '720-555-0194' },
    { id: 'ct-4', name: 'Rachel Kim', note: 'Pre-Buyer • Centennial', phone: '303-555-0142' }
  ];

  // V5 Pre-Buyer Readiness & Credit Score Estimator State
  const [creditUtilPct, setCreditUtilPct] = useState(18);
  const [onTimePct, setOnTimePct] = useState(99);
  const [savedDownPayment, setSavedDownPayment] = useState(28500);
  const downPaymentGoal = 35000;
  const estCreditScore = useMemo(() => {
    const base = 690;
    const utilBonus = Math.round((30 - creditUtilPct) * 1.4);
    const payBonus = Math.round((onTimePct - 90) * 4);
    return Math.min(850, Math.max(540, base + utilBonus + payBonus));
  }, [creditUtilPct, onTimePct]);

  // UI & Pulse Helpers
  const [lookupInput, setLookupInput] = useState('');
  const [lookupToast, setLookupToast] = useState(null);
  const [showAiGuessDetails, setShowAiGuessDetails] = useState(true);
  const [refineModalOpen, setRefineModalOpen] = useState(false);
  const [expandedComponentId, setExpandedComponentId] = useState(null);
  const [costMode, setCostMode] = useState('compare');
  const [tradeInEstValue, setTradeInEstValue] = useState(INITIAL_PROPERTIES[0].estimatedValue);

  const [homeA, setHomeA] = useState({
    label: 'Home A (Current Home)',
    price: INITIAL_PROPERTIES[0].estimatedValue,
    downPct: 20,
    rate: 6.125,
    county: 'Arapahoe',
    hoa: 65,
    insurance: 225
  });
  const [homeB, setHomeB] = useState({
    label: 'Home B (Move-Up Option)',
    price: 725000,
    downPct: 20,
    rate: 6.125,
    county: 'Douglas',
    hoa: 110,
    insurance: 280
  });
  const [nextPlan, setNextPlan] = useState({
    targetPrice: 750000,
    sellingCostsPct: 6,
    targetRate: 6.125,
    county: 'Douglas',
    hoa: 95
  });

  // Tab 3: HomeFax, QR Tags & Vault State
  const [vaultSubView, setVaultSubView] = useState('homefax'); // 'homefax' | 'qrtags' | 'docs'
  const [homeFaxFilter, setHomeFaxFilter] = useState('all'); // 'all' | 'gold' | 'green' | 'blue'
  const [vaultFilter, setVaultFilter] = useState('All');
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [selectedQrTag, setSelectedQrTag] = useState(null);
  const [showOpenHouseQrModal, setShowOpenHouseQrModal] = useState(false);
  const [showLogHomeFaxModal, setShowLogHomeFaxModal] = useState(false);
  const [newLogForm, setNewLogForm] = useState({
    tier: 'green',
    title: '',
    vendor: '',
    cost: '',
    notes: ''
  });
  const [showScannerModal, setShowScannerModal] = useState(false);
  const [scannerStep, setScannerStep] = useState('ready'); // 'ready' | 'scanning' | 'decoded'
  const [showAddWarrantyModal, setShowAddWarrantyModal] = useState(false);
  const [newWarrantyForm, setNewWarrantyForm] = useState({
    appliance: '',
    serial: '',
    expires: 'Sep 2030',
    coverage: '5-Yr Parts + CPSC Recall Watch'
  });

  // Tab 4: AI Triage Inbox & Black Book State
  const [proSubView, setProSubView] = useState('ai_inbox'); // 'ai_inbox' | 'directory'
  const [aiInbox, setAiInbox] = useState(INITIAL_AI_INBOX);
  const [inboxFilter, setInboxFilter] = useState('all'); // 'all' | 'escalated' | 'auto_resolved'
  const [proCategory, setProCategory] = useState('All');
  const [proSearch, setProSearch] = useState('');

  // Servicer Launcher & Modals
  const [showServicerModal, setShowServicerModal] = useState(false);
  const [statementSyncDone, setStatementSyncDone] = useState(false);
  const [activeActionModal, setActiveActionModal] = useState(null);
  const [actionSubmitted, setActionSubmitted] = useState(false);
  const [showAddPropertyModal, setShowAddPropertyModal] = useState(false);
  const [newPropertyAddress, setNewPropertyAddress] = useState('');
  const [newPropertyCounty, setNewPropertyCounty] = useState('Arapahoe');
  const [newPropertyValue, setNewPropertyValue] = useState('565000');
  const [showLegalDrawer, setShowLegalDrawer] = useState(false);

  // V6 Onboarding, Demo Sign-In & Decluttered Pulse
  const [isAuthed, setIsAuthed] = useState(false);
  const [authStep, setAuthStep] = useState('role'); // 'role' | 'login'
  const [authRole, setAuthRole] = useState(null); // 'current' | 'future' | 'pro'
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [pulseView, setPulseView] = useState('home'); // 'home' | 'report'
  const [nextActionTaskId, setNextActionTaskId] = useState(null);
  const mainScrollRef = useRef(null);

  const activeAgent = AGENT_PROFILES[activeAgentKey] || AGENT_PROFILES.brandon;

  const currentProperty = useMemo(
    () => properties.find((p) => p.id === selectedPropId) || null,
    [properties, selectedPropId]
  );

  const effectiveMetrics = useMemo(
    () =>
      getEffectiveHomeMetrics({
        ...currentProperty,
        overrides: {
          ...currentProperty?.overrides,
          estimatedValue: homeOverrides.estimatedValue,
          mortgageBalance: homeOverrides.mortgageBalance,
        },
      }),
    [currentProperty, homeOverrides.estimatedValue, homeOverrides.mortgageBalance]
  );

  const estimatedEquity = effectiveMetrics.equity ?? 0;
  const isUnderwater = effectiveMetrics.isUnderwater;

  // Sync calculators when property switches
  useEffect(() => {
    if (!currentProperty) return;
    setTradeInEstValue(effectiveMetrics.effectiveValue);
    setHomeA((prev) => ({
      ...prev,
      price: effectiveMetrics.effectiveValue,
      county: currentProperty?.county
    }));
  }, [currentProperty, effectiveMetrics.effectiveValue]);
  // --- TRADE-IN (INSTANT CASH OFFER) VS FULL RETAIL LISTING MATH ---
    const tradeInComparison = useMemo(() => {
    const cashGrossOffer = Math.round(tradeInEstValue * 0.875);
    const cashFeesAndRepairs = Math.round(cashGrossOffer * 0.065);
    const payoffBalance = effectiveMetrics.hasMortgageData
      ? effectiveMetrics.mortgageBalance
      : (currentProperty?.loanBalance ?? 0);
    const cashNetAfterPayoff = cashGrossOffer - cashFeesAndRepairs - payoffBalance;
    const retailSalePrice = tradeInEstValue;
    const retailClosingCosts = Math.round(retailSalePrice * 0.065);
    const retailNetAfterPayoff = retailSalePrice - retailClosingCosts - payoffBalance;
    const netAdvantage = retailNetAfterPayoff - cashNetAfterPayoff;
    return {
      cashGrossOffer,
      cashFeesAndRepairs,
      cashNetAfterPayoff,
      retailSalePrice,
      retailClosingCosts,
      retailNetAfterPayoff,
      netAdvantage
    };
  }, [tradeInEstValue, currentProperty?.loanBalance]);

  // --- MORTGAGE & TRUE COST-TO-OWN MATH ---
  const calcMonthly = (scenario) => {
    const loanAmount = scenario.price * (1 - scenario.downPct / 100);
    const monthlyRate = scenario.rate / 100 / 12;
    const n = 360;
    const pi =
      monthlyRate > 0
        ? (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, n))) / (Math.pow(1 + monthlyRate, n) - 1)
        : loanAmount / n;
    const countyObj = COUNTY_RATES.find((c) => c.name === scenario.county) || COUNTY_RATES[0];
    const tax = (scenario.price * countyObj.rate) / 12;
    const pmi = scenario.downPct < 20 ? (loanAmount * 0.0045) / 12 : 0;
    const total = pi + tax + scenario.insurance + scenario.hoa + pmi;
    return {
      loanAmount,
      pi,
      tax,
      insurance: scenario.insurance,
      hoa: scenario.hoa,
      pmi,
      total
    };
  };

  const metricsA = useMemo(() => calcMonthly(homeA), [homeA]);
  const metricsB = useMemo(() => calcMonthly(homeB), [homeB]);

  const nextPurchaseMetrics = useMemo(() => {
    if (!currentProperty) {
      return { sellingCosts: 0, netProceeds: 0, downPct: 20, total: 0 };
    }
    const sellingCosts = currentProperty.estimatedValue * (nextPlan.sellingCostsPct / 100);
    const netProceeds = Math.max(0, currentProperty.estimatedValue - currentProperty.loanBalance - sellingCosts);
    const downPct =
      nextPlan.targetPrice > 0 ? Math.min(80, Math.round((netProceeds / nextPlan.targetPrice) * 100)) : 20;
    const est = calcMonthly({
      price: nextPlan.targetPrice,
      downPct,
      rate: nextPlan.targetRate,
      county: nextPlan.county,
      hoa: nextPlan.hoa,
      insurance: 275
    });
    return {
      sellingCosts,
      netProceeds,
      downPct,
      ...est
    };
  }, [currentProperty, nextPlan]);

  // --- HANDLERS ---
  const triggerAddressSmartGuess = (rawAddress) => {
    const query = rawAddress.trim();
    if (!query) return;
    const existing = properties.find((p) => p.address.toLowerCase().includes(query.toLowerCase()));
    if (existing) {
      setSelectedPropId(existing.id);
      setLookupInput('');
      setShowAiGuessDetails(true);
      setLookupToast(`AI Smart-Guess synced public records for ${existing.shortName}`);
      setTimeout(() => setLookupToast(null), 3500);
      return;
    }
    const isDouglas = /castle rock|parker|highlands ranch|80104|80134|80126/i.test(query);
    const isDenver = /denver|802/i.test(query);
    const county = isDouglas ? 'Douglas' : isDenver ? 'Denver' : 'Arapahoe';
    const taxRate = isDouglas ? 0.0058 : isDenver ? 0.0052 : 0.0055;
    const estVal = 545000;
    const newId = `prop-${Date.now()}`;
    const generatedProp = {
      ...INITIAL_PROPERTIES[0],
      id: newId,
      address: query,
      shortName: query.split(',')[0],
      cityZip: query.includes(',') ? query.split(',').slice(1).join(',').trim() : `${county} County, CO`,
      county,
      taxRate,
      yearBuilt: 2023,
      sqft: 2520,
      estimatedValue: estVal,
      loanBalance: 438000,
      healthScore: 91,
      aiGuessSummary: {
        buildEra: '2023 Modern Production Build (~3 Yrs Old)',
        permitStatus: `${county} County Assessor Record Found • Original 2023 CO Verified`,
        roofInsight: 'Architectural Shingle Roof (~3 yrs old • ~22 yrs remaining life)',
        hvacInsight: '96% High-Efficiency Furnace & A/C (~3 yrs old • Active Mfr Parts Warranty)',
        exteriorInsight: 'Builder-grade south/west window trim nearing 3–5 yr re-caulk window'
      }
    };
    setProperties((prev) => [generatedProp, ...prev]);
    setSelectedPropId(newId);
    setLookupInput('');
    setShowAiGuessDetails(true);
    setLookupToast(`AI Smart-Guess built 2023 profile for ${generatedProp.shortName}`);
    setTimeout(() => setLookupToast(null), 4000);
  };

  const handleQuickAddressLookup = (e) => {
    e.preventDefault();
    triggerAddressSmartGuess(lookupInput);
  };

  const handleAddHomeFaxEntry = (e) => {
    e.preventDefault();
    if (!newLogForm.title.trim()) return;
    const tierLabels = {
      gold: 'Municipal Permit Verified',
      green: 'AI Receipt & Geo-Verified',
      blue: 'Owner-Logged DIY'
    };
    const newEntry = {
      id: `hf-${Date.now()}`,
      tier: newLogForm.tier,
      tierLabel: tierLabels[newLogForm.tier],
      date: 'Dec 15, 2026',
      title: newLogForm.title,
      vendor:
        newLogForm.vendor.trim() ||
        (newLogForm.tier === 'blue' ? 'Homeowner Maintenance Log' : 'AI Receipt OCR Verified'),
      cost: newLogForm.cost.trim() || '$0',
      notes: newLogForm.notes.trim() || 'Verified and timestamped into permanent HomeFax resale ledger.'
    };
    setProperties((prev) =>
      prev.map((prop) =>
        prop.id === currentProperty.id
          ? {
              ...prop,
              healthScore: Math.min(100, prop.healthScore + 2),
              homeFaxLedger: [newEntry, ...prop.homeFaxLedger]
            }
          : prop
      )
    );
    setHomeXp((xp) => xp + 25);
    setNewLogForm({ tier: 'green', title: '', vendor: '', cost: '', notes: '' });
    setShowLogHomeFaxModal(false);
    setLookupToast('Verified! +2 Home Grade & +25 XP earned.');
    setTimeout(() => setLookupToast(null), 3500);
  };

  const handleTakeOverEscalation = (msgId) => {
    setAiInbox((prev) =>
      prev.map((m) =>
        m.id === msgId
          ? {
              ...m,
              status: 'auto_resolved',
              aiReply: `${activeAgent.name} stepped in directly: "${m.aiDraftSuggestion.replace(
                /^Drafted Note for Brandon:\s*/i,
                ''
              )}"`
            }
          : m
      )
    );
    setLookupToast(`Response sent to client & logged in CRM!`);
    setTimeout(() => setLookupToast(null), 3500);
  };

  const toggleChecklistItem = (taskId) => {
    if (!canEditProperty) return;
    setProperties((prev) =>
      prev.map((prop) => {
        if (prop.id !== currentProperty.id) return prop;
        return {
          ...prop,
          checklist: prop.checklist.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t))
        };
      })
    );
  };

  const toggleWarrantyAlert = (warrantyId) => {
    if (!canEditProperty) return;
    setProperties((prev) =>
      prev.map((prop) => {
        if (prop.id !== currentProperty.id) return prop;
        return {
          ...prop,
          warranties: prop.warranties.map((w) =>
            w.id === warrantyId ? { ...w, alertEnabled: !w.alertEnabled } : w
          )
        };
      })
    );
  };

  const handleRunDemoStickerScan = () => {
    setScannerStep('scanning');
    setTimeout(() => {
      setScannerStep('decoded');
    }, 1100);
  };

  const handleSaveScannedWarranty = () => {
    const newItem = {
      id: `w-scan-${Date.now()}`,
      appliance: '2024 Whirlpool Smart Induction Range + Receipt',
      serial: 'WRS-9920411-CO',
      installed: 'Nov 2024',
      expires: 'Nov 2029',
      daysRemaining: 1425,
      coverage: '5-Yr Protection + Weekly CPSC Recall Watch',
      alertEnabled: true
    };
    if (!canEditProperty) return;
    
    setProperties((prev) =>
      prev.map((prop) =>
        prop.id === currentProperty.id ? { ...prop, warranties: [newItem, ...prop.warranties] } : prop
      )
    );
    setShowScannerModal(false);
    setScannerStep('ready');
    setLookupToast('Appliance + Receipt decoded & enrolled in CPSC recall sweep!');
    setTimeout(() => setLookupToast(null), 3500);
  };

  const handleAddCustomWarranty = (e) => {
    e.preventDefault();
    if (!newWarrantyForm.appliance.trim()) return;
    const item = {
      id: `w-custom-${Date.now()}`,
      appliance: newWarrantyForm.appliance,
      serial: newWarrantyForm.serial || 'MANUAL-ENTRY',
      installed: 'Logged Today',
      expires: newWarrantyForm.expires,
      daysRemaining: 730,
      coverage: newWarrantyForm.coverage,
      alertEnabled: true
    };
    if (!canEditProperty) return;
    
    setProperties((prev) =>
      prev.map((prop) =>
        prop.id === currentProperty.id ? { ...prop, warranties: [item, ...prop.warranties] } : prop
      )
    );
    setNewWarrantyForm({
      appliance: '',
      serial: '',
      expires: 'Dec 2030',
      coverage: '5-Yr Parts & Labor'
    });
    setShowAddWarrantyModal(false);
  };

  const handleAddPropertySubmit = (e) => {
    e.preventDefault();
    if (!newPropertyAddress.trim()) return;
    const rateObj = COUNTY_RATES.find((c) => c.name === newPropertyCounty) || COUNTY_RATES[0];
    const val = Number(newPropertyValue) || 550000;
    const id = `prop-${Date.now()}`;
    const newProp = {
      ...INITIAL_PROPERTIES[0],
      id,
      address: newPropertyAddress.trim(),
      shortName: newPropertyAddress.trim().split(',')[0],
      cityZip: `${newPropertyCounty} County, CO`,
      county: newPropertyCounty,
      taxRate: rateObj.rate,
      estimatedValue: val,
      loanBalance: Math.round(val * 0.68),
      healthScore: 88,
      documents: [
        {
          id: `doc-init-${Date.now()}`,
          category: 'Property Profile',
          title: 'Initial Property Vault & Tax Baseline',
          date: 'Created Today',
          size: 'Ready for Uploads',
          summary: `Property profile active for ${newPropertyAddress.trim()}. Upload Closing Disclosure or inspection reports anytime.`,
          highlights: ['Multi-property switcher enabled']
        }
      ]
    };
    setProperties((prev) => [...prev, newProp]);
    setSelectedPropId(id);
    setNewPropertyAddress('');
    setShowAddPropertyModal(false);
  };

  const openConciergeModal = (title, subtitle, defaultNote) => {
    setActionSubmitted(false);
    setActiveActionModal({ title, subtitle, defaultNote });
  };

  const renderComponentIcon = (type) => {
    switch (type) {
      case 'roof':
        return <Home className="w-4 h-4 text-[#B8932A]" strokeWidth={1.75} />;
      case 'hvac':
        return <Wind className="w-4 h-4 text-[#B8932A]" strokeWidth={1.75} />;
      case 'water':
        return <Droplets className="w-4 h-4 text-[#B8932A]" strokeWidth={1.75} />;
      default:
        return <Paintbrush className="w-4 h-4 text-[#B8932A]" strokeWidth={1.75} />;
    }
  };

  const completedTasksCount = currentProperty?.checklist?.filter((c) => c.done).length ?? 0;
  const checklistPct = Math.round((completedTasksCount / Math.max(1, currentProperty?.checklist?.length ?? 0)) * 100);

  const filteredPros = useMemo(() => {
    return LOCAL_PROS.filter((pro) => {
      const matchesCat = proCategory === 'All' || pro.category === proCategory;
      const matchesSearch =
        pro.name.toLowerCase().includes(proSearch.toLowerCase()) ||
        pro.category.toLowerCase().includes(proSearch.toLowerCase()) ||
        pro.notes.toLowerCase().includes(proSearch.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [proCategory, proSearch]);

  const filteredDocs = useMemo(() => {
    if (!currentProperty) return [];
    if (vaultFilter === 'All') return currentProperty.documents;
    return currentProperty.documents.filter((d) => d.category === vaultFilter);
  }, [currentProperty, vaultFilter]);

  const filteredHomeFax = useMemo(() => {
    if (!currentProperty) return [];
    if (homeFaxFilter === 'all') return currentProperty.homeFaxLedger;
    return currentProperty.homeFaxLedger.filter((item) => item.tier === homeFaxFilter);
  }, [currentProperty, homeFaxFilter]);

  const filteredInbox = useMemo(() => {
    if (inboxFilter === 'all') return aiInbox;
    return aiInbox.filter((m) => m.status === inboxFilter);
  }, [aiInbox, inboxFilter]);

  const escalatedCount = useMemo(() => aiInbox.filter((m) => m.status === 'escalated').length, [aiInbox]);

  const isLight = themeMode === 'light';

  // --- VISUAL DESIGN TOKENS (pure presentation; derived from isLight) ---
  // Light = "Quiet Luxury" (Alabaster canvas, white cards, slate hairlines)
  // Dark  = "Midnight Obsidian" (#0B0D10 canvas → #14171D cards → #1C212A nested)
  const ui = {
    page: isLight
      ? 'bg-[#E9ECEF] text-[#111827] selection:bg-[#059669]/20'
      : 'bg-[#060709] text-slate-100 selection:bg-emerald-400/25',
    shell: isLight
      ? 'bg-[#F8F9FA] text-[#111827] sm:border-slate-300/80 sm:shadow-[0_30px_80px_rgba(17,24,39,0.16)]'
      : 'bg-[#0B0D10] text-slate-100 sm:border-[#1C212A] sm:shadow-[0_30px_90px_rgba(0,0,0,0.8)]',
    card: isLight
      ? 'bg-white border border-slate-200/70 shadow-[0_1px_2px_rgba(16,24,40,0.03),0_12px_32px_-12px_rgba(16,24,40,0.10)]'
      : 'bg-[#14171D]/90 backdrop-blur-xl border border-white/[0.08] shadow-[0_12px_32px_-16px_rgba(0,0,0,0.6)]',
    nested: isLight ? 'bg-[#F8F9FA] border border-slate-200/80' : 'bg-[#1C212A] border border-white/10',
    nestedFlat: isLight ? 'bg-[#F8F9FA]' : 'bg-[#1C212A]',
    hover: isLight ? 'hover:bg-slate-50' : 'hover:bg-white/[0.03]',
    text: isLight ? 'text-[#111827]' : 'text-white',
    text2: isLight ? 'text-slate-600' : 'text-slate-300',
    muted: isLight ? 'text-slate-500' : 'text-slate-400',
    faint: isLight ? 'text-slate-400' : 'text-slate-500',
    divider: isLight ? 'border-slate-200/80' : 'border-white/10',
    dividerSoft: isLight ? 'border-slate-100' : 'border-white/5',
    gold: isLight ? 'text-[#8A6D1C]' : 'text-[#E5C158]',
    emerald: isLight ? 'text-[#047857]' : 'text-emerald-400',
    amber: isLight ? 'text-amber-700' : 'text-amber-300',
    track: isLight ? 'bg-slate-100' : 'bg-[#1C212A]',
    label: `text-[10px] font-semibold uppercase tracking-[0.14em] ${isLight ? 'text-slate-500' : 'text-slate-400'}`,
    input: isLight
      ? 'bg-white border border-slate-200 text-[#111827] placeholder-slate-400 focus:outline-none focus:border-[#059669] focus:ring-4 focus:ring-[#059669]/10'
      : 'bg-[#1C212A] border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400/60 focus:ring-4 focus:ring-emerald-400/10',
    cta: isLight
      ? 'bg-[#059669] hover:bg-[#047857] text-white shadow-[0_8px_20px_-8px_rgba(5,150,105,0.6)] active:scale-[0.98] transition-all duration-200'
      : 'bg-emerald-500 hover:bg-emerald-400 text-[#06281E] active:scale-[0.98] transition-all duration-200',
    ink: isLight
      ? 'bg-[#111827] hover:bg-black text-white active:scale-[0.98] transition-all duration-200'
      : 'bg-white hover:bg-slate-100 text-[#0B0D10] active:scale-[0.98] transition-all duration-200',
    ghost: isLight
      ? 'bg-white/80 backdrop-blur-xl border border-slate-200/80 text-[#111827] hover:bg-white active:scale-[0.98] transition-all duration-200'
      : 'bg-[#1C212A]/80 backdrop-blur-xl border border-white/10 text-slate-100 hover:bg-[#232936] active:scale-[0.98] transition-all duration-200',
    seg: isLight ? 'bg-slate-100/80 border border-slate-200/80' : 'bg-[#14171D] border border-white/10',
    segOn: isLight
      ? 'bg-white text-[#111827] shadow-[0_1px_3px_rgba(16,24,40,0.12)]'
      : 'bg-[#1C212A] text-white shadow-[0_1px_2px_rgba(0,0,0,0.4)] ring-1 ring-white/10',
    segOff: isLight ? 'text-slate-500 hover:text-[#111827]' : 'text-slate-400 hover:text-white',
    pillGold: isLight
      ? 'bg-[#D4AF37]/10 text-[#8A6D1C] ring-1 ring-inset ring-[#D4AF37]/30'
      : 'bg-[#D4AF37]/10 text-[#E5C158] ring-1 ring-inset ring-[#D4AF37]/25',
    pillEmerald: isLight
      ? 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200'
      : 'bg-emerald-400/10 text-emerald-300 ring-1 ring-inset ring-emerald-400/20',
    pillSky: isLight
      ? 'bg-sky-50 text-sky-700 ring-1 ring-inset ring-sky-200'
      : 'bg-sky-400/10 text-sky-300 ring-1 ring-inset ring-sky-400/20',
    pillAmber: isLight
      ? 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200'
      : 'bg-amber-400/10 text-amber-300 ring-1 ring-inset ring-amber-400/20',
    pillNeutral: isLight
      ? 'bg-slate-100 text-slate-600 ring-1 ring-inset ring-slate-200'
      : 'bg-white/5 text-slate-300 ring-1 ring-inset ring-white/10',
    chrome: isLight
      ? 'bg-white/75 backdrop-blur-xl border-slate-200/80'
      : 'bg-[#0B0D10]/75 backdrop-blur-xl border-white/10',
    overlay: isLight ? 'bg-slate-900/40 backdrop-blur-sm' : 'bg-black/70 backdrop-blur-sm',
    sheet: isLight
      ? 'bg-white border border-slate-200/80 shadow-[0_24px_60px_-12px_rgba(16,24,40,0.28)]'
      : 'bg-[#14171D] border border-white/10 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.8)]',
    closeBtn: isLight
      ? 'p-1.5 rounded-full text-slate-400 hover:text-[#111827] hover:bg-slate-100'
      : 'p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-white/5',
    range: isLight ? 'accent-[#059669]' : 'accent-emerald-400'
  };
  const fieldCls = `w-full rounded-xl px-3.5 py-2.5 text-[13px] transition ${ui.input}`;
  const modalWrap = `absolute inset-0 ${ui.overlay} z-40 flex items-end sm:items-center justify-center p-3 rh-overlay`;
  const modalSheet = `w-full rounded-[28px] p-6 space-y-4 rh-sheet-up ${ui.sheet}`;

  const handleUpvote = (postId) => {
    const already = votedPostIds.includes(postId);
    setVotedPostIds((prev) => (already ? prev.filter((id) => id !== postId) : [...prev, postId]));
    setUpgradeFeed((prev) =>
      prev.map((post) => (post.id === postId ? { ...post, votes: post.votes + (already ? -1 : 1) } : post))
    );
    if (!already) {
      setHomeXp((xp) => xp + 5);
      setLookupToast('+5 XP earned for supporting a neighborhood upgrade!');
      setTimeout(() => setLookupToast(null), 2500);
    }
  };

  const trackLeadClick = (proName) => {
    setLeadClicks((c) => c + 1);
    setLookupToast(`Lead #${leadClicks + 1} logged for ${proName} sponsor ROI report`);
    setTimeout(() => setLookupToast(null), 2800);
  };

  const handleAddComment = (postId) => {
    if (!commentDraft.trim()) return;
    setUpgradeFeed((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: [...(post.comments || []), { id: `cm-${Date.now()}`, author: 'You', text: commentDraft.trim() }]
            }
          : post
      )
    );
    setCommentDraft('');
    setHomeXp((xp) => xp + 5);
    setLookupToast('Comment posted! +5 XP earned.');
    setTimeout(() => setLookupToast(null), 2500);
  };

  const handleCreateUpgradePost = (e) => {
    e.preventDefault();
    if (!newPostForm.title.trim()) return;
    const newPost = {
      id: `up-${Date.now()}`,
      author: 'You',
      area: currentProperty.cityZip,
      title: newPostForm.title.trim(),
      cost: newPostForm.cost.trim() || 'DIY Upgrade',
      xpEarned: 50,
      votes: 1,
      tag: newPostForm.tag,
      comments: []
    };
    setUpgradeFeed((prev) => [newPost, ...prev]);
    setHomeXp((xp) => xp + 50);
    setNewPostForm({ title: '', tag: 'Kitchen', cost: '' });
    setShowNewPostModal(false);
    setLookupToast('Upgrade shared to community! +50 XP earned.');
    setTimeout(() => setLookupToast(null), 3200);
  };

  // --- V6: ROLE ONBOARDING & DEMO SIGN-IN ---
  const selectedRole = ROLE_OPTIONS.find((r) => r.id === authRole) || ROLE_OPTIONS[0];

  const handleRoleSelect = (roleId) => {
    setAuthRole(roleId);
    setAuthStep('login');
  };

  const handleDemoSignIn = (e) => {
    e.preventDefault();
    setActiveTab(selectedRole.startTab);
    if (selectedRole.id === 'pro') setProSubView('ai_inbox');
    setPulseView('home');
    setAuthPassword('');
    setIsAuthed(true);
    setLookupToast(`Signed in as ${selectedRole.title}`);
    setTimeout(() => setLookupToast(null), 2600);
  };

  const handleLogOut = () => {
    setIsAuthed(false);
    setAuthStep('role');
    setAuthRole(null);
    setAuthEmail('');
    setAuthPassword('');
    setShowPropDropdown(false);
    setShowLegalDrawer(false);
    setActiveActionModal(null);
    setPulseView('home');
    setActiveTab('pulse');
  };

  // --- V6: DECLUTTERED PULSE — NEXT BEST ACTION ---
  const hourNow = new Date().getHours();
  const greetingLine = `${hourNow < 12 ? 'Good morning' : hourNow < 18 ? 'Good afternoon' : 'Good evening'} • ${
    currentProperty?.cityZip || 'Colorado'
  }`;
  const firstOpenTask = currentProperty?.checklist?.find((t) => !t.done);
  const nextBestAction = currentProperty?.hailAlert?.active
    ? {
        isHail: true,
        title: `Hail tracked ${currentProperty?.hailAlert?.distance || ''} away — lock in a free roof & insurance check.`,
cta: '1-Tap Free Roof & Insurance Check'
      }
    : firstOpenTask
    ? {
        isHail: false,
        taskId: firstOpenTask.id,
        due: firstOpenTask.due,
        title: firstOpenTask.task,
        cta: 'Log it • +2 Grade, +25 XP'
      }
    : null;

  const handleNextBestAction = () => {
    if (!nextBestAction) return;
    if (nextBestAction.isHail) {
      openConciergeModal(
        'Request 1-Tap Free Drone Roof Check',
        `Property: ${currentProperty.address}`,
        `Hi ${activeAgent.name}, please schedule a complimentary roof & hail audit for ${currentProperty.address}.`
      );
      return;
    }
    setNextActionTaskId(nextBestAction.taskId);
    setNewLogForm({
      tier: 'blue',
      title: nextBestAction.title.replace(/\s*\([^)]*\)\s*$/, ''),
      vendor: '',
      cost: '',
      notes: ''
    });
    setShowLogHomeFaxModal(true);
  };

  // Wraps the existing HomeFax handler so a Next Best Action also checks off its 90-Day task
  const handleLogHomeFaxSubmit = (e) => {
    e.preventDefault();
    if (!canEditProperty) return;
    if (nextActionTaskId && newLogForm.title.trim()) toggleChecklistItem(nextActionTaskId);
    setNextActionTaskId(null);
    handleAddHomeFaxEntry(e);
  };

  // Scroll to top on tab / sub-view change (native app feel)
  useEffect(() => {
    if (mainScrollRef.current) mainScrollRef.current.scrollTop = 0;
  }, [activeTab, pulseView]);

  if (isAuthed && showSearchScreen) {
    const handleSearchSubmit = (e) => {
      e.preventDefault();
      const cleaned = addressSearchInput.trim();
      if (!cleaned) {
        setSearchError('Enter a Colorado street address, city, or ZIP to begin.');
        return;
      }

      const newId = `search-${Date.now()}`;
      const newProperty = {
        id: newId,
        address: cleaned,
        shortName: cleaned.split(',')[0],
        cityZip: '',
        county: '',
        taxRate: 0.0055,
        yearBuilt: null,
        sqft: null,
        estimatedValue: 0,
        loanBalance: 0,
        interestRate: 0,
        servicer: '',
        servicerUrl: '',
        escrowBalance: 0,
        pmiMonthly: 0,
        pmiDropMonths: 0,
        healthScore: null,
        hailAlert: { active: false, distance: '' }, // <-- prevents the crash
        overrides: {},
        components: [],
        checklist: [],
        homeFaxLedger: [],
        warranties: [],
        documents: [],
        qrTags: [],
        aiGuessSummary: {}
      };

      setSearchError('');
      setProperties((prev) => [newProperty, ...prev]);
      setSelectedPropId(newId);
      setShowOwnershipModal(true);
      setShowSearchScreen(false);
    };

    return (
      <div className={`min-h-screen flex items-center justify-center p-6 ${ui.bg}`}>
        <form
          onSubmit={handleSearchSubmit}
          className={`w-full max-w-md rounded-[24px] p-6 space-y-5 shadow-sm ${ui.card}`}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[12px] bg-gradient-to-br from-[#064E3B] to-[#059669] flex items-center justify-center text-white font-bold text-[13px] tracking-tight shadow-[0_8px_20px_-8px_rgba(5,150,105,0.6)] shrink-0">
              RH
            </div>
            <div>
              <h1 className={`text-[18px] font-semibold tracking-tight ${ui.text}`}>
                Search Any Colorado Property
              </h1>
              <p className={`text-[12px] ${ui.muted}`}>
                Enter an address to open its workspace.
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <label className={`${ui.label} block`}>Property Address</label>
            <input
              type="text"
              value={addressSearchInput}
              onChange={(e) => setAddressSearchInput(e.target.value)}
              placeholder="e.g., 1483 Wingfeather Ct, Castle Rock, CO"
              className={`w-full rounded-xl border px-3.5 py-2.5 text-[14px] outline-none transition ${ui.input || ''} ${ui.dividerSoft} ${ui.text}`}
            />
            {searchError && <p className="text-[12px] text-red-500 font-medium">{searchError}</p>}
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#064E3B] to-[#059669] text-white text-[14px] font-semibold cursor-pointer hover:opacity-95 transition shadow-[0_8px_20px_-8px_rgba(5,150,105,0.6)]"
          >
            Continue to Property
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className={`rh-app min-h-screen flex flex-col items-center justify-center sm:py-6 font-sans antialiased transition-colors duration-300 ${ui.page}`}>
      {showOwnershipModal && currentProperty && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="max-w-md w-full rounded-xl bg-white p-6 space-y-4 text-zinc-900 shadow-xl">
            <h2 className="text-lg font-semibold">Do you own this property?</h2>
            <p className="text-sm opacity-80">{currentProperty.address}</p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setOwnershipByPropId((prev) => ({
                    ...prev,
                    [currentProperty.id]: 'owned',
                  }));
                  setShowOwnershipModal(false);
                }}
                className="flex-1 px-4 py-2 rounded bg-black text-white"
              >
                I Own It (Full Edit)
              </button>
              <button
                type="button"
                onClick={() => {
                  setOwnershipByPropId((prev) => ({
                    ...prev,
                    [currentProperty.id]: 'research',
                  }));
                  setShowOwnershipModal(false);
                }}
                className="flex-1 px-4 py-2 rounded border border-zinc-300"
              >
                Just Researching (Read-Only)
              </button>
            </div>
          </div>
        </div>
      )}
      <style>{MOTION_CSS}</style>
      {/* DESKTOP CONTEXT, THEME TOGGLE & WHITE-LABEL SAAS PREVIEW SWITCHER */}
      <div
        className={`hidden sm:flex items-center gap-3 mb-4 pl-3 pr-1.5 py-1.5 rounded-full text-xs ${
          isLight
            ? 'bg-white/90 border border-slate-200/80 text-slate-600 shadow-[0_1px_2px_rgba(16,24,40,0.05)]'
            : 'bg-[#14171D] border border-white/10 text-slate-400'
        }`}
      >
        <Smartphone className="w-3.5 h-3.5 text-[#059669]" strokeWidth={1.75} />
        <span className={`font-semibold ${ui.text}`}>PWA V5 Prototype</span>
        <span className={`h-3.5 w-px ${isLight ? 'bg-slate-200' : 'bg-white/10'}`} />
        <button
          onClick={() => {
            alert('Theme Switcher: toggles between Quiet Luxury (light) and Obsidian Dark mode across your dashboard.');
            setThemeMode((m) => (m === 'light' ? 'dark' : 'light'));
          }}
          className={`font-medium flex items-center gap-1.5 px-2.5 py-1 rounded-full cursor-pointer transition ${
            isLight ? 'hover:bg-slate-100' : 'hover:bg-white/5'
          }`}
        >
          {isLight ? (
            <>
              <Moon className="w-3.5 h-3.5 text-slate-700" strokeWidth={1.75} />
              <span>Obsidian Dark</span>
            </>
          ) : (
            <>
              <Sun className="w-3.5 h-3.5 text-[#E5C158]" strokeWidth={1.75} />
              <span>Quiet Luxury Light</span>
            </>
          )}
        </button>
        <button
          onClick={() => setActiveAgentKey((prev) => (prev === 'brandon' ? 'jamie' : 'brandon'))}
          className={`font-medium flex items-center gap-1.5 px-2.5 py-1 rounded-full cursor-pointer transition ${ui.emerald} ${
            isLight ? 'hover:bg-emerald-50' : 'hover:bg-emerald-400/10'
          }`}
        >
          <UserCheck className="w-3.5 h-3.5" strokeWidth={1.75} />
          <span>{activeAgent.shortTitle} (Switch)</span>
        </button>
      </div>
      {/* MOBILE-FRAMED PWA SHELL (Max-Width 430px) */}
      <div
        className={`w-full max-w-[430px] h-[100dvh] sm:h-[860px] sm:rounded-[40px] sm:border-[6px] flex flex-col overflow-hidden relative transition-colors duration-300 ${ui.shell}`}
      >
        {!isAuthed ? (
          /* ===== V6: 3-ROLE ONBOARDING & DEMO SIGN-IN ===== */
          <div key={authStep} className="flex-1 flex flex-col overflow-y-auto px-6 pt-8 pb-8 rh-fade">
            <div className="flex items-center justify-between">
              {authStep === 'login' ? (
                <button
                  type="button"
                  onClick={() => setAuthStep('role')}
                  className={`flex items-center gap-1 -ml-2 px-2 py-1.5 rounded-full text-[15px] font-semibold cursor-pointer ${ui.emerald}`}
                >
                  <ChevronLeft className="w-5 h-5" />
                  <span>Back</span>
                </button>
              ) : (
                <div className="w-9 h-9 rounded-[11px] bg-gradient-to-br from-[#064E3B] to-[#059669] flex items-center justify-center text-white font-bold text-[12px] tracking-tight shadow-[0_8px_20px_-8px_rgba(5,150,105,0.6)]">
                  RH
                </div>
              )}
              <button
                type="button"
                onClick={() => setThemeMode((m) => (m === 'light' ? 'dark' : 'light'))}
                aria-label="Toggle theme"
                className={`w-9 h-9 flex items-center justify-center rounded-full cursor-pointer ${ui.pillNeutral}`}
              >
                {isLight ? <Moon className="w-4 h-4" strokeWidth={1.75} /> : <Sun className="w-4 h-4" strokeWidth={1.75} />}
              </button>
            </div>

            {authStep === 'role' ? (
              <div className="flex-1 flex flex-col">
                <div className="pt-12 pb-10 space-y-3 rh-fade-up">
                  <p className={ui.label}>The Responsible Homeowner</p>
                  <h1 className={`text-[32px] font-semibold tracking-tight leading-[1.1] ${ui.text}`}>
                    Who are you signing in as?
                  </h1>
                  <p className={`text-[14px] leading-relaxed ${ui.muted}`}>
                    Presented by {activeAgent.name}. Choose a role to personalize your home screen.
                  </p>
                </div>
                <div className="space-y-3">
                  {ROLE_OPTIONS.map((role, i) => {
                    const RoleIcon = role.Icon;
                    return (
                      <button
                        key={role.id}
                        type="button"
                        onClick={() => handleRoleSelect(role.id)}
                        style={{ animationDelay: `${80 + i * 60}ms` }}
                        className={`w-full text-left rounded-[24px] p-5 flex items-center gap-4 cursor-pointer rh-fade-up ${ui.card} ${ui.hover}`}
                      >
                        <div
                          className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                            isLight ? 'bg-emerald-50' : 'bg-emerald-400/10'
                          }`}
                        >
                          <RoleIcon className={`w-[22px] h-[22px] ${ui.emerald}`} strokeWidth={1.6} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className={`text-[16px] font-semibold tracking-tight ${ui.text}`}>{role.title}</p>
                          <p className={`text-[12px] mt-0.5 ${ui.muted}`}>{role.subtitle}</p>
                        </div>
                        <ChevronRight className={`w-5 h-5 shrink-0 ${ui.faint}`} />
                      </button>
                    );
                  })}
                </div>
                <p className={`mt-auto pt-10 text-[10px] leading-relaxed text-center ${ui.faint}`}>
                  {activeAgent.footerText}
                </p>
              </div>
            ) : (
              <form onSubmit={handleDemoSignIn} className="flex-1 flex flex-col">
                <div className="pt-10 pb-8 space-y-4 rh-fade-up">
                  <div
                    className={`w-14 h-14 rounded-[18px] flex items-center justify-center ${
                      isLight ? 'bg-emerald-50' : 'bg-emerald-400/10'
                    }`}
                  >
                    <selectedRole.Icon className={`w-6 h-6 ${ui.emerald}`} strokeWidth={1.6} />
                  </div>
                  <div className="space-y-2">
                    <p className={ui.label}>{selectedRole.title}</p>
                    <h1 className={`text-[32px] font-semibold tracking-tight leading-[1.1] ${ui.text}`}>
                      {selectedRole.headline}
                    </h1>
                    <p className={`text-[14px] leading-relaxed ${ui.muted}`}>{selectedRole.loginSub}</p>
                  </div>
                </div>
                <div className="space-y-3 rh-fade-up" style={{ animationDelay: '80ms' }}>
                  <label className="block">
                    <span className={`block text-[12px] font-medium mb-1.5 ${ui.text2}`}>Email</span>
                    <div className="relative">
                      <Mail className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 ${ui.faint}`} strokeWidth={1.75} />
                      <input
                        type="email"
                        autoComplete="email"
                        value={authEmail}
                        onChange={(e) => setAuthEmail(e.target.value)}
                        placeholder={selectedRole.emailPlaceholder}
                        className={`w-full rounded-2xl pl-11 pr-4 py-3.5 text-[15px] transition ${ui.input}`}
                      />
                    </div>
                  </label>
                  <label className="block">
                    <span className={`block text-[12px] font-medium mb-1.5 ${ui.text2}`}>Password</span>
                    <div className="relative">
                      <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 ${ui.faint}`} strokeWidth={1.75} />
                      <input
                        type="password"
                        autoComplete="current-password"
                        value={authPassword}
                        onChange={(e) => setAuthPassword(e.target.value)}
                        placeholder="••••••••"
                        className={`w-full rounded-2xl pl-11 pr-4 py-3.5 text-[15px] transition ${ui.input}`}
                      />
                    </div>
                  </label>
                </div>
                <div className="mt-auto pt-10 space-y-3 rh-fade-up" style={{ animationDelay: '140ms' }}>
                  <button type="submit" className={`w-full py-4 rounded-2xl font-semibold text-[15px] cursor-pointer ${ui.cta}`}>
                    Demo Sign In
                  </button>
                  <p className={`text-[11px] text-center leading-relaxed ${ui.faint}`}>
                    Demo mode — any email &amp; password works. Nothing is sent or stored.
                  </p>
                </div>
              </form>
            )}
          </div>
        ) : (
          <>
        {/* PWA "ADD TO HOME SCREEN" BANNER */}
        {showInstallBanner && (
          <div
            className={`px-4 py-2.5 flex items-center justify-between gap-3 shrink-0 border-b ${
              isLight ? 'bg-white border-slate-200/80' : 'bg-[#14171D] border-white/10'
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-8 h-8 rounded-[10px] bg-gradient-to-br from-[#064E3B] to-[#059669] flex items-center justify-center text-white font-bold text-[11px] shrink-0 tracking-tight">
                RH
              </div>
              <div className="truncate">
                <p className={`text-[12px] font-semibold truncate ${ui.text}`}>Install Responsible Homeowner PWA</p>
                <p className={`text-[11px] truncate ${ui.muted}`}>
                  Instant offline vault + Colorado hail & warranty alerts
                </p>
              </div>
            </div>
            <button onClick={() => setShowInstallBanner(false)} className={`${ui.closeBtn} cursor-pointer shrink-0`}>
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* MAIN STICKY HEADER */}
        <header className={`border-b px-4 pt-3.5 pb-3 space-y-3 shrink-0 z-20 ${ui.chrome}`}>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#9A7B22] flex items-center justify-center text-[#0B0D10] font-bold text-[11px] shrink-0 tracking-tight">
                {activeAgent.initials}
              </div>
              <div className="truncate">
                <h1 className={`text-[13px] font-semibold tracking-tight truncate ${ui.text}`}>
                  The Responsible Homeowner
                </h1>
                <p className={`text-[11px] truncate ${ui.muted}`}>
                  {activeAgent.name} • {selectedRole.title}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={() => setActiveTab('pros')}
                title="AI Support Triage & Black Book Pros"
                className={`text-[11px] font-medium flex items-center gap-1 pl-2 pr-2.5 py-1 rounded-full transition cursor-pointer ${
                  activeTab === 'pros' ? ui.pillGold : ui.pillNeutral
                }`}
              >
                <BookUser className="w-3 h-3" strokeWidth={1.75} />
                <span>Pros</span>
              </button>
              <button
                onClick={() => setShowLegalDrawer(true)}
                className={`text-[11px] font-medium flex items-center gap-1 pl-2 pr-2.5 py-1 rounded-full transition cursor-pointer ${ui.pillNeutral}`}
              >
                <Scale className="w-3 h-3" strokeWidth={1.75} />
                <span>{activeAgent.isWhiteLabelDemo ? 'SaaS' : 'AfBA'}</span>
              </button>
              <button
                onClick={handleLogOut}
                title="Log Out"
                aria-label="Log Out"
                className={`w-7 h-7 flex items-center justify-center rounded-full cursor-pointer ${ui.pillNeutral}`}
              >
                <LogOut className="w-3.5 h-3.5" strokeWidth={1.75} />
              </button>
            </div>
          </div>

          {/* Multi-Property Switcher Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowSearchScreen(true)}
              className={`w-full flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-left transition cursor-pointer ${ui.nested} ${ui.hover}`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <MapPin className={`w-4 h-4 shrink-0 ${ui.emerald}`} strokeWidth={1.75} />
                <div className="truncate">
                  {currentProperty ? (
                    <>
                      <p className={`text-[13px] font-semibold truncate ${ui.text}`}>
                        {currentProperty.address}
                      </p>
                      <p className={`text-[11px] tabular-nums ${ui.muted}`}>
                        {currentProperty?.county ? `${currentProperty?.county} County` : 'Colorado'}
                        {currentProperty?.yearBuilt ? ` • Built ${currentProperty?.yearBuilt}` : ''}
                        {currentProperty.sqft ? ` • ${currentProperty.sqft.toLocaleString()} sq ft` : ''}
                      </p>
                    </>
                  ) : (
                    <>
                      <p className={`text-[13px] font-semibold truncate ${ui.text}`}>
                        Search a Colorado property
                      </p>
                      <p className={`text-[11px] ${ui.muted}`}>
                        Tap to enter an address
                      </p>
                    </>
                  )}
                </div>
              </div>
              <ChevronDown
                className={`w-4 h-4 shrink-0 transition-transform ${ui.muted} ${showPropDropdown ? 'rotate-180' : ''}`}
              />
            </button>
            {showPropDropdown && (
              <div className={`absolute left-0 right-0 mt-2 rounded-2xl overflow-hidden z-30 rh-fade-up ${ui.sheet}`}>
                <div className={`px-3.5 py-2 border-b ${ui.divider} ${ui.label}`}>
                  Your Portfolio ({properties.length} {properties.length === 1 ? 'Property' : 'Properties'})
                </div>
                {properties.map((prop) => (
                  <button
                    key={prop.id}
                    onClick={() => {
                      setSelectedPropId(prop.id);
                      setShowPropDropdown(false);
                    }}
                    className={`w-full px-3.5 py-3 text-left flex items-center justify-between border-b ${ui.dividerSoft} ${ui.hover} transition cursor-pointer ${
                      prop.id === currentProperty?.id ? (isLight ? 'bg-emerald-50/60' : 'bg-emerald-400/[0.06]') : ''
                    }`}
                  >
                    <div className="min-w-0 pr-2">
                      <p className={`text-[13px] font-medium truncate ${ui.text}`}>{prop.address}</p>
                      <p className={`text-[11px] tabular-nums ${ui.muted}`}>
                        Est. Value {formatCurrency(prop.estimatedValue)} • Score {prop.healthScore}/100
                      </p>
                    </div>
                    {prop.id === currentProperty?.id && <Check className={`w-4 h-4 shrink-0 ${ui.emerald}`} />}
                  </button>
                ))}
                <button
                  onClick={() => {
                    setShowPropDropdown(false);
                    setShowAddPropertyModal(true);
                  }}
                  className={`w-full px-3.5 py-3 text-left flex items-center gap-2 text-[13px] font-semibold transition cursor-pointer ${ui.emerald} ${ui.hover}`}
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Another Property / Investment Home</span>
                </button>
              </div>
            )}
          </div>
        </header>

        {/* FLOATING TOAST FEEDBACK */}
        {lookupToast && (
          <div
            className={`mx-4 mt-3 px-3.5 py-2.5 rounded-2xl text-[12px] font-medium flex items-center gap-2 shrink-0 rh-fade-up ${
              isLight
                ? 'bg-[#111827] text-white shadow-[0_10px_30px_-10px_rgba(17,24,39,0.5)]'
                : 'bg-white text-[#0B0D10] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.8)]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
            <span className="truncate">{lookupToast}</span>
          </div>
        )}

        {/* SCROLLABLE MAIN VIEWPORT */}
        <main ref={mainScrollRef} className="flex-1 overflow-y-auto px-5 pt-5 pb-12">
          <div key={`${activeTab}-${pulseView}`} className="rh-fade-up space-y-6">
          {/* TAB 2: PRE-BUYER READINESS & CREDIT SCORE ESTIMATOR */}
          {activeTab === 'credit' && (
            <div className="space-y-4">
              <div className="relative overflow-hidden rounded-[24px] p-5 text-white bg-gradient-to-br from-[#064E3B] to-[#059669] shadow-[0_18px_40px_-18px_rgba(6,78,59,0.7)] space-y-4">
                <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-white/10 blur-2xl" />
                <div className="relative flex items-end justify-between gap-3">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.16em] text-emerald-100/80 font-semibold">
                      Educational Readiness Simulator
                    </span>
                    <h2 className="text-[17px] font-semibold mt-1 tracking-tight">Estimated Credit Score</h2>
                  </div>
                  <div className="text-right tabular-nums">
                    <span className="text-5xl font-semibold tracking-tight leading-none">{estCreditScore}</span>
                    <p className="text-[11px] text-emerald-100 font-medium mt-1">
                      {estCreditScore >= 740
                        ? 'Top Tier Rate Eligible'
                        : estCreditScore >= 680
                        ? 'Strong Conventional Tier'
                        : 'Building Momentum'}
                    </p>
                  </div>
                </div>
                <div className="relative w-full h-2 bg-black/20 rounded-full overflow-hidden ring-1 ring-inset ring-white/10">
                  <div
                    className="h-full rounded-full bg-white transition-all duration-300"
                    style={{ width: `${Math.round(((estCreditScore - 540) / 310) * 100)}%` }}
                  />
                </div>
                <p className="relative text-[11px] text-emerald-50/85 leading-relaxed">
                  Educational estimate only (no hard or soft credit pull performed). When you&apos;re ready, official
                  pre-approval routes through <strong className="font-semibold text-white">Central Park Mortgage (NMLS #2055356)</strong>.
                </p>
              </div>

              <div className={`rounded-[20px] p-5 space-y-5 ${ui.card}`}>
                <h3 className={ui.label}>Simulate Your Buying Readiness</h3>
                <div>
                  <div className="flex justify-between items-baseline text-[13px] mb-2">
                    <span className={ui.text2}>Credit Card Utilization</span>
                    <span className={`font-semibold tabular-nums ${ui.text}`}>{creditUtilPct}%</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="60"
                    value={creditUtilPct}
                    onChange={(e) => setCreditUtilPct(Number(e.target.value))}
                    className={`w-full cursor-pointer ${ui.range}`}
                  />
                </div>
                <div>
                  <div className="flex justify-between items-baseline text-[13px] mb-2">
                    <span className={ui.text2}>On-Time Payment History</span>
                    <span className={`font-semibold tabular-nums ${ui.emerald}`}>{onTimePct}%</span>
                  </div>
                  <input
                    type="range"
                    min="85"
                    max="100"
                    value={onTimePct}
                    onChange={(e) => setOnTimePct(Number(e.target.value))}
                    className={`w-full cursor-pointer ${ui.range}`}
                  />
                </div>
              </div>

              <div className={`rounded-[20px] p-5 space-y-4 ${ui.card}`}>
                <div className="flex items-end justify-between">
                  <div>
                    <p className={ui.label}>Down-Payment Goal</p>
                    <h4 className={`text-[17px] font-semibold tabular-nums mt-1 tracking-tight ${ui.text}`}>
                      {formatCurrency(savedDownPayment)}{' '}
                      <span className={`font-normal ${ui.faint}`}>/ {formatCurrency(downPaymentGoal)}</span>
                    </h4>
                  </div>
                  <span className={`text-[13px] font-semibold tabular-nums ${ui.emerald}`}>
                    {Math.min(100, Math.round((savedDownPayment / downPaymentGoal) * 100))}%
                  </span>
                </div>
                <input
                  type="range"
                  min="5000"
                  max="75000"
                  step="500"
                  value={savedDownPayment}
                  onChange={(e) => setSavedDownPayment(Number(e.target.value))}
                  className={`w-full cursor-pointer ${ui.range}`}
                />
                <button
                  onClick={() =>
                    openConciergeModal(
                      'Start Official Pre-Approval',
                      activeAgent.roleLine2,
                      `Hi ${activeAgent.name}, my estimated readiness score is ${estCreditScore} with ${formatCurrency(
                        savedDownPayment
                      )} saved toward down payment. I'd like to talk next steps!`
                    )
                  }
                  className={`w-full py-3.5 rounded-2xl font-semibold text-[13px] cursor-pointer transition ${ui.cta}`}
                >
                  I&apos;m Ready — Connect with {activeAgent.name}
                </button>
              </div>
            </div>
          )}

          {/* TAB 5: SOCIAL UPGRADE FEED, COMMENTS & CONTACT INVITE */}
          {activeTab === 'social' && (
            <div className="space-y-4">
              <div className={`p-1 rounded-2xl grid grid-cols-2 gap-1 ${ui.seg}`}>
                <button
                  onClick={() => setSocialSubView('feed')}
                  className={`py-2 px-2 rounded-xl text-[12px] font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                    socialSubView === 'feed' ? ui.segOn : ui.segOff
                  }`}
                >
                  <Heart className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>Design Feed</span>
                </button>
                <button
                  onClick={() => setSocialSubView('invite')}
                  className={`py-2 px-2 rounded-xl text-[12px] font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                    socialSubView === 'invite' ? ui.segOn : ui.segOff
                  }`}
                >
                  <Users className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>Sync & Invite</span>
                </button>
              </div>

              {socialSubView === 'feed' ? (
                <div className="space-y-5">
                  <button
                    onClick={() => setShowNewPostModal(true)}
                    className={`w-full py-3.5 px-3 rounded-2xl font-semibold text-[13px] flex items-center justify-center gap-1.5 cursor-pointer transition ${ui.cta}`}
                  >
                    <Plus className="w-4 h-4" />
                    <span>Share Your Home Upgrade (+50 XP)</span>
                  </button>

                  {upgradeFeed.map((post) => {
                    const isVoted = votedPostIds.includes(post.id);
                    const isCommentsOpen = expandedCommentsId === post.id;
                    const comments = post.comments || [];
                    const cover = TAG_COVERS[post.tag] || DEFAULT_COVER;
                    const CoverIcon = cover.Icon;

                    return (
                      <article key={post.id} className={`rounded-[20px] overflow-hidden ${ui.card}`}>
                        {/* Editorial cover */}
                        <div
                          className="relative h-44"
                          style={{ backgroundImage: `linear-gradient(135deg, ${cover.from}, ${cover.to})` }}
                        >
                          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.18),transparent_60%)]" />
                          <CoverIcon className="absolute inset-0 m-auto w-12 h-12 text-white/25" strokeWidth={1.25} />
                          <span className="absolute top-3 left-3 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/90 text-[#111827] backdrop-blur-md">
                            {post.tag}
                          </span>
                          <span className="absolute top-3 right-3 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-black/35 text-[#FDE68A] backdrop-blur-md tabular-nums">
                            +{post.xpEarned} XP
                          </span>
                          {/* Floating upvote pill */}
                          <button
                            onClick={() => handleUpvote(post.id)}
                            className={`absolute bottom-3 right-3 pl-3 pr-3.5 py-2 rounded-full text-[12px] font-semibold flex items-center gap-1.5 transition cursor-pointer tabular-nums backdrop-blur-md shadow-[0_8px_20px_-8px_rgba(0,0,0,0.45)] ${
                              isVoted ? 'bg-[#059669] text-white' : 'bg-white/95 text-[#111827] hover:bg-white'
                            }`}
                          >
                            <ThumbsUp className="w-3.5 h-3.5" strokeWidth={isVoted ? 2.25 : 1.75} />
                            <span>{post.votes} Upvotes</span>
                          </button>
                        </div>

                        <div className="p-4 space-y-3">
                          <p className={`text-[15px] font-semibold leading-snug tracking-tight ${ui.text}`}>
                            {post.title}
                          </p>
                          <div className="flex items-center justify-between gap-2">
                            <div className="min-w-0">
                              <p className={`text-[12px] font-medium truncate ${ui.text2}`}>{post.author}</p>
                              <p className={`text-[11px] truncate ${ui.muted}`}>
                                {post.area} • {post.tag} • {post.cost}
                              </p>
                            </div>
                            <button
                              onClick={() => setExpandedCommentsId(isCommentsOpen ? null : post.id)}
                              className={`shrink-0 px-3 py-1.5 rounded-full text-[12px] font-medium flex items-center gap-1.5 cursor-pointer transition ${
                                isCommentsOpen ? ui.pillEmerald : ui.pillNeutral
                              }`}
                            >
                              <MessageSquare className="w-3.5 h-3.5" strokeWidth={1.75} />
                              <span>{comments.length} Comments</span>
                            </button>
                          </div>

                          {isCommentsOpen && (
                            <div className={`rounded-2xl p-3 space-y-2.5 ${ui.nested}`}>
                              {comments.length === 0 ? (
                                <p className={`text-[12px] italic ${ui.faint}`}>Be the first to comment on this upgrade!</p>
                              ) : (
                                comments.map((cm) => (
                                  <div key={cm.id} className="text-[12px] leading-relaxed">
                                    <span className={`font-semibold ${ui.text}`}>{cm.author}: </span>
                                    <span className={ui.text2}>{cm.text}</span>
                                  </div>
                                ))
                              )}
                              <div className="flex items-center gap-2 pt-1">
                                <input
                                  type="text"
                                  value={commentDraft}
                                  onChange={(e) => setCommentDraft(e.target.value)}
                                  placeholder="Add a comment..."
                                  className={`flex-1 rounded-full px-3.5 py-2 text-[12px] transition ${ui.input}`}
                                />
                                <button
                                  onClick={() => handleAddComment(post.id)}
                                  className={`px-3.5 py-2 rounded-full font-semibold text-[12px] cursor-pointer transition ${ui.ink}`}
                                >
                                  Post
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-3">
                  <div className={`rounded-[20px] p-6 space-y-3 text-center ${ui.card}`}>
                    <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-br from-[#064E3B] to-[#059669] flex items-center justify-center">
                      <Users className="w-6 h-6 text-white" strokeWidth={1.75} />
                    </div>
                    <h3 className={`text-[15px] font-semibold tracking-tight ${ui.text}`}>
                      Sync Phone Contacts & Invite Friends
                    </h3>
                    <p className={`text-[12px] leading-relaxed ${ui.muted}`}>
                      Compare Home Grades, share DIY upgrades, and earn{' '}
                      <strong className={`font-semibold ${ui.emerald}`}>+50 XP</strong> for every neighbor or friend you
                      invite.
                    </p>
                    <button
                      onClick={() => {
                        setContactsSynced(true);
                        setLookupToast('4 contacts synced from your phonebook!');
                        setTimeout(() => setLookupToast(null), 2800);
                      }}
                      className={`w-full py-3 rounded-2xl font-semibold text-[13px] cursor-pointer transition ${
                        contactsSynced ? ui.ghost : ui.cta
                      }`}
                    >
                      {contactsSynced ? '✓ Phone Contacts Synced' : 'Sync Phone Contacts'}
                    </button>
                  </div>

                  {contactsSynced && (
                    <div className={`rounded-[20px] overflow-hidden ${ui.card}`}>
                      {phoneContacts.map((ct, i) => {
                        const invited = invitedContactIds.includes(ct.id);
                        return (
                          <div
                            key={ct.id}
                            className={`px-4 py-3 flex items-center justify-between gap-2 ${
                              i > 0 ? `border-t ${ui.dividerSoft}` : ''
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <div
                                className={`w-9 h-9 rounded-full flex items-center justify-center text-[12px] font-semibold shrink-0 ${
                                  isLight ? 'bg-slate-100 text-slate-600' : 'bg-[#1C212A] text-slate-300'
                                }`}
                              >
                                {ct.name
                                  .split(' ')
                                  .map((n) => n[0])
                                  .join('')}
                              </div>
                              <div className="min-w-0">
                                <p className={`text-[13px] font-semibold truncate ${ui.text}`}>{ct.name}</p>
                                <p className={`text-[11px] truncate tabular-nums ${ui.muted}`}>
                                  {ct.note} • {ct.phone}
                                </p>
                              </div>
                            </div>
                            <button
                              onClick={() => {
                                if (invited) return;
                                setInvitedContactIds((prev) => [...prev, ct.id]);
                                setHomeXp((xp) => xp + 50);
                                setLookupToast(`Invited ${ct.name}! +50 XP earned.`);
                                setTimeout(() => setLookupToast(null), 2800);
                              }}
                              className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold flex items-center gap-1 cursor-pointer shrink-0 transition ${
                                invited ? ui.pillEmerald : ui.ink
                              }`}
                            >
                              {invited ? (
                                <>
                                  <Check className="w-3 h-3" />
                                  <span>Sent</span>
                                </>
                              ) : (
                                <>
                                  <UserPlus className="w-3 h-3" />
                                  <span>Invite</span>
                                </>
                              )}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

         {/* TAB 1: HOME PULSE — APPLE-STYLE "TOP 3 ESSENTIALS" HOME */}
          {activeTab === 'pulse' && pulseView === 'home' && (() => {
            const dailyPulseItems = [
              {
                badge: 'Market Pulse',
                text: `${currentProperty?.county} County homes built around ${currentProperty?.yearBuilt} are holding steady value.`
              },
              {
                badge: 'Equity Watch',
                text: `You have ${formatCurrency(estimatedEquity)} in estimated equity based on ${formatCurrency(effectiveMetrics.effectiveValue)}.`
              },
              {
                badge: 'Weather & Roof',
                text: currentProperty?.hailAlert?.active.message
              }
            ];
            const activePulse = dailyPulseItems[dailyPulseIdx % dailyPulseItems.length];

            return (
              <div className="space-y-6">
                <p className={`${ui.label} px-1`}>{greetingLine}</p>

               {/* CARD 1 — EST. HOME EQUITY + MARKET PULSE (Apple Card style) */}
                <div className={`w-full text-left rounded-[28px] p-6 rh-press ${ui.card}`}>
                  <div className="flex items-start justify-between">
                    <p className={ui.label}>Est. Home Equity</p>
                    <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full tabular-nums ${ui.pillEmerald}`}>
                      <TrendingUp className="w-3 h-3 inline -mt-0.5 mr-1" strokeWidth={2} />
                      Live
                    </span>
                  </div>
                  <p className={`text-[44px] font-semibold tabular-nums tracking-tighter leading-none mt-3 ${ui.text}`}>
                    {formatCurrency(estimatedEquity)}
                  </p>
                  <p className={`text-[13px] tabular-nums mt-2 ${ui.muted}`}>
                    of {formatCurrency(effectiveMetrics.effectiveValue)} est. value
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <label className={`text-[11px] font-medium ${ui.muted}`}>
                      Your Value ($):
                    </label>
                    <input
                      type="number"
                      placeholder={String(effectiveMetrics.effectiveValue)}
                      value={homeOverrides.estimatedValue ?? ''}
                      onChange={(e) => {
                        const val = e.target.value;
                        const nextVal = val === '' ? null : Number(val);
                        setHomeOverrides((prev) => ({
                          ...prev,
                          estimatedValue: nextVal,
                        }));
                        setHomeA((prev) => ({
                          ...prev,
                          price: nextVal ?? currentProperty.estimatedValue,
                        }));
                      }}
                      className={`w-32 rounded-xl px-2.5 py-1 text-[12px] font-semibold tabular-nums border ${ui.input}`}
                    />
                    {homeOverrides.estimatedValue !== null && (
                      <button
                        type="button"
                        onClick={() => {
                          setHomeOverrides((prev) => ({ ...prev, estimatedValue: null }));
                          setHomeA((prev) => ({ ...prev, price: currentProperty.estimatedValue }));
                        }}
                        className={`text-[11px] underline cursor-pointer ${ui.muted}`}
                      >
                        Reset
                      </button>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setDailyPulseIdx((idx) => (idx + 1) % dailyPulseItems.length)}
                    className={`w-full text-left mt-5 pt-4 border-t ${ui.divider} flex items-center justify-between gap-3 cursor-pointer`}
                  >
                    <div className="min-w-0">
                      <p className={`text-[10px] font-semibold uppercase tracking-[0.14em] ${ui.gold}`}>
                        {activePulse.badge}
                      </p>
                      <p key={dailyPulseIdx} className={`text-[13px] leading-snug mt-0.5 rh-fade ${ui.text2}`}>
                        {activePulse.text}
                      </p>
                    </div>
                    <ChevronRight className={`w-4 h-4 shrink-0 ${ui.faint}`} />
                  </button>
                </div>

                {/* CARD 2 — ROLLING HOME GRADE + UNCAPPED XP & STREAK */}
                <div className="relative overflow-hidden rounded-[28px] p-6 text-white bg-gradient-to-br from-[#064E3B] to-[#059669] shadow-[0_24px_48px_-24px_rgba(6,78,59,0.8)] space-y-5">
                  <div className="pointer-events-none absolute -top-20 -right-16 w-56 h-56 rounded-full bg-white/10 blur-2xl" />
                  <div className="pointer-events-none absolute -bottom-24 -left-10 w-48 h-48 rounded-full bg-[#D4AF37]/15 blur-2xl" />
                  <div className="relative flex items-end justify-between gap-3">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.16em] text-emerald-100/80 font-semibold">
                        Rolling Home Grade
                      </p>
                      <p className="text-[13px] text-emerald-50/80 mt-1">Dual-Score System</p>
                    </div>
                    <div className="text-right tabular-nums leading-none">
                      <span className="text-[56px] font-semibold tracking-tighter">{currentProperty?.healthScore}</span>
                      <span className="text-[15px] text-emerald-100/70 font-medium">/100</span>
                    </div>
                  </div>
                  <div className="relative w-full h-2 rounded-full bg-black/20 ring-1 ring-inset ring-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-white transition-all duration-700 ease-out"
                      style={{ width: `${currentProperty?.healthScore}%` }}
                    />
                  </div>
                  <div className="relative flex items-center justify-between rounded-2xl bg-white/10 ring-1 ring-inset ring-white/15 backdrop-blur-xl px-4 py-3 text-[13px]">
                    <div className="flex items-center gap-1.5 font-semibold tabular-nums">
                      <Sparkles className="w-3.5 h-3.5 text-[#FDE68A]" strokeWidth={1.75} />
                      <span>{homeXp.toLocaleString()} XP</span>
                      <span className="text-emerald-100/70 font-normal">• Uncapped</span>
                    </div>
                    <span className="font-semibold text-[#FDE68A] tabular-nums">🔥 {streakWeeks}-Wk Streak</span>
                  </div>
                </div>

              {/* CARD 3 — NEXT BEST ACTION (single micro-task) */}
              <div className={`rounded-[28px] p-6 space-y-4 ${ui.card}`}>
                <div className="flex items-center justify-between">
                  <p className={ui.label}>Next Best Action</p>
                  {nextBestAction && !nextBestAction.isHail && (
                    <span className={`text-[11px] font-medium ${ui.muted}`}>{nextBestAction.due}</span>
                  )}
                </div>
                {nextBestAction ? (
                  <>
                    <p className={`text-[17px] font-semibold leading-snug tracking-tight ${ui.text}`}>
                      {nextBestAction.title}
                    </p>
                    <button
                      type="button"
                      onClick={handleNextBestAction}
                      className={`w-full py-4 rounded-2xl font-semibold text-[14px] flex items-center justify-center gap-2 rh-press ${
                        nextBestAction.isHail ? 'bg-[#B42318] hover:bg-[#912018] text-white' : ui.cta
                      }`}
                    >
                      {nextBestAction.isHail ? (
                        <ShieldCheck className="w-4 h-4" strokeWidth={1.75} />
                      ) : (
                        <Check className="w-4 h-4" strokeWidth={2.25} />
                      )}
                      <span>{nextBestAction.cta}</span>
                    </button>
                  </>
                ) : (
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#059669]" strokeWidth={1.5} />
                    <p className={`text-[15px] font-semibold ${ui.text}`}>You&apos;re all caught up. Nice work.</p>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => setPulseView('report')}
                className={`w-full rounded-2xl px-5 py-4 flex items-center justify-between rh-press ${ui.ghost}`}
              >
                <span className="text-[14px] font-semibold">View Full Home Report</span>
                <span className={`flex items-center gap-1 text-[12px] ${ui.muted}`}>
                  Systems, loan, recalls & plan
                  <ChevronRight className="w-4 h-4" />
                </span>
              </button>
              </div>
            );
          })()}
          
          {/* TAB 1B: FULL HOME REPORT (secondary items moved off the home screen) */}
          {activeTab === 'pulse' && pulseView === 'report' && (
            <>
              <div className="flex items-center justify-between px-1">
                <button
                  type="button"
                  onClick={() => setPulseView('home')}
                  className={`flex items-center gap-1 -ml-1 px-2 py-1.5 rounded-full text-[14px] font-semibold rh-press ${ui.emerald}`}
                >
                  <ChevronLeft className="w-5 h-5" />
                  <span>Home</span>
                </button>
                <span className={ui.label}>Full Home Report</span>
              </div>
              <div className={`rounded-[20px] px-4 py-3.5 flex items-center justify-between gap-3 ${ui.card}`}>
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
                      isLight ? 'bg-emerald-50' : 'bg-emerald-400/10'
                    }`}
                  >
                    <PiggyBank className={`w-[18px] h-[18px] ${ui.emerald}`} strokeWidth={1.75} />
                  </div>
                  <div className="min-w-0">
                    <p className={`text-[13px] font-semibold ${ui.text}`}>Suggested Monthly Home Reserve</p>
                    <p className={`text-[11px] truncate ${ui.muted}`}>Dishwasher ($115) • Roof ($95) • HVAC ($100)</p>
                  </div>
                </div>
                <span className={`text-[17px] font-semibold tabular-nums shrink-0 tracking-tight ${ui.text}`}>$310/mo</span>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between px-1">
                  <h3 className={ui.label}>Community Upgrade Showcase</h3>
                  <span className={`text-[11px] font-medium ${ui.emerald}`}>Upvote = +5 XP</span>
                </div>
                {upgradeFeed.map((post) => {
                  const isVoted = votedPostIds.includes(post.id);
                  return (
                    <div key={post.id} className={`rounded-[20px] p-3.5 flex items-center justify-between gap-3 ${ui.card}`}>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-[11px]">
                          <span className={`font-semibold ${ui.gold}`}>{post.tag}</span>
                          <span className={ui.faint}>•</span>
                          <span className={ui.muted}>{post.area}</span>
                        </div>
                        <p className={`text-[13px] font-semibold truncate mt-0.5 ${ui.text}`}>{post.title}</p>
                        <p className={`text-[11px] mt-0.5 ${ui.muted}`}>
                          By {post.author} • {post.cost} • +{post.xpEarned} XP
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleUpvote(post.id)}
                        className={`px-3 py-2 rounded-full text-[12px] font-semibold flex items-center gap-1.5 transition cursor-pointer shrink-0 tabular-nums ${
                          isVoted ? 'bg-[#059669] text-white' : ui.ghost
                        }`}
                      >
                        <ThumbsUp className="w-3.5 h-3.5" strokeWidth={isVoted ? 2.25 : 1.75} />
                        <span>{post.votes}</span>
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* UBER-STYLE AI ADDRESS SMART-GUESS */}
              <div className="space-y-2">
                <form
                  onSubmit={handleQuickAddressLookup}
                  className={`rounded-full pl-4 pr-1.5 py-1.5 flex items-center gap-2.5 transition ${
                    isLight
                      ? 'bg-white border border-slate-200 shadow-[0_6px_20px_-10px_rgba(16,24,40,0.18)] focus-within:border-[#111827]'
                      : 'bg-[#14171D] border border-white/10 focus-within:border-white/40'
                  }`}
                >
                  <Search className={`w-[18px] h-[18px] shrink-0 ${ui.text}`} strokeWidth={2} />
                  <input
                    type="text"
                    value={lookupInput}
                    onChange={(e) => setLookupInput(e.target.value)}
                    placeholder="Enter any CO address for AI Smart-Guess..."
                    className={`bg-transparent text-[14px] font-medium flex-1 min-w-0 py-2 focus:outline-none ${
                      isLight ? 'text-[#111827] placeholder-slate-400' : 'text-white placeholder-slate-500'
                    }`}
                  />
                  <button
                    type="submit"
                    className={`px-4 py-2.5 rounded-full text-[13px] font-semibold transition cursor-pointer shrink-0 ${ui.ink}`}
                  >
                    AI Guess
                  </button>
                </form>
                <div className={`flex items-center justify-between px-4 text-[11px] ${ui.muted}`}>
                  <span>Quick public-record test:</span>
                  <button
                    type="button"
                    onClick={() => triggerAddressSmartGuess('21943 E 8th Ave, Aurora, CO 80018')}
                    className={`font-medium cursor-pointer hover:underline ${ui.text2}`}
                  >
                    21943 E 8th Ave, Aurora (2023 Build) →
                  </button>
                </div>
              </div>

              <div className={`rounded-[20px] p-4 space-y-3 ${ui.card}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Bot className={`w-4 h-4 ${ui.gold}`} strokeWidth={1.75} />
                    <span className={ui.label}>AI Public-Record Smart-Guess</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      onClick={() => setRefineModalOpen(true)}
                      className={`text-[11px] px-2.5 py-1 rounded-full font-semibold cursor-pointer ${ui.pillGold}`}
                    >
                      Refine / Verify
                    </button>
                    <button
                      onClick={() => setShowAiGuessDetails((prev) => !prev)}
                      className={`text-[11px] font-medium cursor-pointer ${ui.muted}`}
                    >
                      {showAiGuessDetails ? 'Hide' : 'Show'}
                    </button>
                  </div>
                </div>
                <p className={`text-[14px] font-semibold tracking-tight ${ui.text}`}>
                  {currentProperty.aiGuessSummary.buildEra}
                </p>
                {showAiGuessDetails && (
                  <div className={`space-y-2 pt-3 border-t ${ui.divider} text-[12px] leading-relaxed ${ui.text2}`}>
                    <p className={`font-medium ${ui.emerald}`}>✓ {currentProperty.aiGuessSummary.permitStatus}</p>
                    <p>• {currentProperty.aiGuessSummary.roofInsight}</p>
                    <p>• {currentProperty.aiGuessSummary.hvacInsight}</p>
                    <p className={ui.amber}>• {currentProperty.aiGuessSummary.exteriorInsight}</p>
                  </div>
                )}
              </div>

              <div className={`rounded-[20px] p-4 space-y-3.5 ${ui.card}`}>
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <span className={ui.label}>Loan Servicer & PMI Tracker</span>
                    <h3 className={`text-[14px] font-semibold truncate mt-1 ${ui.text}`}>{currentProperty.servicer}</h3>
                  </div>
                  <button
                    onClick={() => setShowServicerModal(true)}
                    className={`px-4 py-2.5 rounded-full font-semibold text-[12px] flex items-center gap-1.5 shrink-0 cursor-pointer transition ${ui.ink}`}
                  >
                    <span>Pay Mortgage</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className={`grid grid-cols-3 rounded-2xl text-center divide-x ${ui.nested} ${isLight ? 'divide-slate-200/80' : 'divide-white/10'}`}>
                  <div className="py-3 px-1">
                    <p className={`text-[10px] ${ui.muted}`}>Synced Balance</p>
                    <p className={`text-[14px] font-semibold tabular-nums mt-0.5 ${ui.text}`}>
                      {formatCurrency(currentProperty.loanBalance)}
                    </p>
                  </div>
                  <div className="py-3 px-1">
                    <p className={`text-[10px] ${ui.muted}`}>Note Rate</p>
                    <p className={`text-[14px] font-semibold tabular-nums mt-0.5 ${ui.text}`}>{currentProperty.interestRate}%</p>
                  </div>
                  <div className="py-3 px-1">
                    <p className={`text-[10px] ${ui.muted}`}>PMI Drop-Off</p>
                    <p className={`text-[14px] font-semibold tabular-nums mt-0.5 ${ui.emerald}`}>
                      {currentProperty.pmiDropMonths > 0 ? `In ${currentProperty.pmiDropMonths} mos` : 'PMI Removed'}
                    </p>
                  </div>
                </div>
              </div>

              <div className={`rounded-[20px] p-4 space-y-3 ${ui.card}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <RefreshCw className={`w-3.5 h-3.5 ${ui.emerald}`} strokeWidth={1.75} />
                    <span className={ui.label}>Cloud Grokbot 24/7 Home Audit</span>
                  </div>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${ui.pillEmerald}`}>
                    Active • No PC Needed
                  </span>
                </div>
                <div className={`rounded-2xl p-3 space-y-1.5 text-[12px] ${ui.nested}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className={ui.muted}>CPSC Recall Sweep:</span>
                    <span className={`font-semibold ${ui.emerald}`}>{currentProperty.recallMonitor.status}</span>
                  </div>
                  <p className={`text-[11px] leading-relaxed ${ui.muted}`}>
                    Watching: {currentProperty.recallMonitor.watchedItems}
                  </p>
                </div>
              </div>

              {currentProperty?.hailAlert?.active ? (
                <div
                  className={`rounded-[20px] p-4 ${
                    isLight ? 'bg-rose-50 border border-rose-200/80' : 'bg-[#1F1215] border border-rose-500/25'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
                        isLight ? 'bg-rose-100' : 'bg-rose-500/15'
                      }`}
                    >
                      <CloudHail className={`w-5 h-5 ${isLight ? 'text-rose-700' : 'text-rose-300'}`} strokeWidth={1.75} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[10px] font-semibold uppercase tracking-[0.12em] px-2 py-0.5 rounded-full ${
                            isLight ? 'bg-rose-100 text-rose-700' : 'bg-rose-500/15 text-rose-300'
                          }`}
                        >
                          CO Hail Radar • {currentProperty?.hailAlert?.distance} Away
                        </span>
                        <span className={`text-[11px] font-medium tabular-nums ${ui.text2}`}>
                          Max {currentProperty?.hailAlert?.maxHailSize}
                        </span>
                      </div>
                      <p className={`text-[13px] mt-2 leading-relaxed ${isLight ? 'text-rose-950' : 'text-slate-100'}`}>
                        {currentProperty?.hailAlert?.message}
                      </p>
                      <button
                        onClick={() =>
                          openConciergeModal(
                            'Request 1-Tap Free Drone Roof Check',
                            `Property: ${currentProperty.address}`,
                            `Hi ${activeAgent.name}, please schedule a complimentary roof & hail audit for ${currentProperty.address}.`
                          )
                        }
                        className="mt-3 w-full py-3 px-3 rounded-2xl bg-[#B42318] hover:bg-[#912018] text-white text-[13px] font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer"
                      >
                        <ShieldCheck className="w-4 h-4" strokeWidth={1.75} />
                        <span>1-Tap Free Roof & Insurance Check</span>
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className={`rounded-[20px] px-4 py-3 flex items-center gap-2.5 ${ui.card}`}>
                  <ShieldCheck className={`w-4 h-4 shrink-0 ${ui.emerald}`} strokeWidth={1.75} />
                  <span className={`text-[12px] leading-relaxed ${ui.text2}`}>{currentProperty?.hailAlert?.message}</span>
                </div>
              )}

              <div className={`rounded-[20px] p-5 relative overflow-hidden ${ui.card}`}>
                <div className="flex items-end justify-between mb-4">
                  <div>
                    <p className={ui.label}>Home Health & Wealth Pulse</p>
                    <h2 className={`text-[17px] font-semibold mt-1 tracking-tight ${ui.text}`}>{currentProperty.shortName}</h2>
                  </div>
                  <div className="text-right tabular-nums leading-none">
                    <span className={`text-3xl font-semibold tracking-tight ${ui.text}`}>{currentProperty?.healthScore}</span>
                    <span className={`text-[13px] ${ui.faint}`}>/100</span>
                  </div>
                </div>
                <div className={`w-full h-1.5 rounded-full overflow-hidden mb-4 ${ui.track}`}>
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#B8932A] to-[#D4AF37] transition-all duration-500"
                    style={{ width: `${currentProperty?.healthScore}%` }}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className={`rounded-2xl p-3.5 ${ui.nested}`}>
                    <p className={`text-[11px] ${ui.muted}`}>Est. Market Value</p>
                    <p className={`text-[19px] font-semibold tabular-nums mt-1 tracking-tight ${ui.text}`}>
                      {formatCurrency(currentProperty.estimatedValue)}
                    </p>
                    <p className={`text-[11px] mt-1 tabular-nums ${ui.emerald}`}>
                      {currentProperty?.county} Tax: ~
                      {formatCurrency((currentProperty.estimatedValue * currentProperty.taxRate) / 12)}/mo
                    </p>
                  </div>
                  <div className={`rounded-2xl p-3.5 ${ui.nested}`}>
                    <p className={`text-[11px] ${ui.muted}`}>Est. Home Equity</p>
                    <p className={`text-[19px] font-semibold tabular-nums mt-1 tracking-tight ${ui.gold}`}>
                      {formatCurrency(estimatedEquity)}
                    </p>
                    <button
                      onClick={() => {
                        setCostMode('tradein');
                        setActiveTab('cost');
                      }}
                      className={`text-[11px] font-medium mt-1 cursor-pointer hover:underline ${ui.text2}`}
                    >
                      Cash Offer vs. Retail Net →
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between px-1">
                  <h3 className={ui.label}>What Is This Going To Cost Me?</h3>
                  <span className={`text-[11px] ${ui.faint}`}>Tap item for CO cost breakdown</span>
                </div>
                {currentProperty.components.map((comp) => {
                  const pctUsed = Math.min(100, Math.round((comp.ageYears / comp.lifespanYears) * 100));
                  const isExpanded = expandedComponentId === comp.id;
                  const isMonitor = comp.status === 'Monitor';

                  return (
                    <div key={comp.id} className={`rounded-[20px] overflow-hidden transition ${ui.card}`}>
                      <button
                        onClick={() => setExpandedComponentId(isExpanded ? null : comp.id)}
                        className={`w-full p-3.5 text-left flex items-center justify-between gap-3 cursor-pointer ${ui.hover}`}
                      >
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${ui.nested}`}>
                            {renderComponentIcon(comp.icon)}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <p className={`text-[13px] font-semibold truncate ${ui.text}`}>{comp.name}</p>
                              <span className={`text-[13px] font-semibold shrink-0 tabular-nums ${ui.text}`}>
                                Est. {formatCurrency(comp.estAvg)}
                              </span>
                            </div>
                            <div className="mt-2 flex items-center gap-2">
                              <div className={`flex-1 h-1.5 rounded-full overflow-hidden ${ui.track}`}>
                                <div
                                  className={`h-full rounded-full ${isMonitor ? 'bg-amber-400' : 'bg-[#059669]'}`}
                                  style={{ width: `${pctUsed}%` }}
                                />
                              </div>
                              <span className={`text-[11px] shrink-0 tabular-nums ${ui.muted}`}>
                                {comp.ageYears}/{comp.lifespanYears} yrs
                              </span>
                            </div>
                          </div>
                        </div>
                        <ChevronRight
                          className={`w-4 h-4 shrink-0 transition-transform ${ui.faint} ${isExpanded ? 'rotate-90' : ''}`}
                        />
                      </button>

                      {isExpanded && (
                        <div className={`px-4 pb-4 pt-3 border-t ${ui.divider} space-y-3`}>
                          <div className={`flex items-center justify-between text-[12px] ${ui.muted}`}>
                            <span>Typical CO Metro Range:</span>
                            <span className={`font-semibold tabular-nums ${ui.text}`}>
                              {formatCurrency(comp.estCostLow)} – {formatCurrency(comp.estCostHigh)}
                            </span>
                          </div>
                          <div>
                            {comp.breakdown.map((line, idx) => (
                              <div
                                key={idx}
                                className={`flex items-center justify-between text-[12px] py-2 border-b ${ui.dividerSoft} last:border-0`}
                              >
                                <span className={ui.text2}>{line.item}</span>
                                <span className={`font-medium tabular-nums ${ui.text}`}>{line.cost}</span>
                              </div>
                            ))}
                          </div>
                          <p className={`text-[11px] leading-relaxed rounded-xl p-2.5 ${ui.pillGold}`}>Tip: {comp.note}</p>
                          <button
                            onClick={() =>
                              openConciergeModal(
                                `Request Vetted Bid: ${comp.name}`,
                                `${currentProperty.address}`,
                                `Hi Brandon, please connect me with your vetted pro for a ${comp.name} estimate at ${currentProperty.address}.`
                              )
                            }
                            className={`w-full py-3 rounded-2xl font-semibold text-[13px] transition cursor-pointer ${ui.ink}`}
                          >
                            Get 1-Tap Quote from Brandon&apos;s Black Book
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className={`rounded-[20px] p-4 space-y-3.5 ${ui.card}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className={`text-[14px] font-semibold tracking-tight ${ui.text}`}>90-Day Homeowner Action Plan</h3>
                    <p className={`text-[11px] mt-0.5 ${ui.muted}`}>
                      Protect warranties & prevent costly first-year surprises
                    </p>
                  </div>
                  <span className={`text-[12px] font-semibold px-2.5 py-1 rounded-full tabular-nums ${ui.pillEmerald}`}>
                    {completedTasksCount}/{currentProperty.checklist.length} Done
                  </span>
                </div>
                <div className={`w-full h-1.5 rounded-full overflow-hidden ${ui.track}`}>
                  <div className="h-full bg-[#059669] transition-all duration-300" style={{ width: `${checklistPct}%` }} />
                </div>
                <div className="space-y-1">
                  {currentProperty.checklist.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => toggleChecklistItem(item.id)}
                      className={`w-full flex items-start gap-3 text-left px-2 py-2.5 rounded-xl transition cursor-pointer ${ui.hover}`}
                    >
                      {item.done ? (
                        <CheckCircle2 className="w-[18px] h-[18px] text-[#059669] shrink-0 mt-px" strokeWidth={1.75} />
                      ) : (
                        <Circle className={`w-[18px] h-[18px] shrink-0 mt-px ${ui.faint}`} strokeWidth={1.5} />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className={`text-[13px] leading-snug ${item.done ? `line-through ${ui.faint}` : ui.text}`}>
                          {item.task}
                        </p>
                        <span className={`text-[11px] font-medium ${ui.gold}`}>{item.due}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* TAB 3: COST, TRADE-IN VS RETAIL & MOVE-UP CALCULATOR */}
          {activeTab === 'cost' && (
            <div className="space-y-4">
              <div className={`p-1 rounded-2xl grid grid-cols-3 gap-1 ${ui.seg}`}>
                {[
                  { id: 'compare', label: 'A vs B' },
                  { id: 'tradein', label: 'Cash vs Retail' },
                  { id: 'next', label: 'Move-Up' }
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setCostMode(m.id)}
                    className={`py-2 px-2 rounded-xl text-[12px] font-semibold transition cursor-pointer ${
                      costMode === m.id ? ui.segOn : ui.segOff
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              {costMode === 'compare' && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { data: homeA, setter: setHomeA, metrics: metricsA, tag: 'Option A' },
                      { data: homeB, setter: setHomeB, metrics: metricsB, tag: 'Option B' }
                    ].map(({ data, setter, metrics, tag }) => (
                      <div key={tag} className={`rounded-[20px] p-4 space-y-4 ${ui.card}`}>
                        <div>
                          <span className={ui.label}>{tag}</span>
                          <p className={`text-[22px] font-semibold tabular-nums tracking-tight mt-1 ${ui.text}`}>
                            {formatCurrency(metrics.total)}
                            <span className={`text-[11px] font-normal ${ui.muted}`}>/mo</span>
                          </p>
                        </div>
                        <div className={`space-y-3 text-[11px] ${ui.text2}`}>
                          <label className="block tabular-nums">
                            Price: {formatCurrency(data.price)}
                            <input
                              type="range"
                              min="350000"
                              max="1100000"
                              step="5000"
                              value={data.price}
                              onChange={(e) => setter({ ...data, price: Number(e.target.value) })}
                              className={`w-full mt-1 cursor-pointer ${ui.range}`}
                            />
                          </label>
                          <label className="block tabular-nums">
                            Down: {data.downPct}%
                            <input
                              type="range"
                              min="3"
                              max="40"
                              value={data.downPct}
                              onChange={(e) => setter({ ...data, downPct: Number(e.target.value) })}
                              className={`w-full mt-1 cursor-pointer ${ui.range}`}
                            />
                          </label>
                          <div className={`pt-3 border-t ${ui.divider} space-y-1.5 tabular-nums`}>
                            <p className="flex justify-between">
                              <span className={ui.muted}>P&amp;I:</span>
                              <span className={`font-medium ${ui.text}`}>{formatCurrency(metrics.pi)}</span>
                            </p>
                            <p className="flex justify-between">
                              <span className={ui.muted}>{data.county} Tax:</span>
                              <span className={`font-medium ${ui.text}`}>{formatCurrency(metrics.tax)}</span>
                            </p>
                            <p className="flex justify-between">
                              <span className={ui.muted}>HOA+Ins:</span>
                              <span className={`font-medium ${ui.text}`}>
                                {formatCurrency(metrics.hoa + metrics.insurance)}
                              </span>
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* BMW-STYLE CASH OFFER VS FULL RETAIL */}
              {costMode === 'tradein' && (
                <div className={`rounded-[24px] p-6 space-y-6 ${ui.card}`}>
                  <div>
                    <span className={ui.label}>Est. Retail Market Value</span>
                    <p className={`text-[34px] font-semibold tabular-nums tracking-tight leading-tight mt-1 ${ui.text}`}>
                      {formatCurrency(tradeInEstValue)}
                    </p>
                    <input
                      type="range"
                      min="350000"
                      max="1100000"
                      step="5000"
                      value={tradeInEstValue}
                      onChange={(e) => setTradeInEstValue(Number(e.target.value))}
                      className={`w-full mt-3 cursor-pointer ${ui.range}`}
                    />
                  </div>

                  <div className={`border-t ${ui.divider}`}>
                    <div className={`flex items-baseline justify-between py-4 border-b ${ui.dividerSoft}`}>
                      <div>
                        <p className={`text-[12px] font-medium ${ui.muted}`}>iBuyer / Cash Net</p>
                        <p className={`text-[11px] ${ui.faint}`}>After fees, repairs & payoff</p>
                      </div>
                      <p className={`text-[22px] font-semibold tabular-nums tracking-tight ${ui.text2}`}>
                        {formatCurrency(tradeInComparison.cashNetAfterPayoff)}
                      </p>
                    </div>
                    <div className="flex items-baseline justify-between py-4">
                      <div>
                        <p className={`text-[12px] font-semibold ${ui.emerald}`}>
                          List w/ {activeAgent.name.split(' ')[0]}
                        </p>
                        <p className={`text-[11px] ${ui.faint}`}>Full retail, after closing & payoff</p>
                      </div>
                      <p className={`text-[26px] font-semibold tabular-nums tracking-tight ${ui.emerald}`}>
                        {formatCurrency(tradeInComparison.retailNetAfterPayoff)}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`rounded-2xl px-4 py-4 flex items-center justify-between ${
                      isLight ? 'bg-[#111827] text-white' : 'bg-white text-[#0B0D10]'
                    }`}
                  >
                    <span className="text-[12px] font-medium opacity-80">Extra Net Listing Retail:</span>
                    <span className="text-[20px] font-semibold tabular-nums tracking-tight">
                      +{formatCurrency(tradeInComparison.netAdvantage)}
                    </span>
                  </div>
                </div>
              )}

              {costMode === 'next' && (
                <div className="space-y-5">
                  <div className={`rounded-[24px] p-6 space-y-5 ${ui.card}`}>
                    <h3 className={ui.label}>Sell &amp; Roll Equity Into Next Home</h3>
                    <div className={`grid grid-cols-2 rounded-2xl divide-x ${ui.nested} ${isLight ? 'divide-slate-200/80' : 'divide-white/10'}`}>
                      <div className="p-4">
                        <p className={`text-[11px] ${ui.muted}`}>Est. Net Proceeds</p>
                        <p className={`text-[20px] font-semibold tabular-nums tracking-tight mt-1 ${isUnderwater ? 'text-amber-500' : ui.emerald}`}>
                          {formatCurrency(nextPurchaseMetrics.netProceeds)}
                        </p>
                      </div>
                      <div className="p-4">
                        <p className={`text-[11px] ${ui.muted}`}>Est. New Payment</p>
                        <p className={`text-[20px] font-semibold tabular-nums tracking-tight mt-1 ${ui.text}`}>
                          {formatCurrency(nextPurchaseMetrics.total)}
                          <span className={`text-[11px] font-normal ${ui.muted}`}>/mo</span>
                        </p>
                      </div>
                    </div>

                    <div className={`rounded-2xl p-4 space-y-3 border ${ui.nested}`}>
                      <div className="flex items-center justify-between gap-2">
                        <span className={`text-[12px] font-semibold ${ui.text}`}>
                          Manual Home Value &amp; Mortgage Override
                        </span>
                        {(homeOverrides.estimatedValue !== null || homeOverrides.mortgageBalance !== null) && (
                          <button
                            type="button"
                            onClick={() => {
                              setHomeOverrides((prev) => ({
                                ...prev,
                                estimatedValue: null,
                                mortgageBalance: null,
                              }));
                              setHomeA((prev) => ({
                                ...prev,
                                price: currentProperty.estimatedValue,
                              }));
                            }}
                            className={`text-[11px] font-medium underline cursor-pointer ${ui.muted}`}
                          >
                            Reset to Public Record
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <label className={`block text-[11px] ${ui.muted}`}>
                          Current Home Value ($)
                          <input
                            type="number"
                            placeholder={String(effectiveMetrics.effectiveValue)}
                            value={homeOverrides.estimatedValue ?? ''}
                            onChange={(e) => {
                              const raw = e.target.value;
                              const nextVal = raw === '' ? null : Number(raw);
                              setHomeOverrides((prev) => ({
                                ...prev,
                                estimatedValue: nextVal,
                              }));
                              setHomeA((prev) => ({
                                ...prev,
                                price: nextVal ?? currentProperty.estimatedValue,
                              }));
                            }}
                            className={`mt-1 w-full rounded-xl px-3 py-2 text-[13px] font-medium tabular-nums border ${ui.input}`}
                          />
                        </label>
                        <label className={`block text-[11px] ${ui.muted}`}>
                          Remaining Mortgage Balance ($)
                          <input
                            type="number"
                            value={homeOverrides.mortgageBalance ?? effectiveMetrics.mortgageBalance}
                            onChange={(e) => {
const raw = e.target.value;
                              setHomeOverrides((prev) => ({
                                ...prev,
                                mortgageBalance: raw === '' ? null : Number(raw),
                              }));
                            }}
                            className={`mt-1 w-full rounded-xl px-3 py-2 text-[13px] font-medium tabular-nums border ${ui.input}`}
                          />
                        </label>
                      </div>
                    </div>

                    {isUnderwater && (
                      <div className="rounded-2xl p-4 border border-amber-500/40 bg-amber-500/10 space-y-2">
                        <p className="text-[12px] font-semibold text-amber-500">
                          Negative Equity Detected ({formatCurrency(estimatedEquity)})
                        </p>
                        <p className={`text-[12px] leading-relaxed ${ui.text2}`}>
                          Your remaining payoff exceeds the current estimated home value. Closing costs and selling fees may require cash at closing or a delayed-sale plan unless you wait for appreciation or pay down principal.
                        </p>
                      </div>
                    )}

                    <label className={`block text-[12px] tabular-nums ${ui.text2}`}>
                      Target Next Home Price:{' '}
                      <span className={`font-semibold ${ui.text}`}>{formatCurrency(nextPlan.targetPrice)}</span>
                      <input
                        type="range"
                        min="450000"
                        max="1300000"
                        step="10000"
                        value={nextPlan.targetPrice}
                        onChange={(e) => setNextPlan({ ...nextPlan, targetPrice: Number(e.target.value) })}
                        className={`w-full mt-2 cursor-pointer ${ui.range}`}
                      />
                    </label>
                    <button
                      onClick={() =>
                        openConciergeModal(
                          'Model Move-Up Scenario',
                          activeAgent.roleLine2,
                          `Hi ${activeAgent.name}, please run a custom net sheet to roll ${formatCurrency(
                            nextPurchaseMetrics.netProceeds
                          )} equity into a ${formatCurrency(nextPlan.targetPrice)} home.`
                        )
                      }
                      className={`w-full py-3.5 rounded-2xl font-semibold text-[13px] cursor-pointer transition ${ui.cta}`}
                    >
                      Run Custom Move-Up Sheet w/ {activeAgent.name}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: HOMEFAX LEDGER, RECEIPTS, QR & RECALL VAULT */}
          {activeTab === 'vault' && (
            <div className="space-y-4">
              <div className={`p-1 rounded-2xl grid grid-cols-3 gap-1 ${ui.seg}`}>
                {[
                  { id: 'homefax', label: 'HomeFax' },
                  { id: 'qrtags', label: 'QR Tags' },
                  { id: 'docs', label: 'Docs & Recalls' }
                ].map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setVaultSubView(v.id)}
                    className={`py-2 px-1 rounded-xl text-[12px] font-semibold transition cursor-pointer ${
                      vaultSubView === v.id ? ui.segOn : ui.segOff
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>

              {vaultSubView === 'homefax' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      onClick={() => setShowLogHomeFaxModal(true)}
                      className={`py-3 px-3 rounded-2xl font-semibold text-[13px] flex items-center justify-center gap-1.5 cursor-pointer transition ${ui.cta}`}
                    >
                      <Plus className="w-4 h-4" />
                      <span>Snap Receipt / Log</span>
                    </button>
                    <button
                      onClick={() => setShowOpenHouseQrModal(true)}
                      className={`py-3 px-3 rounded-2xl font-semibold text-[13px] flex items-center justify-center gap-1.5 cursor-pointer transition ${ui.ghost}`}
                    >
                      <QrCode className="w-4 h-4" strokeWidth={1.75} />
                      <span>Open House QR</span>
                    </button>
                  </div>

                  {/* BMW-STYLE 3-TIER LEDGER */}
                  <div className={`rounded-[24px] overflow-hidden ${ui.card}`}>
                    <div className={`px-5 pt-5 pb-3 flex items-end justify-between border-b ${ui.divider}`}>
                      <div>
                        <p className={ui.label}>HomeFax Ledger</p>
                        <p className={`text-[15px] font-semibold tracking-tight mt-1 ${ui.text}`}>
                          {currentProperty.shortName}
                        </p>
                      </div>
                      <span className={`text-[11px] tabular-nums ${ui.muted}`}>{filteredHomeFax.length} entries</span>
                    </div>
                    {filteredHomeFax.map((item, i) => (
                      <div key={item.id} className={`px-5 py-5 space-y-2 ${i > 0 ? `border-t ${ui.dividerSoft}` : ''}`}>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-[10px] font-semibold px-2.5 py-1 rounded-full ${
                              item.tier === 'gold' ? ui.pillGold : item.tier === 'green' ? ui.pillEmerald : ui.pillSky
                            }`}
                          >
                            {item.tierLabel}
                          </span>
                          <span className={`text-[11px] tabular-nums ${ui.muted}`}>{item.date}</span>
                        </div>
                        <div className="flex items-start justify-between gap-4 pt-1">
                          <p className={`text-[14px] font-semibold leading-snug tracking-tight ${ui.text}`}>{item.title}</p>
                          <p className={`text-[15px] font-semibold tabular-nums shrink-0 ${ui.text}`}>{item.cost}</p>
                        </div>
                        <p className={`text-[11px] ${ui.muted}`}>{item.vendor}</p>
                        <p className={`text-[12px] leading-relaxed ${ui.text2}`}>{item.notes}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {vaultSubView === 'qrtags' && (
                <div className="space-y-3">
                  <div className={`rounded-[20px] p-4 ${ui.card}`}>
                    <p className={`text-[14px] font-semibold tracking-tight ${ui.text}`}>Digital Glovebox &amp; Utility Tags</p>
                    <p className={`text-[12px] mt-1 ${ui.muted}`}>
                      Scan to view shutoff valves, filter sizes, and active CPSC recall checks.
                    </p>
                  </div>
                  {currentProperty.qrTags.map((tag) => (
                    <div key={tag.id} className={`rounded-[20px] p-4 flex items-start gap-3 ${ui.card}`}>
                      <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${ui.nested}`}>
                        <QrCode className={`w-5 h-5 ${ui.text}`} strokeWidth={1.5} />
                      </div>
                      <div className="min-w-0 space-y-1">
                        <span className={`text-[11px] font-semibold tabular-nums ${ui.gold}`}>
                          {tag.tagNumber} • {tag.location}
                        </span>
                        <p className={`text-[12px] ${ui.text2}`}>{tag.locationDetail}</p>
                        <p className={`text-[11px] font-medium ${ui.emerald}`}>{tag.recallStatus}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {vaultSubView === 'docs' && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      onClick={() => {
                        setScannerStep('ready');
                        setShowScannerModal(true);
                      }}
                      className={`py-3 rounded-2xl font-semibold text-[13px] flex items-center justify-center gap-1.5 cursor-pointer transition ${ui.cta}`}
                    >
                      <Camera className="w-4 h-4" strokeWidth={1.75} />
                      <span>Snap Item</span>
                    </button>
                    <button
                      onClick={() => setShowAddWarrantyModal(true)}
                      className={`py-3 rounded-2xl font-semibold text-[13px] flex items-center justify-center gap-1.5 cursor-pointer transition ${ui.ghost}`}
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Warranty</span>
                    </button>
                  </div>

                  {filteredDocs.map((doc) => (
                    <button
                      key={doc.id}
                      onClick={() => setSelectedDoc(doc)}
                      className={`w-full text-left rounded-[20px] p-4 transition cursor-pointer flex items-center gap-3 ${ui.card} ${ui.hover}`}
                    >
                      <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${ui.nested}`}>
                        <FileText className={`w-[18px] h-[18px] ${ui.muted}`} strokeWidth={1.5} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className={`text-[11px] font-semibold ${ui.gold}`}>{doc.category}</p>
                        <p className={`text-[13px] font-semibold mt-0.5 ${ui.text}`}>{doc.title}</p>
                        <p className={`text-[11px] mt-0.5 ${ui.muted}`}>
                          {doc.date} • {doc.size}
                        </p>
                      </div>
                      <ChevronRight className={`w-4 h-4 shrink-0 ${ui.faint}`} />
                    </button>
                  ))}

                  <div className="pt-2 space-y-2.5">
                    <h4 className={`${ui.label} px-1`}>Active Warranty &amp; CPSC Recall Watch</h4>
                    <div className={`rounded-[20px] overflow-hidden ${ui.card}`}>
                      {currentProperty.warranties.map((w, i) => (
                        <div
                          key={w.id}
                          className={`px-4 py-3.5 flex items-center justify-between gap-3 ${i > 0 ? `border-t ${ui.dividerSoft}` : ''}`}
                        >
                          <div className="min-w-0">
                            <p className={`text-[13px] font-semibold truncate ${ui.text}`}>{w.appliance}</p>
                            <p className={`text-[11px] ${ui.muted}`}>
                              Expires {w.expires} • {w.coverage}
                            </p>
                          </div>
                          <button
            onClick={() => toggleWarrantyAlert(w.id)}
            disabled={!canEditProperty}
            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold shrink-0 transition ${
              !canEditProperty ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
            } ${w.alertEnabled ? ui.pillEmerald : ui.pillNeutral}`}
          >
            {w.alertEnabled ? 'Watch ON' : 'Paused'}
          </button>
        </div>
      ))}
    </div>
  </div>
</div>
)}
</div>
)}

          {/* TAB 6 (HEADER SHORTCUT): AI TRIAGE INBOX & BLACK BOOK */}
          {activeTab === 'pros' && (
            <div className="space-y-4">
              <div className={`p-1 rounded-2xl grid grid-cols-2 gap-1 ${ui.seg}`}>
                <button
                  onClick={() => setProSubView('ai_inbox')}
                  className={`py-2 px-2 rounded-xl text-[12px] font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                    proSubView === 'ai_inbox' ? ui.segOn : ui.segOff
                  }`}
                >
                  <Bot className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span className="tabular-nums">AI Inbox ({escalatedCount})</span>
                </button>
                <button
                  onClick={() => setProSubView('directory')}
                  className={`py-2 px-2 rounded-xl text-[12px] font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                    proSubView === 'directory' ? ui.segOn : ui.segOff
                  }`}
                >
                  <BookUser className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>Black Book</span>
                </button>
              </div>

              {proSubView === 'ai_inbox' ? (
                <div className="space-y-3">
                  {filteredInbox.map((msg) => (
                    <div key={msg.id} className={`rounded-[20px] p-4 space-y-3 ${ui.card}`}>
                      <div className="flex items-center justify-between gap-2">
                        <span className={`text-[13px] font-semibold ${ui.text}`}>{msg.clientName}</span>
                        <span
                          className={`text-[10px] font-semibold px-2.5 py-1 rounded-full ${
                            msg.status === 'escalated' ? ui.pillAmber : ui.pillEmerald
                          }`}
                        >
                          {msg.status === 'escalated' ? 'Needs You' : 'AI Resolved'}
                        </span>
                      </div>
                      <p className={`text-[12px] italic leading-relaxed ${ui.text2}`}>&ldquo;{msg.question}&rdquo;</p>
                      {msg.status === 'escalated' ? (
                        <button
                          onClick={() => handleTakeOverEscalation(msg.id)}
                          className={`w-full py-3 rounded-2xl font-semibold text-[13px] cursor-pointer transition ${ui.ink}`}
                        >
                          Approve AI Draft &amp; Send Reply
                        </button>
                      ) : (
                        <p
                          className={`text-[12px] leading-relaxed rounded-2xl p-3 ${
                            isLight ? 'bg-emerald-50 text-emerald-900' : 'bg-emerald-400/[0.07] text-emerald-200'
                          }`}
                        >
                          {msg.aiReply}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-3">
                  <div className={`rounded-[20px] px-4 py-3.5 flex items-center justify-between ${ui.card}`}>
                    <div>
                      <p className={ui.label}>Sponsor ROI Lead Tracker</p>
                      <p className={`text-[14px] font-semibold tabular-nums mt-1 ${ui.text}`}>
                        {leadClicks} Tracked Calls &amp; Taps This Month
                      </p>
                    </div>
                    <BarChart3 className={`w-5 h-5 ${ui.gold}`} strokeWidth={1.75} />
                  </div>

                  {/* UBER-STYLE BLACK BOOK: one dominant action per row */}
                  <div className={`rounded-[20px] overflow-hidden ${ui.card}`}>
                    {filteredPros.map((pro, i) => (
                      <div key={pro.id} className={`px-4 py-4 ${i > 0 ? `border-t ${ui.dividerSoft}` : ''}`}>
                        <div className="flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <p className={`text-[14px] font-semibold truncate ${ui.text}`}>{pro.name}</p>
                            <p className={`text-[11px] mt-0.5 ${ui.muted}`}>
                              {pro.category} • <span className={`font-medium ${ui.text2}`}>★ {pro.rating}</span>
                            </p>
                          </div>
                          <button
                            onClick={() => trackLeadClick(pro.name)}
                            className={`pl-3.5 pr-4 py-2.5 rounded-full font-semibold text-[13px] flex items-center gap-1.5 shrink-0 cursor-pointer transition ${ui.ink}`}
                          >
                            <Phone className="w-3.5 h-3.5" strokeWidth={2} />
                            <span>Call</span>
                          </button>
                        </div>
                        <p className={`text-[11px] leading-relaxed mt-2 ${ui.muted}`}>{pro.notes}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
          </div>
        </main>

        {/* STARBUCKS-STYLE BOTTOM TAB NAVIGATION BAR (V5 5-TAB) */}
        <nav className={`border-t px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] grid grid-cols-5 gap-1 shrink-0 z-20 ${ui.chrome}`}>
          {[
            { id: 'pulse', label: 'Pulse', icon: Home },
            { id: 'credit', label: 'Credit', icon: CreditCard },
            { id: 'cost', label: 'Cost', icon: Calculator },
            { id: 'vault', label: 'HomeFax', icon: FolderLock },
            authRole === 'pro'
              ? { id: 'pros', label: 'Pros', icon: BookUser }
              : { id: 'social', label: 'Social', icon: Users }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  if (tab.id === 'pulse') setPulseView('home');
                }}
                className="py-1 px-1 flex flex-col items-center justify-center gap-1 transition cursor-pointer relative group"
              >
                <span
                  className={`flex items-center justify-center w-14 h-8 rounded-full transition-all duration-200 ${
                    isActive
                      ? isLight
                        ? 'bg-emerald-50 ring-1 ring-inset ring-emerald-200/80'
                        : 'bg-emerald-400/10 ring-1 ring-inset ring-emerald-400/20'
                      : isLight
                      ? 'group-hover:bg-slate-100'
                      : 'group-hover:bg-white/5'
                  }`}
                >
                  <Icon
                    className={`w-[20px] h-[20px] transition-colors ${
                      isActive ? (isLight ? 'text-[#047857]' : 'text-emerald-300') : isLight ? 'text-slate-500' : 'text-slate-400'
                    }`}
                    strokeWidth={isActive ? 2 : 1.6}
                  />
                </span>
                <span
                  className={`text-[10px] tracking-tight transition-colors ${
                    isActive ? `font-semibold ${isLight ? 'text-[#111827]' : 'text-white'}` : `font-medium ${ui.muted}`
                  }`}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* MODAL: SHARE NEW HOME UPGRADE POST */}
        {showNewPostModal && (
          <div className={modalWrap}>
            <form onSubmit={handleCreateUpgradePost} className={modalSheet}>
              <div className="flex items-center justify-between">
                <h3 className={`text-[15px] font-semibold tracking-tight ${ui.text}`}>Share Your Home Upgrade</h3>
                <button type="button" onClick={() => setShowNewPostModal(false)} className={`${ui.closeBtn} cursor-pointer`}>
                  <X className="w-4 h-4" />
                </button>
              </div>
              <input
                type="text"
                required
                placeholder="Upgrade Title (e.g., Replaced Dishwasher w/ Bosch 800)"
                value={newPostForm.title}
                onChange={(e) => setNewPostForm({ ...newPostForm, title: e.target.value })}
                className={fieldCls}
              />
              <div className="grid grid-cols-2 gap-2.5">
                <select
                  value={newPostForm.tag}
                  onChange={(e) => setNewPostForm({ ...newPostForm, tag: e.target.value })}
                  className={fieldCls}
                >
                  <option value="Kitchen">Kitchen</option>
                  <option value="Living Room">Living Room</option>
                  <option value="Garage">Garage</option>
                  <option value="Exterior">Exterior</option>
                  <option value="Appliance">Appliance</option>
                </select>
                <input
                  type="text"
                  placeholder="Cost (e.g., $950)"
                  value={newPostForm.cost}
                  onChange={(e) => setNewPostForm({ ...newPostForm, cost: e.target.value })}
                  className={fieldCls}
                />
              </div>
              <button type="submit" className={`w-full py-3.5 rounded-2xl font-semibold text-[13px] cursor-pointer transition ${ui.cta}`}>
                Post to Community Feed (+50 XP)
              </button>
            </form>
          </div>
        )}

        {/* MODAL: LOG RECEIPT / HOMEFAX ENTRY */}
        {showLogHomeFaxModal && (
          <div className={modalWrap}>
            <form onSubmit={handleLogHomeFaxSubmit} className={modalSheet}>
              <div className="flex items-center justify-between">
                <h3 className={`text-[15px] font-semibold tracking-tight ${ui.text}`}>Snap Receipt / Log HomeFax Entry</h3>
                <button
                  type="button"
                  onClick={() => {
                    setShowLogHomeFaxModal(false);
                    setNextActionTaskId(null);
                  }}
                  className={`${ui.closeBtn} cursor-pointer`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <select
                value={newLogForm.tier}
                onChange={(e) => setNewLogForm({ ...newLogForm, tier: e.target.value })}
                className={fieldCls}
              >
                <option value="green">Green Check: AI Receipt &amp; Geo-Verified</option>
                <option value="gold">Gold Shield: Municipal Permit Verified</option>
                <option value="blue">Blue Note: Owner-Logged DIY Maintenance</option>
              </select>
              <input
                type="text"
                required
                placeholder="Work Completed (e.g., Water Heater Flush)"
                value={newLogForm.title}
                onChange={(e) => setNewLogForm({ ...newLogForm, title: e.target.value })}
                className={fieldCls}
              />
              <div className="grid grid-cols-2 gap-2.5">
                <input
                  type="text"
                  placeholder="Vendor / Store"
                  value={newLogForm.vendor}
                  onChange={(e) => setNewLogForm({ ...newLogForm, vendor: e.target.value })}
                  className={fieldCls}
                />
                <input
                  type="text"
                  placeholder="Cost (e.g., $140)"
                  value={newLogForm.cost}
                  onChange={(e) => setNewLogForm({ ...newLogForm, cost: e.target.value })}
                  className={fieldCls}
                />
              </div>
              <button type="submit" className={`w-full py-3.5 rounded-2xl font-semibold text-[13px] cursor-pointer transition ${ui.cta}`}>
                Save to HomeFax (+2 Grade &amp; +25 XP)
              </button>
            </form>
          </div>
        )}

        {/* MODAL: UWM MORTGAGE SERVICER LAUNCHER */}
        {showServicerModal && (
          <div className={modalWrap}>
            <div className={`${modalSheet} text-center`}>
              <div className="flex items-center justify-between">
                <h3 className={`text-[15px] font-semibold tracking-tight ${ui.text}`}>1-Tap Servicer Launcher</h3>
                <button onClick={() => setShowServicerModal(false)} className={`${ui.closeBtn} cursor-pointer`}>
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className={`text-[13px] leading-relaxed ${ui.text2}`}>
                Opening official portal for <strong className={`font-semibold ${ui.text}`}>{currentProperty.servicer}</strong>. No
                banking credentials are stored inside this app.
              </p>
              <a
                href={currentProperty.servicerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full py-3.5 rounded-2xl font-semibold text-[13px] flex items-center justify-center gap-1.5 transition ${ui.ink}`}
              >
                <span>Open {currentProperty.servicerUrl}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}

        {/* MODAL: OPEN HOUSE QR PLAQUE PREVIEW (always printed white) */}
        {showOpenHouseQrModal && (
          <div className={modalWrap}>
            <div className="w-full bg-white text-[#111827] rounded-[28px] px-6 pt-5 pb-7 space-y-5 rh-sheet-up shadow-[0_24px_60px_-12px_rgba(0,0,0,0.45)] text-center">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#059669]">
                  Open House Countertop Plaque
                </span>
                <button
                  onClick={() => setShowOpenHouseQrModal(false)}
                  className="p-1.5 rounded-full text-slate-400 hover:text-black hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-1.5 pt-2">
                <h3 className="text-[24px] font-semibold tracking-tight">{currentProperty.shortName}</h3>
                <p className="text-[13px] text-slate-500">
                  Verified Home Grade:{' '}
                  <strong className="text-[#059669] font-semibold tabular-nums">{currentProperty?.healthScore}/100</strong>
                </p>
              </div>
              <div className="w-44 h-44 mx-auto rounded-[20px] border border-slate-200 flex items-center justify-center bg-white shadow-[0_1px_2px_rgba(16,24,40,0.06)]">
                <QrCode className="w-32 h-32 text-[#111827]" strokeWidth={1.25} />
              </div>
              <div className="h-px w-16 mx-auto bg-slate-200" />
              <p className="text-[11px] text-slate-500 leading-relaxed max-w-[260px] mx-auto">
                Scan to view verified maintenance receipts, appliance ages &amp; monthly cost estimate.
              </p>
            </div>
          </div>
        )}

        {/* MODAL: REFINE AI SMART-GUESS MODAL */}
        {refineModalOpen && (
          <div className={modalWrap}>
            <div className={modalSheet}>
              <div className="flex items-center justify-between">
                <h3 className={`text-[15px] font-semibold tracking-tight ${ui.text}`}>Refine AI Smart-Guess Assumptions</h3>
                <button onClick={() => setRefineModalOpen(false)} className={`${ui.closeBtn} cursor-pointer`}>
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className={`text-[12px] leading-relaxed ${ui.muted}`}>
                Public records estimated your system ages from your {currentProperty?.yearBuilt} build year. Confirm any recent
                upgrades to boost your Home Health Score:
              </p>
              <div className="space-y-2 text-[13px]">
                <button
                  onClick={() => {
                    setProperties((prev) =>
                      prev.map((p) =>
                        p.id === currentProperty.id ? { ...p, healthScore: Math.min(100, p.healthScore + 3) } : p
                      )
                    );
                    setRefineModalOpen(false);
                    setLookupToast('Confirmed Class 4 Roof upgrade! Health Score & insurance discount updated.');
                    setTimeout(() => setLookupToast(null), 3500);
                  }}
                  className={`w-full p-3.5 rounded-2xl text-left flex items-center justify-between cursor-pointer transition ${ui.nested} ${ui.hover} ${ui.text}`}
                >
                  <span>✓ Confirm Class 4 Impact-Resistant Shingles</span>
                  <span className={`font-semibold tabular-nums ${ui.emerald}`}>+3 Score</span>
                </button>
                <button
                  onClick={() => {
                    setProperties((prev) =>
                      prev.map((p) =>
                        p.id === currentProperty.id ? { ...p, healthScore: Math.min(100, p.healthScore + 2) } : p
                      )
                    );
                    setRefineModalOpen(false);
                    setLookupToast('Confirmed Tankless Water Heater upgrade! Lifespan extended to 20 yrs.');
                    setTimeout(() => setLookupToast(null), 3500);
                  }}
                  className={`w-full p-3.5 rounded-2xl text-left flex items-center justify-between cursor-pointer transition ${ui.nested} ${ui.hover} ${ui.text}`}
                >
                  <span>✓ Upgraded to Tankless Water Heater</span>
                  <span className={`font-semibold tabular-nums ${ui.emerald}`}>+2 Score</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MODAL: DOCUMENT PREVIEW MODAL */}
        {selectedDoc && (
          <div className={modalWrap}>
            <div className={modalSheet}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className={`text-[10px] uppercase tracking-[0.14em] font-semibold ${ui.gold}`}>
                    {selectedDoc.category} • Verified Vault File
                  </span>
                  <h3 className={`text-[15px] font-semibold tracking-tight mt-1 ${ui.text}`}>{selectedDoc.title}</h3>
                  <p className={`text-[11px] ${ui.muted}`}>
                    {selectedDoc.date} • {selectedDoc.size}
                  </p>
                </div>
                <button onClick={() => setSelectedDoc(null)} className={`${ui.closeBtn} cursor-pointer`}>
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className={`rounded-2xl p-4 space-y-3 ${ui.nested}`}>
                <p className={`text-[13px] leading-relaxed ${ui.text}`}>{selectedDoc.summary}</p>
                <div className={`pt-3 border-t ${ui.divider} space-y-1.5`}>
                  {selectedDoc.highlights.map((h, i) => (
                    <div key={i} className={`flex items-center gap-2 text-[12px] ${ui.text2}`}>
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  onClick={() => {
                    setSelectedDoc(null);
                    setLookupToast(`Exported encrypted PDF: ${selectedDoc.title}`);
                    setTimeout(() => setLookupToast(null), 3500);
                  }}
                  className={`py-3 rounded-2xl font-semibold text-[13px] flex items-center justify-center gap-1.5 transition cursor-pointer ${ui.ink}`}
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </button>
                <button
                  onClick={() => setSelectedDoc(null)}
                  className={`py-3 rounded-2xl font-semibold text-[13px] transition cursor-pointer ${ui.ghost}`}
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MODAL: SNAP-A-STICKER WARRANTY SCANNER SIMULATOR */}
        {showScannerModal && (
          <div className={modalWrap}>
            <div className={modalSheet}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Camera className={`w-4 h-4 ${ui.gold}`} strokeWidth={1.75} />
                  <h3 className={`text-[15px] font-semibold tracking-tight ${ui.text}`}>Snap-a-Sticker Warranty Decoder</h3>
                </div>
                <button onClick={() => setShowScannerModal(false)} className={`${ui.closeBtn} cursor-pointer`}>
                  <X className="w-4 h-4" />
                </button>
              </div>

              {scannerStep === 'ready' && (
                <div className="space-y-3">
                  <div
                    className={`border border-dashed rounded-2xl p-6 text-center space-y-2 ${
                      isLight ? 'border-slate-300 bg-[#F8F9FA]' : 'border-white/15 bg-[#1C212A]'
                    }`}
                  >
                    <Camera className={`w-8 h-8 mx-auto ${ui.muted}`} strokeWidth={1.5} />
                    <p className={`text-[13px] font-semibold ${ui.text}`}>Snap appliance metal data plate + purchase receipt</p>
                    <p className={`text-[12px] leading-relaxed ${ui.muted}`}>
                      Vision AI extracts model/serial numbers, stores receipt proof, and enrolls the item in weekly CPSC
                      recall sweeps.
                    </p>
                  </div>
                  <button
                    onClick={handleRunDemoStickerScan}
                    className={`w-full py-3.5 rounded-2xl font-semibold text-[13px] flex items-center justify-center gap-2 transition cursor-pointer ${ui.cta}`}
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Run Demo Scan (2024 Whirlpool Range + Receipt)</span>
                  </button>
                </div>
              )}

              {scannerStep === 'scanning' && (
                <div className={`py-10 text-center space-y-3 rounded-2xl ${ui.nested}`}>
                  <div className="w-8 h-8 border-2 border-[#059669] border-t-transparent rounded-full animate-spin mx-auto" />
                  <p className={`text-[12px] font-medium ${ui.text2}`}>Decoding plate, receipt OCR & CPSC recall database...</p>
                </div>
              )}

              {scannerStep === 'decoded' && (
                <div className="space-y-3">
                  <div className={`rounded-2xl p-4 space-y-1.5 ${ui.nested}`}>
                    <span className={`text-[10px] font-semibold uppercase tracking-[0.14em] ${ui.emerald}`}>
                      ✓ Data Plate + Receipt Decoded
                    </span>
                    <p className={`text-[14px] font-semibold ${ui.text}`}>2024 Whirlpool Smart Induction Range</p>
                    <p className={`text-[12px] ${ui.text2}`}>
                      Serial: <span className="font-mono">WRS-9920411-CO</span> • Receipt Verified
                    </p>
                    <p className={`text-[12px] ${ui.text2}`}>
                      CPSC Recall Status: <strong className={`font-semibold ${ui.emerald}`}>0 Recalls Found</strong> •
                      Warranty Thru <strong className={`font-semibold ${ui.gold}`}>Nov 2029</strong>
                    </p>
                  </div>
                  <button
                    onClick={handleSaveScannedWarranty}
                    className={`w-full py-3.5 rounded-2xl font-semibold text-[13px] transition cursor-pointer ${ui.cta}`}
                  >
                    Save to Vault & Enable Weekly CPSC Recall Watch
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* MODAL: ADD CUSTOM WARRANTY MODAL */}
        {showAddWarrantyModal && (
          <div className={modalWrap}>
            <form onSubmit={handleAddCustomWarranty} className={modalSheet}>
              <div className="flex items-center justify-between">
                <h3 className={`text-[15px] font-semibold tracking-tight ${ui.text}`}>Log Appliance Warranty / Receipt</h3>
                <button type="button" onClick={() => setShowAddWarrantyModal(false)} className={`${ui.closeBtn} cursor-pointer`}>
                  <X className="w-4 h-4" />
                </button>
              </div>
              <input
                type="text"
                required
                placeholder="Appliance or System (e.g., Samsung Bespoke Fridge)"
                value={newWarrantyForm.appliance}
                onChange={(e) =>
                  setNewWarrantyForm({
                    ...newWarrantyForm,
                    appliance: e.target.value
                  })
                }
                className={fieldCls}
              />
              <div className="grid grid-cols-2 gap-2.5">
                <input
                  type="text"
                  placeholder="Serial # (Optional)"
                  value={newWarrantyForm.serial}
                  onChange={(e) =>
                    setNewWarrantyForm({
                      ...newWarrantyForm,
                      serial: e.target.value
                    })
                  }
                  className={fieldCls}
                />
                <input
                  type="text"
                  placeholder="Expires (e.g., Oct 2029)"
                  value={newWarrantyForm.expires}
                  onChange={(e) =>
                    setNewWarrantyForm({
                      ...newWarrantyForm,
                      expires: e.target.value
                    })
                  }
                  className={fieldCls}
                />
              </div>
              <button type="submit" className={`w-full py-3.5 rounded-2xl font-semibold text-[13px] cursor-pointer transition ${ui.cta}`}>
                Save to Property Vault
              </button>
            </form>
          </div>
        )}

        {/* MODAL: ADD ANOTHER PROPERTY MODAL */}
        {showAddPropertyModal && (
          <div className={modalWrap}>
            <form onSubmit={handleAddPropertySubmit} className={modalSheet}>
              <div className="flex items-center justify-between">
                <h3 className={`text-[15px] font-semibold tracking-tight ${ui.text}`}>Add Property to Portfolio</h3>
                <button type="button" onClick={() => setShowAddPropertyModal(false)} className={`${ui.closeBtn} cursor-pointer`}>
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className={`text-[12px] leading-relaxed ${ui.muted}`}>
                Track primary residences, rentals, or future target homes—each with its own document vault and maintenance
                clock.
              </p>
              <input
                type="text"
                required
                placeholder="Street Address, City, CO ZIP"
                value={newPropertyAddress}
                onChange={(e) => setNewPropertyAddress(e.target.value)}
                className={fieldCls}
              />
              <div className="grid grid-cols-2 gap-2.5">
                <select value={newPropertyCounty} onChange={(e) => setNewPropertyCounty(e.target.value)} className={fieldCls}>
                  {COUNTY_RATES.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name} County
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  placeholder="Est. Value ($)"
                  value={newPropertyValue}
                  onChange={(e) => setNewPropertyValue(e.target.value)}
                  className={`${fieldCls} tabular-nums`}
                />
              </div>
              <button type="submit" className={`w-full py-3.5 rounded-2xl font-semibold text-[13px] cursor-pointer transition ${ui.cta}`}>
                Create Property Dashboard & Vault
              </button>
            </form>
          </div>
        )}

        {/* MODAL: CONCIERGE / QUOTE / STRATEGY REQUEST MODAL */}
        {activeActionModal && (
          <div className={modalWrap}>
            <div className={modalSheet}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className={`text-[15px] font-semibold tracking-tight ${ui.text}`}>{activeActionModal.title}</h3>
                  <p className={`text-[12px] mt-0.5 ${ui.muted}`}>{activeActionModal.subtitle}</p>
                </div>
                <button onClick={() => setActiveActionModal(null)} className={`${ui.closeBtn} cursor-pointer`}>
                  <X className="w-4 h-4" />
                </button>
              </div>

              {!actionSubmitted ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setActionSubmitted(true);
                  }}
                  className="space-y-2.5"
                >
                  <input type="text" required placeholder="Your Name" className={fieldCls} />
                  <input type="tel" required placeholder="Best Phone or Email for Updates" className={fieldCls} />
                  <textarea rows={3} defaultValue={activeActionModal.defaultNote} className={`${fieldCls} leading-relaxed`} />
                  <button
                    type="submit"
                    className={`w-full py-3.5 rounded-2xl font-semibold text-[13px] transition cursor-pointer ${ui.cta}`}
                  >
                    Send Direct Request
                  </button>
                </form>
              ) : (
                <div className={`rounded-2xl p-5 text-center space-y-2 ${ui.nested}`}>
                  <CheckCircle2 className="w-9 h-9 text-[#059669] mx-auto" strokeWidth={1.5} />
                  <p className={`text-[14px] font-semibold ${ui.text}`}>Request Routed to {activeAgent.name}</p>
                  <p className={`text-[12px] ${ui.muted}`}>
                    You will receive a text/call confirmation shortly. Direct line:{' '}
                    <span className={`font-semibold tabular-nums ${ui.text}`}>{activeAgent.phone}</span>
                  </p>
                  <button
                    onClick={() => setActiveActionModal(null)}
                    className={`mt-2 px-5 py-2 rounded-full text-[12px] font-semibold cursor-pointer transition ${ui.ink}`}
                  >
                    Done
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

{/* MODAL: RESPA / AfBA & LEGAL DISCLOSURES DRAWER */}
        {showLegalDrawer && (
          <div className={`absolute inset-0 ${ui.overlay} z-50 flex items-end justify-center p-3 rh-overlay`}>
            <div className={`w-full max-h-[85%] overflow-y-auto rounded-[28px] p-6 space-y-4 text-left rh-sheet-up ${ui.sheet}`}>
              <div className={`flex items-center justify-between border-b ${ui.divider} pb-3`}>
                <div className="flex items-center gap-2">
                  <Scale className={`w-4 h-4 ${ui.gold}`} strokeWidth={1.75} />
                  <h3 className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${ui.text}`}>
                    AfBA, RESPA & Legal Disclosures
                  </h3>
                </div>
                <button onClick={() => setShowLegalDrawer(false)} className={`${ui.closeBtn} cursor-pointer`}>
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className={`space-y-4 text-[12px] leading-relaxed ${ui.text2}`}>
                <div className="space-y-1">
                  <p className={`font-semibold ${ui.text}`}>1. Dual-License & Affiliated Business Notice (RESPA)</p>
                  <p>
                    Brandon Metoyer is licensed in Colorado as a Real Estate Broker with{' '}
                    <strong className={`font-semibold ${ui.text}`}>Metoyer Estate LLC / eXp Realty</strong> and as a Mortgage
                    Loan Originator with{' '}
                    <strong className={`font-semibold ${ui.text}`}>Central Park Mortgage (NMLS #2055356)</strong>. Because of
                    this dual capacity, Brandon may receive compensation from either or both roles if you elect to use both
                    services.{' '}
                    <strong className={`font-semibold ${ui.text}`}>
                      You are NOT required to use Metoyer Estate LLC or Central Park Mortgage as a condition of using this app
                      or purchasing/selling any property.
                    </strong>{' '}
                    You are free to shop around and select any real estate brokerage or mortgage lender of your choice.
                  </p>
                </div>
                <div className="space-y-1">
                  <p className={`font-semibold ${ui.text}`}>2. Educational Estimates & Maintenance Clocks</p>
                  <p>
                    All home valuations, equity projections, Colorado property tax calculations, mortgage payment scenarios,
                    and component replacement cost ranges are educational estimates only and do not constitute a formal
                    appraisal, loan commitment, engineering inspection, or binding contractor quote.
                  </p>
                </div>
                <div className="space-y-1">
                  <p className={`font-semibold ${ui.text}`}>3. Independent Third-Party Contractors</p>
                  <p>
                    Service providers listed in Brandon&apos;s Black Book are independent businesses. Homeowners should
                    independently verify licensing, insurance, and written scope of work before entering into any service
                    contract.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowLegalDrawer(false)}
                className={`w-full py-3.5 rounded-2xl font-semibold text-[13px] cursor-pointer transition ${ui.ink}`}
              >
                Acknowledge & Close
              </button>
            </div>
          </div>
        )}

        {/* MODAL: RESEARCHED HOMES DRAWER */}
        {showResearchDrawer && (
          <div className={`absolute inset-0 ${ui.overlay} z-50 flex items-end justify-center p-3 rh-overlay`}>
            <div className={`w-full max-h-[85%] overflow-y-auto rounded-[28px] p-6 space-y-4 text-left rh-sheet-up ${ui.sheet}`}>
              <div className={`flex items-center justify-between border-b ${ui.divider} pb-3`}>
                <h3 className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${ui.text}`}>
                  Researched Homes ({researchedHomes.length})
                </h3>
                <button onClick={() => setShowResearchDrawer(false)} className={`${ui.closeBtn} cursor-pointer`}>
                  <X className="w-4 h-4" />
                </button>
              </div>
              {researchedHomes.length === 0 ? (
                <p className={`text-[12px] leading-relaxed ${ui.text2}`}>
                  No separate researched properties saved yet. Look up an address in the Research tab to save homes here without altering your active home profile.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {researchedHomes.map((item, idx) => (
                    <div key={item.id || idx} className={`rounded-2xl p-3.5 border ${ui.nested}`}>
                      <p className={`text-[13px] font-semibold ${ui.text}`}>
                        {item.address || 'Saved Property'}
                      </p>
                      {item.estimatedValue && (
                        <p className={`text-[12px] tabular-nums mt-0.5 ${ui.text2}`}>
                          Est. Value: {formatCurrency(item.estimatedValue)}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
              <button
                onClick={() => setShowResearchDrawer(false)}
                className={`w-full py-3.5 rounded-2xl font-semibold text-[13px] cursor-pointer transition ${ui.ink}`}
              >
                Close
              </button>
            </div>
          </div>
        )}
          </>
        )}
        <InstallPrompt />
    </div>
  </div>
);
}
