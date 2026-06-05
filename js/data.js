/* =============================================================================
   PET GROOMING TEMPLATE — SINGLE SOURCE OF TRUTH
   -----------------------------------------------------------------------------
   THEME VARIANT: "PET GROOMING (warm / friendly)".
   Same core system as the Beauty template — but grooming is priced by PET SIZE,
   so services use a pricing matrix (size columns) instead of a flat list.

   This is the ONLY file you edit to make a new client site.
   Every page (Home, Services, Gallery, About, Contact) reads from this object.
   Do NOT edit the HTML/CSS/JS for normal client work — just change values here.

   QUICK MAP (Google Maps business card  ->  field here):
     Business name        -> business.name
     "Pet groomer" etc.   -> business.type
     Star rating (4.9)    -> business.rating
     "(214) reviews"      -> business.reviewCount
     Phone                -> business.phone  +  business.phoneTel (digits only, +1...)
     Address              -> business.address
     Pin location         -> business.lat / business.lng
     Opening hours        -> hours[]
     Services & pricing   -> petSizes[] (columns) + services[].prices (cells)
     Reviews              -> reviews[]

   THEME COLOR: change theme.brand (teal by default; coral is a nice alt).
   FORM DELIVERY: business.formEndpoint (Formspree) or empty = mailto fallback.
   ========================================================================== */

window.SITE = {

  /* ---- BRAND COLORS ------------------------------------------------------ */
  /* friendly defaults — teal. Alt idea: coral brand:"#E0805F" dark:"#C2613F" */
  theme: {
    brand:     "#3FA796",   // soft teal — buttons, links, highlights
    brandDark: "#2E7E70",   // darker teal for hovers
    accent:    "#E89B7B",   // warm coral — playful accents
  },

  /* ---- BUSINESS BASICS --------------------------------------------------- */
  business: {
    name:        "Fluff & Paws",
    type:        "Dog & Cat Grooming",
    tagline:     "Happy pets. Wagging tails. Every time.",
    intro:       "A calm, caring, spotless grooming studio for your dog or cat — gentle handling, premium products, and that fresh-from-the-spa look (and smell!).",
    phone:       "(503) 555-0163",
    phoneTel:    "+15035550163",
    email:       "hello@fluffandpaws.example",
    address:     "1820 SE Hawthorne Blvd, Portland, OR 97214",
    lat:         45.5120,
    lng:        -122.6500,
    rating:      4.9,
    reviewCount: 214,
    yearsInBiz:  9,
    insured:     "Fully insured & certified",

    bookingLink: "",   // optional external booking URL. Empty = "Book a Groom" -> contact form.
    formEndpoint:"",   // Formspree URL. Empty = booking form uses mailto to business.email.

    social: {
      instagram: "https://instagram.com/",
      facebook:  "https://facebook.com/",
      tiktok:    "https://tiktok.com/",
      yelp:      "https://yelp.com/",
    },
  },

  /* ---- OPENING HOURS ----------------------------------------------------- */
  hours: [
    { day: "Monday",    open: "Closed"       },
    { day: "Tuesday",   open: "8:00 – 17:00" },
    { day: "Wednesday", open: "8:00 – 17:00" },
    { day: "Thursday",  open: "8:00 – 18:00" },
    { day: "Friday",    open: "8:00 – 18:00" },
    { day: "Saturday",  open: "9:00 – 16:00" },
    { day: "Sunday",    open: "Closed"       },
  ],

  /* ---- TRUST STRIP (4 items) -------------------------------------------- */
  /* icon options: paw · heart · shield · star · clock · dog · cat · scissors */
  trust: [
    { icon: "clock",  big: "9 yrs",       small: "Grooming happy pets"       },
    { icon: "heart",  big: "8,000+",      small: "Tails wagged & counting"   },
    { icon: "shield", big: "Insured",     small: "Certified & fully insured" },
    { icon: "paw",    big: "Dogs & Cats", small: "All breeds welcome"        },
  ],

  /* ---- HERO -------------------------------------------------------------- */
  hero: {
    image:    "img/hero.jpg",
    eyebrow:  "Gentle grooming · Portland, OR",
    headline: "Your pet's happy place.",
    sub:      "Stress-free baths, breed-specific cuts, nails and more — handled with patience and a whole lot of love.",
  },

  /* ---- PET SIZES (the pricing-matrix COLUMNS) --------------------------- */
  petSizes: [
    { key: "small",  label: "Small",   note: "up to 15 lb" },
    { key: "medium", label: "Medium",  note: "16–40 lb"    },
    { key: "large",  label: "Large",   note: "41–70 lb"    },
    { key: "xlarge", label: "X-Large", note: "70+ lb"      },
  ],

  /* ---- SERVICES (the pricing-matrix ROWS, priced by size) --------------- */
  /* prices are STARTING points; the disclaimer below shows under the table. */
  services: [
    { name: "Full Groom",           desc: "Bath, full haircut/style, nails, ears, and finishing.",  prices: { small: "$55", medium: "$70", large: "$90",  xlarge: "$110" } },
    { name: "Bath & Brush",         desc: "Wash, blow-dry, brush-out, nails, and ears.",            prices: { small: "$35", medium: "$45", large: "$60",  xlarge: "$75"  } },
    { name: "De-Shedding Treatment",desc: "Deep bath + de-shed to cut shedding by up to 90%.",       prices: { small: "$45", medium: "$60", large: "$75",  xlarge: "$95"  } },
    { name: "Puppy's First Groom",  desc: "Gentle intro groom to build a lifelong love of the spa.", prices: { small: "$40", medium: "$50", large: "$60",  xlarge: "$70"  } },
    { name: "Nail Trim & File",     desc: "Quick, calm nail trim and smooth file.",                  prices: { small: "$15", medium: "$15", large: "$20",  xlarge: "$20"  } },
    { name: "Cat Groom",            desc: "Bath, brush, nails and gentle styling for cats.",         prices: { small: "$55", medium: "$70", large: "$85",  xlarge: "—"    } },
  ],

  priceDisclaimer: "Prices are starting points and vary by breed, coat condition, and behavior. You'll always get a firm quote at drop-off — no surprises.",

  /* ---- ADD-ONS (simple flat prices) ------------------------------------- */
  addons: [
    { name: "Flea & Tick Shampoo",  price: "$15" },
    { name: "Teeth Brushing",       price: "$10" },
    { name: "Hypoallergenic Shampoo", price: "$12" },
    { name: "Paw Balm & Nail Polish", price: "$10" },
    { name: "Blueberry Facial",     price: "$8"  },
    { name: "Gland Expression",     price: "$12" },
  ],

  /* ---- BEFORE / AFTER (the emotional hook) ------------------------------ */
  beforeAfter: [
    { before: "img/ba-1-before.jpg", after: "img/ba-1-after.jpg", caption: "Bella · Full Groom" },
    { before: "img/ba-2-before.jpg", after: "img/ba-2-after.jpg", caption: "Whiskers · Cat Groom" },
    { before: "img/ba-3-before.jpg", after: "img/ba-3-after.jpg", caption: "Cooper · De-Shed + Cut" },
  ],

  /* ---- PETS WE GROOM strip ---------------------------------------------- */
  petsWeGroom: [
    { icon: "dog",      label: "Dogs — all breeds" },
    { icon: "cat",      label: "Cats" },
    { icon: "paw",      label: "Puppies & kittens" },
    { icon: "scissors", label: "Doodles & double-coats" },
    { icon: "heart",    label: "Senior & anxious pets" },
  ],

  /* ---- GALLERY (Happy Pets) --------------------------------------------- */
  gallery: [
    { src: "img/gallery-1.jpg", caption: "Fresh from the spa" },
    { src: "img/gallery-2.jpg", caption: "Puppy's first cut" },
    { src: "img/gallery-3.jpg", caption: "Fluffy and fabulous" },
    { src: "img/gallery-4.jpg", caption: "One cool cat" },
    { src: "img/gallery-5.jpg", caption: "Bath time bliss" },
    { src: "img/gallery-6.jpg", caption: "Too cute" },
  ],

  /* ---- ABOUT / MEET THE GROOMER ----------------------------------------- */
  about: {
    image: "img/about.jpg",
    heading: "Grooming with patience, not pressure",
    body: [
      "Fluff & Paws started because we believe grooming should be a calm, kind experience — never rushed, never scary. We work at your pet's pace, one pet at a time, in a clean and quiet studio.",
      "Every groom is done by hand by a certified, fully insured professional who genuinely loves animals. We use gentle, pet-safe, premium products and take the time to get to know your pet's quirks.",
    ],
    groomer: { name: "Sam Rivera", role: "Owner & Certified Master Groomer",
               quote: "Every pet leaves happier than they came in — that's the whole job." },
    handling: "Low-stress handling, no cages where possible, and we never force a nervous pet. Senior and anxious pets are always welcome.",
    certifications: [
      "Certified Master Groomer (NDGAA)",
      "Pet First Aid & CPR Certified",
      "Fully insured & bonded",
      "Fear-Free handling trained",
    ],
    products: "We use gentle, hypoallergenic, pet-safe shampoos and conditioners — and finish with non-toxic, cruelty-free products.",
  },

  /* ---- REVIEWS (from pet owners) ---------------------------------------- */
  reviews: [
    { text: "My anxious rescue pup actually wags his tail walking in now. Sam is so patient and the cut is always perfect.", author: "Hannah B.", stars: 5, source: "Google" },
    { text: "Best de-shedding in town — my husky barely sheds for weeks after. Clean shop, kind people, fair prices.", author: "Marcus D.", stars: 5, source: "Yelp" },
    { text: "They groom my cat without any drama, which I didn't think was possible. Gentle and professional.", author: "Lena P.", stars: 5, source: "Google" },
  ],

  /* ---- CONTACT / BOOKING PAGE COPY -------------------------------------- */
  contact: {
    heading: "Book a groom",
    sub: "Tell us about your furry friend and pick a time — we'll confirm by phone or email, usually the same day.",
  },

  /* ---- BOOKING FORM OPTIONS --------------------------------------------- */
  booking: {
    daysAhead: 21,
    minLeadMinutes: 60,
    times: [
      "8:00 AM","9:00 AM","10:00 AM","11:00 AM","12:00 PM",
      "1:00 PM","2:00 PM","3:00 PM","4:00 PM","5:00 PM",
    ],
  },
};
