/* c:\Users\hp\OneDrive\Desktop\CMO Import & Export\lib\db.js */
const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(process.cwd(), 'data', 'db.json');

// Make sure database directory exists
function ensureDb() {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  if (!fs.existsSync(DB_PATH)) {
    const defaultData = {
      products: [
        // Imports
        {
          id: "import-1",
          type: "import",
          name: "Toyota Camry 2022",
          slug: "toyota-camry-2022",
          category: "Automotive",
          short_desc: "Foreign Used (Tokunbo) - Grade A",
          full_desc: "<p>The <strong>Toyota Camry 2022</strong> is a top-tier mid-size sedan offering exceptional durability, fuel efficiency, and high resale value in the Nigerian market. Sourced directly from major US auctions, this vehicle is thoroughly inspected for structural integrity and mechanical soundness.</p><p>Perfect for corporate fleets or premium personal use, it delivers a comfortable ride with advanced safety specifications.</p>",
          price_ngn: 18500000,
          price_usd: 24000,
          price_unit: "per Unit",
          status: "published",
          badge_label: "Automotive",
          specs: [
            { key: "Engine", value: "2.5L 4-Cylinder Engine" },
            { key: "Transmission", value: "Automatic Transmission" },
            { key: "Features", value: "Smart Key & Reverse Camera" }
          ],
          images: [
            "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=600&auto=format&fit=crop"
          ]
        },
        {
          id: "import-2",
          type: "import",
          name: "Lexus RX 350 2021",
          slug: "lexus-rx350-2021",
          category: "Automotive",
          short_desc: "Foreign Used SUV - F-Sport Edition",
          full_desc: "<p>The <strong>Lexus RX 350 2021 F-Sport</strong> combines athletic design with luxury comfort. Sourced from North America, this luxury SUV features a premium leather interior, a panoramic glass roof, and modern navigation assist systems.</p><p>Each unit undergoes our certified multi-point check to guarantee it arrives duty-paid and in pristine condition.</p>",
          price_ngn: 28000000,
          price_usd: 36000,
          price_unit: "per Unit",
          status: "published",
          badge_label: "Automotive",
          specs: [
            { key: "Engine", value: "3.5L V6 Engine AWD" },
            { key: "Interior", value: "Premium Leather Interior" },
            { key: "Features", value: "Panoramic Roof & Navigation" }
          ],
          images: [
            "/assets/images/lexus_rx350.png"
          ]
        },
        {
          id: "import-3",
          type: "import",
          name: "MacBook Pro 16\" M3",
          slug: "macbook-pro-16-m3",
          category: "Computers",
          short_desc: "Brand New Factory Sealed - Apple US",
          full_desc: "<p>The ultimate mobile workstation for creative professionals and developers. This <strong>MacBook Pro 16-inch</strong> features the groundbreaking M3 Max chip with a 16-core CPU and a stunning Liquid Retina XDR screen.</p><p>Procured directly from Apple US, these items are brand-new, factory-sealed, and come with a standard global warranty.</p>",
          price_ngn: 1850000,
          price_usd: 2400,
          price_unit: "per Unit",
          status: "published",
          badge_label: "Computing",
          specs: [
            { key: "Processor", value: "M3 Max Chip (16-Core CPU)" },
            { key: "Memory/Storage", value: "48GB RAM / 1TB Superfast SSD" },
            { key: "Display", value: "16.2\" Liquid Retina XDR Display" }
          ],
          images: [
            "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=600&auto=format&fit=crop"
          ]
        },
        {
          id: "import-4",
          type: "import",
          name: "Dell XPS 15 OLED",
          slug: "dell-xps-15-oled",
          category: "Computers",
          short_desc: "Brand New Factory Sealed - Dell US",
          full_desc: "<p>The <strong>Dell XPS 15</strong> is a premium Windows laptop featuring a stunning 3.5K OLED touchscreen display. Packed with a 13th Generation Intel Core i9 processor and 32GB of DDR5 RAM, it represents the pinnacle of premium build quality and processing speed.</p><p>Perfect for executives, data analysts, and designers seeking visual excellence.</p>",
          price_ngn: 1400000,
          price_usd: 1800,
          price_unit: "per Unit",
          status: "published",
          badge_label: "Computing",
          specs: [
            { key: "Processor", value: "Intel Core i9 13th Gen" },
            { key: "Memory/Storage", value: "32GB DDR5 RAM / 1TB SSD" },
            { key: "Display", value: "3.5K OLED Touch Display" }
          ],
          images: [
            "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=600&auto=format&fit=crop"
          ]
        },
        {
          id: "import-5",
          type: "import",
          name: "Samsung Double-Door Fridge",
          slug: "samsung-double-door-fridge",
          category: "Home Appliance",
          short_desc: "Smart Family Hub Refrigerator",
          full_desc: "<p>Bring smart innovation to the kitchen with the <strong>Samsung Family Hub Refrigerator</strong>. This premium 22 cubic feet double-door fridge includes a touch-screen panel with Wi-Fi, allowing inventory management and home connectivity.</p><p>Comes with premium cooling tech and high energy efficiency ratings, ideal for upscale homes and apartments.</p>",
          price_ngn: 1200000,
          price_usd: 1500,
          price_unit: "per Unit",
          status: "published",
          badge_label: "Home Appliance",
          specs: [
            { key: "Capacity", value: "22 cu. ft. Storage Capacity" },
            { key: "Smart Features", value: "Smart View Display & Wi-Fi" },
            { key: "Cooling", value: "Triple Cooling System" }
          ],
          images: [
            "/assets/images/samsung_fridge.png"
          ]
        },
        {
          id: "import-6",
          type: "import",
          name: "LG Front-Load Washer",
          slug: "lg-front-load-washer",
          category: "Home Appliance",
          short_desc: "AI Direct Drive Washer & Dryer Combo",
          full_desc: "<p>The <strong>LG Front-Load Washer & Dryer combo</strong> streamlines home laundry operations with AI Direct Drive technology. It intelligently senses fabric texture and load size to optimize wash cycles, protecting clothing while delivering maximum cleaning efficiency.</p><p>Features a steam cycle for allergen removal and a durable inverter motor.</p>",
          price_ngn: 650000,
          price_usd: 850,
          price_unit: "per Unit",
          status: "published",
          badge_label: "Home Appliance",
          specs: [
            { key: "Capacity", value: "10.5kg Wash / 7kg Dry Capacity" },
            { key: "Smart Features", value: "Smart Diagnosis & Steam Cycle" },
            { key: "Engine", value: "Inverter Direct Drive Engine" }
          ],
          images: [
            "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?q=80&w=600&auto=format&fit=crop"
          ]
        },
        {
          id: "import-7",
          type: "import",
          name: "Panasonic Split A/C",
          slug: "panasonic-split-ac",
          category: "Home Appliance",
          short_desc: "Inverter Air Conditioner with Nanoe-G",
          full_desc: "<p>Experience clean and rapid cooling with the <strong>Panasonic Inverter Split A/C</strong>. Equipped with advanced Nanoe-G air purification technology, it removes dust, bacteria, and allergens from the air while cooling efficiently.</p><p>Uses eco-friendly R32 refrigerant and offers dynamic power savings.</p>",
          price_ngn: 450000,
          price_usd: 580,
          price_unit: "per Unit",
          status: "published",
          badge_label: "Home Appliance",
          specs: [
            { key: "Capacity", value: "1.5 HP Inverter Engine" },
            { key: "Purification", value: "Nanoe-G Air Purification" },
            { key: "Refrigerant", value: "Eco-Friendly R32 Refrigerant" }
          ],
          images: [
            "/assets/images/panasonic_ac.jpg"
          ]
        },
        {
          id: "import-8",
          type: "import",
          name: "Sony Bravia 65\" TV",
          slug: "sony-bravia-65-tv",
          category: "Home Appliance",
          short_desc: "4K Ultra HD Smart HDR LED TV",
          full_desc: "<p>The <strong>Sony Bravia 65-inch Smart TV</strong> delivers absolute cinematic immersion. Driven by the Cognitive Processor XR, it matches sound and vision perfectly, rendering stunning colors and deep contrast.</p><p>Features Google TV integration for instant streaming app access.</p>",
          price_ngn: 750000,
          price_usd: 980,
          price_unit: "per Unit",
          status: "published",
          badge_label: "Home Appliance",
          specs: [
            { key: "Processor", value: "Cognitive Processor XR" },
            { key: "OS", value: "Google TV Smart System" },
            { key: "Audio/Video", value: "Dolby Vision & Atmos Audio" }
          ],
          images: [
            "https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=600&auto=format&fit=crop"
          ]
        },
        // Exports
        {
          id: "export-1",
          type: "export",
          name: "Premium Cocoa Beans",
          slug: "premium-cocoa-beans",
          category: "Agricultural Commodities",
          short_desc: "Well-Fermented & Dried Cocoa Beans",
          full_desc: "<p>Sourced from agricultural clusters in Western Nigeria, our **Premium Cocoa Beans** are dried naturally in the sun and undergo rigorous fermentation processes to secure rich chocolate aromas and high fat contents.</p><p>We package in double-layered jute bags and provide all global quality certifications for international ports.</p>",
          price_ngn: 8200000,
          price_usd: 10500,
          price_unit: "per MT",
          min_order: "10 MT",
          status: "published",
          badge_label: "PREMIUM",
          specs: [
            { key: "Moisture Content", value: "Max 7.5%" },
            { key: "Moldy Beans", value: "Max 3%" },
            { key: "Packaging", value: "64kg Jute Bags" },
            { key: "Origin", value: "Nigeria" }
          ],
          images: [
            "/assets/images/cocoa_beans.jpg"
          ]
        },
        {
          id: "export-2",
          type: "export",
          name: "Raw Cashew Nuts (RCN)",
          slug: "raw-cashew-nuts",
          category: "Agricultural Commodities",
          short_desc: "Dry Shell-On Cashew Nuts (CAS 48+)",
          full_desc: "<p>Our **Raw Cashew Nuts (RCN)** are dried thoroughly on farms to prevent mold and preserve kernel quality. Sourced from verified producers, these nuts feature high kernel outturn ratings (KOR 48-50 lbs) and excellent sizes.</p><p>Packaged in strong jute bags ready for immediate vessel container loading.</p>",
          price_ngn: 1450000,
          price_usd: 1850,
          price_unit: "per MT",
          min_order: "15 MT",
          status: "published",
          badge_label: "AVAILABLE",
          specs: [
            { key: "Outturn (KOR)", value: "48 - 50 lbs" },
            { key: "Nut Count", value: "180 - 200 nuts/kg" },
            { key: "Packaging", value: "80kg Jute Bags" },
            { key: "Origin", value: "Nigeria" }
          ],
          images: [
            "/assets/images/cashew_nuts.png"
          ]
        },
        {
          id: "export-3",
          type: "export",
          name: "Natural Sesame Seeds",
          slug: "natural-sesame-seeds",
          category: "Agricultural Commodities",
          short_desc: "Machine Cleaned Raw White Sesame Seeds",
          full_desc: "<p>CMO Exports supplies machine-cleaned, high-purity **Natural Sesame Seeds**. Sourced from Northern Nigeria, these seeds are sorted and cleaned to reach 99%+ purity levels and high oil content yields, perfect for food processors and oil mills worldwide.</p>",
          price_ngn: 1800000,
          price_usd: 2300,
          price_unit: "per MT",
          min_order: "19 MT",
          status: "published",
          badge_label: "AVAILABLE",
          specs: [
            { key: "Purity Level", value: "Min 99%" },
            { key: "Admixture", value: "Max 1%" },
            { key: "Oil Content", value: "Min 51%" },
            { key: "Origin", value: "Nigeria" }
          ],
          images: [
            "/assets/images/sesame_seeds.jpg"
          ]
        },
        {
          id: "export-4",
          type: "export",
          name: "Split-Dried Ginger",
          slug: "split-dried-ginger",
          category: "Agricultural Commodities",
          short_desc: "Sun-Dried Split Ginger Roots",
          full_desc: "<p>Export-grade **Split-Dried Ginger** from Nigeria's ginger farming belt. Processed under clean agricultural guidelines, the roots are split and sun-dried to low moisture levels to ensure long shelf lives and intense aromas.</p>",
          price_ngn: 2100000,
          price_usd: 2700,
          price_unit: "per MT",
          min_order: "10 MT",
          status: "published",
          badge_label: "AVAILABLE",
          specs: [
            { key: "Moisture Content", value: "Max 9%" },
            { key: "Extraneous Matter", value: "Max 2%" },
            { key: "Packaging", value: "40kg PP Bags" },
            { key: "Origin", value: "Nigeria" }
          ],
          images: [
            "/assets/images/ginger.jpg"
          ]
        },
        {
          id: "export-5",
          type: "export",
          name: "Hardwood Lump Charcoal",
          slug: "hardwood-lump-charcoal",
          category: "Minerals & Resources",
          short_desc: "Grade-A Ayin / Oak Wood Charcoal",
          full_desc: "<p>CMO Exports offers high-density **Hardwood Lump Charcoal** produced locally using traditional slow-burn carbonization methods. Primarily sourced from Ayin wood, this charcoal provides high fixed carbon levels, minimal sparking, and long-burning temperatures.</p><p>Ideal for commercial restaurant and industrial use.</p>",
          price_ngn: 320000,
          price_usd: 410,
          price_unit: "per MT",
          min_order: "20 MT",
          status: "published",
          badge_label: "AVAILABLE",
          specs: [
            { key: "Fixed Carbon", value: ">75%" },
            { key: "Moisture Content", value: "Max 6%" },
            { key: "Ash Content", value: "Max 3-4%" },
            { key: "Origin", value: "Nigeria" }
          ],
          images: [
            "/assets/images/charcoal.png"
          ]
        },
        {
          id: "export-6",
          type: "export",
          name: "Cotton Lint & African Prints",
          slug: "cotton-lint-african-prints",
          category: "Textiles & Fabrics",
          short_desc: "Export-Grade Raw Cotton & Traditional Prints",
          full_desc: "<p>Our **Cotton Lint** features high staple lengths and low micronaire values, processed and compressed into industry-standard bales. In addition, we export traditional **African Ankara Prints** crafted on premium 100% cotton canvas with vibrant, color-fast dyes.</p>",
          price_ngn: 950000,
          price_usd: 1200,
          price_unit: "per Bale",
          min_order: "10 Bales",
          status: "published",
          badge_label: "AVAILABLE",
          specs: [
            { key: "Staple Length", value: "1-1/8\"" },
            { key: "Micronaire", value: "3.5 - 4.9 NCL" },
            { key: "Features", value: "Premium Ankara/Wax printing options" },
            { key: "Origin", value: "Nigeria" }
          ],
          images: [
            "/assets/images/cotton_textiles.jpg"
          ]
        }
      ],
      quote_requests: [],
      board_members: [
        { id: "board-1", initials: 'CO', name: 'Chief O. Onyekwelu', role: 'Managing Director & CEO', bio: '20+ years of global trade, procurement, and import-export operations.', image: '' },
        { id: "board-2", initials: 'AO', name: 'Alhaji A. Olayiwola', role: 'Director of Operations', bio: 'Expert in maritime trade, shipping compliance, and commodity supply chains.', image: '' },
        { id: "board-3", initials: 'EM', name: 'Emmanuel Mbah', role: 'Head of Customs Clearance', bio: 'Specialist in import-export compliance, tariffs, and customs clearances.', image: '' },
        { id: "board-4", initials: 'FS', name: 'Fatima Sani', role: 'Trade Compliance Consultant', bio: 'Coordinates direct trading partnerships and commodity export agreements.', image: '' }
      ],
      settings: {
        contact: {
          phone: "+234 803 123 4567",
          email: "info@cmo-imports.com",
          workingHours: "Mon - Fri: 8:00 AM - 5:00 PM WAT"
        },
        hero_slides: [
          {
            id: "slide-1",
            image: "assets/images/lexus_rx350.png",
            headline: "Global Trade, Simplified. Delivered On Time.",
            tagline: "CMO Imports imports premium vehicles, computers, and home appliances, and exports West African agricultural crops directly.",
            buttonLabel: "Explore Imports",
            buttonLink: "imports.html",
            active: true
          },
          {
            id: "slide-2",
            image: "assets/images/cocoa_beans.jpg",
            headline: "Premium Quality Agricultural Exports",
            tagline: "Connecting verified Nigerian cocoa, cashew nuts, and sesame seeds directly to international buyers and processors.",
            buttonLabel: "Explore Exports",
            buttonLink: "exports.html",
            active: true
          },
          {
            id: "slide-3",
            image: "assets/images/charcoal.png",
            headline: "Direct Trade Infrastructure",
            tagline: "We manage procurement, packaging, and custom compliance to deliver absolute trade transparency.",
            buttonLabel: "Request a Quote",
            buttonLink: "quote.html",
            active: true
          }
        ]
      }
    };

    fs.writeFileSync(DB_PATH, JSON.stringify(defaultData, null, 2), 'utf8');
  }
}

// Read database data
function readData() {
  ensureDb();
  const raw = fs.readFileSync(DB_PATH, 'utf8');
  return JSON.parse(raw);
}

// Write database data
function writeData(data) {
  ensureDb();
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
}

module.exports = {
  // Products
  getProducts: (type) => {
    const data = readData();
    if (type) {
      return data.products.filter(p => p.type === type);
    }
    return data.products;
  },

  getProductBySlug: (type, slug) => {
    const data = readData();
    return data.products.find(p => p.type === type && p.slug === slug);
  },

  getProductById: (id) => {
    const data = readData();
    return data.products.find(p => p.id === id);
  },

  addProduct: (productData) => {
    const data = readData();
    const newProduct = {
      id: `${productData.type}-${Date.now()}`,
      ...productData,
      slug: productData.name.toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, ''),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    data.products.push(newProduct);
    writeData(data);
    return newProduct;
  },

  updateProduct: (id, productData) => {
    const data = readData();
    const index = data.products.findIndex(p => p.id === id);
    if (index === -1) return null;

    const original = data.products[index];
    const updated = {
      ...original,
      ...productData,
      slug: productData.name ? productData.name.toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') : original.slug,
      updated_at: new Date().toISOString()
    };

    data.products[index] = updated;
    writeData(data);
    return updated;
  },

  deleteProduct: (id) => {
    const data = readData();
    const index = data.products.findIndex(p => p.id === id);
    if (index === -1) return false;

    data.products.splice(index, 1);
    writeData(data);
    return true;
  },

  // Quotes
  getQuotes: () => {
    const data = readData();
    return data.quote_requests.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  },

  getQuoteById: (id) => {
    const data = readData();
    return data.quote_requests.find(q => q.id === id);
  },

  addQuote: (quoteData) => {
    const data = readData();
    const newQuote = {
      id: `rfq-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`,
      status: "new",
      created_at: new Date().toISOString(),
      ...quoteData
    };
    data.quote_requests.push(newQuote);
    writeData(data);
    return newQuote;
  },

  updateQuoteStatus: (id, status) => {
    const data = readData();
    const index = data.quote_requests.findIndex(q => q.id === id);
    if (index === -1) return null;

    data.quote_requests[index].status = status;
    writeData(data);
    return data.quote_requests[index];
  },

  deleteQuote: (id) => {
    const data = readData();
    const index = data.quote_requests.findIndex(q => q.id === id);
    if (index === -1) return false;

    data.quote_requests.splice(index, 1);
    writeData(data);
    return true;
  },

  // Board Members
  getBoardMembers: () => {
    const data = readData();
    if (!data.board_members) {
      data.board_members = [
        { id: "board-1", initials: 'CO', name: 'Chief O. Onyekwelu', role: 'Managing Director & CEO', bio: '20+ years of global trade, procurement, and import-export operations.', image: '' },
        { id: "board-2", initials: 'AO', name: 'Alhaji A. Olayiwola', role: 'Director of Operations', bio: 'Expert in maritime trade, shipping compliance, and commodity supply chains.', image: '' },
        { id: "board-3", initials: 'EM', name: 'Emmanuel Mbah', role: 'Head of Customs Clearance', bio: 'Specialist in import-export compliance, tariffs, and customs clearances.', image: '' },
        { id: "board-4", initials: 'FS', name: 'Fatima Sani', role: 'Trade Compliance Consultant', bio: 'Coordinates direct trading partnerships and commodity export agreements.', image: '' }
      ];
      writeData(data);
    }
    return data.board_members;
  },

  getBoardMemberById: (id) => {
    const data = readData();
    if (!data.board_members) return null;
    return data.board_members.find(m => m.id === id);
  },

  addBoardMember: (memberData) => {
    const data = readData();
    if (!data.board_members) {
      data.board_members = [];
    }
    const newMember = {
      id: `board-${Date.now()}`,
      ...memberData,
      initials: memberData.initials || memberData.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase(),
      image: memberData.image || '',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    data.board_members.push(newMember);
    writeData(data);
    return newMember;
  },

  updateBoardMember: (id, memberData) => {
    const data = readData();
    if (!data.board_members) return null;
    const index = data.board_members.findIndex(m => m.id === id);
    if (index === -1) return null;

    const original = data.board_members[index];
    const updated = {
      ...original,
      ...memberData,
      initials: memberData.initials || (memberData.name ? memberData.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : original.initials),
      updated_at: new Date().toISOString()
    };

    data.board_members[index] = updated;
    writeData(data);
    return updated;
  },

  deleteBoardMember: (id) => {
    const data = readData();
    if (!data.board_members) return false;
    const index = data.board_members.findIndex(m => m.id === id);
    if (index === -1) return false;

    data.board_members.splice(index, 1);
    writeData(data);
    return true;
  },

  // Settings
  getSettings: () => {
    const data = readData();
    return data.settings;
  },

  updateSettings: (settingsData) => {
    const data = readData();
    data.settings = {
      ...data.settings,
      ...settingsData
    };
    writeData(data);
    return data.settings;
  }
};
