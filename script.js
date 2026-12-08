/* ========================================================================
   script.js — HOW THIS FILE IS ORGANISED
     1. CONTENT   tribes, coordinates, Chinese names, info text, photos/videos/mp3, layouts  <- edit here
     2. HELPERS   small tools used everywhere
     3. CURSOR + PAGE NAVIGATION   go('pageId') switches pages
     4. PAGE 1  intro (scroll zoom)       5. PHOTO/VIDEO SLOTS
     6. PAGE 2  words                     7. PAGE 3  beaded curtain
     8. PAGE 4  floating gallery          9. gallery click-to-expand card
    10. TRIBE PAGE info + layouts        11. TRIBE PAGE sound wave (mp3)
    12. INDEX PAGE
   Pages are the <section> elements in index.html: intro, words, curtain, gal, index, detail.
   ======================================================================== */

/* ========================================================================
   1. CONTENT — everything you will want to edit lives here
   ======================================================================== */

/* tribes from the project doc. COORD = the 'area code' shown under each tribe name */
const TRIBES = [
  "Hui",
  "Zhuang",
  "Uyghur",
  "Manchu",
  "Miao",
  "Oroqen",
  "Yi",
  "Tujia",
  "Tibet",
  "Mongol",
  "Dong",
  "Yao",
  "Buyi",
  "Hani",
  "Bai",
  "Dai",
  "Li",
  "Wa",
  "Shui",
  "Derung",
  "Hezhen",
  "Gaoshan",
];

/* CHINESE NAMES (shown vertically on the expanded gallery image) */
const ZH = {
  Dai: "傣族",
  Miao: "苗族",
  Yi: "彝族",
  Naxi: "纳西族",
  Zhuang: "壮族",
  Bai: "白族",
  Tujia: "土家族",
  Hani: "哈尼族",
  Yao: "瑶族",
  Li: "黎族",
  Dong: "侗族",
  Tibetan: "藏族",
  Manchu: "满族",
  Uyghur: "维吾尔族",
};

const COORD = {
  Hui: "37.25° N, 106.00° E",
  Zhuang: "24°00′N, 109°00′E",
  Uyghur: "41.5°N, 85.5°E",
  Manchu: "42°06′02″N, 124°55′27″E",
  Miao: "26°35′N, 107°59′E",
  Oroqen: "50°35′N 123°43′E",
  Yi: "27°53′N, 102°16′E",
  Tujia: "27.59°N to 31.39°N",
  Tibet: "26°44′N to 36°32′N",
  Mongol: "46.8625° N, 103.8467° E",
  Dong: "25°47′N 109°36′E",
  Yao: "24°35′N, 112°16′E",
  Buyi: "26°15′N, 107°31′E",
  Hani: "22°20′N to 24°45′N",
  Bai: "25.70° N, 100.15° E",
  Dai: "22°00′32″N, 100°47′49″E",
  Li: "18°23'N to 19°17'N",
  Wa: "22°10′N 99°00′E",
  Shui: "25°59′01″N, 107°52′10″E",
  Derung: "27.741°N, 98.666°E",
  Hezhen: "47.9333°N, 132.8404°E",
  Gaoshan: "23.7° N, 121.0° E",
};

/* ===== MEDIA: every block takes a photo (jpg/png/webp/gif) or a video (mp4/webm/mov). Leave '' to keep the placeholder ===== */
/* folder that holds the tribe photos (relative to index.html) */
const IMG = "images/";

/* folder that holds each tribe's 1 / 2 / 3 / big files (relative to index.html).
   If index.html sits INSIDE the "imprint" folder, change this to "groups/" */
const GROUPS = "imprint/groups/";
const G = (file) => GROUPS + file;

/* true = a box that cannot load its file prints the path it tried, so you can see what is wrong. Set to false when done */
const DEBUG_MEDIA = true;

const MEDIA = {
  intro: GROUPS + "intro.mp4", // video/photo in the first video box (imprint/groups/intro.mp4)
  defaultAudio: "", // mp3 used when a tribe has none, e.g. 'media/song.mp3'
  tribes: {
    // folder layout: imprint/groups/<tribe>/1.* 2.* 3.* big.*   ->  1, 2, 3 = the three dots, big = the large block
    Hui: {
      tile: IMG + "hui.png", // gallery photo
      previews: [G("hui/1.jpg"), G("hui/2.jpg"), G("hui/3.jpg")], // dots 1, 2, 3
      image: G("hui/big.mp4"), // the large block lower on the tribe page
      audio: "sound/hui.mp3", // mp3 for the sound wave
    },
    Zhuang: {
      tile: IMG + "zhuang.jpg", // gallery photo
      previews: [G("zhuang/1.mp4"), G("zhuang/2.jpg"), G("zhuang/3.mp4")], // dots 1, 2, 3
      image: G("zhuang/big.jpg"), // the large block lower on the tribe page
      audio: "sound/zhuang.mp3", // mp3 for the sound wave
    },
    Uyghur: {
      tile: IMG + "uyghur.jpeg", // gallery photo
      previews: [G("uyghur/1.mp4"), G("uyghur/2.jpg"), G("uyghur/3.jpg")], // dots 1, 2, 3
      image: G("uyghur/big.mp4"), // the large block lower on the tribe page
      audio: "sound/uyghur.mp3", // mp3 for the sound wave
    },
    Manchu: {
      tile: IMG + "manchu.png", // gallery photo
      previews: [G("manchu/1.webp"), G("manchu/2.mp4"), G("manchu/3.jpg")], // dots 1, 2, 3
      image: G("manchu/big.mp4"), // the large block lower on the tribe page
      audio: "sound/manchu.mp3", // mp3 for the sound wave
    },
    Miao: {
      tile: IMG + "miao.jpg", // gallery photo
      previews: [G("miao/1.mp4"), G("miao/2.mp4"), G("miao/3.jpg")], // dots 1, 2, 3
      image: G("miao/big.mp4"), // the large block lower on the tribe page
      audio: "sound/miao.mp3", // mp3 for the sound wave
    },
    Oroqen: {
      tile: IMG + "oroqen.png", // gallery photo
      previews: [G("oroqen/1.jpg"), G("oroqen/2.mp4"), G("oroqen/3.jpg")], // dots 1, 2, 3
      image: G("oroqen/big.mp4"), // the large block lower on the tribe page
      audio: "sound/oroqen.mp3", // mp3 for the sound wave
    },
    Yi: {
      tile: IMG + "yi.jpg", // gallery photo
      previews: [G("yi/1.mp4"), G("yi/2.jpg"), G("yi/3.mp4")], // dots 1, 2, 3
      image: G("yi/big.jpg"), // the large block lower on the tribe page
      audio: "sound/yi.mp3", // mp3 for the sound wave
    },
    Tujia: {
      tile: IMG + "tujia.jpg", // gallery photo
      previews: [G("tujia/1.mp4"), G("tujia/2.mp4"), G("tujia/3.jpg")], // dots 1, 2, 3
      image: G("tujia/big.mp4"), // the large block lower on the tribe page
      audio: "sound/tujia.mp3", // mp3 for the sound wave
    },
    Tibet: {
      tile: IMG + "tibet.png", // gallery photo
      previews: [G("tibet/1.mp4"), G("tibet/2.jpg"), G("tibet/3.mp4")], // dots 1, 2, 3
      image: G("tibet/big.mp4"), // the large block lower on the tribe page
      audio: "sound/tibet.mp3", // mp3 for the sound wave
    },
    Mongol: {
      tile: IMG + "mongol.jpg", // gallery photo
      previews: [G("mongol/1.mp4"), G("mongol/2.jpg"), G("mongol/3.jpg")], // dots 1, 2, 3
      image: G("mongol/big.mp4"), // the large block lower on the tribe page
      audio: "sound/mongol.mp3", // mp3 for the sound wave
    },
    Dong: {
      tile: IMG + "dong.jpg", // gallery photo
      previews: [G("dong/1.mp4"), G("dong/2.jpg"), G("dong/3.jpg")], // dots 1, 2, 3
      image: G("dong/big.mp4"), // the large block lower on the tribe page
      audio: "sound/dong.mp3", // mp3 for the sound wave
    },
    Yao: {
      tile: IMG + "yao.jpg", // gallery photo
      previews: [G("yao/1.mp4"), G("yao/2.mp4"), G("yao/3.jpg")], // dots 1, 2, 3
      image: G("yao/big.mp4"), // the large block lower on the tribe page
      audio: "sound/yao.mp3", // mp3 for the sound wave
    },
    Buyi: {
      tile: IMG + "buyi.jpg", // gallery photo
      previews: [G("buyi/1.jpg"), G("buyi/2.jpg"), G("buyi/3.mp4")], // dots 1, 2, 3
      image: G("buyi/big.mp4"), // the large block lower on the tribe page
      audio: "sound/buyi.mp3", // mp3 for the sound wave
    },
    Hani: {
      tile: IMG + "hani.jpg", // gallery photo
      previews: [G("hani/1.mp4"), G("hani/2.mp4"), G("hani/3.jpg")], // dots 1, 2, 3
      image: G("hani/big.mp4"), // the large block lower on the tribe page
      audio: "sound/hani.mp3", // mp3 for the sound wave
    },
    Bai: {
      tile: IMG + "bai.jpg", // gallery photo
      previews: [G("bai/1.mp4"), G("bai/2.mp4"), G("bai/3.jpg")], // dots 1, 2, 3
      image: G("bai/big.mp4"), // the large block lower on the tribe page
      audio: "sound/bai.mp3", // mp3 for the sound wave
    },
    Dai: {
      tile: IMG + "dai.png", // gallery photo
      previews: [G("dai/1.mp4"), G("dai/2.mp4"), G("dai/3.jpg")], // dots 1, 2, 3
      image: G("dai/big.mp4"), // the large block lower on the tribe page
      audio: "sound/dai.mp3", // mp3 for the sound wave
    },
    Li: {
      tile: IMG + "li.png", // gallery photo
      previews: [G("li/1.mp4"), G("li/2.png"), G("li/3.jpg")], // dots 1, 2, 3
      image: G("li/big.mp4"), // the large block lower on the tribe page
      audio: "sound/li.mp3", // mp3 for the sound wave
    },
    Wa: {
      tile: IMG + "wa.jpg", // gallery photo
      previews: [G("wa/1.mp4"), G("wa/2.mp4"), G("wa/3.jpg")], // dots 1, 2, 3
      image: G("wa/big.mp4"), // the large block lower on the tribe page
      audio: "sound/wa.mp3", // mp3 for the sound wave
    },
    Shui: {
      tile: IMG + "shui.png", // gallery photo
      previews: [G("shui/1.jpg"), G("shui/2.mp4"), G("shui/3.jpg")], // dots 1, 2, 3
      image: G("shui/big.mp4"), // the large block lower on the tribe page
      audio: "sound/shui.mp3", // mp3 for the sound wave
    },
    Derung: {
      tile: IMG + "derung.jpg", // gallery photo
      previews: [G("derung/1.jpg"), G("derung/2.mp4"), G("derung/3.jpg")], // dots 1, 2, 3
      image: G("derung/big.mp4"), // the large block lower on the tribe page
      audio: "sound/derung.mp3", // mp3 for the sound wave
    },
    Hezhen: {
      tile: IMG + "hezhen.png", // gallery photo
      previews: [G("hezhen/1.jpg"), G("hezhen/2.mp4"), G("hezhen/3.jpg")], // dots 1, 2, 3
      image: G("hezhen/big.mp4"), // the large block lower on the tribe page
      audio: "sound/hezhen.mp3", // mp3 for the sound wave
    },
    Gaoshan: {
      tile: IMG + "gaoshan.jpg", // gallery photo
      previews: [G("gaoshan/1.webp"), G("gaoshan/2.jpg"), G("gaoshan/3.jpg")], // dots 1, 2, 3
      image: G("gaoshan/big.mp4"), // the large block lower on the tribe page
      audio: "sound/gaoshan.mp3", // mp3 for the sound wave
    },
  },
};

/* TRIBE INFO — per tribe: pop (population), lang (language), reg (region), blurb (long description) */
const LOREM =
  "Lorem ipsum dolor sit amet consectetur. In sed rutrum amet justo. Sollicitudin faucibus et nullam nisi. Nec etiam suspendisse ut faucibus aliquam. Augue faucibus ut laoreet morbi orci augue risus luctus. Egestas diam cursus pellentesque sed mattis aliquam. Mattis ornare tempus nascetur viverra.";

const DATA = {
  Hui: {
    pop: "~ 11,377,914",
    lang: "Mandarin (Xiao’erjing script)",
    reg: "Ningxia, Gansu, Qinghai",
    blurb:
      "Descended from Muslim traders and settlers, the Hui live across China. They write Chinese in Xiao’erjing, an Arabic-based script, and sing songs shared in mosque and village life.",
  },
  Zhuang: {
    pop: "~ 19,568,546",
    lang: "Zhuang",
    reg: "Guangxi",
    blurb:
      "China’s largest minority, the Zhuang live mainly in Guangxi. Mountain songs, call-and-response singing and bronze drums carry their stories across generations.",
  },
  Uyghur: {
    pop: "~ 11,774,538",
    lang: "Uyghur",
    reg: "Xinjiang",
    blurb:
      "Living along the old Silk Road, the Uyghur are known for the dutar, a two-stringed lute, and for muqam music that joins poetry, song and dance.",
  },
  Manchu: {
    pop: "~ 10,423,303",
    lang: "Mostly Mandarin (historically Manchu)",
    reg: "Liaoning, Jilin, Heilongjiang",
    blurb:
      "The Manchu were historically one of the most powerful groups in China, founding the Qing Dynasty which ruled from 1644 to 1912. Over time, they became heavily assimilated into Han culture, and the Manchu language is now rarely spoken. Most Manchu today speak Mandarin as their first language. Despite this, Manchu identity remains officially recognized and culturally significant in northeast China. Still have an active Royal line of sorts.",
  },
  Miao: {
    pop: "~ 11,067,929",
    lang: "Hmongic languages",
    reg: "Guizhou, Hunan, Yunnan",
    blurb:
      "Miao communities keep their history in embroidery, batik and silver ornament. Patterns stitched into cloth act as a record of migration and belief.",
  },
  Oroqen: {
    pop: "~ 9,168",
    lang: "Oroqen",
    reg: "Inner Mongolia, Heilongjiang",
    blurb:
      "Once hunters of the northern forests, the Oroqen are one of China’s smallest groups. Few speak their language, and songs hold much of their memory.",
  },
  Yi: {
    pop: "~ 9,830,327",
    lang: "Yi (Nuosu)",
    reg: "Sichuan, Yunnan, Guizhou",
    blurb:
      "The Yi have their own syllabic script, used for ritual texts and histories. Mountain life, festivals and song shape their culture.",
  },
  Tujia: {
    pop: "~ 9,587,732",
    lang: "Mandarin (Tujia nearly lost)",
    reg: "Hunan, Hubei, Chongqing, Guizhou",
    blurb:
      "The Tujia keep the Baishou dance (摆手舞), a communal ritual of movement retelling farming, hunting and ancestral stories. Their own language is nearly lost.",
  },
  Tibet: {
    pop: "~ 7,060,731",
    lang: "Tibetan",
    reg: "Tibet, Qinghai, Sichuan",
    blurb:
      "Across the high plateau, Tibetan culture is carried by chant, song and Buddhist ritual, and by a script with a long written tradition.",
  },
  Mongol: {
    pop: "~ 6,290,204",
    lang: "Mongolian",
    reg: "Inner Mongolia",
    blurb:
      "Grassland herders with a long epic and throat-singing tradition, the Mongols carry their history through song and the horse-head fiddle.",
  },
  Dong: {
    pop: "~ 3,495,993",
    lang: "Kam (Dong)",
    reg: "Guizhou, Hunan, Guangxi",
    blurb:
      "Known for drum towers and wind-and-rain bridges, the Dong pass history down through the Grand Song, a many-voiced choir with no written script.",
  },
  Yao: {
    pop: "~ 3,309,341",
    lang: "Mien",
    reg: "Guangxi, Hunan, Yunnan",
    blurb:
      "Scattered across the southern mountains, the Yao preserve ritual texts, embroidery and long migration songs.",
  },
  Buyi: {
    pop: "~ 3,576,752",
    lang: "Buyi (Bouyei)",
    reg: "Guizhou",
    blurb:
      "The Buyi are known for batik, stone houses and antiphonal singing. Their traditions closely echo the Zhuang, with whom they share a language family.",
  },
  Hani: {
    pop: "~ 1,733,166",
    lang: "Hani",
    reg: "Yunnan",
    blurb:
      "The Hani shaped the terraced rice fields of southern Yunnan over centuries. Songs, oral histories and seasonal rites follow the rhythm of the terraces.",
  },
  Bai: {
    pop: "~ 2,091,543",
    lang: "Bai",
    reg: "Yunnan (Dali)",
    blurb:
      "Centered on Dali, the Bai are known for white-walled houses, tie-dye and the Third Month Fair. Their language borrows heavily from Chinese.",
  },
  Dai: {
    pop: "~ 1,329,985",
    lang: "Dai (Tai Lue)",
    reg: "Yunnan (Xishuangbanna, Dehong)",
    blurb:
      "The Dai live along the rivers of southern Yunnan. Theravada Buddhist traditions, the water-splashing festival and the peacock dance are central to their culture.",
  },
  Li: {
    pop: "~ 1,602,104",
    lang: "Hlai",
    reg: "Hainan",
    blurb:
      "The Li of Hainan Island are known for ancestral weaving and tattooing, patterns that once marked clan identity.",
  },
  Wa: {
    pop: "~ 429,709",
    lang: "Wa",
    reg: "Yunnan",
    blurb:
      "The Wa hold the wooden drum sacred, beating it in rituals and festivals. Their history is carried by song, dance and oral tradition.",
  },
  Shui: {
    pop: "~ 495,928",
    lang: "Shui (Sui)",
    reg: "Guizhou",
    blurb:
      "The Shui keep a rare ritual script, Shuishu, used by priests for divination and calendars. Few can read it today.",
  },
  Derung: {
    pop: "~ 7,310",
    lang: "Derung",
    reg: "Yunnan (Gongshan)",
    blurb: "In the deep Dulong River valley, the Derung weave striped textiles that carry clan patterns.",
  },
  Hezhen: {
    pop: "~ 5,354",
    lang: "Hezhen (mostly Mandarin)",
    reg: "Heilongjiang",
    blurb:
      "Fishing people of the Songhua and Ussuri rivers, the Hezhen made clothing from fish skin. Their storytelling songs are now rarely heard.",
  },
  Gaoshan: {
    pop: "~ 4,000 (mainland)",
    lang: "Austronesian languages",
    reg: "Taiwan, Fujian",
    blurb:
      "The Gaoshan are Indigenous peoples of Taiwan who speak Austronesian languages. Headpieces, weaving and ritual song mark each community’s identity.",
  },
};

/* each tribe page gets a different arrangement of the dots, hover boxes and small info (the sound dot, glyph and long text stay put).
   b = hover boxes [left %, top vh, width %, height vh], d = dots [left %, top vh], r/p/l = region / population / language [left %, top vh] */
const LAY = [
  {
    b: [
      [60, 17, 20, 14],
      [17, 24, 15, 13],
      [64, 54, 11.5, 12.9],
    ],
    d: [
      [82.5, 22],
      [12.5, 29],
      [78, 58],
    ],
    r: [10, 50.5],
    p: [20.5, 67.5],
    l: [80, 43.9],
  },
  {
    b: [
      [8, 17, 18, 15],
      [74, 24, 16, 13],
      [10, 58, 13, 13],
    ],
    d: [
      [28, 22],
      [70, 30],
      [25, 66],
    ],
    r: [72, 44],
    p: [82, 60],
    l: [5, 40],
  },
  {
    b: [
      [66, 12, 14, 15],
      [5, 28, 17, 12],
      [72, 62, 15, 14],
    ],
    d: [
      [64, 18],
      [24, 34],
      [70, 56],
    ],
    r: [8, 56],
    p: [80, 46],
    l: [6, 66],
  },
  {
    b: [
      [5, 17, 20, 13],
      [76, 16, 15, 14],
      [70, 50, 13, 13],
    ],
    d: [
      [27, 22],
      [73, 22],
      [85, 56],
    ],
    r: [70, 66],
    p: [8, 44],
    l: [6, 56],
  },
  {
    b: [
      [72, 10, 16, 15],
      [6, 46, 14, 12],
      [20, 17, 13, 13],
    ],
    d: [
      [70, 16],
      [22, 52],
      [35, 21],
    ],
    r: [75, 40],
    p: [8, 62],
    l: [78, 52],
  },
  {
    b: [
      [10, 20, 16, 14],
      [68, 18, 13, 14],
      [72, 56, 14, 12],
    ],
    d: [
      [8, 27],
      [83, 24],
      [70, 62],
    ],
    r: [6, 46],
    p: [6, 56],
    l: [80, 44],
  },
];


/* ========================================================================
   2. HELPERS
   ======================================================================== */

const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];

const NY = (a, b) => {
  let s = "";
  for (let i = 0; i < b; i++)
    s += String.fromCodePoint(0x1b170 + Math.floor(Math.random() * (0x1b2fb - 0x1b170)));
  return s;
};

const DPR = Math.min(window.devicePixelRatio || 1, 3);

const cur = $("#cur");

let mx = innerWidth / 2,
  my = innerHeight / 2;

addEventListener("pointermove", (e) => {
  mx = e.clientX;
  my = e.clientY;
  cur.style.left = mx + "px";
  cur.style.top = my + "px";
});


/* ========================================================================
   3. CURSOR + PAGE NAVIGATION
   ======================================================================== */

/* cursor changes colour over anything interactive */
let uiHover = false;

document.addEventListener("pointerover", (e) => {
  uiHover = !!e.target.closest("button,a,.dot,[data-go],#fcard.on,.ac");
});

const onWhite = () => page === "intro";

setInterval(() => {
  const on = uiHover || (page === "gal" && hov);
  cur.classList.toggle("alt", !!on);
  cur.classList.toggle("lt", onWhite());
  cur.classList.toggle("light", !onWhite());
}, 40);

let page = "intro";

function go(id) {
  closeCard();
  if (id === "intro") $("#intro").scrollTop = 0;
  if (id === "nushu") $("#nushu").scrollTop = 0;
  $("#gal").classList.remove("under");
  if (id === "curtain") {
    curStart = performance.now();
    $("#gal").classList.add("under");
  }
  $$(".page").forEach((p) => p.classList.remove("on"));
  $("#" + id).classList.add("on");
  page = id;
  cur.className = "ny" + (id === "intro" || id === "curtain" ? "" : " light");
  uiHover = false;
  if (id === "intro" && $("#stage").classList.contains("show")) introSound(true);
  if (id === "words") startWords();
  if (id !== "detail") stopSound();
  if (id !== "intro") introSound(false); // intro video goes quiet once you leave the page
  if (id !== "index") stopIdxSound();
}

$$("[data-go]").forEach((b) => (b.onclick = () => go(b.dataset.go)));

$("#n1").onclick = () => go("words");

$$(".tg,#tg1").forEach(
  (b) =>
    (b.onclick = () => {
      const d = document.body.dataset;
      d.p = (d.p % 3) + 1;
    }),
);

cur.className = "ny";


/* ========================================================================
   4. PAGE 1 — INTRO (scroll to zoom, video, Imprint)
   ======================================================================== */

const intro = $("#intro");

intro.addEventListener("scroll", () => {
  const p = intro.scrollTop / (intro.scrollHeight - innerHeight);
  const z = Math.min(p / 0.55, 1),
    s = 1 + Math.pow(z, 2.2) * 55; // zoom through the script
  const m = $("#mark");
  m.style.transform = `scale(${s})`;
  m.style.filter = `blur(${Math.max(0, z - 0.35) * 10}px)`;
  m.style.opacity = p < 0.7 ? 1 : Math.max(0, 1 - (p - 0.7) / 0.15);
  $("#hint").style.opacity = p < 0.03 ? 0.6 : 0;
  // big IMPRINT pops up as the Nüshu comes forward, then gives way to the video
  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const inT = clamp01((p - 0.08) / 0.14),
    outT = clamp01((p - 0.5) / 0.1);
  const big = $("#imprintBig");
  big.style.opacity = inT * (1 - outT);
  big.style.transform = `scale(${0.85 + 0.15 * inT + outT * 2.5})`; // zooms forward as it leaves, like the Nüshu
  big.style.filter = `blur(${(1 - inT) * 8 + outT * 10}px)`; // blurred while arriving and leaving
  const shown = p > 0.62;
  if (shown !== $("#stage").classList.contains("show")) introSound(shown); // sound comes on with the video
  $("#stage").classList.toggle("show", shown); // video comes on a bit later, then 印痕 / Imprint / next fade in slowly
});


/* ========================================================================
   5. PHOTO / VIDEO SLOTS (used by every image block)
   ======================================================================== */

/* alternative paths to try when a file is not found: other base folders and other extensions/capitals */
function mediaCandidates(src) {
  const out = [src];
  const inGroups = src.startsWith(GROUPS);
  const tail = inGroups ? src.slice(GROUPS.length) : src;
  const dot = tail.lastIndexOf(".");
  const stem = tail.slice(0, dot),
    ext = tail.slice(dot + 1);
  const VIDEO = ["mp4", "mov", "webm", "m4v"],
    IMAGE = ["jpg", "jpeg", "png", "webp", "gif"];
  const family = VIDEO.includes(ext.toLowerCase()) ? VIDEO : IMAGE;
  const exts = [ext, ext.toUpperCase(), ...family.flatMap((e) => [e, e.toUpperCase()])];
  const bases = inGroups ? [GROUPS, "groups/", "imprint/", "imprint/groups/", ""] : [""];
  for (const b of bases) for (const e of exts) out.push(b + stem + "." + e);
  return [...new Set(out)];
}

function fillSlot(el, src, o = {}) {
  if (!src) return null;
  const ext = src.split("?")[0].split(".").pop().toLowerCase();
  let m;
  if (["mp4", "webm", "mov", "m4v"].includes(ext)) {
    m = document.createElement("video");
    m.src = src;
    m.muted = true;
    m.loop = true;
    m.playsInline = true;
    m.preload = "auto";
    if (!o.hover) {
      m.autoplay = true;
      const pr = m.play();
      if (pr && pr.catch) pr.catch(() => {}); // browsers may block autoplay until the first click
    }
  } else {
    m = document.createElement("img");
    m.src = src;
    m.alt = "";
    m.draggable = false;
  }
  if (o.natural) {
    m.style.cssText = "width:100%;height:auto;display:block;pointer-events:none";
  }
  // if the file is not found, quietly try likely alternatives (other base folder, other extension / capitals)
  const tries = mediaCandidates(src);
  let ti = 0;
  m.addEventListener("error", () => {
    ti++;
    if (ti < tries.length) {
      m.src = tries[ti];
      return;
    }
    console.warn("Media problem (wrong path, wrong name, or a format the browser can't play):", src);
    if (DEBUG_MEDIA)
      el.insertAdjacentHTML("beforeend", `<span class="mediaerr">can’t load:<br>${src}<br>(also tried ${tries.length - 1} other paths)</span>`);
  });
  const found = () => {
    if (ti > 0) console.info(`Media found at "${tries[ti]}" instead of "${src}" — update GROUPS / the file name in script.js to match.`);
  };
  m.addEventListener("loadeddata", found);
  m.addEventListener("load", found);
  el.appendChild(m);
  return m;
}

/* the intro video plays WITH sound once it has appeared. Browsers only allow sound after a click / key press on the page,
   so if it is blocked the video keeps playing muted and the sound comes on at the first click or key press */
function introSound(on) {
  const v = $("#vid video");
  const hint = $("#sndHint");
  if (!v) return;
  if (!on) {
    v.muted = true;
    v.pause(); // sound and video both stop when you leave the page
    hint.style.opacity = 0;
    return;
  }
  v.muted = false;
  v.volume = 1;
  const pr = v.play();
  const blocked = () => {
    v.muted = true; // the browser refused sound: keep playing muted and ask for a click
    hint.style.opacity = 0.7;
    const p2 = v.play();
    if (p2 && p2.catch) p2.catch(() => {});
  };
  if (pr && pr.then)
    pr.then(() => {
      hint.style.opacity = v.muted ? 0.7 : 0;
    }, blocked);
}
["pointerdown", "click", "keydown", "touchstart"].forEach((ev) =>
  addEventListener(ev, () => {
    const v = $("#vid video");
    if (page === "intro" && $("#stage").classList.contains("show") && v && v.muted) introSound(true);
  }),
);

/* small "click for sound" note under the video, only shown while the browser is blocking sound */
(function () {
  const h = document.createElement("div");
  h.id = "sndHint";
  h.textContent = "click for sound";
  h.style.cssText =
    "position:absolute;left:50%;top:calc(50% + 6.6vw + 14px);transform:translateX(-50%);font-size:9pt;color:#6d201d;opacity:0;transition:opacity .6s;pointer-events:none";
  $("#stage").appendChild(h);
})();

function setIntroVideo(src) {
  const v = $("#vid");
  v.innerHTML = "";
  v.style.background = "none";
  fillSlot(v, src);
  v.querySelector("img,video").style.cssText = "width:100%;height:100%;object-fit:cover;display:block";
}

if (MEDIA.intro) setIntroVideo(MEDIA.intro);


/* ========================================================================
   6. PAGE 2 — WORDS
   ======================================================================== */

const TXT =
  "Before memory becomes history, it lives somewhere else. In the lines of a hand, in the texture of skin, in the rhythm of a song, in the threads of a garment passed from one generation to the next. Some histories are written in words; others are carried through gestures, rituals, patterns, and the quiet repetitions of everyday life. They remain in places where language cannot always reach. The body is both witness and vessel. It carries what has been inherited, what has been altered, and what time has nearly erased. A mark may become a memory; a pattern may hold a language; a gesture may preserve a history that was never written down. These traces are neither fixed nor untouched. They shift with movement, migration, belief, and the changing conditions of those who carry them. What remains when a tradition changes? What is lost when a language falls silent? And what continues to exist beyond the limits of written history? Between remembering and forgetting, between the visible and the unseen, culture leaves its impressions—layered, fragile, and continually rewritten.";

let wordsDone = false;

function startWords() {
  if (wordsDone) return;
  wordsDone = true;
  const wp = $("#wp");
  wp.innerHTML = TXT.split(" ")
    .map((w) => `<span>${w}</span>`)
    .join(" ");
  const sp = $$("#wp span");
  sp.sort(() => Math.random() - 0.5).forEach((s, i) => setTimeout(() => s.classList.add("v"), 400 + i * 28));
}


/* ========================================================================
   7. PAGE 3 — BEADED CURTAIN (canvas stand-in for TouchDesigner)
   ======================================================================== */

const cv = $("#cv"),
  cx = cv.getContext("2d");

let strands = [],
  pmx = mx,
  pmy = my,
  cvx = 0,
  cvy = 0;

let curStart = 0,
  curRev = 0;

const DUR = 10000;

// seconds the curtain takes to turn red and open onto the gallery
const hx = (h) => {
  h = h.trim().replace("#", "");
  return [0, 2, 4].map((i) => parseInt(h.substr(i, 2), 16));
};

const mix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));

const GAP = 26,
  SP = 24;

// bead spacing down, strand spacing across
function initCurtain() {
  cv.width = innerWidth * DPR;
  cv.height = innerHeight * DPR;
  strands = [];
  const n = Math.ceil(innerWidth / SP) + 1,
    m = Math.ceil(innerHeight / GAP) + 1;
  for (let c = 0; c < n; c++) {
    const b = [];
    for (let r = 0; r < m; r++)
      b.push({ x: c * SP + SP / 2, y: r * GAP, px: c * SP + SP / 2, py: r * GAP, ch: NY(0, 1) });
    strands.push(b);
  }
}

initCurtain();

addEventListener("resize", initCurtain);

function drawCurtain() {
  if (page === "curtain") {
    cx.setTransform(1, 0, 0, 1, 0, 0);
    cx.clearRect(0, 0, cv.width, cv.height);
    cx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const e = Math.min(1, (performance.now() - curStart) / DUR);
    curRev = e;
    const cs = getComputedStyle(document.body),
      C1 = hx(cs.getPropertyValue("--c1")),
      C4 = hx(cs.getPropertyValue("--c4")),
      C2 = hx(cs.getPropertyValue("--c2"));
    const fp = Math.max(0, Math.min(1, (e - 0.4) / 0.6)),
      cu = $("#curtain");
    cu.style.background = `rgba(${C1},${1 - fp})`;
    cu.style.setProperty("--barop", 1 - fp); // stays page red, then opens onto the gallery
    const BC = C4,
      TC = C4;
    if (e >= 1) {
      go("gal");
      return requestAnimationFrame(drawCurtain);
    }
    cvx += (mx - pmx - cvx) * 0.35;
    cvy += (my - pmy - cvy) * 0.35;
    pmx = mx;
    pmy = my;
    const R = 46;
    for (let c = 0; c < strands.length; c++) {
      const s = strands[c],
        hx = c * SP + SP / 2;
      for (let i = 1; i < s.length; i++) {
        const p = s[i]; // verlet: pendulum chain
        let vx = (p.x - p.px) * 0.992,
          vy = (p.y - p.py) * 0.992;
        p.px = p.x;
        p.py = p.y;
        p.x += vx;
        p.y += vy + 0.55;
        const dx = p.x - mx,
          dy = p.y - my,
          d = Math.hypot(dx, dy); // cursor walks through the beads
        if (d < R) {
          const f = 1 - d / R;
          p.x += Math.max(-14, Math.min(14, cvx)) * f * 0.9 + (dx / (d + 1)) * f * 1.2;
        }
      }
      for (let k = 0; k < 5; k++) {
        s[0].x = hx;
        s[0].y = 0; // chain stays one bead apart
        for (let i = 1; i < s.length; i++) {
          const a = s[i - 1],
            b = s[i],
            dx = b.x - a.x,
            dy = b.y - a.y,
            d = Math.hypot(dx, dy) || 1,
            diff = (d - GAP) / d;
          if (i === 1) {
            b.x -= dx * diff;
            b.y -= dy * diff;
          } else {
            a.x += dx * diff * 0.5;
            a.y += dy * diff * 0.5;
            b.x -= dx * diff * 0.5;
            b.y -= dy * diff * 0.5;
          }
        }
      }
    }
    for (let c = 0; c < strands.length - 1; c++) {
      const A = strands[c],
        B = strands[c + 1]; // neighbouring strands knock into each other
      for (let i = 1; i < A.length; i++) {
        const gap = B[i].x - A[i].x,
          min = SP * 0.72;
        if (gap < min) {
          const o = (min - gap) * 0.5;
          A[i].x -= o;
          B[i].x += o;
        }
      }
    }
    cx.font = "18px Nyushu";
    cx.textAlign = "center";
    cx.textBaseline = "middle";
    for (const s of strands) {
      cx.strokeStyle = `rgba(${TC},${0.28 * (1 - fp)})`;
      cx.lineWidth = 0.8;
      cx.beginPath();
      cx.moveTo(s[0].x, 0);
      for (const p of s) cx.lineTo(p.x, p.y);
      cx.stroke();
      cx.fillStyle = `rgba(${BC},${0.85 * (1 - fp)})`;
      for (let i = 1; i < s.length; i++) {
        const p = s[i];
        cx.fillText(p.ch, p.x, p.y);
      }
    }
  }
  requestAnimationFrame(drawCurtain);
}

requestAnimationFrame(drawCurtain);

/* TouchDesigner hook: $('#tdframe').src='http://localhost:9980/'; show iframe, hide canvas */
function useTouchDesigner(url) {
  $("#tdframe").src = url;
  $("#tdframe").style.display = "block";
  cv.style.display = "none";
}


/* ========================================================================
   8. PAGE 4 — FLOATING GALLERY
   ======================================================================== */

const W = 2000,
  H = 1500;

let px = 0,
  py = 0,
  vx = 0,
  vy = 0,
  drag = false,
  lx = 0,
  ly = 0;

const tiles = [];

const POS = (() => {
  let s = 20261130;
  const rnd = () => {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const pts = [];
  for (let i = 0; i < TRIBES.length; i++) {
    let best = null,
      bd = -1;
    for (let k = 0; k < 40; k++) {
      const x = rnd() * W,
        y = rnd() * H;
      let md = 1e9;
      for (const p of pts) {
        const dx = Math.min(Math.abs(x - p.x), W - Math.abs(x - p.x)),
          dy = Math.min(Math.abs(y - p.y), H - Math.abs(y - p.y));
        md = Math.min(md, dx * dx + dy * dy);
      }
      if (md > bd) {
        bd = md;
        best = { x, y };
      }
    }
    pts.push({ x: best.x, y: best.y, z: 0.55 + rnd() * 0.7, w: 70 + rnd() * 80 });
  }
  return pts;
})();

function build(host) {
  const arr = [];
  TRIBES.forEach((t, i) => {
    const w = POS[i].w,
      h = w * (i % 3 ? 1.3 : 0.8);
    const el = document.createElement("div");
    el.className = "tile";
    el.style.width = w + "px";
    const box = document.createElement("i");
    box.className = "slot";
    box.style.cssText = `background:#d9c4c3;opacity:${0.55 + ((i * 7) % 5) / 12}`;
    const mm = fillSlot(box, (MEDIA.tribes[t] || {}).tile, { natural: true });
    if (mm) {
      box.style.background = "none";
      box.style.opacity = 1;
    } else {
      box.style.aspectRatio = `1/${i % 3 ? 1.3 : 0.8}`;
    }
    el.appendChild(box);
    host.appendChild(el);
    arr.push({ el, i, w, h, x: POS[i].x, y: POS[i].y, z: POS[i].z });
  });
  return arr;
}

const A = build($("#fb")),
  B = build($("#fc"));

function place(arr) {
  arr.forEach((t) => {
    const x = ((((t.x + px * t.z) % W) + W) % W) - 120,
      y = ((((t.y + py * t.z) % H) + H) % H) - 120;
    t.sx = (x * innerWidth) / 1100;
    t.sy = (y * innerHeight) / 800;
    t.el.style.transform = `translate(${t.sx}px,${t.sy}px) scale(${0.8 + t.z * 0.4})`;
  });
}

let hov = null,
  R = 130,
  focusI = -1,
  openedAt = 0;

function loopGal() {
  if (page === "gal" || page === "curtain") {
    if (!drag) {
      px += vx;
      py += vy;
      vx *= 0.95;
      vy *= 0.95;
    }
    if (focusI < 0) px += 0.15;
    place(A);
    place(B);
    hov = null;
    A.forEach((t) => {
      const s = 0.8 + t.z * 0.4;
      if (mx > t.sx && mx < t.sx + t.w * s && my > t.sy && my < t.sy + t.el.offsetHeight * s) hov = t;
    });
    R += ((hov ? 120 : 80) - R) * 0.12;
    const f = $("#fc");
    f.style.setProperty("--x", mx + "px");
    f.style.setProperty("--y", my + "px");
    f.style.setProperty("--r", R + "px");
  }
  requestAnimationFrame(loopGal);
}

loopGal();

const gal = $("#gal");

let moved = 0;

gal.addEventListener("pointerdown", (e) => {
  if (focusI >= 0) return;
  drag = true;
  lx = e.clientX;
  ly = e.clientY;
  moved = 0;
});

addEventListener("pointermove", (e) => {
  if (!drag) return;
  const dx = e.clientX - lx,
    dy = e.clientY - ly;
  px += dx;
  py += dy;
  vx = dx;
  vy = dy;
  lx = e.clientX;
  ly = e.clientY;
  moved += Math.abs(dx) + Math.abs(dy);
});

addEventListener("pointerup", () => {
  if (drag && moved < 6 && hov && page === "gal" && focusI < 0) openCard(hov);
  drag = false;
});

gal.addEventListener(
  "wheel",
  (e) => {
    if (focusI < 0) {
      px -= e.deltaX;
      py -= e.deltaY;
    }
  },
  { passive: true },
);


/* ========================================================================
   9. GALLERY — click an image to expand it, click again to enter
   ======================================================================== */

const fcard = $("#fcard");

function openCard(t) {
  focusI = t.i;
  openedAt = performance.now();
  const n = TRIBES[t.i],
    s = 0.8 + t.z * 0.4,
    st = fcard.style;
  fcard.classList.remove("on", "show");
  st.transition = "none";
  st.left = t.sx + "px";
  st.top = t.sy + "px";
  st.width = t.w * s + "px";
  st.height = t.el.offsetHeight * s + "px";
  $("#fcMedia").innerHTML = "";
  const cm = fillSlot($("#fcMedia"), (MEDIA.tribes[n] || {}).tile);
  $("#fcMedia").style.background = cm ? "none" : ""; // no backing colour, so transparent PNGs stay transparent
  $("#fcZh").textContent = ZH[n] || "";
  $("#fcName").textContent = n;
  $("#fcArea").textContent = COORD[n] || "(area code)";
  fcard.classList.add("on");
  void fcard.offsetWidth;
  st.transition = "";
  /* size the card to the photo's real aspect ratio (no cropping) */
  const src = A[t.i].el.querySelector("img,video");
  const nw = src && (src.naturalWidth || src.videoWidth),
    nh = src && (src.naturalHeight || src.videoHeight);
  const ratio = nw && nh ? nw / nh : t.w / (t.el.offsetHeight || t.w * 0.75);
  const maxW = Math.min(innerWidth * 0.26, 460),
    maxH = innerHeight * 0.6;
  let W = maxW,
    H = W / ratio;
  if (H > maxH) {
    H = maxH;
    W = H * ratio;
  }
  st.left = (innerWidth - W) / 2 + "px";
  st.top = (innerHeight - H) / 2 + "px";
  st.width = W + "px";
  st.height = H + "px";
  fcard.classList.add("show");
  [A[t.i], B[t.i]].forEach((x) => (x.el.style.opacity = 0));
}

function closeCard() {
  if (focusI < 0) return;
  [A[focusI], B[focusI]].forEach((x) => (x.el.style.opacity = ""));
  focusI = -1;
  fcard.classList.remove("on", "show");
}

fcard.onclick = () => {
  const i = focusI;
  closeCard();
  openTribe(i);
};

gal.addEventListener("click", (e) => {
  if (focusI >= 0 && performance.now() - openedAt > 400 && !e.target.closest("#fcard")) closeCard();
});


/* ========================================================================
   10. TRIBE PAGE — info, hover dots, layouts, clock
   ======================================================================== */

let fakeWave = false;
let AC,
  osc,
  gain,
  an,
  audioEl,
  srcNode,
  playing = false;

let clockT,
  curTribe = "";

function revealLow() {
  $$(".lo").forEach((e) => e.classList.toggle("on", e.getBoundingClientRect().top < innerHeight * 0.9));
}

$("#detail").addEventListener("scroll", revealLow);

function tick() {
  $("#dClock").textContent = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

let curL = LAY[0];

function applyLayout(i) {
  const L = LAY[i % LAY.length];
  curL = L;
  ["b1", "b2", "b3"].forEach((id, k) => {
    const b = L.b[k];
    $("#" + id).style.cssText = `left:${b[0]}%;top:${b[1]}vh;width:${b[2]}%;height:${b[3]}vh`;
  });
  $$(".dot").forEach((d, k) => {
    d.style.left = L.d[k][0] + "%";
    d.style.top = L.d[k][1] + "vh";
  });
  return L;
}

/* every dot sits the same distance from its photo/video box (on the side the layout puts it), whatever the box's shape.
   PV_SCALE must match the transform scale on .pv in style.css */
const PV_SCALE = 1.3;
function placeDots() {
  const gap = Math.max(14, innerWidth * 0.012);
  $$(".dot").forEach((d, k) => {
    const b = $("#" + d.dataset.b);
    if (!b || !b.offsetWidth) return;
    const dw = d.offsetWidth,
      dh = d.offsetHeight,
      cx = b.offsetLeft + b.offsetWidth / 2,
      cy = b.offsetTop + b.offsetHeight / 2,
      half = (b.offsetWidth * PV_SCALE) / 2,
      L = curL,
      left = L.d[k][0] < L.b[k][0] + L.b[k][2] / 2;
    const x = left ? cx - half - gap - dw / 2 : cx + half + gap + dw / 2;
    d.style.left = x - dw / 2 + "px";
    d.style.top = cy - dh / 2 + "px";
  });
}
addEventListener("resize", placeDots);

/* make a block exactly the shape of its photo/video: it fits inside the box (wPct % wide, hVh vh tall)
   without cropping, so portrait, landscape and square files each keep their real proportions */
function fitBlock(el, m, wPct, hVh, center) {
  if (!m) return;
  const apply = () => {
    const w = m.videoWidth || m.naturalWidth,
      h = m.videoHeight || m.naturalHeight;
    if (!w || !h) return;
    el.style.width = `min(${wPct}%, ${((hVh * w) / h).toFixed(2)}vh)`;
    el.style.height = "auto";
    el.style.aspectRatio = `${w} / ${h}`;
    m.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block"; // fills the box exactly
    if (center) {
      el.style.left = "50%";
      el.style.transform = "translateX(-50%)";
    }
    placeDots();
  };
  m.addEventListener(m.tagName === "VIDEO" ? "loadedmetadata" : "load", apply);
  if (m.tagName === "VIDEO" ? m.readyState >= 1 : m.complete && m.naturalWidth) apply();
}

function openTribe(i) {
  const L = applyLayout(i);
  const n = TRIBES[i],
    D = DATA[n] || {};
  $("#dName").textContent = n;
  $("#dArea").textContent = COORD[n] || "(area code)";
  $("#dInfo").innerHTML = `Region: ${D.reg || ""}<br>Population: ${D.pop || ""}<br>Language: ${D.lang || ""}`;
  $("#dBlurb").textContent = D.blurb || "(tribe description) " + LOREM;
  $$(".pv").forEach((p) => p.classList.remove("on"));
  const M = MEDIA.tribes[n] || {};
  curTribe = n;
  ["b1", "b2", "b3"].forEach((id, k) => {
    const e = $("#" + id);
    e.innerHTML = "";
    const m = fillSlot(e, (M.previews || [])[k], { hover: true });
    fitBlock(e, m, L.b[k][2], L.b[k][3], false);
  });
  const big = $("#i1"); // the one block lower on the page
  big.innerHTML = "";
  big.style.cssText = "left:10%;top:108vh;width:80%;height:80vh"; // reset, then shape it to the file
  fitBlock(big, fillSlot(big, M.image || (M.images || [])[0]), 80, 80, true);
  $("#detail").scrollTop = 0;
  placeDots();
  revealLow();
  tick();
  clearInterval(clockT);
  clockT = setInterval(tick, 1000);
  go("detail");
}

$$(".dot").forEach((d) => {
  const bx = () => $("#" + d.dataset.b),
    vd = () => bx().querySelector("video");
  d.onpointerenter = () => {
    bx().classList.add("on");
    const v = vd();
    if (v) {
      v.currentTime = 0;
      playWithSound(v);
    }
  };
  d.onpointerleave = () => {
    bx().classList.remove("on");
    const v = vd();
    if (v) {
      v.pause();
      v.muted = true;
    }
  };
});

/* play a video WITH its sound. If the browser refuses sound (it needs a click on the page first), play it muted instead */
function playWithSound(v) {
  v.muted = false;
  v.volume = 1;
  const pr = v.play();
  if (pr && pr.catch)
    pr.catch(() => {
      v.muted = true;
      const p2 = v.play();
      if (p2 && p2.catch) p2.catch(() => {});
    });
}

/* the large block lower on the page: its video gets sound while you hover it */
const bigBlock = $("#i1");
bigBlock.addEventListener("pointerenter", () => {
  const v = bigBlock.querySelector("video");
  if (v) playWithSound(v);
});
bigBlock.addEventListener("pointerleave", () => {
  const v = bigBlock.querySelector("video");
  if (v) v.muted = true;
});


/* ========================================================================
   11. TRIBE PAGE — SOUND (teal dot + mp3 wave)
   ======================================================================== */

const wv = $("#wave"),
  wc = wv.getContext("2d");

function synth() {
  osc = AC.createOscillator();
  gain = AC.createGain();
  osc.type = "triangle";
  osc.frequency.value = 196;
  gain.gain.value = 0.08;
  osc.connect(gain);
  gain.connect(an);
  osc.start();
}

// fallback if no mp3
function startSound() {
  AC = AC || new (window.AudioContext || window.webkitAudioContext)();
  AC.resume();
  an = AC.createAnalyser();
  an.fftSize = 1024;
  an.smoothingTimeConstant = 0.8;
  an.connect(AC.destination);
  const url = (MEDIA.tribes[curTribe] || {}).audio || MEDIA.defaultAudio;
  if (url) {
    audioEl = new Audio(url);
    audioEl.loop = true;
    audioEl.addEventListener("error", () => {
      if (playing && !osc) synth();
    });
    fakeWave = location.protocol === "file:";
    if (!fakeWave) {
      srcNode = AC.createMediaElementSource(audioEl);
      srcNode.connect(an);
    }
    audioEl.play().catch(() => {
      if (!osc) synth();
    });
  } else synth();
  playing = true;
  $("#big").classList.add("play");
  $("#sdot").classList.add("play");
  $("#detail").classList.add("focus");
  $("#detail").scrollTo({ top: $("#big").offsetTop - innerHeight / 2, behavior: "smooth" });
  $("#stopHint").style.opacity = 1;
}

function stopSound() {
  if (!playing) return;
  playing = false;
  if (audioEl) {
    audioEl.pause();
    audioEl = null;
  }
  try {
    srcNode && srcNode.disconnect();
  } catch (e) {}
  srcNode = null;
  try {
    osc && osc.stop();
  } catch (e) {}
  osc = null;
  try {
    an.disconnect();
  } catch (e) {}
  $("#big").classList.remove("play");
  $("#sdot").classList.remove("play");
  $("#detail").classList.remove("focus");
  $("#stopHint").style.opacity = 0;
}

$("#sdot").onclick = () => (playing ? stopSound() : startSound());

const fq = new Uint8Array(512),
  td = new Uint8Array(1024);

function drawWave() {
  if (page === "detail" && playing) {
    const w = innerWidth,
      h = 240;
    wv.width = w * DPR;
    wv.height = h * DPR;
    wc.setTransform(DPR, 0, 0, DPR, 0, 0);
    wc.clearRect(0, 0, w, h);
    if (fakeWave) {
      // opened from file:// -> the browser blocks real analysis, so animate a stand-in wave
      const t = performance.now() / 1000;
      for (let i = 0; i < fq.length; i++)
        fq[i] = 255 * Math.max(0, 0.5 + 0.5 * Math.sin(t * 3 + i * 0.15) * Math.sin(t * 1.3 + i * 0.05)) * Math.exp(-i / 160);
      for (let i = 0; i < td.length; i++) td[i] = 128 + 50 * Math.sin(t * 6 + i * 0.12) * Math.sin(t * 1.7 + i * 0.02);
    } else {
      an.getByteFrequencyData(fq);
      an.getByteTimeDomainData(td);
    }
    const col = getComputedStyle(document.body).getPropertyValue("--c3").trim(),
      N = Math.floor(w / 14),
      cxm = w / 2;
    wc.strokeStyle = col;
    wc.lineCap = "round";
    for (let j = 0; j < N; j++) {
      const bin = Math.floor(Math.pow(j / N, 1.5) * 300),
        a = fq[bin] / 255,
        hh = 2 + Math.pow(a, 1.3) * (h * 0.42) * (1 - (0.45 * j) / N); // each bar = a slice of the mp3's spectrum
      wc.globalAlpha = 0.35 + a * 0.65;
      wc.lineWidth = 2;
      wc.beginPath();
      for (const sd of [-1, 1]) {
        const x = cxm + sd * (j * 7 + 8);
        wc.moveTo(x, h / 2 - hh);
        wc.lineTo(x, h / 2 + hh);
      }
      wc.stroke();
    }
    wc.globalAlpha = 0.55;
    wc.lineWidth = 1;
    wc.beginPath(); // live waveform of the mp3
    for (let x = 0; x < w; x++) {
      const env = Math.exp(-Math.pow((x - cxm) / (w * 0.25), 2)),
        v = (td[Math.floor((x / w) * td.length)] - 128) / 128;
      const y = h / 2 + v * h * 0.4 * env;
      x ? wc.lineTo(x, y) : wc.moveTo(x, y);
    }
    wc.stroke();
  }
  requestAnimationFrame(drawWave);
}

drawWave();


/* ========================================================================
   12. INDEX PAGE
   ======================================================================== */

/* the sound of a tribe plays while its row is hovered */
let idxAudio = null;
function stopIdxSound() {
  if (!idxAudio) return;
  idxAudio.pause();
  idxAudio = null;
}
function playIdxSound(n) {
  stopIdxSound();
  const url = (MEDIA.tribes[n] || {}).audio || MEDIA.defaultAudio;
  if (!url) return;
  const a = new Audio(url);
  a.loop = true;
  idxAudio = a;
  const pr = a.play();
  if (pr && pr.catch) pr.catch(() => {}); // the browser may block sound until the first click on the page
}

const IDX_W = [
  4.4, 3, 5.3, 3, 4.4, 3, 5.3, 4.4, 3.6, 2.9, 4.3, 6.2, 4.3, 3, 5.3, 4.4, 3.6, 6.2, 3, 4.4, 5.3, 3.6,
];

(function () {
  const host = $("#idx");
  TRIBES.forEach((n, i) => {
    const D = DATA[n] || {},
      w = IDX_W[i % IDX_W.length],
      x = 60 + ((i * 0.618034) % 1) * (30 - w); // golden-ratio spacing: neighbouring images never share an area
    const row = document.createElement("div");
    row.className = "row";
    row.innerHTML = `<span class="x ln"></span><span class="ac">${COORD[n]}</span><span class="x tr">${n}</span><span class="x pp">${D.pop || "population"}</span><span class="x lg">${(D.lang || "language").split(" (")[0]}</span><div class="x bx slot" style="left:${x}%;width:${w}%"></div>`;
    host.appendChild(row);
    const bxEl = row.querySelector(".bx");
    fitBlock(bxEl, fillSlot(bxEl, (MEDIA.tribes[n] || {}).tile), w, 6, false);
    const ac = row.querySelector(".ac");
    ac.onclick = () => {
      stopIdxSound();
      openTribe(i);
    };
    ac.addEventListener("pointerenter", () => playIdxSound(n));
    ac.addEventListener("pointerleave", stopIdxSound);
  });
})();

/* ========================================================================
   13. NÜSHU ESSAY — glue the last two words of every paragraph together,
   so no paragraph ever ends with a single word on its own line
   ======================================================================== */
$$("#nsText p:not(.verse)").forEach((p) => {
  const w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
  let last = null;
  while (w.nextNode()) last = w.currentNode;
  if (last) last.nodeValue = last.nodeValue.replace(/\s+(\S+\s*)$/, "\u00a0$1");
});


/* ========================================================================
   14. WEBSITE ICON — the same Nüshu glyph as the cursor / next buttons, drawn with the Nyushu font
   ======================================================================== */
(function () {
  const draw = () => {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const x = c.getContext("2d");
    x.font = "108px Nyushu";
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.fillStyle = "#6d201d";
    x.fillText("\u{1B1A0}", 64, 68);
    let l = document.querySelector("link[rel~='icon']");
    if (!l) {
      l = document.createElement("link");
      l.rel = "icon";
      document.head.appendChild(l);
    }
    l.type = "image/png";
    l.href = c.toDataURL("image/png");
  };
  if (document.fonts && document.fonts.load) document.fonts.load("108px Nyushu", "\u{1B1A0}").then(draw, draw);
  else draw();
})();