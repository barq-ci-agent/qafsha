/* قفشة — محرك الهوكات والهاشتاجات
   كل الشغل بيحصل في المتصفح، مفيش سيرفر ولا مفاتيح. */
(function () {
  "use strict";

  /* ================= أدوات ================= */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var AR = "٠١٢٣٤٥٦٧٨٩";
  var ar = function (n) { return String(n).replace(/\d/g, function (d) { return AR[+d]; }); };
  var rnd = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  var shuffle = function (a) {
    var b = a.slice();
    for (var i = b.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = b[i]; b[i] = b[j]; b[j] = t; }
    return b;
  };
  var esc = function (s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  };
  var norm = function (s) {
    return String(s)
      .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g, "")
      .replace(/[إأآا]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
      .replace(/ؤ/g, "و").replace(/ئ/g, "ي").replace(/ـ/g, "")
      .replace(/\s+/g, " ").trim();
  };
  var has = function (t, w) { return t.indexOf(norm(w)) !== -1; };

  /* ================= القاموس ================= */
  var PRODUCTS = {
    couples: ["كابلز", "ماتشينج", "طقم كابلز", "ماتشنج"],
    gifts: ["هدية", "دلاية", "سلسلة", "ميدالية", "إسورة", "اسورة", "خاتم", "برفان", "عطر", "بوكس", "بوكيه", "ورد", "كوب", "ماج", "شوكولاتة", "محفظة", "سبحة", "مرآة", "بالونة", "صندوق", "مفتاح", "استيكر", "ألبوم"],
    clothing: ["هودي", "تيشيرت", "تيشرت", "قميص", "بنطلون", "جاكيت", "طقم", "سويت شيرت", "كاب", "كوتشي", "فستان", "بلوزة", "بدلة", "شورت", "ملابس", "لبس", "أوفرسايز"],
    tech: ["موبايل", "لابتوب", "سماعة", "إيربودز", "ساعة", "شاحن", "كيبورد", "ماوس", "سبيكر"],
    beauty: ["مكياج", "كريم", "سيروم", "شامبو", "سكين كير"],
    home: ["ديكور", "لمبة", "سجادة", "مراية", "كرسي", "مكتب", "كنتينر"],
    kids: ["لعبة", "بيبي", "أطفال"]
  };
  var ORDER = ["couples", "gifts", "clothing", "tech", "beauty", "home", "kids"];

  var AUD = [
    { k: ["حبيبتي", "حبيبتك", "لحبيبتك", "حبيبتى"], nom: "حبيبتك" },
    { k: ["حبيبي", "لحبيبي", "خطيبي"], nom: "حبيبك" },
    { k: ["مراتي", "لمراتك", "زوجتي"], nom: "مراتك" },
    { k: ["جوزي", "لجوزك", "زوجي"], nom: "جوزك" },
    { k: ["خطيبتي", "لخطيبتك"], nom: "خطيبتك" },
    { k: ["صحابي", "أصحابي", "لصحابك", "صحابك"], nom: "صحابك" },
    { k: ["ماما", "أمي", "امي"], nom: "مامتك" },
    { k: ["بابا", "أبويا", "ابويا"], nom: "باباك" },
    { k: ["أختي", "اختي"], nom: "أختك" },
    { k: ["أخويا", "اخويا"], nom: "أخوك" },
    { k: ["ولادي", "ابني", "ابني"], nom: "ابنك" },
    { k: ["بنتي"], nom: "بنتك" },
    { k: ["أطفال", "اطفال", "طفل"], nom: "طفلك" },
    { k: ["رجالي", "للرجالة"], nom: "الرجالة" },
    { k: ["حريمي", "بنات", "للبنات"], nom: "البنات" }
  ];

  var COLORS = ["أسود", "اسود", "أبيض", "ابيض", "أحمر", "احمر", "بيج", "وردي", "بني", "كحلي", "ذهبي", "فضي", "رمادي", "أخضر", "اخضر", "أزرق", "ازرق", "سيمون", "موف"];
  var OCC = [
    { k: ["عيد ميلاد", "عيد الميلاد", "ميلاد"], d: "عيد الميلاد" },
    { k: ["عيد الحب", "فالنتين"], d: "عيد الحب" },
    { k: ["فرح", "جواز", "زواج"], d: "الفرح" },
    { k: ["خطوبة", "خطوبه"], d: "الخطوبة" },
    { k: ["تخرج"], d: "التخرج" },
    { k: ["رمضان"], d: "رمضان" },
    { k: ["العيد", "عيد الفطر", "عيد الاضحى"], d: "العيد" },
    { k: ["انيفرسري", "أنيفرسري"], d: "الأنيفرسري" },
    { k: ["عيد الأم", "عيد الام"], d: "عيد الأم" },
    { k: ["مولود", "بيبي شور"], d: "مولود جديد" }
  ];

  var TEMPLATES = [
    /* ---- رخمة ---- */
    { t: "لو {thing} مش عاجبتها… يبقى المشكلة مش فيك 😅", tone: "funny", aud: 1 },
    { t: "{thing} دي هتخلي {audNom} تسألك: إنت جبتها منين؟ 🤨", tone: "funny", aud: 1 },
    { t: "أنا مش بعمل إعلان… أنا بعمل مصلحة ليك 🤝", tone: "funny" },
    { t: "اللي بيقول {thing} مالهاش لازمة… ما جربهاش أصلًا 🙃", tone: "funny" },
    { t: "٩ من ١٠ بيختاروا {thing2} ويفضلوا زعلانين… متبقاش رقم ١٠ 😬", tone: "funny" },
    { t: "متبعتش {thing} قبل ما تشوف الفيديو للآخر 👀", tone: "funny" },
    { t: "الناس بتشتري {thing} وبتنسى أهم حاجة… إحنا مش بنساها 😌", tone: "funny" },
    { t: "واحد سألني: إيه أحلى {thing2}؟ قولتله اتفرج وانت هتعرف 👇", tone: "funny" },
    { t: "{audNom} قالت «متجيبليش حاجة»… وانت عارف إن ده مش كلام جد 🤭", tone: "funny", aud: 1 },
    { t: "خدت قرار السنة: هبقى الشخص اللي بيجيب {thing} الحلوة 😎", tone: "funny" },
    { t: "لو {thing} دي مش هتكسف حد… أنا مش عارف إيه اللي هيكسف 🤷", tone: "funny" },
    { t: "الفرق بين {thing} عادية و{thing} بتاعتنا… تلات ثواني في الفيديو 👀", tone: "funny" },
    { t: "بعتت {thing} لـ{audNom}… والرد كان صوت سكر زيادة 🍬", tone: "funny", aud: 1 },
    { t: "اللي بيشتري {thing} مستعجل… ده اللي بيلحق 😅", tone: "funny" },

    /* ---- رومانسي ---- */
    { t: "جبت {audNom} {thing}… وأول ما شافتها سكتت 😍", tone: "love", aud: 1 },
    { t: "مش كل {thing} بتقول بحبك… بس دي بتقولها من غير كلام ❤️", tone: "love" },
    { t: "{audNom} مش عايزة كلام كتير… عايزة حاجة تفتكرك بيها 🤍", tone: "love", aud: 1 },
    { t: "أحلى هدية مش أغلى حاجة… أحلى هدية اللي بتفكرها بيك ✨", tone: "love" },
    { t: "{thing} صغيرة… بس اللي جواها كبير أوي 🤍", tone: "love" },
    { t: "لو بتحب حد بجد… هتعرف توصّله من غير كلام كتير 💌", tone: "love" },
    { t: "{thing} دي مش هدية… دي رسالة مكتوبة بإيدك 💫", tone: "love" },
    { t: "لحظة ما بتديهاش {thing}… بتفضل في دماغها سنين 🤍", tone: "love" },

    /* ---- فخم ---- */
    { t: "الفخامة مش في السعر… الفخامة في التفصيلة ✨", tone: "lux" },
    { t: "{thing} شكلها بسيط… لحد ما تشوف التفاصيل 🤌", tone: "lux" },
    { t: "التفصيلة اللي بتفرق… باينة من أول نظرة 👌", tone: "lux" },
    { t: "{thing} بتفصيل على مزاجك… ومفيش منها اتنين زي بعض 💎", tone: "lux" },
    { t: "في حاجات بتتكلم من غير صوت… {thing} واحدة منهم 🖤", tone: "lux" },

    /* ---- فان ---- */
    { t: "لو بتدور على {thing2} بجد… وصلت للمكان الصح 🔥", tone: "fan" },
    { t: "{thing}… شوف بنفسك وأنا مش هقولك تاني 👇", tone: "fan" },
    { t: "الفيديو ده هيوفر عليك ساعة بحث ⏱️", tone: "fan" },
    { t: "أول مرة أشوف {thing} بالشكل ده 🔥", tone: "fan" },
    { t: "احفظ الفيديو… هتحتاجه قريب 📌", tone: "fan" },

    /* ---- هدايا ---- */
    { t: "كل سنة بتدور على هدية ومش لاقي؟ خلصت المشكلة 🎁", tone: "fan", cat: "gifts" },
    { t: "هدية مش هتتكرر… {thing} بتفصيل على مزاجك 🎁", tone: "lux", cat: "gifts" },
    { t: "{thing} دي بتوصل رسالة أحلى من أي كلام 📩", tone: "love", cat: "gifts" },
    { t: "الهدية اللي بتفضل في الدماغ… مش اللي بتتكلف أكتر 🎁", tone: "funny", cat: "gifts" },
    { t: "بتدور على حاجة تقول «افتكرتك»؟ خلصت الحيرة 🎁", tone: "love", cat: "gifts" },

    /* ---- ملابس ---- */
    { t: "{thing} دي هتقلب الأوتفيت بتاعك ١٨٠ درجة 🔥", tone: "fan", cat: "clothing" },
    { t: "مش كل {thing} بتليق… دي بتليق على الكل 😎", tone: "funny", cat: "clothing" },
    { t: "لبسها مرة… وبعدين هتقولي فين أشتري تاني 👕", tone: "funny", cat: "clothing" },
    { t: "{thing} مريحة، شكلها حلو، وبتتلبس كل يوم 🖤", tone: "lux", cat: "clothing" },
    { t: "الشكل اللي بيفرق في صورة واحدة… {thing} 👌", tone: "lux", cat: "clothing" },

    /* ---- كابلز ---- */
    { t: "{thing} ليك وللي معاك… نفس التفصيلة، نفس الحكاية 💞", tone: "love", cat: "couples" },
    { t: "ماتشينج مش لازم يبقى واضح… {thing} بتقولها بهدوء 💫", tone: "lux", cat: "couples" },
    { t: "لما تلبسوا نفس الحاجة… الدنيا بتبقى أحلى شوية 💞", tone: "love", cat: "couples" },

    /* ---- مواقف ---- */
    { t: "{occ} قرب… و{thing} دي أحلى من كلام كتير 🎂", tone: "love", occ: 1 },
    { t: "مش عارف تجيب إيه في {occ}؟ خلصت الحيرة 🎁", tone: "fan", occ: 1 },
    { t: "{occ} من غير {thing}؟ ناقصة حاجة ✨", tone: "lux", occ: 1 },
    { t: "{thing} بلون {color}… وده اللي بيخليها تلفت النظر 👀", tone: "lux", color: 1 }
  ];

  var TAGS = {
    reach: { tiktok: ["fyp", "foryou", "foryoupage"], facebook: ["viral", "explore"], both: ["fyp", "explore"] },
    eg: ["مصر", "مصريين", "تيك_توك_مصر", "اكسبلور_مصر", "فيسبوك_مصر", "تريند_مصر"],
    gifts: ["هدايا", "هدايا_مصر", "هدية_عيد_ميلاد", "هدايا_مخصصة", "دلاية_اسم", "هدايا_رجال", "هدايا_بنات", "تفصيل_اسم"],
    clothing: ["ملابس", "ملابس_رجالي", "ملابس_بنات", "هودي", "اوتفيت", "ستايل", "ملابس_مصر", "ستريت_وير"],
    couples: ["كابلز", "ماتشينج", "طقم_كابلز", "هدايا_كابلز", "matching_outfits"],
    tech: ["تكنولوجيا", "موبايلات", "مراجعات", "جديد_التكنولوجيا"],
    beauty: ["مكياج", "سكين_كير", "بيوتي", "روتين_بشرة"],
    home: ["ديكور", "افكار_ديكور", "تنظيم_البيت"],
    kids: ["اطفال", "العاب_اطفال", "هدايا_اطفال"],
    general: ["افكار_هدايا", "تسوق_اونلاين", "هدايا_مميزة"]
  };
  var OCC_TAGS = { "عيد الميلاد": "عيد_ميلاد", "عيد الحب": "عيد_الحب", "الفرح": "فرح", "الخطوبة": "خطوبة", "التخرج": "تخرج", "رمضان": "رمضان", "العيد": "العيد", "الأنيفرسري": "انيفرسري", "عيد الأم": "عيد_الأم", "مولود جديد": "مولود_جديد" };

  var OPENERS = [
    "شوف {thing} دي كده 👀",
    "{thing} — التفصيلة اللي بتفرق ✨",
    "وصلت {thing} اللي الكل بيسأل عليها 🔥",
    "{thing} جديدة… ومش هتلاقيها غير هنا 🖤",
    "خد لفة على {thing} دي 👇"
  ];
  var LINE2 = [
    "لو بتدور على حاجة تفرق، دي هي 👌",
    "الشكل حلو… والتفاصيل أحلى 🤍",
    "حاجة صغيرة بتعمل فرق كبير ✨",
    "بسيطة، نضيفة، وبتلفت النظر 🖤"
  ];
  var CTA = [
    "لو عايزها، ابعتلنا رسالة على الصفحة 📩",
    "اكتبلنا «عايزها» في الرسايل وهنبعتلك التفاصيل 📩",
    "التفاصيل في الرسايل… مستنيينك 📩"
  ];
  var FB_OPEN = [
    "لو لسه بتدور على {thing}… خد لفة على الفيديو 👇",
    "{thing} بشكل جديد… شوف وقوللي رأيك 👇",
    "حاجة كده تفرح بيها حد… {thing} 👇"
  ];
  var FB_Q = [
    "إنت هتجيبها لمين؟ اكتبلنا في كومنت 👇",
    "تختارها لمين؟ اكتبلنا في كومنت 👇",
    "إيه رأيك في التفاصيل؟ كومنت 👇"
  ];

  /* ================= التحليل ================= */
  function analyse(raw, catPref) {
    var n = norm(raw);
    var cat = catPref && catPref !== "auto" ? catPref : null;

    if (!cat) {
      for (var i = 0; i < ORDER.length; i++) {
        var k = ORDER[i], words = PRODUCTS[k];
        for (var j = 0; j < words.length; j++) {
          if (has(n, words[j])) { cat = k; break; }
        }
        if (cat) break;
      }
    }
    if (!cat) cat = "general";

    /* المنتج */
    var prod = null, pool = PRODUCTS[cat] || [];
    for (var p = 0; p < pool.length; p++) {
      if (has(n, pool[p])) { prod = pool[p]; break; }
    }
    if (!prod) {
      for (var q = 0; q < ORDER.length && !prod; q++) {
        var pw = PRODUCTS[ORDER[q]];
        for (var w = 0; w < pw.length; w++) { if (has(n, pw[w])) { prod = pw[w]; break; } }
      }
    }
    var bare = prod ? prod.replace(/^ال/, "") : null;
    var thing = bare ? "ال" + bare : "الحاجة دي";

    /* بديل */
    var alt = null;
    var others = (PRODUCTS[cat] || []).filter(function (x) { return x !== prod; });
    if (others.length) alt = "ال" + others[0].replace(/^ال/, "");
    if (!alt) alt = "الحاجة التانية";

    /* الجمهور */
    var aud = null;
    for (var a = 0; a < AUD.length; a++) {
      for (var b = 0; b < AUD[a].k.length; b++) {
        if (has(n, AUD[a].k[b])) { aud = AUD[a].nom; break; }
      }
      if (aud) break;
    }

    /* لون */
    var color = null;
    for (var c = 0; c < COLORS.length; c++) { if (has(n, COLORS[c])) { color = COLORS[c]; break; } }

    /* مناسبة */
    var occ = null;
    for (var o = 0; o < OCC.length; o++) {
      for (var oo = 0; oo < OCC[o].k.length; oo++) { if (has(n, OCC[o].k[oo])) { occ = OCC[o].d; break; } }
      if (occ) break;
    }

    var custom = has(n, "تفصيل") || has(n, "مخصص") || has(n, "اسم") || has(n, "نقش") || has(n, "كتابه");

    return {
      raw: raw, cat: cat, thing: thing, thing2: alt, bare: bare || "حاجة",
      aud: aud, color: color, occ: occ, custom: custom
    };
  }

  function fill(tpl, ctx) {
    return tpl
      .replace(/\{thing\}/g, ctx.thing)
      .replace(/\{thing2\}/g, ctx.thing2)
      .replace(/\{audNom\}/g, ctx.aud || "حبايبك")
      .replace(/\{color\}/g, ctx.color || "بيج")
      .replace(/\{occ\}/g, ctx.occ || "المناسبة");
  }

  function usable(tpl, ctx) {
    if (tpl.aud && !ctx.aud) return false;
    if (tpl.occ && !ctx.occ) return false;
    if (tpl.color && !ctx.color) return false;
    return true;
  }

  function makeHooks(ctx, tone) {
    var pool = TEMPLATES.filter(function (t) { return usable(t, ctx); });
    var catPool = pool.filter(function (t) { return t.cat && t.cat === ctx.cat; });
    var rest = pool.filter(function (t) { return !t.cat; });

    if (tone !== "mix") {
      var toned = pool.filter(function (t) { return t.tone === tone; });
      var tonedCat = toned.filter(function (t) { return t.cat && t.cat === ctx.cat; });
      var out = [];
      shuffle(tonedCat).slice(0, 2).forEach(function (t) { out.push(t); });
      shuffle(toned).forEach(function (t) { if (out.length < 5 && out.indexOf(t) === -1) out.push(t); });
      shuffle(pool).forEach(function (t) { if (out.length < 5 && out.indexOf(t) === -1) out.push(t); });
      return out.slice(0, 5).map(function (t) { return fill(t.t, ctx); });
    }

    var chosen = [];
    var take = function (arr, k) {
      shuffle(arr).forEach(function (t) { if (chosen.length < k && chosen.indexOf(t) === -1) chosen.push(t); });
    };
    /* توزيع: ٢ رخمة، ١ رومانسي، ١ فخم، ١ فان + حاجة من التخصص */
    take(catPool, 1);
    take(pool.filter(function (t) { return t.tone === "funny"; }), 2);
    take(pool.filter(function (t) { return t.tone === "love"; }), 3);
    take(pool.filter(function (t) { return t.tone === "lux"; }), 4);
    take(pool.filter(function (t) { return t.tone === "fan"; }), 5);
    take(rest, 5);
    take(pool, 5);

    return chosen.slice(0, 5).map(function (t) { return fill(t.t, ctx); });
  }

  function makeTags(ctx, plat) {
    var reachPool = TAGS.reach[plat] || TAGS.reach.both;
    var reach = [rnd(reachPool)];
    var eg = shuffle(TAGS.eg).slice(0, 1);
    var nichePool = (TAGS[ctx.cat] || TAGS.general).slice();
    if (ctx.occ && OCC_TAGS[ctx.occ]) nichePool.unshift(OCC_TAGS[ctx.occ]);
    if (ctx.cat === "gifts" && ctx.custom) nichePool.unshift("تفصيل_اسم");

    var niche = [];
    shuffle(nichePool).forEach(function (t) { if (niche.length < 3) niche.push(t); });
    shuffle(TAGS.eg).forEach(function (t) { if (niche.length < 3 && niche.indexOf(t) === -1) niche.push(t); });

    var all = [], seen = {};
    var push = function (tag, tier) {
      if (!tag || seen[tag]) return;
      seen[tag] = 1;
      all.push({ tag: "#" + tag, tier: tier });
    };
    reach.forEach(function (t) { push(t, "reach"); });
    eg.forEach(function (t) { push(t, "eg"); });
    niche.forEach(function (t) { push(t, "niche"); });
    shuffle(TAGS.eg).forEach(function (t) { if (all.length < 5) push(t, "eg"); });
    return all.slice(0, 5);
  }

  function makeCaptions(ctx, tags, plat) {
    var tagLine = tags.map(function (t) { return t.tag; }).join(" ");
    var l1 = fill(rnd(OPENERS), ctx);
    var l2 = ctx.custom ? "التفصيل على مزاجك، والاسم بيتكتب زي ما تحب 🤍" : rnd(LINE2);
    var cta = rnd(CTA);
    var tiktok = l1 + "\n" + l2 + "\n" + cta + "\n" + tagLine;

    var f1 = fill(rnd(FB_OPEN), ctx);
    var f2 = ctx.occ ? "خليها في " + ctx.occ + "، وهتفرق أكتر 🎁" : (ctx.aud ? "حاجة بسيطة بتفضل في الدماغ 🤍" : "شوف التفاصيل في الفيديو 👇");
    var fbTags = tags.slice(0, 3).map(function (t) { return t.tag; }).join(" ");
    var facebook = f1 + "\n" + f2 + "\n" + rnd(FB_Q) + "\n" + fbTags;

    return { tiktok: tiktok, facebook: facebook };
  }

  /* ================= الحالة ================= */
  var state = { cat: "auto", tone: "mix", plat: "tiktok", last: null };

  var EXAMPLES = [
    { k: "هدايا", v: "دلاية فضة مكتوب عليها اسم، هدية عيد ميلاد لحبيبتي، شكلها ناعم وفيها لون ذهبي", cat: "gifts" },
    { k: "ملابس", v: "هودي أوفرسايز أسود بتصميم على الصدر، مريح وبيتلبس كل يوم، مناسب للشباب", cat: "clothing" },
    { k: "كابلز", v: "طقم كابلز تيشيرتات نفس التصميم ليك ولحبيبتك، لون بيج، هدية عيد الحب", cat: "couples" },
    { k: "هدايا", v: "بوكس هدايا فيه برفان وميدالية مخصصة بالاسم، تفصيل على مزاجك", cat: "gifts" },
    { k: "ملابس", v: "تيشيرت قطن أبيض بتصميم بسيط، مناسب للبنات، شكله حلو في الصور", cat: "clothing" }
  ];

  /* ================= الواجهة ================= */
  var descEl = $("#desc"), countEl = $("#count"), resultsEl = $("#results");

  function toast(msg) {
    var el = $("#toast");
    el.textContent = msg;
    el.classList.add("is-on");
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove("is-on"); }, 1900);
  }

  function copy(text, msg) {
    var done = function () { toast(msg || "اتنسخ ✅"); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(text, done); });
    } else { fallback(text, done); }
  }
  function fallback(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta); done();
  }

  function updateCount() {
    var n = descEl.value.length;
    countEl.textContent = ar(n) + " / " + ar(400);
  }

  descEl.addEventListener("input", updateCount);
  updateCount();

  /* شرائح */
  function wireChips(sel, key) {
    $$(sel + " .chip").forEach(function (b) {
      b.addEventListener("click", function () {
        $$(sel + " .chip").forEach(function (x) { x.classList.remove("is-on"); });
        b.classList.add("is-on");
        state[key] = b.dataset.v;
      });
    });
  }
  wireChips("#catChips", "cat");
  wireChips("#toneChips", "tone");
  wireChips("#platChips", "plat");

  /* توليد */
  function generate() {
    var raw = descEl.value.trim();
    if (raw.length < 4) { toast("اكتب وصف بسيط الأول ✍️"); descEl.focus(); return; }

    var ctx = analyse(raw, state.cat);
    var hooks = makeHooks(ctx, state.tone);
    var tags = makeTags(ctx, state.plat);
    var caps = makeCaptions(ctx, tags, state.plat);

    state.last = { ctx: ctx, hooks: hooks, tags: tags, caps: caps, input: raw, ts: Date.now() };
    render(state.last);
    save(state.last);
    resultsEl.hidden = false;
    resultsEl.style.animation = "none";
    void resultsEl.offsetWidth;
    resultsEl.style.animation = "";
    if (window.innerWidth < 760) {
      setTimeout(function () { resultsEl.scrollIntoView({ behavior: "smooth", block: "start" }); }, 60);
    }
  }

  function render(d) {
    /* هوكات */
    var ol = $("#hookList");
    ol.innerHTML = d.hooks.map(function (h, i) {
      return '<li class="hook" style="animation:rise .35s ease both;animation-delay:' + (i * 55) + 'ms">' +
        '<span class="hnum">' + ar(i + 1) + '</span>' +
        '<span class="htext">' + esc(h) + '</span>' +
        '<button class="hcopy" data-copy-hook="' + i + '" aria-label="انسخ الهوك">' +
        '<svg viewBox="0 0 24 24"><path d="M9 2h9a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-2v-2h2V4H9v2H7V4a2 2 0 0 1 2-2Zm-3 6h9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2Zm0 2v10h9V10H6Z"/></svg>' +
        '</button></li>';
    }).join("");

    /* هاشتاجات */
    var tl = $("#tagList");
    var label = { reach: "ريتش", eg: "مصر", niche: "تخصص" };
    tl.innerHTML = d.tags.map(function (t) {
      return '<button class="tag" data-tier="' + t.tier + '" data-copy-tag="' + esc(t.tag) + '"><b>' + esc(t.tag) + '</b><small>' + label[t.tier] + '</small></button>';
    }).join("");

    /* وصف */
    var cl = $("#capList");
    cl.innerHTML =
      '<div class="cap"><div class="caphead"><span><i class="pill-ico tt">♪</i> تيك توك</span>' +
      '<button class="mini" data-copy-cap="tiktok">انسخ</button></div>' +
      '<p class="captext">' + esc(d.caps.tiktok) + '</p></div>' +
      '<div class="cap"><div class="caphead"><span><i class="pill-ico fb">f</i> فيسبوك</span>' +
      '<button class="mini" data-copy-cap="facebook">انسخ</button></div>' +
      '<p class="captext">' + esc(d.caps.facebook) + '</p></div>';
  }

  /* نسخ */
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-copy-hook],[data-copy-tag],[data-copy-cap],[data-copy],#go,#again,#copyAll,#clearSaved");
    if (!t) return;

    if (t.id === "go" || t.id === "again") { generate(); return; }

    if (t.dataset.copyHook !== undefined && state.last) {
      copy(state.last.hooks[+t.dataset.copyHook], "الهوك اتنسخ ✅"); return;
    }
    if (t.dataset.copyTag !== undefined) { copy(t.dataset.copyTag, "الهاشتاج اتنسخ ✅"); return; }
    if (t.dataset.copyCap && state.last) {
      copy(state.last.caps[t.dataset.copyCap], "الوصف اتنسخ ✅"); return;
    }
    if (t.dataset.copy === "hooks" && state.last) {
      copy(state.last.hooks.map(function (h, i) { return ar(i + 1) + ". " + h; }).join("\n"), "الخمسة اتنسخوا ✅"); return;
    }
    if (t.dataset.copy === "tags" && state.last) {
      copy(state.last.tags.map(function (x) { return x.tag; }).join(" "), "الهاشتاجات اتنسخوا ✅"); return;
    }
    if (t.dataset.copy === "caps" && state.last) {
      copy("تيك توك:\n" + state.last.caps.tiktok + "\n\nفيسبوك:\n" + state.last.caps.facebook, "الوصفين اتنسخوا ✅"); return;
    }
    if (t.id === "copyAll" && state.last) {
      var d = state.last;
      var block =
        "الهوكات:\n" + d.hooks.map(function (h, i) { return ar(i + 1) + ". " + h; }).join("\n") +
        "\n\nالهاشتاجات:\n" + d.tags.map(function (x) { return x.tag; }).join(" ") +
        "\n\nتيك توك:\n" + d.caps.tiktok +
        "\n\nفيسبوك:\n" + d.caps.facebook;
      copy(block, "كله اتنسخ ✅"); return;
    }
    if (t.id === "clearSaved") {
      localStorage.removeItem("qafsha.v1");
      renderSaved();
      toast("المحفوظات اتمسحت");
      return;
    }
  });

  /* تنقل */
  $$(".dockbtn").forEach(function (b) {
    b.addEventListener("click", function () {
      $$(".dockbtn").forEach(function (x) { x.classList.remove("is-on"); });
      b.classList.add("is-on");
      $$(".view").forEach(function (v) { v.classList.remove("is-on"); });
      $("#view-" + b.dataset.view).classList.add("is-on");
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (b.dataset.view === "saved") renderSaved();
    });
  });

  /* أمثلة */
  function renderExamples() {
    $("#exList").innerHTML = EXAMPLES.map(function (ex, i) {
      return '<button class="ex" data-ex="' + i + '"><span class="exk">' + esc(ex.k) + '</span>' +
        '<span class="exv">' + esc(ex.v) + '</span></button>';
    }).join("");
  }
  renderExamples();

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-ex]");
    if (!b) return;
    var ex = EXAMPLES[+b.dataset.ex];
    descEl.value = ex.v;
    updateCount();
    state.cat = ex.cat;
    $$("#catChips .chip").forEach(function (c) { c.classList.toggle("is-on", c.dataset.v === ex.cat); });
    $$(".dockbtn").forEach(function (x) { x.classList.toggle("is-on", x.dataset.view === "gen"); });
    $$(".view").forEach(function (v) { v.classList.remove("is-on"); });
    $("#view-gen").classList.add("is-on");
    generate();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* محفوظات */
  function load() {
    try { return JSON.parse(localStorage.getItem("qafsha.v1") || "[]"); } catch (e) { return []; }
  }
  function save(d) {
    try {
      var arr = load();
      arr.unshift({ input: d.input, hooks: d.hooks, tags: d.tags, caps: d.caps, ts: d.ts });
      localStorage.setItem("qafsha.v1", JSON.stringify(arr.slice(0, 20)));
    } catch (e) {}
  }
  function renderSaved() {
    var arr = load();
    var box = $("#savedList");
    if (!arr.length) {
      box.innerHTML = '<p class="psub">لسه مفيش حاجة محفوظة. اعمل أول قفشة وهيظهر هنا.</p>';
      return;
    }
    box.innerHTML = arr.map(function (d, i) {
      var when = new Date(d.ts);
      var stamp = ar(when.getDate()) + "/" + ar(when.getMonth() + 1) + " · " + ar(when.getHours()) + ":" + ar(("0" + when.getMinutes()).slice(-2));
      return '<button class="ex" data-saved="' + i + '"><span class="exv">' + esc(d.input) + '</span>' +
        '<span class="exm">' + stamp + ' — ' + ar(d.hooks.length) + ' هوكات</span></button>';
    }).join("");
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-saved]");
    if (!b) return;
    var arr = load();
    var d = arr[+b.dataset.saved];
    if (!d) return;
    descEl.value = d.input;
    updateCount();
    state.last = { input: d.input, hooks: d.hooks, tags: d.tags, caps: d.caps };
    render(state.last);
    resultsEl.hidden = false;
    $$(".dockbtn").forEach(function (x) { x.classList.toggle("is-on", x.dataset.view === "gen"); });
    $$(".view").forEach(function (v) { v.classList.remove("is-on"); });
    $("#view-gen").classList.add("is-on");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* اختصار */
  descEl.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); generate(); }
  });

  renderSaved();
})();
