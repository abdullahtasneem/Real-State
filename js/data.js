/**
 * Lumière Estates - Master Bilingual Data Store
 * Supports English (en) and Bengali (bn) with dynamic currency formatting.
 */

const SITE_DATA = {
  en: {
    nav: {
      brand: "LUMIÈRE",
      subBrand: "ESTATES",
      hotline: "+880 (02) 988-5544",
      location: "Gulshan 2 Diplomatic Zone, Dhaka",
      rateNotice: "1 USD ≈ ৳121.85 BDT",
      home: "Home",
      featured: "Featured",
      categories: "Categories",
      about: "Why Choose Us",
      showcase: "Showcase",
      services: "Services",
      testimonials: "Reviews",
      team: "Advisors",
      contact: "Contact",
      scheduleTour: "Book VIP Tour"
    },
    hero: {
      badge: "✦ PRIVATE RESIDENTIAL REGISTRY • DHAKA & GLOBAL ENCLAVES",
      titleLine1: "Sculpting Horizons.",
      titleLine2: "Defining Luxury Living.",
      subtitle: "Direct off-market access to Dhaka’s most coveted architectural masterpieces, sky penthouses, and private diplomatic estates across Gulshan 2, Baridhara, and Banani.",
      trustBadges: [
        "100% Vetted Clean Titles",
        "Off-Market Discretion",
        "Forensic Architectural Review"
      ],
      tabs: {
        buy: "Buy Exclusive",
        rent: "Luxury Leasing",
        invest: "Commercial & Land"
      },
      searchPlaceholderLocation: "Search prime locations (e.g. Gulshan 2, Baridhara)...",
      searchTypeAll: "All Property Types",
      searchTypeApartment: "Luxury Apartments",
      searchTypeVilla: "Waterfront Villas",
      searchTypePenthouse: "Sky Penthouses",
      searchTypeCommercial: "Commercial Hubs",
      searchTypeLand: "Prime Estates",
      searchPriceAny: "Any Price Range",
      searchPriceTier1: "Under ৳10 Cr / $850K",
      searchPriceTier2: "৳10 Cr - ৳20 Cr ($850K - $1.7M)",
      searchPriceTier3: "Above ৳20 Cr / $1.7M+",
      searchButton: "Explore Residences",
      quickLocationsLabel: "Prime Enclaves:",
      quickLocations: ["Gulshan 2", "Baridhara", "Banani Platinum", "Dhanmondi Lake", "Purbachal Sector 1"],
      floatingSpotlight: {
        title: "The Crown Penthouse",
        location: "Gulshan 2 Promenade",
        price: "৳18.5 Cr / $1.54M",
        quickView: "Quick Inspect"
      },
      statsQuick: {
        soldVal: "4,850+",
        soldSuffix: "Cr+",
        soldPrefix: "৳",
        soldLabel: "Traded Value",
        clientsVal: "1,250+",
        clientsLabel: "VIP Families",
        ratingVal: "4.98",
        ratingLabel: "TrustScore"
      }
    },
    featured: {
      tag: "Handpicked Portfolio",
      title: "Featured Architectural Marvels",
      description: "Each residence is an exemplar of structural grace, private security, and bespoke finishing.",
      filterAll: "All Listings",
      filterPenthouse: "Penthouses",
      filterVilla: "Villas",
      filterApartment: "Apartments",
      filterCommercial: "Commercial",
      filterLand: "Land",
      beds: "Beds",
      baths: "Baths",
      sqft: "sq.ft",
      viewDetails: "Explore Residence",
      exclusive: "Exclusive",
      newLaunch: "New Launch",
      verified: "Verified Title"
    },
    categories: {
      tag: "Distinct Asset Classes",
      title: "Explore By Category",
      description: "From tranquil lakefront sanctuaries to high-yield commercial headquarters.",
      viewAll: "View All Properties",
      items: [
        {
          id: "apartments",
          name: "Luxury Apartments",
          banglaName: "আধুনিক অ্যাপার্টমেন্ট",
          count: "140+ Listings",
          desc: "Designer flats with skyline vistas and world-class amenities in prestigious districts.",
          image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80"
        },
        {
          id: "villas",
          name: "Private Villas",
          banglaName: "মনোরম ভিলা ও প্রাসাদ",
          count: "65+ Mansions",
          desc: "Expansive private residences featuring infinity pools, courtyards, and lush botanical gardens.",
          image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80"
        },
        {
          id: "commercial",
          name: "Commercial Towers",
          banglaName: "বাণিজ্যিক স্পেস ও টাওয়ার",
          count: "48+ Grade-A Hubs",
          desc: "LEED Platinum corporate headquarters, luxury flagship retail spaces, and mixed-use towers.",
          image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
        },
        {
          id: "land",
          name: "Prime Estates & Land",
          banglaName: "প্রাইম প্লট ও উন্মুক্ত জমি",
          count: "32+ Verified Plots",
          desc: "Rare freehold residential and commercial plots ready for monumental development.",
          image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80"
        }
      ]
    },
    about: {
      tag: "The Lumière Benchmark",
      title: "Pioneering The Benchmark of Elite Living",
      p1: "For over eighteen years, Lumière Estates has redefined ultra-prime real estate advisory across the subcontinent and international capitals. We bridge visionary architecture with discerning capital.",
      p2: "Every property in our private registry undergoes forensic legal audits, architectural vetting, and bespoke valuation analysis before introduction to our esteemed clientele.",
      storyQuote: "“True luxury is not merely expensive; it is irreplaceable craftsmanship, privacy, and peace of mind.”",
      founderName: "Nafisur Rahman, FRICS",
      founderTitle: "Founder & Chief Executive Officer",
      badgeYears: "18+ Years Excellence",
      counters: [
        { value: 4850, suffix: "Cr+", prefix: "৳", label: "Properties Transacted", bnLabel: "লেনদেনকৃত প্রপার্টিজ" },
        { value: 1250, suffix: "+", prefix: "", label: "High-Net-Worth Clients", bnLabel: "সন্তুষ্ট ভিআইপি ক্লায়েন্ট" },
        { value: 18, suffix: "+", prefix: "", label: "Years of Market Mastery", bnLabel: "বছরের গৌরবময় অভিজ্ঞতা" },
        { value: 99.4, suffix: "%", prefix: "", label: "Client Satisfaction Score", bnLabel: "গ্রাহক সন্তুষ্টির হার" }
      ]
    },
    showcase: {
      tag: "✦ PRIVATE MASTERPIECE REGISTRY",
      title: "The Architectural Masterpiece Gallery",
      description: "Experience our signature portfolio of landmark sky-manors, private waterfront villas, and trophy estates.",
      bookTour: "Schedule Private Showing",
      downloadBrochure: "Request Architectural Dossier (PDF)",
      viewDay: "Daylight View",
      viewTwilight: "Twilight Ambient"
    },
    services: {
      tag: "Comprehensive Advisory",
      title: "Bespoke Services For Discerning Clients",
      description: "End-to-end luxury asset consulting tailored for investors, diplomats, and families.",
      items: [
        {
          icon: "fa-solid fa-gem",
          title: "Acquisitions & Private Buying",
          desc: "Discreet access to off-market penthouses, waterfront villas, and trophy assets with full due diligence."
        },
        {
          icon: "fa-solid fa-chart-line",
          title: "Asset Disposition & Selling",
          desc: "Global luxury marketing, cinema-grade architectural filming, and targeted placement to accredited buyers."
        },
        {
          icon: "fa-solid fa-key",
          title: "VIP Leasing & Relocation",
          desc: "Turnkey luxury leases for ambassadors, multinational executives, and visiting dignitaries."
        },
        {
          icon: "fa-solid fa-shield-halved",
          title: "Property & Wealth Management",
          desc: "Complete operational stewardship, tenant concierge, maintenance oversight, and yield optimization."
        }
      ]
    },
    testimonials: {
      tag: "Distinguished Feedback",
      title: "Endorsed By Industry Leaders & Diplomats",
      description: "Hear from the individuals who entrusted us with their most valuable personal and corporate acquisitions."
    },
    team: {
      tag: "Our Private Advisors",
      title: "Guided By Seasoned Market Principals",
      description: "Meet the specialized brokers who maintain the highest standards of confidentiality, market intel, and client care."
    },
    contact: {
      tag: "CONFIDENTIAL ADVISORY PROTOCOL",
      title: "Initiate Dialogue With Our Senior Principals",
      subtitle: "Whether seeking a confidential off-market acquisition or disposing of an ultra-prime asset, our principals ensure forensic discretion and unmatched market intelligence.",
      form: {
        intentLabel: "Advisory Scope / Intent",
        intentOptions: [
          "Acquisition / Buying an Exclusive Asset",
          "Disposition / Selling an Ultra-Prime Asset",
          "Grade-A Commercial & Land Investment",
          "Private Wealth & Portfolio Stewardship"
        ],
        fullName: "Full Name & Designation",
        fullNamePlaceholder: "e.g. S. M. Farhan Chowdhury, Managing Director",
        email: "Personal / Corporate Email",
        emailPlaceholder: "name@company.com",
        phone: "Direct Phone / WhatsApp",
        phonePlaceholder: "+880 1712 000 000",
        enclave: "Target Enclave of Interest",
        enclaveOptions: [
          "Gulshan 2 Lakefront & Diplomatic Strip",
          "Baridhara Diplomatic Enclave",
          "Banani Platinum Row",
          "Dhanmondi Lakefront Avenue",
          "Purbachal Smart City Sector 1",
          "International / Global Enclave"
        ],
        budget: "Target Investment Valuation",
        budgetOptions: [
          "Under ৳15 Cr (Under $1.25M)",
          "৳15 Cr – ৳25 Cr ($1.25M – $2.1M)",
          "৳25 Cr – ৳40 Cr ($2.1M – $3.3M)",
          "Above ৳40 Cr ($3.3M+ Trophy Tier)"
        ],
        message: "Confidential Requirements & Architectural Preferences",
        messagePlaceholder: "Specify your desired architectural style, privacy and security parameters, preferred floor level, completion timeline, and NDA requirements...",
        ndaText: "I request strict Non-Disclosure Agreement (NDA) protocol prior to confidential asset disclosure.",
        submitButton: "Request Confidential VIP Consultation",
        submitting: "Transmitting Encrypted Inquiry...",
        successMsg: "Inquiry received under strict NDA protocol. A Senior Partner will contact you directly within 2 hours."
      },
      office: {
        title: "Private Client Lounge",
        addressLine1: "Lumière Tower, Level 18",
        addressLine2: "Road 79, Gulshan 2 Diplomatic Zone, Dhaka 1212",
        directLine: "+880 (02) 988-5544",
        privateWhatsApp: "+880 1819 001 122",
        conciergeEmail: "private@lumiere-estates.com",
        hours: "Sun – Thu: 09:00 – 20:00 (Confidential Private Appointments Only)",
        principalName: "Nafisur Rahman, FRICS",
        principalRole: "Senior Founding Principal & CEO"
      }
    },
    calculator: {
      badge: "✦ PRIVATE WEALTH & INVESTMENT SUITE",
      title: "VIP Investment & Mortgage Calculator",
      subtitle: "Model bespoke capital allocation, monthly debt amortization & projected rental yields",
      assetPrice: "Asset Valuation",
      downPayment: "Equity Down Payment",
      tenure: "Financing Tenure",
      annualRate: "Annual Interest Rate",
      monthlyAmortization: "Est. Monthly Amortization",
      projectedYield: "Projected Gross Rental Yield",
      loanPrincipal: "Bank Debt Principal",
      downAmount: "Equity Down Payment",
      totalInterest: "Est. Total Interest",
      structureFinancing: "Inquire Bespoke Private Financing",
      hudBadge: "Executive Financial Audit",
      navLabel: "ROI Calc",
      years: "Years",
      perAnnum: "p.a.",
      perMonth: "/ mo"
    },
    footer: {
      bio: "Lumière Estates is the benchmark in bespoke real estate advisory, offering unparalleled access to the world’s most refined private residences.",
      quickLinks: "Quick Navigation",
      primeLocations: "Prime Enclaves",
      locationsList: ["Gulshan 2 Lakefront", "Baridhara Diplomatic", "Banani Platinum", "Dhanmondi Lake", "Purbachal Sector 1", "Uttara VIP Sector"],
      newsletterTitle: "Private Market Gazette",
      newsletterDesc: "Subscribe to receive quarterly off-market reports and confidential investment briefings.",
      newsletterPlaceholder: "Enter your personal email...",
      newsletterBtn: "Join Registry",
      copyright: "© 2026 Lumière Estates Ltd. All rights reserved. Architectural excellence protected.",
      privacy: "Privacy Policy",
      terms: "Terms of Engagement",
      rera: "Registered Real Estate Advisory #RAJUK-2026-A109"
    }
  },

  bn: {
    nav: {
      brand: "লুমিয়ের",
      subBrand: "এস্টেটস",
      hotline: "+৮৮০ (০২) ৯৮৮-৫৫৪৪",
      location: "গুলশান ২ ডিপ্লোম্যাটিক জোন, ঢাকা",
      rateNotice: "১ ডলার ≈ ১২১.৮৫ টাকা",
      home: "হোম",
      featured: "বিশেষ প্রপার্টি",
      categories: "ক্যাটাগরি",
      about: "আমাদের সম্পর্কে",
      showcase: "শোকেস",
      services: "সেবাসমূহ",
      testimonials: "মতামত",
      team: "উপদেষ্টামণ্ডলী",
      contact: "যোগাযোগ",
      scheduleTour: "ভিআইপি ট্যুর বুক করুন"
    },
    hero: {
      badge: "✦ রাজকীয় আবাসন ও প্রাইভেট এস্টেট কালেকশন",
      titleLine1: "স্থাপত্যের রাজকীয় মহিমা।",
      titleLine2: "অভিজাত জীবনের শ্রেষ্ঠ ঠিকানা।",
      subtitle: "গুলশান ২, বারিধারা কূটনৈতিক জোন ও বনানীর সেরা লেকভিউ পেন্টহাউস, প্রাইভেট ওয়াটারফ্রন্ট ভিলা ও মেগা কমার্শিয়াল প্রপার্টির এক অনন্য কালেকশন।",
      trustBadges: [
        "শতভাগ নিরঙ্কুশ ও যাচাইকৃত দলিল",
        "ব্যক্তিগত গোপনীয়তা রক্ষা",
        "আন্তর্জাতিক স্থাপত্য মান যাচাই"
      ],
      tabs: {
        buy: "প্রপার্টি ক্রয়",
        rent: "লাক্সারি ভাড়া ও লিজ",
        invest: "বাণিজ্যিক ও জমি"
      },
      searchPlaceholderLocation: "পছন্দের লোকেশন খুঁজুন (যেমন গুলশান ২, বারিধারা)...",
      searchTypeAll: "সকল প্রপার্টি টাইপ",
      searchTypeApartment: "লাক্সারি অ্যাপার্টমেন্ট",
      searchTypeVilla: "লেকভিউ ভিলা",
      searchTypePenthouse: "স্কাই পেন্টহাউস",
      searchTypeCommercial: "বাণিজ্যিক হাব",
      searchTypeLand: "প্রাইম প্লট",
      searchPriceAny: "যেকোনো মূল্য পরিসীমা",
      searchPriceTier1: "১০ কোটি টাকার নিচে",
      searchPriceTier2: "১০ কোটি - ২০ কোটি টাকা",
      searchPriceTier3: "২০ কোটি টাকার বেশি",
      searchButton: "প্রপার্টি অনুসন্ধান করুন",
      quickLocationsLabel: "জনপ্রিয় এলাকা:",
      quickLocations: ["গুলশান ২", "বারিধারা", "বনানী প্ল্যাটিনাম", "ধানমন্ডি লেক", "পূর্বাচল সেক্টর ১"],
      floatingSpotlight: {
        title: "দ্য ক্রাউন পেন্টহাউস",
        location: "গুলশান ২ প্রমেনাড",
        price: "৳১৮.৫০ কোটি / $১.৫৪M",
        quickView: "একনজরে দেখুন"
      },
      statsQuick: {
        soldVal: "৪,৮৫০+",
        soldSuffix: "কোটি+",
        soldPrefix: "৳",
        soldLabel: "লেনদেনকৃত প্রপার্টি",
        clientsVal: "১,২৫০+",
        clientsLabel: "সম্মানিত পরিবার",
        ratingVal: "৪.৯৮",
        ratingLabel: "গ্রাহক সন্তুষ্টি"
      }
    },
    featured: {
      tag: "নির্বাচিত প্রপার্টিজ",
      title: "স্থাপত্যের অতুলনীয় নিদর্শন",
      description: "প্রতিটি প্রপার্টি নিরাপত্তা, শৈল্পিক কারুকাজ এবং সর্বোচ্চ আভিজাত্যের নিশ্চয়তা বহন করে।",
      filterAll: "সবগুলো",
      filterPenthouse: "পেন্টহাউস",
      filterVilla: "ভিলা",
      filterApartment: "অ্যাপার্টমেন্ট",
      filterCommercial: "কমার্শিয়াল",
      filterLand: "প্লট ও জমি",
      beds: "বেড",
      baths: "বাথ",
      sqft: "বর্গফুট",
      viewDetails: "বিস্তারিত দেখুন",
      exclusive: "এক্সক্লুসিভ",
      newLaunch: "নতুন লঞ্চ",
      verified: "যাচাইকৃত দলিল"
    },
    categories: {
      tag: "প্রপার্টির ধরন",
      title: "ক্যাটাগরি অনুযায়ী খুঁজুন",
      description: "লেকভিউ মনোরম শান্ত পরিবেশ থেকে শুরু করে ব্যস্ত বাণিজ্যিক কর্পোরেট টাওয়ার।",
      viewAll: "সবগুলো দেখুন",
      items: [
        {
          id: "apartments",
          name: "আধুনিক অ্যাপার্টমেন্ট",
          banglaName: "আধুনিক অ্যাপার্টমেন্ট",
          count: "১৪০+ প্রপার্টি",
          desc: "অভিজাত এলাকায় স্কাইলাইন ভিউ ও সর্বাধুনিক সুযোগ-সুবিধাসম্পন্ন বিলাসবহুল ফ্ল্যাট।",
          image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80"
        },
        {
          id: "villas",
          name: "মনোরম ভিলা ও প্রাসাদ",
          banglaName: "মনোরম ভিলা ও প্রাসাদ",
          count: "৬৫+ ভিলা",
          desc: "প্রাইভেট ইনফিনিটি পুল, সুপ্রশস্ত লন ও নান্দনিক গার্ডেন সম্বলিত প্রিমিয়াম বাংলো।",
          image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80"
        },
        {
          id: "commercial",
          name: "বাণিজ্যিক স্পেস ও টাওয়ার",
          banglaName: "বাণিজ্যিক স্পেস ও টাওয়ার",
          count: "৪৮+ কর্পোরেট হাব",
          desc: "লিড প্লাটিনাম সার্টিফাইড কর্পোরেট স্পেস, হেডকোয়ার্টার এবং ব্র্যান্ডেড শোরুম।",
          image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
        },
        {
          id: "land",
          name: "প্রাইম প্লট ও উন্মুক্ত জমি",
          banglaName: "প্রাইম প্লট ও উন্মুক্ত জমি",
          count: "৩২+ ভেরিফায়েড প্লট",
          desc: "নিরঙ্কুশ মালিকানাসহ মেগা প্রকল্প ও স্বপ্নের বাড়ি নির্মাণের জন্য প্রস্তুত জমি।",
          image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80"
        }
      ]
    },
    about: {
      tag: "লুমিয়ের এর শ্রেষ্ঠত্ব",
      title: "অভিজাত জীবনযাপনের পথিকৃৎ",
      p1: "বিগত ১৮ বছর ধরে লুমিয়ের এস্টেটস দেশের ও আন্তর্জাতিক পরিসরে সবচেয়ে মর্যাদাপূর্ণ রিয়েল এস্টেট পরামর্শক প্রতিষ্ঠান হিসেবে বিশ্বস্ততার শীর্ষে রয়েছে।",
      p2: "আমাদের প্রতিটি প্রপার্টি কঠোর আইনি যাচাই, স্থাপত্য মান নিয়ন্ত্রণ এবং সঠিক মূল্যায়ন প্রক্রিয়ার মধ্য দিয়ে তালিকাভুক্ত হয়।",
      storyQuote: "“প্রকৃত আভিজাত্য কেবল অর্থবিত্ত নয়; এটি নিখুঁত কারিগরি দক্ষতা, ব্যক্তিগত গোপনীয়তা ও পরম শান্তির এক মিলনমেলা।”",
      founderName: "নাফিসুর রহমান, এফআরআইসিএস",
      founderTitle: "প্রতিষ্ঠাতা ও প্রধান নির্বাহী কর্মকর্তা",
      badgeYears: "১৮+ বছরের আভিজাত্য",
      counters: [
        { value: 4850, suffix: "কোটি+", prefix: "৳", label: "Properties Transacted", bnLabel: "লেনদেনকৃত প্রপার্টিজ" },
        { value: 1250, suffix: "+", prefix: "", label: "High-Net-Worth Clients", bnLabel: "সন্তুষ্ট ভিআইপি পরিবার" },
        { value: 18, suffix: "+", prefix: "", label: "Years of Market Mastery", bnLabel: "বছরের গৌরবময় অভিজ্ঞতা" },
        { value: 99.4, suffix: "%", prefix: "", label: "Client Satisfaction Score", bnLabel: "গ্রাহক সন্তুষ্টির হার" }
      ]
    },
    showcase: {
      tag: "✦ প্রাইভেট আর্কিটেকচারাল শোকেস",
      title: "স্থাপত্যের সেরা আর্কিটেকচারাল গ্যালারি",
      description: "আমাদের শীর্ষস্থানীয় স্কাই-ম্যানর, লেকভিউ ওয়াটারফ্রন্ট ভিলা এবং মেগা এস্টেটের এক অনন্য সংগ্রহ।",
      bookTour: "ব্যক্তিগত ভিজিট নির্ধারণ করুন",
      downloadBrochure: "আর্কিটেকচারাল ডসিয়ার (PDF)",
      viewDay: "দিনের দৃশ্য",
      viewTwilight: "সান্ধ্যকালীন দৃশ্য"
    },
    services: {
      tag: "আমাদের সেবাসমূহ",
      title: "সম্মানিত গ্রাহকদের জন্য বিশেষায়িত সেবা",
      description: "বিনিয়োগকারী, কূটনৈতিক মিশন ও পরিবারের জন্য সমন্বিত লাক্সারি প্রপার্টি সলিউশন।",
      items: [
        {
          icon: "fa-solid fa-gem",
          title: "ক্রয় ও ব্যক্তিগত বিনিয়োগ",
          desc: "সম্পূর্ণ আইনি সুরক্ষাসহ অফ-মার্কেট পেন্টহাউস, ড্রিম ভিলা এবং লাভজনক প্রপার্টি ক্রয়ের সুযোগ।"
        },
        {
          icon: "fa-solid fa-chart-line",
          title: "বিক্রয় ও সর্বোচ্চ মূল্যায়ন",
          desc: "বিশ্বমানের সিনেমাটিক প্রেজেন্টেশন ও আন্তর্জাতিক নেটওয়ার্কের মাধ্যমে সঠিক ক্রেতার কাছে প্রপার্টি পৌঁছানো।"
        },
        {
          icon: "fa-solid fa-key",
          title: "ভিআইপি লিজ ও কর্পোরেট রেন্ট",
          desc: "কূটনৈতিক প্রতিনিধি, রাষ্ট্রদূত ও বহুজাতিক কর্পোরেটের জন্য প্রস্তুতকৃত বিলাসবহুল বাসস্থান।"
        },
        {
          icon: "fa-solid fa-shield-halved",
          title: "সম্পত্তি ব্যবস্থাপনা ও তদারকি",
          desc: "প্রপার্টির সার্বিক রক্ষণাবেক্ষণ, ভাড়া আদায়, নিরাপত্তা ও সর্বোচ্চ আর্থিক মুনাফা নিশ্চিতকরণ।"
        }
      ]
    },
    testimonials: {
      tag: "গ্রাহকদের অভিমত",
      title: "শীর্ষ উদ্যোক্তা ও কূটনীতিকদের আস্থা",
      description: "জেনে নিন যারা তাদের সবচেয়ে মূল্যবান আবাসন ও বাণিজ্যিক বিনিয়োগে আমাদের ওপর ভরসা রেখেছেন।"
    },
    team: {
      tag: "আমাদের উপদেষ্টাবৃন্দ",
      title: "অভিজ্ঞ রিয়েল এস্টেট বিশেষজ্ঞদের সান্নিধ্যে",
      description: "সর্বোচ্চ পেশাদারিত্ব ও গোপনীয়তার সাথে আপনার সেবা প্রদানে সদা প্রস্তুত আমাদের অভিজ্ঞ টিম।"
    },
    contact: {
      tag: "ব্যক্তিগত পরামর্শ ও ভিআইপি সেবা",
      title: "আমাদের সিনিয়র পার্টনারদের সাথে সরাসরি যোগাযোগ",
      subtitle: "অফ-মার্কেট গোপনীয় প্রপার্টি ক্রয় কিংবা অভিজাত সম্পদ বিক্রয়ের জন্য আমাদের সিনিয়র পার্টনাররা সর্বোচ্চ পেশাদারিত্বের সাথে প্রস্তুত।",
      form: {
        intentLabel: "পরামর্শের ধরণ / উদ্দেশ্য",
        intentOptions: [
          "লাক্সারি প্রপার্টি বা ভিলা ক্রয়",
          "অভিজাত সম্পদ সর্বোচ্চ মূল্যে বিক্রয়",
          "গ্রেড-এ বাণিজ্যিক ও জমি বিনিয়োগ",
          "পারিবারিক সম্পদ ব্যবস্থাপনা ও সুরক্ষা"
        ],
        fullName: "আপনার পূর্ণ নাম ও পদবী",
        fullNamePlaceholder: "যেমন: এস. এম. ফারহান চৌধুরী, ম্যানেজিং ডিরেক্টর",
        email: "ব্যক্তিগত বা প্রাতিষ্ঠানিক ইমেইল",
        emailPlaceholder: "name@company.com",
        phone: "সরাসরি ফোন / হোয়াটসঅ্যাপ নম্বর",
        phonePlaceholder: "+880 1712 000 000",
        enclave: "পছন্দের অভিজাত এলাকা",
        enclaveOptions: [
          "গুলশান ২ লেকফ্রন্ট ও কূটনৈতিক অঞ্চল",
          "বারিধারা ডিপ্লোম্যাটিক জোন",
          "বনানী প্ল্যাটিনাম এলাকা",
          "ধানমন্ডি লেকভিউ এভিনিউ",
          "পূর্বাচল স্মার্ট সিটি সেক্টর ১",
          "আন্তর্জাতিক ও বৈদেশিক প্রপার্টি"
        ],
        budget: "বাজেট বা লক্ষ্যমাত্রা",
        budgetOptions: [
          "১৫ কোটি টাকার নিচে",
          "১৫ কোটি – ২৫ কোটি টাকা",
          "২৫ কোটি – ৪০ কোটি টাকা",
          "৪০ কোটি টাকার ঊর্ধ্বে (টপ সিগনেচার)"
        ],
        message: "আপনার স্থাপত্য চাহিদা ও গোপনীয়তার বিবরণ",
        messagePlaceholder: "আপনার পছন্দের স্থাপত্যশৈলী, ফ্লোর স্পেস, নিরাপত্তা ব্যবস্থা ও এনডিএ সংক্রান্ত চাহিদা লিখুন...",
        ndaText: "আমি গোপনীয় প্রপার্টি তথ্যাদি পাওয়ার পূর্বে কঠোর নন-ডিসক্লোজার চুক্তি (NDA) অনুরোধ করছি।",
        submitButton: "গোপনীয় ভিআইপি পরামর্শের আবেদন পাঠান",
        submitting: "আবেদন এনক্রিপ্ট হয়ে জমা হচ্ছে...",
        successMsg: "ধন্যবাদ! আপনার আবেদনটি গৃহীত হয়েছে। আগামী ২ ঘণ্টার মধ্যে আমাদের সিনিয়র পার্টনার যোগাযোগ করবেন।"
      },
      office: {
        title: "প্রাইভেট ক্লায়েন্ট লাউঞ্জ",
        addressLine1: "লুমিয়ের টাওয়ার, লেভেল ১৮",
        addressLine2: "রোড ৭৯, গুলশান ২ কূটনৈতিক এলাকা, ঢাকা ১২১২",
        directLine: "+৮৮০ (০২) ৯৮৮-৫৫৪৪",
        privateWhatsApp: "+৮৮০ ১৮১৯ ০০১ ১২২",
        conciergeEmail: "private@lumiere-estates.com",
        hours: "রবি – বৃহস্পতি: সকাল ৯:০০ – রাত ৮:০০ (অ্যাপয়েন্টমেন্ট সাপেক্ষে)",
        principalName: "নাফিসুর রহমান, এফআরআইসিএস",
        principalRole: "প্রতিষ্ঠাতা ও প্রধান নির্বাহী কর্মকর্তা"
      }
    },
    calculator: {
      badge: "✦ প্রাইভেট ওয়েলথ ও ইনভেস্টমেন্ট স্যুট",
      title: "ভিআইপি বিনিয়োগ ও মর্টগেজ ক্যালকুলেটর",
      subtitle: "মাসিক কিস্তি, ঋণের পরিমাণ এবং আনুমানিক রেন্টাল ইল্ড সিমুলেট করুন",
      assetPrice: "প্রপার্টির মোট মূল্য",
      downPayment: "প্রারম্ভিক ডাউন পেমেন্ট",
      tenure: "ঋণের সময়সীমা",
      annualRate: "বার্ষিক সুদের হার",
      monthlyAmortization: "আনুমানিক মাসিক কিস্তি",
      projectedYield: "প্রত্যাশিত বার্ষিক রেন্টাল ইল্ড",
      loanPrincipal: "ব্যাংক ঋণের মূল পরিমাণ",
      downAmount: "প্রয়োজনীয় ডাউন পেমেন্ট",
      totalInterest: "মোট প্রদেয় সুদ",
      structureFinancing: "প্রাইভেট ফাইন্যান্সিং পরামর্শ চান",
      hudBadge: "আর্থিক নিরীক্ষা ও সারসংক্ষেপ",
      navLabel: "আরওআই ক্যালকুলেটর",
      years: "বছর",
      perAnnum: "বার্ষিক",
      perMonth: "/ মাস"
    },
    footer: {
      bio: "লুমিয়ের এস্টেটস দেশের শীর্ষস্থানীয় লাক্সারি রিয়েল এস্টেট কনসালট্যান্সি, যা এনে দেয় অভূতপূর্ব আভিজাত্য ও নিরাপত্তা।",
      quickLinks: "দ্রুত নেভিগেশন",
      primeLocations: "জনপ্রিয় এলাকা",
      locationsList: ["গুলশান ২ লেকফ্রন্ট", "বারিধারা ডিপ্লোম্যাটিক", "বনানী প্ল্যাটিনাম", "ধানমন্ডি লেকভিউ", "পূর্বাচল সেক্টর ১", "উত্তরা ভিআইপি সেক্টর"],
      newsletterTitle: "প্রাইভেট মার্কেট গ্যাজেট",
      newsletterDesc: "ত্রৈমাসিক অফ-মার্কেট রিপোর্ট এবং এক্সক্লুসিভ বিনিয়োগ তথ্যের জন্য যুক্ত থাকুন।",
      newsletterPlaceholder: "আপনার ব্যক্তিগত ইমেইল দিন...",
      newsletterBtn: "সাবস্ক্রাইব করুন",
      copyright: "© ২০২৬ লুমিয়ের এস্টেটস লিমিটেড। সর্বস্বত্ব সংরক্ষিত।",
      privacy: "গোপনীয়তা নীতি",
      terms: "ব্যবহারের শর্তাবলী",
      rera: "নিবন্ধিত রিয়েল এস্টেট কনসালটেন্ট #রাজউক-২০২৬-এ১০৯"
    }
  },

  // PROPERTIES LIST
  properties: [
    {
      id: "prop-1",
      category: "penthouse",
      featured: true,
      priceBDT: 185000000,
      title_en: "The Crown Jewel Sky Penthouse",
      title_bn: "দ্য ক্রাউন জুয়েল স্কাই পেন্টহাউস",
      location_en: "Gulshan 2, Diplomatic Enclave, Dhaka",
      location_bn: "গুলশান ২, ডিপ্লোম্যাটিক এলাকা, ঢাকা",
      beds: 5,
      baths: 6,
      area: 6850,
      tag_en: "Exclusive Lakefront",
      tag_bn: "এক্সক্লুসিভ লেকফ্রন্ট",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
      description_en: "Perched atop the highest residential tower in Gulshan, offering 360-degree vistas over Banani Lake, a private heated infinity pool, Italian Calacatta marble, and private high-speed biometric elevators.",
      description_bn: "গুলশানের সুউচ্চ টাওয়ারের শীর্ষে অবস্থিত এই পেন্টহাউসে রয়েছে বনানী লেকের ৩৬০-ডিগ্রি ভিউ, প্রাইভেট ইনফিনিটি পুল, ইতালিয়ান ক্যালকাটা মার্বেল এবং বায়োমেট্রিক লিফট সুবিধা।",
      amenities: ["Private Rooftop Pool", "Biometric Elevator", "Smart Home Automation", "4 Reserved Car Parking", "Staff Quarters", "Italian Modular Kitchen"]
    },
    {
      id: "prop-2",
      category: "villa",
      featured: true,
      priceBDT: 280000000,
      title_en: "Villa Seraphina - Azure Waterfront",
      title_bn: "ভিলা সেরাভিনা - অ্যাজুর ওয়াটারফ্রন্ট",
      location_en: "Baridhara Diplomatic Zone, Dhaka",
      location_bn: "বারিধারা কূটনৈতিক জোন, ঢাকা",
      beds: 6,
      baths: 8,
      area: 9200,
      tag_en: "Private Waterfront",
      tag_bn: "প্রাইভেট ওয়াটারফ্রন্ট",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
      description_en: "An iconic modern mansion featuring double-height glass atriums, private boat dock access, Zen courtyard garden, 12-seater private cinema, and dedicated biometric diplomatic security perimeter.",
      description_bn: "বারিধারার লেকের পাড়ে অনন্য এক স্থাপত্য। রয়েছে নিজস্ব বোট ডক, জেন গার্ডেন, ১২ সিটের ব্যক্তিগত সিনেমা হল এবং কূটনৈতিক মানের সার্বক্ষণিক নিরাপত্তা ব্যবস্থা।",
      amenities: ["Private Boat Dock", "12-Seat Cinema", "Infinity Edge Pool", "Solar Power Grid", "6 Car Basement Garage", "Wine & Cigar Lounge"]
    },
    {
      id: "prop-3",
      category: "apartment",
      featured: true,
      priceBDT: 142000000,
      title_en: "The Obsidian Pavilion - Platinum Flat",
      title_bn: "দ্য অবসিডিয়ান প্যাভিলিয়ন ফ্ল্যাট",
      location_en: "Road 11, Banani Platinum Strip, Dhaka",
      location_bn: "রোড ১১, বনানী প্ল্যাটিনাম জোন, ঢাকা",
      beds: 4,
      baths: 5,
      area: 4950,
      tag_en: "Verified Title",
      tag_bn: "যাচাইকৃত দলিল",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
      description_en: "A triumph of minimalist architecture with double-glazed acoustic curtain walls, acoustic German oak flooring, Poggenpohl kitchen fittings, and dedicated air filtration systems.",
      description_bn: "নান্দনিক মিনিমালিস্ট ডিজাইনে তৈরি এই বিলাসবহুল ফ্ল্যাটে রয়েছে জার্মান ওক উড ফ্লোরিং, সাউন্ডপ্রুফ গ্লাস এবং স্মার্ট সেন্ট্রাল এয়ার ফিল্ট্রেশন সিস্টেম।",
      amenities: ["Acoustic Soundproofing", "Poggenpohl Kitchen", "Central Air Filtration", "Gym & Spa Access", "Electric Car Charger", "24/7 Concierge"]
    },
    {
      id: "prop-4",
      category: "penthouse",
      featured: true,
      priceBDT: 118000000,
      title_en: "The Lumina Horizon Duplex Sky-Home",
      title_bn: "দ্য লুমিনা হরাইজন ডুপ্লেক্স স্কাই-হোম",
      location_en: "Road 8A, Dhanmondi Lakefront, Dhaka",
      location_bn: "রোড ৮/এ, ধানমন্ডি লেকভিউ, ঢাকা",
      beds: 5,
      baths: 5,
      area: 5400,
      tag_en: "Panoramic Sunset",
      tag_bn: "প্যানোরামিক সূর্যাস্ত ভিউ",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80",
      description_en: "Duplex penthouse capturing golden sunsets over Dhanmondi lake. Features a cantilevered terrace garden, double-height drawing room, and private sauna.",
      description_bn: "ধানমন্ডি লেকের মনমুগ্ধকর সূর্যাস্তের দৃশ্য উপভোগের জন্য সুসজ্জিত ডুপ্লেক্স পেন্টহাউস। এতে রয়েছে স্কাই গার্ডেন এবং প্রাইভেট সনা বাথ।",
      amenities: ["Cantilevered Terrace", "Private Sauna", "Double Height Ceilings", "Smart Climate Control", "3 Parking Bays", "Lake Access"]
    },
    {
      id: "prop-5",
      category: "commercial",
      featured: true,
      priceBDT: 245000000,
      title_en: "Apex Sovereign Corporate Floor",
      title_bn: "অ্যাপেক্স সভরেন কর্পোরেট ফ্লোর",
      location_en: "Tejgaon Commercial Corridor, Dhaka",
      location_bn: "তেজগাঁও বাণিজ্যিক হাব, ঢাকা",
      beds: 0,
      baths: 8,
      area: 12500,
      tag_en: "LEED Platinum",
      tag_bn: "লিড প্লাটিনাম সার্টিফাইড",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80",
      description_en: "Full commercial floor plate in Dhaka's premier financial tower. Features double-height corporate boardroom, rooftop helipad access, and high-efficiency VRF HVAC.",
      description_bn: "রাজধানীর শীর্ষ বাণিজ্যিক টাওয়ারের সম্পূর্ণ একটি ফ্লোর। এতে রয়েছে আধুনিক বোর্ডরুম, হেলিপ্যাড এক্সেস এবং আন্তর্জাতিক মানের সেন্ট্রাল ভিআরএফ এসি।",
      amenities: ["Helipad Access", "10 Reserved Parking", "High Speed Mitsubishi Lifts", "Dual Substation Power", "LEED Platinum Energy", "Fiber Ring Redundancy"]
    },
    {
      id: "prop-6",
      category: "land",
      featured: true,
      priceBDT: 95000000,
      title_en: "The Grand Estate Parkland Plot",
      title_bn: "দ্য গ্র্যান্ড এস্টেট পার্কল্যান্ড প্লট",
      location_en: "Sector 1, Diplomatic Zone, Purbachal Smart City",
      location_bn: "সেক্টর ১, কূটনৈতিক অঞ্চল, পূর্বাচল",
      beds: 0,
      baths: 0,
      area: 7200,
      tag_en: "Corner Plot Ready",
      tag_bn: "রেডি কর্নার প্লট",
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=80",
      description_en: "Rare 10-Katha corner freehold plot facing 100-foot wide boulevard and green parkland in Purbachal Sector 1. Direct Rajuk allotment with clear undisputed mutation.",
      description_bn: "পূর্বাচল সেক্টর ১ এর ১০০ ফুট প্রশস্ত এভিনিউ সংলগ্ন ১০ কাঠার প্রাইম কর্নার প্লট। রাজউকের সরাসরি বরাদ্দ এবং শতভাগ নিরঙ্কুশ কাগজপত্র।",
      amenities: ["100ft Wide Road", "South & East Facing", "Ready for Construction", "Lakeside Walking Trail", "Underground Utility Ready", "Unencumbered Title"]
    }
  ],

  // HERO BACKGROUND OPTIONS
  heroBackgrounds: [
    {
      id: "bg-1",
      name: "Waterfront Villa",
      url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=85"
    },
    {
      id: "bg-2",
      name: "Sky Penthouse",
      url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=85"
    },
    {
      id: "bg-3",
      name: "Glass Villa",
      url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85"
    }
  ],

  // SHOWCASE SECTION - 4 FLAGSHIP TROPHY LANDMARKS
  showcaseProperties: [
    {
      id: "showcase-1",
      number: "01",
      title_en: "The Sovereign Horizon Sky-Manor",
      title_bn: "দ্য সভরেন হরাইজন স্কাই-ম্যানর",
      location_en: "Gulshan 2 Lakefront Promenade, Dhaka",
      location_bn: "গুলশান ২ লেকফ্রন্ট প্রমেনাড, ঢাকা",
      specs_en: "7,800 sq.ft • 5 Royal Suites • Cantilevered Sky Pool • Helipad",
      specs_bn: "৭,৮০০ বর্গফুট • ৫ রয়্যাল স্যুইট • ক্যান্টিলিভার্ড স্কাই পুল • হেলিপ্যাড",
      priceBDT: 225000000,
      architect_en: "Studio Foster & Zaha Partners",
      architect_bn: "স্টুডিও ফস্টার ও জাহা পার্টনার্স",
      dayImage: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85",
      twilightImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=85",
      accent: "Private Biometric Elevator & Rooftop Helipad Access",
      features: ["Private Heated Lap Pool", "360° Lakefront Terrace", "Smart Home Crestron System", "6 Underground Parking Bays"]
    },
    {
      id: "showcase-2",
      number: "02",
      title_en: "Palazzo Della Luce Waterfront Villa",
      title_bn: "পালাজ্জো ডেলা লুচে ওয়াটারফ্রন্ট ভিলা",
      location_en: "Baridhara Diplomatic Oasis, Dhaka",
      location_bn: "বারিধারা ডিপ্লোম্যাটিক ওয়েসিস, ঢাকা",
      specs_en: "11,200 sq.ft • 6 En-suites • Private Boat Marina • Zen Spa",
      specs_bn: "১১,২০০ বর্গফুট • ৬ এন-স্যুইট • নিজস্ব বোট মেরিনা • জেন স্পা",
      priceBDT: 340000000,
      architect_en: "Atelier Milano Architecture",
      architect_bn: "অ্যাটেলিয়ার মিলানো আর্কিটেকচার",
      dayImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=85",
      twilightImage: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1800&q=85",
      accent: "Diplomatic Grade Security Perimeter & Private Boat Dock",
      features: ["Private Yacht Dock", "12-Seat Dolby Cinema", "Zen Botanical Courtyard", "Guard Quarters & Vault Room"]
    },
    {
      id: "showcase-3",
      number: "03",
      title_en: "The Vertex Crystal Glasshouse",
      title_bn: "দ্য ভার্টেক্স ক্রিস্টাল গ্লাসহাউজ",
      location_en: "Banani Lake Crest, Road 11, Dhaka",
      location_bn: "বনানী লেক ক্রেস্ট, রোড ১১, ঢাকা",
      specs_en: "6,400 sq.ft • 4 Bedrooms • 270° Glazed Facade • Wine Cellar",
      specs_bn: "৬,৪০০ বর্গফুট • ৪ বেডরুম • ২৭০° গ্লাস ফ্যাসাড • ওয়াইন সেলার",
      priceBDT: 168000000,
      architect_en: "Kengo Kuma & Associates",
      architect_bn: "কেঙ্গো কুমা অ্যান্ড অ্যাসোসিয়েটস",
      dayImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85",
      twilightImage: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1800&q=85",
      accent: "Double-Height Acoustic Glass Atrium & Italian Calacatta Marble",
      features: ["Acoustic Double Glazing", "Poggenpohl Master Kitchen", "Tesla EV Fast Charger", "Lakeview Sky Gym"]
    },
    {
      id: "showcase-4",
      number: "04",
      title_en: "The Imperial Sky Penthouse",
      title_bn: "দ্য ইম্পেরিয়াল স্কাই পেন্টহাউস",
      location_en: "Dhanmondi Lake Avenue, Dhaka",
      location_bn: "ধানমন্ডি লেক এভিনিউ, ঢাকা",
      specs_en: "7,200 sq.ft • 5 Suites • Double-Height Terrace • Private Spa",
      specs_bn: "৭,২০০ বর্গফুট • ৫ স্যুইট • ডাবল-হাইট টেরেস • প্রাইভেট স্পা",
      priceBDT: 192000000,
      architect_en: "SCDA Architects Singapore",
      architect_bn: "এসসিডিএ আর্কিটেক্টস সিঙ্গাপুর",
      dayImage: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1800&q=85",
      twilightImage: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=85",
      accent: "Cantilevered Sky Garden & Sunset Infinity Deck",
      features: ["Private Finnish Sauna", "Double-Height Glass Salon", "Italian Poliform Wardrobes", "Staff Suite with Service Lift"]
    }
  ],

  // TESTIMONIALS
  testimonials: [
    {
      name_en: "Ambassador Roland V. Haze",
      name_bn: "অ্যাম্বাসেডর রোল্যান্ড ভি. হেজ",
      role_en: "Former Head of Diplomatic Mission",
      role_bn: "সাবেক কূটনৈতিক মিশন প্রধান",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=240&q=80",
      quote_en: "Lumière Estates demonstrated exemplary discretion and unrivaled access in securing our Baridhara residence. Their legal due diligence and concierge support made the acquisition completely frictionless.",
      quote_bn: "বারিধারায় আমাদের আবাসিক প্রপার্টি নির্বাচনে লুমিয়ের এস্টেটস অসাধারণ পেশাদারিত্ব ও গোপনীয়তার পরিচয় দিয়েছে। তাদের আইনি পর্যালোচনা এবং সার্বিক সহায়তা ছিল সত্যিই প্রশংসনীয়।",
      rating: 5,
      property: "Baridhara Waterfront Villa"
    },
    {
      name_en: "Taslima Kabir",
      name_bn: "তাসলিমা কবির",
      role_en: "Managing Director, Apex FinTech",
      role_bn: "ম্যানেজিং ডিরেক্টর, অ্যাপেক্স ফিনটেক",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=240&q=80",
      quote_en: "Finding a true architectural masterpiece in Dhaka with clear titles is exceedingly rare. Lumière found us an off-market penthouse in Gulshan 2 that exceeded our highest international standards.",
      quote_bn: "ঢাকায় ঝামেলামুক্ত ও নিখুঁত স্থাপত্যের প্রপার্টি খুঁজে পাওয়া অত্যন্ত কঠিন। লুমিয়ের এস্টেটস আমাদের গুলশান ২ এ এমন একটি চমৎকার অফ-মার্কেট পেন্টহাউস উপহার দিয়েছে যা আন্তর্জাতিক মানের。",
      rating: 5,
      property: "The Crown Penthouse - Gulshan 2"
    },
    {
      name_en: "Dr. K. Z. Al-Mansoor",
      name_bn: "ড. কে. জেড. আল-মনসুর",
      role_en: "Global Infrastructure Investor",
      role_bn: "আন্তর্জাতিক অবকাঠামো বিনিয়োগকারী",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=80",
      quote_en: "Their private commercial division handled our corporate headquarters acquisition with mathematical precision. In a complex market, Lumière is the definitive gold standard.",
      quote_bn: "আমাদের নতুন কর্পোরেট হেডকোয়ার্টার ক্রয়ে লুমিয়ের এর বাণিজ্যিক টিম সর্বোচ্চ মেধা ও দক্ষতার পরিচয় দিয়েছে। প্রপার্টি সেক্টরে তারা সত্যিকার অর্থেই অনন্য।",
      rating: 5,
      property: "Tejgaon Commercial Tower"
    }
  ],

  // AGENTS
  team: [
    {
      name_en: "Nafisur Rahman, FRICS",
      name_bn: "নাফিসুর রহমান, এফআরআইসিএস",
      role_en: "Senior Founding Principal & CEO",
      role_bn: "প্রতিষ্ঠাতা ও প্রধান নির্বাহী কর্মকর্তা",
      specialty_en: "Ultra-Prime Assets & Global Capital",
      specialty_bn: "আল্ট্রা-প্রাইম সম্পদ ও গ্লোবাল ক্যাপিটাল",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
      phone: "+880 1711 992 001",
      email: "n.rahman@lumiere-estates.com",
      whatsapp: "https://wa.me/8801711992001"
    },
    {
      name_en: "Elena Z. Chowdhury",
      name_bn: "এলেনা জেড. চৌধুরী",
      role_en: "Director of VIP Client Advisory",
      role_bn: "পরিচালক, ভিআইপি ক্লায়েন্ট অ্যাডভাইজরি",
      specialty_en: "Diplomatic Enclaves & Waterfront Estates",
      specialty_bn: "কূটনৈতিক এলাকা ও ওয়াটারফ্রন্ট এস্টেট",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",
      phone: "+880 1711 992 002",
      email: "elena@lumiere-estates.com",
      whatsapp: "https://wa.me/8801711992002"
    },
    {
      name_en: "Tanvir Ahmed Siddique",
      name_bn: "তানভীর আহমেদ সিদ্দিকী",
      role_en: "Head of Commercial & Land Acquisitions",
      role_bn: "প্রধান, বাণিজ্যিক ও জমি অধিগ্রহণ",
      specialty_en: "Grade-A Corporate Hubs & Large Parcels",
      specialty_bn: "গ্রেড-এ কর্পোরেট স্পেস ও মেগা প্লট",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80",
      phone: "+880 1711 992 003",
      email: "tanvir@lumiere-estates.com",
      whatsapp: "https://wa.me/8801711992003"
    },
    {
      name_en: "Samira Mostafa, AIA",
      name_bn: "সামিরা মোস্তফা, এআইএ",
      role_en: "Chief Architectural Counsel",
      role_bn: "প্রধান স্থাপত্য নিরীক্ষক",
      specialty_en: "Architectural Vetting & Interior Aesthetics",
      specialty_bn: "স্থাপত্য নিরীক্ষা ও ইন্টেরিয়র পরামর্শ",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
      phone: "+880 1711 992 004",
      email: "samira@lumiere-estates.com",
      whatsapp: "https://wa.me/8801711992004"
    }
  ]
};

window.SITE_DATA = SITE_DATA;
