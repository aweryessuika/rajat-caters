export const BRAND = {
  name: "Rajat Caterers",
  founded: 1986,
  phones: [
    { display: "+91 98113 75848", tel: "+919811375848" },
    { display: "+91 99712 32315", tel: "+919971232315" },
  ],
  /** WhatsApp Business line (different from the call numbers). */
  whatsapp: "919811375242",
  whatsappDisplay: "+91 98113 75242",
  email: "caterersrajat@gmail.com",
  address: ["F-302, Ibiza Town, Surajkund", "Faridabad, 121010"],
  website: "www.rajatcaterers.com",
  websiteUrl: "https://www.rajatcaterers.com",
} as const;

export const SERVICE_REGIONS = [
  { label: "Delhi NCR", note: "Home ground" },
  { label: "Worldwide", note: "Destination weddings & conferences" },
] as const;

export const CUISINES = ["North Indian", "Continental", "Mughlai", "Live Stations"] as const;

export const NAV_LINKS = [
  { id: "story", label: "Story" },
  { id: "signatures", label: "Signatures" },
  { id: "services", label: "Services" },
  { id: "menu", label: "Menu" },
  { id: "weekly", label: "Weekly Menu" },
  { id: "gallery", label: "Gallery" },
] as const;

export const MARQUEE_ITEMS = [
  "Royal Buffets",
  "Live Food Stations",
  "Plated Fine Dining",
  "Weddings",
  "Corporate Galas",
  "Destination Weddings",
  "Conferences Worldwide",
  "Since 1986",
] as const;

export type Signature = {
  id: string;
  name: string;
  cuisine: string;
  veg: boolean;
  desc: string;
};

/** The house signatures, supplied by the owner. Descriptions describe the dish, not invented history. */
export const SIGNATURES: readonly Signature[] = [
  {
    id: "signature-smoked-butter-chicken",
    name: "Smoked Butter Chicken",
    cuisine: "North Indian",
    veg: false,
    desc: "Tandoor-charred chicken in a silken tomato and butter gravy, finished with a breath of charcoal smoke.",
  },
  {
    id: "signature-dal-makhani",
    name: "Dal Makhani",
    cuisine: "North Indian",
    veg: true,
    desc: "Whole black lentils simmered low and slow for hours, then enriched with butter and cream.",
  },
  {
    id: "signature-paneer-lababdar",
    name: "Paneer Lababdar",
    cuisine: "Mughlai",
    veg: true,
    desc: "Soft paneer in a rich, gently spiced onion and tomato gravy with cashew and cream.",
  },
  {
    id: "signature-sarson-ka-saag",
    name: "Sarson ka Saag & Makki ki Roti",
    cuisine: "Punjabi",
    veg: true,
    desc: "The Punjabi winter classic: slow-cooked mustard greens with white butter and maize-flour roti.",
  },
  {
    id: "signature-chicken-alfredo-pasta",
    name: "Chicken Alfredo Pasta",
    cuisine: "Continental",
    veg: false,
    desc: "Tender chicken tossed through a creamy parmesan Alfredo, for the guests who want a taste of the continent.",
  },
];

export type ServiceStyle = {
  id: string;
  title: string;
  desc: string;
  /** Photo from the Rajat Caterers shoot (public/photos). */
  src: string;
  position: string;
};

export const SERVICE_STYLES: readonly ServiceStyle[] = [
  {
    id: "royal-buffet",
    title: "Royal Buffets",
    desc: "Brass, gold and a long, generous spread, set and labelled before the first guest arrives.",
    src: "/photos/buffet-evening-gold.webp",
    position: "50% 62%",
  },
  {
    id: "live-stations",
    title: "Live Food Stations",
    desc: "Tandoor, grill and tawa cooked in front of your guests, hot off the flame.",
    src: "/photos/live-counter-row.webp",
    position: "30% 50%",
  },
  {
    id: "plated",
    title: "Plated Fine Dining",
    desc: "Composed plates served course by course, for galas, conferences and intimate dinners.",
    src: "/photos/curry-brass-handi.webp",
    position: "50% 50%",
  },
];

export const STORY = {
  eyebrow: "Our Story",
  title: "40 Years of Family, Flavors & Festivities",
  kicker: "A Legacy Born in Delhi’s Heart",
  paragraphs: [
    "My father, Ashok Sarin, was fresh out of school when his father and brothers asked him to help at the family’s new restaurant. He never left the kitchen. A self-taught chef with Punjabi roots, he started Rajat Caterers in 1986 from a modest south Delhi kitchen.",
    "He cooked from the family’s own recipes and made the North Indian classics his: Butter Chicken, Dal Makhani, Kadhai Paneer and many more. His first wedding fed 200 guests. Forty years and 10,000+ events later, the same recipes still lead every menu we cook.",
  ],
  signatureDishes: ["Butter Chicken", "Dal Makhani", "Kadhai Paneer"],
  today:
    "Today his team carries those recipes to weddings, boardrooms and government functions across Delhi NCR, and to destination events abroad. The kitchen has grown. The standard hasn’t.",
  quote: "Every plate carries my father’s wisdom:",
  quoteEmphasis: "Create memories that last.",
} as const;

export const STATS = [
  { value: 40, suffix: "", label: "Years feeding Delhi’s celebrations", note: "Since 1986" },
  { value: 10000, suffix: "+", label: "Events served", note: "Weddings to galas" },
  { value: 5, suffix: "", label: "Consecutive years with Ircon International", note: "Repeat client" },
  { value: 4, suffix: "", label: "Countries catered abroad", note: "Singapore · Malaysia · Egypt · Thailand" },
] as const;

export const MILESTONES = [
  "10,000+ events served, from Big Fat Indian weddings to Fortune 500 galas and government functions.",
  "Ircon International’s caterer for five consecutive years.",
  "Flown abroad by the Airtel and Hitachi groups to cater in Singapore, Malaysia, Egypt and Thailand.",
  "Less food wasted at every event, and any leftovers donated, never thrown away.",
  "Eco-friendly packaging, and every menu written around the client.",
] as const;

export const FOOTPRINT = [
  { label: "New Delhi", note: "Home kitchen" },
  { label: "Singapore", note: "Overseas" },
  { label: "Malaysia", note: "Overseas" },
  { label: "Thailand", note: "Overseas" },
  { label: "Egypt", note: "Overseas" },
] as const;

export const TRUSTED_BY = [
  "Ircon International",
  "Airtel",
  "Hitachi Group",
  "Government functions",
  "Fortune 500 galas",
] as const;

export type Service = {
  id: string;
  title: string;
  desc: string;
  tags: readonly string[];
  /** Photo from the Rajat Caterers shoot (public/photos). */
  src: string;
  position: string;
};

export const SERVICES: readonly Service[] = [
  {
    id: "weddings",
    title: "Weddings & Celebrations",
    desc: "From the 200-guest wedding that started it all in 1986 to today’s Big Fat Indian weddings, we cook the dishes your families grew up on and build the menu around your guests.",
    tags: ["Big Fat Indian weddings", "Live counters", "Customised menus"],
    src: "/photos/red-gold-buffet.webp",
    position: "50% 50%",
  },
  {
    id: "corporate",
    title: "Corporate & Institutional",
    desc: "Fortune 500 galas, company events and daily meal service for teams. Ircon International has trusted us for five years running.",
    tags: ["Fortune 500 galas", "Daily meal plans", "Repeat clients"],
    src: "/photos/tea-service.webp",
    position: "55% 40%",
  },
  {
    id: "government",
    title: "Government Functions",
    desc: "Large-format service for various government functions, run on time and to the head-count, with the same kitchen discipline as a family wedding.",
    tags: ["Large-format service", "On-time delivery"],
    src: "/photos/carved-counter-line.webp",
    position: "50% 55%",
  },
  {
    id: "destination",
    title: "Destination Weddings & Conferences",
    desc: "Delhi NCR is home, but the kitchen travels. We cater destination weddings and conferences around the world, and have already served the Airtel and Hitachi groups in Singapore, Malaysia, Egypt and Thailand.",
    tags: ["Worldwide", "Destination weddings", "Conferences"],
    src: "/photos/venue-evening-buffet.webp",
    position: "50% 50%",
  },
];

export type Dish = { id: string; name: string; note?: string; veg?: boolean };
export type MenuGroup = { title: string; /** How many the standard package includes, e.g. "Any six". */ pick?: string; dishes: readonly Dish[] };
export type MenuCategory = {
  id: string;
  label: string;
  blurb: string;
  /** Banner photo from the Rajat Caterers shoots, with a plain description of what it shows. */
  photo: { src: string; alt: string; position: string };
  groups: readonly MenuGroup[];
};

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/** Build a group. `veg` marks every dish; `undefined` means mixed or depends on the order, so no mark is shown. */
const group = (
  title: string,
  pick: string | undefined,
  veg: boolean | undefined,
  dishes: readonly (string | readonly [string, { note?: string; veg?: boolean }])[],
): MenuGroup => ({
  title,
  pick,
  dishes: dishes.map((entry) => {
    const [name, extra] = typeof entry === "string" ? [entry, {}] : entry;
    return { id: slug(`${title}-${name}`), name, note: extra.note, veg: extra.veg ?? veg };
  }),
});

const NV = { veg: false } as const;

/** The full banquet menu, transcribed from the owner's printed menu (Rajat Caterers Menu, Nov 2026). */
export const MENU: readonly MenuCategory[] = [
  {
    id: "starters",
    label: "Starters",
    blurb: "Passed hot through the evening: from the tandoor, the grill and the kadhai.",
    photo: { src: "/photos/fried-snacks-chutney.webp", alt: "Crisp fried snacks served with green chutney", position: "50% 62%" },
    groups: [
      group("Vegetarian Snacks", "Any six", true, [
        "Paneer Tikka",
        "Paneer Tikka Haryali",
        "Malai Broccoli",
        "Masala / Malai Soya Chaap",
        "Aloo Tandoori",
        "Mushroom on Grill",
        "Veg. Seekh Kebab",
        "Subz Hara Kebab",
        "Veg. Shami Kebab",
        "Baby Corn Fritters",
        "Veg. Spring Roll",
        "Veg. Sesame Toast",
        "Mushroom Lollipop",
        "Pineapple Cheese Stick",
        "Cheese Balls",
        "Cheese Corn Cigars",
        "Beetroot Cheese Tikki",
        "Vegetable Cutlet",
        "Vegetarian Sliders",
        "Loaded Nachos Chaat",
        "Pani Puri Shots",
        "Fried Idli",
        "Chilli Samosa",
        "Chinese Samosa",
        "Cocktail Samosa",
        "Mutter Potli",
        "Moong Dal Laddoo",
        "Aloo ka Roll",
        "Pudina Roll",
        "Paneer Roll",
        "Sevian Roll",
        "Chilli Paneer",
        "Veg. Manchurian Dry",
        "Crispy Chilli Potatoes",
        "Cauliflower Singapore Style",
      ]),
      group("Non-Vegetarian Snacks", "Any six", false, [
        ["Chicken Tikka", { note: "Classic tandoori, creamy malai or tangy achari." }],
        ["Chicken Seekh Kebab", { note: "Minced chicken, spiced and grilled on skewers." }],
        ["Tangdi Kebab / Drums of Heaven", { note: "Marinated drumsticks, grilled." }],
        "Chicken 65",
        "Chicken Lollipop",
        "Chicken Manchurian",
        ["Lemon Chicken", { note: "Fried chicken tossed with lemon, coriander and butter." }],
        ["Mutton Seekh Kebab", { note: "Juicy, spiced minced mutton on skewers." }],
        ["Galouti Kebab", { note: "The melt-in-the-mouth Lucknowi patty." }],
        ["Shami Kebab", { note: "Spiced, shallow-fried patties." }],
        ["Mutton Barra", { note: "Smoky, charred mutton chops." }],
        ["Fish Amritsari", { note: "Batter-fried the Amritsar way." }],
        ["Fish Fingers / Orly", { note: "Crumbed or battered, with orly sauce." }],
        "Fish Tikka",
        "Grilled Fish in Lemon Butter Sauce",
        "Tandoori Prawns",
      ]),
    ],
  },
  {
    id: "soups-salads",
    label: "Soups, Salads & Chaat",
    blurb: "The opening act: a warm shorba, a crisp salad bar and a full chaat corner.",
    photo: { src: "/photos/salad-garnish.webp", alt: "A fresh salad bowl with carved vegetable garnish", position: "50% 45%" },
    groups: [
      group("Soups", "Any one", true, [
        "Cream of Tomato",
        "Cream of Mushroom",
        "Cream of Almond",
        "Tamatar ka Shorba",
        "Palak ka Shorba",
        "Dhaniye ka Shorba",
        "Veg. Sweet Corn",
        "Veg. Hot & Sour",
        "Veg. Hi-Peking",
      ]),
      group("Salads", "Any eight", true, [
        "Fresh-n-Green Salad",
        "Tossed Green Salad",
        "Kachumber Salad",
        "Russian Salad",
        "Bean Sprout Salad",
        "Potato Mint Salad",
        "Red Bean Salad",
        "Paneer & Capsicum Salad",
        "Cheese & Pasta Salad",
        "Macaroni Pasta",
        "Fruit Salad",
        "Aloo Matar Chaat",
        "Chana / Rajma Chaat",
      ]),
      group("Chaat", "Any four", true, [
        "Gol Gappe",
        "Aloo Tikki",
        "Bhalla Papri",
        "Raj Kachori",
        "Bhel Puri",
        "Pao Bhaji",
        "Matar Kulcha",
        "Aloo Matar Chaat",
        "Fruit Chaat",
        "Kanji ki Pakori",
        "Moong Dal Laddoo",
        "Moong Dal Chila",
        "Kalmi Barra",
        "Chuski",
      ]),
    ],
  },
  {
    id: "mains",
    label: "Main Course",
    blurb: "Slow-cooked gravies, from the Punjabi classics to the coast.",
    photo: { src: "/photos/curry-brass-handi.webp", alt: "A rich, garnished gravy in a brass handi", position: "50% 50%" },
    groups: [
      group("Paneer", "Any one", true, [
        "Paneer Lababdar",
        "Shahi Paneer",
        "Paneer Butter Masala",
        "Kadhai Paneer",
        "Palak Paneer",
        "Matar Paneer",
        "Khoya Matar Paneer",
        "Paneer Pasanda",
        "Paneer Methi Malai",
        "Paneer Dhaniya Adraki",
        "Pudina Paneer",
        "Paneer Patra",
      ]),
      group("Dal", "Any one", true, [
        "Dal Makhani",
        "Dal Tadka",
        "Dal Handi",
        "Dal Lahori",
        "Dal Haryali",
        "Rajma Makhani",
        "Chana Pindi",
        "Chana Amritsari",
      ]),
      group("Vegetables", "Any three", true, [
        "Malai Kofta",
        "Dum Aloo Kashmiri",
        "Mix Vegetable",
        "Vegetable Jalfrezi",
        "Matar Methi Malai",
        "Matar Mushroom Badam",
        "Mushroom Masala",
        "Mushroom Hara Pyaaz",
        "Palak Baby Corn",
        "Palak Kofta",
        "Nargisi Kofta",
        "Veg. Kofta",
        "Bhindi Masala",
        "Mirch / Baigan ka Salan",
        "Stuffed Tomato / Capsicum",
        "Gobhi Masala",
        "Gobhi Matar",
        "Aloo Gobhi",
        "Tinda Masala",
        "Achaari Aloo",
        "Methi Aloo",
        "Banarasi Aloo",
        "Jeera Aloo",
      ]),
      group("Chicken", undefined, false, [
        "Butter Chicken",
        "Kadhai Chicken",
        "Chicken Curry",
        "Chicken Korma",
        "Chicken Do Pyaza",
        "Chicken Chettinad",
        "Chilli Chicken Gravy",
      ]),
      group("Mutton & Lamb", undefined, false, [
        "Mutton Rogan Josh",
        "Laal Maas",
        "Mutton Nihari",
        "Mutton Korma",
        "Mutton Curry",
        "Mutton Rara",
      ]),
      group("Seafood", undefined, false, ["Fish Curry", "Fish Moilee", "Fish Fry", "Prawn Masala", "Prawn Malai Curry"]),
    ],
  },
  {
    id: "rice-breads",
    label: "Rice, Breads & Raita",
    blurb: "Dum biryanis, fragrant pulao and breads straight from the tandoor.",
    photo: { src: "/photos/rice-gold-chafer.webp", alt: "Pulao in a brass handi on a gold stand", position: "50% 58%" },
    groups: [
      group("Rice & Biryani", "Any one", true, [
        "Veg. Pulao",
        "Peas Pulao",
        "Kashmiri Pulao",
        "Mushroom Pulao",
        "Jeera Rice",
        "Plain Basmati Rice",
        ["Chicken Biryani", NV],
        ["Mutton Biryani", NV],
        ["Chicken Pulao", NV],
        ["Hyderabadi Dum Biryani", { veg: undefined }],
        ["Biryani Aloo Bukhara", { veg: undefined }],
      ]),
      group("Breads", "Any five", true, [
        "Plain Naan",
        "Rogni Naan",
        "Garlic Dhaniya Naan",
        "Kandhari Naan",
        "Kulcha",
        "Laccha / Pudina Paratha",
        "Tandoori Roti",
        "Khasta Roti",
        "Missi Roti",
        "Rumali Roti",
      ]),
      group("Raita & Dahi", "Any one", true, [
        "Boondi Raita",
        "Mix Vegetable Raita",
        "Aloo Pudina Raita",
        "Pineapple Raita",
        "Dahi Kundewali",
        "Dahi Bhalla & Saunth",
        "Dahi Pakori & Saunth",
        "Stuffed Gujia Curd",
      ]),
    ],
  },
  {
    id: "regional",
    label: "Regional Kitchens",
    blurb: "Whole regional spreads, cooked the way each region cooks them.",
    photo: { src: "/photos/dahi-brass.webp", alt: "A chilled, masala-topped dish served in brass", position: "50% 50%" },
    groups: [
      group("Rajasthani", "Any four", true, [
        "Churma Mewa Baati",
        "Dal Panchmel",
        "Gatte ki Sabzi",
        "Sukhi Matar / Ker Sangri",
        "Bikaneri Paratha",
        "Karela & Aloo ki Sabzi",
        "Aloo Bhaji / Methi Puri",
        "Kesariya Chawal",
      ]),
      group("Kashmiri", "Any four", true, [
        "Kashmiri Shahi Paneer",
        "Paneer Lal Mirch",
        "Kashmiri Rajmah",
        "Kashmiri Gobhi",
        "Kosur Saag",
        "Chuk Wangun",
        "Nadur Yakhni",
        "Kashmiri Pulao",
      ]),
      group("South Indian", "Any four", true, ["Masala Dosa", "Uttapam", "Idli", "Sambhar Vada", "Dahi Vada", "Upma", "Curd Rice"]),
      group("Chinese", "Any four", true, [
        "Veg. Manchurian",
        "Chilli Paneer",
        "Veg. Hakka Noodles",
        "Veg. Fried Rice",
        "Crispy Vegetables in Black Bean Sauce",
        "Shredded Vegetables in Hot Garlic Sauce",
        "Mixed Vegetables with Almond",
        "Vegetable Sweet & Sour",
      ]),
      group("Continental", "Any four", true, [
        "Vegetable au Gratin",
        "Baked Mushroom & Baby Corn",
        "Paneer Paprika",
        "Sautéed Vegetables with Butter",
        "Mix Vegetables with White Sauce",
        "Macaroni in Cheese & Tomato Sauce",
      ]),
    ],
  },
  {
    id: "live",
    label: "Live Counters",
    blurb: "Cooked in front of your guests, hot off the flame.",
    photo: { src: "/photos/tawa-bread-chefs.webp", alt: "Chefs cooking fresh on the tawa at a live counter", position: "50% 32%" },
    groups: [
      group("Live Tawa", "Any one", undefined, [
        ["Paneer Tak-a-Tak", { veg: true }],
        ["Mixed Vegetables on Tawa", { veg: true }],
        ["Mushroom on Tawa", { veg: true }],
        ["Tandoori Chicken", NV],
        ["Fish Fry", NV],
        "Kebab Grill",
        "Shawarma",
        "Teppanyaki",
      ]),
      group("Live Counter", undefined, true, [
        "Sarson ka Saag & Makki ki Roti",
        "Dal Tadka & Tawa Phulka",
        "Kadhi Pakoda & Basmati Rice",
      ]),
      group("Live Italian", undefined, true, [
        "Macaroni / Spaghetti",
        "Ravioli / Fettuccine",
        ["Penne / Fusilli", { note: "In napoletana or cream sauce." }],
      ]),
    ],
  },
  {
    id: "desserts",
    label: "Desserts & Drinks",
    blurb: "The sweet finish, and something cool to sip all evening.",
    photo: { src: "/photos/rabri-rose-petals.webp", alt: "Creamy dessert with rose petals in a gold handi", position: "50% 52%" },
    groups: [
      group("Desserts", "Any three", true, [
        "Gulab Jamun",
        "Rasmalai",
        "Rasgulla",
        "Moong Dal Halwa",
        "Gajar ka Halwa",
        "Jalebi Rabri",
        "Malpua Rabri",
        "Kulfi Faluda",
        "Kulfi Kunja",
        "Kulfi Tila",
        "Ice Cream",
        "Fruit Cream",
        ["Trifle Pudding", { veg: undefined }],
        "Kesar Milk",
        "Coffee",
        "Kaju Barfi",
        "Kaju Roll",
        "Kaju Kalash",
        "Badam Kalash",
        "Kesari Barfi",
        "Moong Dal Barfi",
        "Tiranga Barfi",
        "Petha Kesari",
        "Sandesh",
      ]),
      group("Beverages", undefined, true, [
        "Mocktails & Shakes",
        "Fresh Juice",
        "Fruit Punch",
        "Thandai",
        "Lassi",
        "Jal Jeera",
        "Aam Panna",
        "Kanji",
        "Assorted Cold Drinks",
      ]),
    ],
  },
];

export const MEALS = ["Breakfast", "Lunch", "Dinner"] as const;
export type Meal = (typeof MEALS)[number];

export const WEEK_DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;
export type WeekDay = (typeof WEEK_DAYS)[number];

export type WeeklyItem = { name: string; nonVeg?: boolean };
const v = (name: string): WeeklyItem => ({ name });
const nv = (name: string): WeeklyItem => ({ name, nonVeg: true });

export const WEEKLY_MENU: Record<Meal, Record<WeekDay, readonly WeeklyItem[]>> = {
  Breakfast: {
    Sunday: [v("Assorted Paratha"), v("Achar & Curd"), v("Tea"), v("Milk"), v("Fruit"), nv("Eggs")],
    Monday: [v("Veg Sandwich"), v("Cutlet"), v("Tea"), v("Milk")],
    Tuesday: [v("Bedmi Puri"), v("Aloo"), v("Tea"), v("Milk")],
    Wednesday: [v("Poha"), v("Bread Toast"), v("Tea"), v("Milk")],
    Thursday: [v("Upma"), v("Aloo Bonda"), v("Tea"), v("Milk")],
    Friday: [v("Mixed Veg Seviyan"), v("Bread Toast"), v("Tea"), v("Milk")],
    Saturday: [v("Bread Pakoda"), v("Aloo Roll"), v("Tea"), v("Milk")],
  },
  Lunch: {
    Sunday: [v("Matar Paneer"), v("Yellow Dal"), v("Rice"), v("Chapati"), v("Raita")],
    Monday: [v("Aloo Methi"), v("Kadhi Pakora"), v("Rice"), v("Chapati")],
    Tuesday: [v("Lauki Kofta"), v("Rajma Masala"), v("Rice"), v("Chapati")],
    Wednesday: [v("Aloo Matar"), v("Amritsari Chana"), v("Rice"), v("Chapati")],
    Thursday: [v("Gajar Matar"), v("Moong Dhuli Dal"), v("Rice"), v("Chapati")],
    Friday: [v("Mixed Veg"), v("Panchmel Dal"), v("Rice"), v("Chapati")],
    Saturday: [v("Aloo Beans"), v("Lahori Chana"), v("Rice"), v("Chapati")],
  },
  Dinner: {
    Sunday: [nv("Kadai Chicken"), v("Dal Makhani"), v("Rice"), v("Chapati"), v("Moong Dal Halwa")],
    Monday: [v("Palak Kofta"), v("Moong Sabut Dal"), v("Rice"), v("Chapati"), v("Shahi Tukda")],
    Tuesday: [v("Aloo Gobhi"), v("Dhaba Dal"), v("Rice"), v("Chapati"), v("Gajar Halwa")],
    Wednesday: [nv("Chicken Curry"), v("Yellow Dal"), v("Rice"), v("Chapati"), v("Malpua")],
    Thursday: [v("Veg Noodles"), v("Manchurian"), v("Fried Rice"), v("Spring Roll"), v("Any Sweet")],
    Friday: [v("Aloo Baingan"), v("Arhar Dal"), v("Rice"), v("Chapati"), v("Suji Halwa")],
    Saturday: [v("Bedmi Aloo"), v("Veg Biryani"), v("Kesari Kheer")],
  },
};

export type GalleryItem = {
  src: string;
  title: string;
  caption: string;
  position: string;
};

/** Real photos from the Rajat Caterers shoots (cocktail party, haldi and wedding). */
export const GALLERY: readonly GalleryItem[] = [
  { src: "/photos/haldi-gold-buffet.webp", title: "The Haldi Spread", caption: "Gold handis on a sunlit lawn, set for the haldi.", position: "50% 50%" },
  { src: "/photos/gulab-jamun.webp", title: "Gulab Jamun", caption: "Warm, syrup-soaked and served from brass.", position: "50% 55%" },
  { src: "/photos/live-counter-row.webp", title: "The Live Counter", caption: "Chefs at their stations, cooking to order.", position: "25% 50%" },
  { src: "/photos/curry-brass-handi.webp", title: "From the Handi", caption: "A rich gravy, garnished and kept hot in brass.", position: "50% 50%" },
  { src: "/photos/carved-vegetable-platter.webp", title: "Carved by Hand", caption: "Vegetables cut and arranged into a centrepiece.", position: "45% 50%" },
  { src: "/photos/gold-handis-lattice.webp", title: "Brass and Lattice", caption: "Gold handis framed by jaali screens.", position: "50% 50%" },
  { src: "/photos/tawa-live.webp", title: "Hot off the Tawa", caption: "Crisping on the live tawa, served the moment it’s ready.", position: "50% 55%" },
  { src: "/photos/dessert-almonds.webp", title: "Finished with Almonds", caption: "A dessert pan, slivered almonds on top.", position: "50% 50%" },
  { src: "/photos/chaat-counter.webp", title: "The Chaat Corner", caption: "Crisp shells, chutneys and toppings, ready to assemble.", position: "50% 50%" },
  { src: "/photos/dahi-brass.webp", title: "Cool and Spiced", caption: "Chilled, topped with masala and served in brass.", position: "50% 50%" },
  { src: "/photos/buffet-evening-gold.webp", title: "The Golden Hour", caption: "The buffet lit up as the evening guests arrive.", position: "45% 55%" },
  { src: "/photos/rabri-rose-petals.webp", title: "Rose and Cream", caption: "A creamy dessert scattered with rose petals.", position: "50% 55%" },
  { src: "/photos/floral-aisle.webp", title: "The Red Carpet", caption: "A flower-lined aisle leading guests to dinner.", position: "50% 50%" },
  { src: "/photos/drinks-dispensers.webp", title: "Something Cool", caption: "Fresh coolers poured at the beverage counter.", position: "50% 40%" },
  { src: "/photos/snacks-gold-tray.webp", title: "Passed Around", caption: "Hot snacks and chutneys carried to the guests.", position: "50% 55%" },
];

export const PROMISES = [
  {
    title: "Less food wasted",
    body: "We plan portions to the head-count and cook to it, so far less food goes to waste.",
  },
  {
    title: "Leftovers donated",
    body: "Whatever is left at the end of the night is donated, not thrown away.",
  },
  {
    title: "Eco-friendly packaging",
    body: "Anything that leaves our kitchen packed goes in eco-friendly packaging.",
  },
  {
    title: "Menus made to measure",
    body: "No fixed packages forced on you. The menu is built around your guests and your traditions.",
  },
] as const;

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role?: string;
  context: string;
  rating?: number;
};

/** Real client reviews, forwarded by the owner on WhatsApp. Quotes are verbatim. Never add invented ones. */
export const TESTIMONIALS: readonly Testimonial[] = [
  {
    id: "millin",
    quote:
      "Rajat Caterers bring so much care to the entire experience. The food is delicious, beautifully presented, and the kind your guests go back for seconds of. Their team is warm and attentive, and the service runs so smoothly that you can actually relax and enjoy your own celebration. I’d happily recommend them to anyone looking for great food and genuinely thoughtful service.",
    name: "Millin Sangha Gujral",
    context: "Celebration",
  },
  {
    id: "cgst",
    quote:
      "Working with Rajat Caterers has been a seamless experience. Their team understands our corporate requirements perfectly and ensures smooth execution, quality food, and excellent hospitality every time. Their professionalism and commitment to customer satisfaction make them a dependable choice for corporate catering.",
    name: "Anshuman Jain",
    role: "Superintendent, CGST",
    context: "Corporate catering",
    rating: 5,
  },
  {
    id: "ed",
    quote:
      "We have been associated with Rajat caterers for a long time. They are absolutely reliable and ensures great quality food and service for any occasion big or small! Our experience have been pleasant with them and their team.",
    name: "Sharat Kumar",
    role: "Senior Officer, Enforcement Directorate",
    context: "Long-standing client",
  },
];

export const EVENT_TYPES =["Wedding", "Destination wedding", "Corporate", "Conference", "Government", "Social", "Other"] as const;

export const frameSrc = (n: number) =>
  `/sequence/frame_${String(n).padStart(3, "0")}_delay-0.05s.webp`;
