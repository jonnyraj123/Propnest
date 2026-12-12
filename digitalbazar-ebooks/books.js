/* ===== নতুন বই যোগ করতে শুধু এখানে একটা লাইন যোগ করুন ===== */
window.BOOKS = [
  {
    lang: "bn", cat: "dharma",
    title: "মা কালীকে ডাকার সঠিক নিয়ম",
    sub: "মন্ত্র বাংলা অর্থসহ • ঘরে সহজ পূজা • ২১ দিনের প্রার্থনা ডায়েরি ফ্রি",
    price: 199, mrp: 499,
    cover: "kali/img/cover.webp",
    url: "kali/index.html"
  },
  {
    lang: "bn", cat: "dharma",
    title: "গীতার ১৮ অধ্যায়ের সারকথা",
    sub: "সহজ বাংলায় পুরো গীতার মূল কথা • সঙ্গে ২১ দিনের ডায়েরি ফ্রি",
    price: 99, mrp: 499,
    cover: "img/gita-cover.webp",
    url: "https://digitalbazar-store.netlify.app/gita"
  }
];

/* ===== ভাষা আর ক্যাটাগরি ===== */
window.LANGS = {
  bn: {
    name: "বাংলা", page: "bangla.html",
    cats: [
      ["dharma", "🪔", "ধর্ম ও পূজা"],
      ["byabohar", "🤝", "ব্যবহার ও কথা বলা"],
      ["kaj", "💼", "কাজ ও রোজগার"],
      ["sansar", "🍲", "রান্না ও সংসার"],
      ["swasthya", "🌿", "স্বাস্থ্য"],
      ["chhoto", "📚", "ছোটদের"]
    ],
    all: "সব বই", buy: "দেখুন ও কিনুন", soon: "শীঘ্রই আসছে", soonSub: "এই বিভাগে নতুন বই আসছে",
    off: "ছাড়", home: "← সব ভাষা"
  },
  hi: {
    name: "हिंदी", page: "hindi.html",
    cats: [
      ["dharm", "🪔", "धर्म और पूजा"],
      ["vyavhar", "🤝", "बातचीत और व्यवहार"],
      ["kaam", "💼", "काम और कमाई"],
      ["ghar", "🍲", "रसोई और घर"],
      ["sehat", "🌿", "सेहत"]
    ],
    all: "सभी किताबें", buy: "देखें और खरीदें", soon: "जल्द आ रहा है", soonSub: "इस श्रेणी में नई किताब आ रही है",
    off: "छूट", home: "← सभी भाषाएँ"
  },
  en: {
    name: "English", page: "english.html",
    cats: [
      ["self", "🌱", "Self Growth"],
      ["skills", "💼", "Skills & Work"],
      ["spirit", "🪔", "Spiritual"],
      ["health", "🌿", "Health"]
    ],
    all: "All Books", buy: "View & Buy", soon: "Coming Soon", soonSub: "New book coming in this category",
    off: "OFF", home: "← All languages"
  }
};
