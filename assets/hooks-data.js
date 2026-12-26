/* مكتبة الهوكات — داتا بس. عدّل الملف ده لوحده لتغيير النبرة أو المكتبة كلها.
   الحقول: t = نص الهوك، pat = النمط، cat = gifts|clothing|couples|any، need = price|occ|aud، tone = funny|love|lux|fan|plain
   الأنماط مبنية على فيديوهات مصرية حقيقية اتقرت مشاهداتها (٢٥–٢٦ ديسمبر ٢٠٢٦). */
window.QAFSHA_HOOKS = [

  /* ===== السعر أول كلمة ===== */
  { t: "{price} جنيه… ودي حاجة تفرح حد بجد 🔥", pat: "price", need: "price", tone: "plain" },
  { t: "{price} جنيه بس… مش هتصدق إن دي كل الحكاية 😳", pat: "price", need: "price", tone: "funny" },
  { t: "{price} جنيه… وانت بتدور على أغلى من كده ليه؟", pat: "price", need: "price", tone: "funny" },
  { t: "السعر {price}… والفرحة اللي هتعملها مش بالسعر ده 😌", pat: "price", need: "price", tone: "love" },
  { t: "{price} جنيه… ولو سألتني أنا كنت هدفع أكتر 💸", pat: "price", need: "price", tone: "plain" },
  { t: "{price} جنيه للقطعة… وبعدين قوللي مين أرخص 🔥", pat: "price", need: "price", tone: "fan" },
  { t: "{price} جنيه… وده مش عرض، ده السعر العادي 😎", pat: "price", need: "price", tone: "plain" },
  { t: "خدت {thing} بـ{price} جنيه… وأنا لسه مش مصدق 🤨", pat: "price", need: "price", tone: "funny" },
  { t: "{price} جنيه… ومش هتلاقي السعر ده بعد النهاردة ⏳", pat: "price", need: "price", tone: "fan" },
  { t: "{price} جنيه… أرخص من خرجة يوم واحد 🎬", pat: "price", need: "price", tone: "funny" },
  { t: "بـ{price} جنيه تفرح حد… وتفرح نفسك كمان 🤝", pat: "price", need: "price", tone: "love" },
  { t: "{price} جنيه… وكل الناس بتسألني جبتها منين 👀", pat: "price", need: "price", tone: "plain" },
  { t: "دفعت {price} جنيه… والنتيجة دي، شوف بنفسك 👇", pat: "price", need: "price", tone: "plain" },
  { t: "{price} جنيه… وفاضل كام قطعة بس، متأخرش 🏃", pat: "price", need: "price", tone: "fan" },

  /* ===== لعبة / مشاركة ===== */
  { t: "لعبة صغيرة: ٣ حاجات بتحبها في اللي قدامك، قولها وانت بتدي {thing} 🎁", pat: "game", tone: "love" },
  { t: "اسأل اللي قدامك: لو جبتلك {thing}… أول حاجة هتعملها إيه؟ 🤔", pat: "game", tone: "funny" },
  { t: "لعبة الكابلز: كل واحد يكتب ٣ حاجات نفسها في التاني 📝", pat: "game", cat: "couples", tone: "love" },
  { t: "خد {thing} واسأل: مين فينا هيفتكر التفصيلة دي بعد سنة؟ ⏳", pat: "game", tone: "love" },
  { t: "اتنين يجربوا {thing} في نفس الوقت… والتالت يحكم مين كسب 🏁", pat: "game", tone: "funny" },
  { t: "لعبة: غمّض عينيك واعرف {thing} من اللمس بس ✋", pat: "game", tone: "funny" },
  { t: "اسأل صحابك: تختار {thing} ولا مفاجأة من غير ما تعرف؟ 🎲", pat: "game", tone: "funny" },
  { t: "لعبة الاعترافات: ٧ أسئلة عن أول مرة شفت فيها اللي قدامك 💬", pat: "game", cat: "couples", tone: "love" },
  { t: "تحدي: مين يختار {thing} في أقل من ١٠ ثواني؟ ⏱️", pat: "game", tone: "fan" },
  { t: "خلي اللي قدامك يختار {thing} لوحده… وشوف ذوقه بيقول إيه 🎯", pat: "game", tone: "plain" },
  { t: "لعبة: كل واحد يوصف {thing} في كلمة واحدة، واللي يغلط يخسر 😂", pat: "game", tone: "funny" },
  { t: "اسأل: إيه أول حاجة عجبتك فيّ؟ وانت بتديها {thing} 💌", pat: "game", cat: "couples", tone: "love" },
  { t: "لعبة: اختار هدية بأقل مبلغ… وشوف هيجيب إيه 🛒", pat: "game", cat: "gifts", tone: "funny" },
  { t: "اتنين يتسابقوا مين يغلف {thing} أحلى، والنتيجة في الفيديو 🎀", pat: "game", cat: "gifts", tone: "funny" },

  /* ===== وراء الكواليس ===== */
  { t: "بحررر من تجهيز {thing}… شوف آخر حاجة طلعت إيه 🔥", pat: "bts", tone: "fan" },
  { t: "بجهز {thing} من الصبح… ودي أول مرة أشوف الشكل ده ☕", pat: "bts", tone: "plain" },
  { t: "الورشة عندنا شكلها إيه الساعة ٢ بالليل… {thing} لسه على الطرابيزة 🌙", pat: "bts", tone: "plain" },
  { t: "ورا الكواليس: {thing} قبل التغليف وبعده، الفرق صدمة 😳", pat: "bts", cat: "gifts", tone: "funny" },
  { t: "كل {thing} بعدي عليها ٣ مرات قبل ما توصلك 👌", pat: "bts", tone: "lux" },
  { t: "بتتفرج على {thing} وهي بتتعمل… وده اللي بيخليها تفرق 🎬", pat: "bts", tone: "lux" },
  { t: "النهاردة عندنا طلبات كتير… ودي طريقة تجهيزهم كلهم 📦", pat: "bts", tone: "plain" },
  { t: "أول {thing} من الشغل الجديد… لسه عندي 🤍", pat: "bts", tone: "love" },
  { t: "لو شفت {thing} قبل التغليف… هتفهم الفرق 😅", pat: "bts", tone: "funny" },
  { t: "الغلطة اللي عملتها في أول شغل… ومش هتتكرر 🙃", pat: "bts", tone: "funny" },
  { t: "بص على إيدي وهي بتظبط {thing}… الصوت حقيقي مش مؤثرات 👂", pat: "bts", tone: "plain" },
  { t: "يوم في الشغل: من أول {thing} لحد آخر واحد النهاردة 📆", pat: "bts", tone: "plain" },

  /* ===== تحذير / نصيحة قبل الشراء ===== */
  { t: "لازم تاخد بالك وانت بتشتري {thing} في مصر… مش أي حاجة بتعيش ‼️", pat: "warn", tone: "plain" },
  { t: "لو بتشتري {thing} من غير ما تسأل عن المقاس، هتندم 😬", pat: "warn", cat: "clothing", tone: "plain" },
  { t: "متشتريش {thing} قبل ما تشوف الفيديو ده… بجد 👀", pat: "warn", tone: "fan" },
  { t: "في حاجات بتبان حلوة في الصورة وبتبوظ بعد أسبوع ⚠️", pat: "warn", tone: "plain" },
  { t: "لو بتشتري {thing} في مصر، السعر مش المقياس… الجودة هي 📏", pat: "warn", tone: "lux" },
  { t: "الحاجة اللي محدش بيقولها لك عن {thing} قبل ما تشتريها 🤐", pat: "warn", tone: "plain" },
  { t: "متغلطش غلطتي… اشتريت رخيص ورميته بعد شهر 🗑️", pat: "warn", tone: "funny" },
  { t: "لما تشتري {thing} في مصر، اسأل على المقاس الأول 📐", pat: "warn", cat: "clothing", tone: "plain" },
  { t: "لو مش مرتاح في {thing}، مش هتلبسها غير مرة واحدة 🚫", pat: "warn", cat: "clothing", tone: "plain" },
  { t: "تحذير لكل اللي بيشتري {thing} أونلاين من غير ما يشوفها 🖥️", pat: "warn", tone: "plain" },
  { t: "أي {thing} بتتباع بـ{price} جنيه… اسأل نفسك إيه اللي ناقص 🤨", pat: "warn", need: "price", tone: "funny" },
  { t: "قبل ما تدفع في {thing}، بص على التفصيلة دي كويس 🔍", pat: "warn", tone: "lux" },

  /* ===== نداء جمع ===== */
  { t: "أيها السادة… {thing} اللي هتكسف اللي قدامك وصلت 😎", pat: "call", tone: "fan" },
  { t: "يا جماعة اللي بيدور على {thing}… اقعد شوية 👋", pat: "call", tone: "plain" },
  { t: "اسمعوا بقى: {thing} دي مش زي اللي شفتوها قبل كده 🎯", pat: "call", tone: "fan" },
  { t: "اللي عنده {occ} قريب… ده الفيديو اللي محتاجه 🎂", pat: "call", need: "occ", tone: "plain" },
  { t: "للناس اللي بتقول مش لاقية {thing} حلوة… خد دي 👇", pat: "call", tone: "plain" },
  { t: "كل اللي بيسأل على {thing}… الرد هنا 🔔", pat: "call", tone: "plain" },
  { t: "يا أهل {thing}… دي الحاجة اللي كنتوا مستنيينها ✨", pat: "call", tone: "fan" },
  { t: "اللي بيحب يفاجئ اللي بيحبه… ده ليك 🎁", pat: "call", cat: "gifts", tone: "love" },

  /* ===== تمديد حروف ===== */
  { t: "كرييتتتيف لدرجة إنها هتفتكر اليوم ده كل سنة ✨", pat: "stretch", tone: "love" },
  { t: "تحفففة بجد… {thing} دي فوق التوقعات 😍", pat: "stretch", tone: "fan" },
  { t: "حللوووة أوي… ومش عارف أوصفها أكتر من كده 🤌", pat: "stretch", tone: "love" },
  { t: "نضيفففة وشيك… {thing} دي بتفرق في أي صورة 📸", pat: "stretch", cat: "clothing", tone: "lux" },
  { t: "جميييلة… والتفاصيل أحلى من الصورة بمراحل 💫", pat: "stretch", tone: "love" },
  { t: "خطيييرة… {thing} دي هتخلي اللي قدامك يسألك منين 😳", pat: "stretch", tone: "fan" },
  { t: "مرررريحة… {thing} دي بتتلبس وبتنسى إنها عليك ☁️", pat: "stretch", cat: "clothing", tone: "lux" },
  { t: "فخمممة… والفرق باين من أول لمسة 🤍", pat: "stretch", tone: "lux" },

  /* ===== مقارنة ===== */
  { t: "الكلام الكتير مش بينفع… الدلع التقيل هو اللي بيكسب ❤️‍🔥", pat: "compare", tone: "funny" },
  { t: "حاجة عادية ولا حاجة بتفصيل؟ الفرق في {thing} 👀", pat: "compare", tone: "plain" },
  { t: "مش المهم تغلف إيه… المهم تغلف إزاي 🎀", pat: "compare", cat: "gifts", tone: "lux" },
  { t: "الغالي مش دايماً أحلى… {thing} مثال 👌", pat: "compare", tone: "plain" },
  { t: "الهدية الغلط بتتنسي… والصح بتفضل سنين ⏳", pat: "compare", cat: "gifts", tone: "love" },
  { t: "{thing} من غير تفصيل، زي صورة من غير فلتر 📷", pat: "compare", tone: "lux" },
  { t: "الناس بتشتري {thing} كتير… بس قليل اللي بتختارها صح 🎯", pat: "compare", tone: "plain" },
  { t: "فرق بين اللي بياخد {thing} من أي حتة، واللي بيختارها بنفسه 🖤", pat: "compare", tone: "lux" },
  { t: "لو مش هتفرق معاك، متشتريهاش… {thing} دي للحاجات اللي بتفرق 💎", pat: "compare", tone: "lux" },

  /* ===== قصة بمفاجأة ===== */
  { t: "حبيبها قرر يدلعها بـ{thing}… والمفاجأة إنها كانت عارفة 😳", pat: "story", cat: "couples", tone: "funny" },
  { t: "بعتت {thing} {audL}… والرد كان مكالمة ساعة كاملة 📞", pat: "story", need: "aud", tone: "love" },
  { t: "خبيت {thing} في الشنطة… ولقيت اللي بيدور عليها 😂", pat: "story", tone: "funny" },
  { t: "أول مرة أشوف حد بيعيط من هدية… {thing} كانت السبب 🤍", pat: "story", cat: "gifts", tone: "love" },
  { t: "طلبت {thing} قبل المناسبة بيوم… ووصلت في نفس اليوم ⏱️", pat: "story", tone: "plain" },
  { t: "فاتتني مناسبة السنة اللي فاتت… السنة دي مش هتتكرر 🎯", pat: "story", tone: "plain" },
  { t: "اديت {thing} للي مش بيعيط أبداً… وشوف حصل إيه 😅", pat: "story", tone: "funny" },
  { t: "كل سنة هدية… السنة دي قررت {thing} تكون مختلفة 🎁", pat: "story", cat: "gifts", tone: "love" },

  /* ===== تعاطف مع التأخير ===== */
  { t: "حتى لو اتذكرت المناسبة متأخر… لسه في أمل ⏳", pat: "late", tone: "funny" },
  { t: "المناسبة عدت؟ {thing} دي بتصلح الغلطة في دقيقة 😅", pat: "late", tone: "funny" },
  { t: "نسيت {occ}؟ عندك ٢٤ ساعة تعوّضها 🕐", pat: "late", need: "occ", tone: "funny" },
  { t: "متقولش فات الوقت… قول جبت {thing} في آخر لحظة 🏃", pat: "late", tone: "plain" },
  { t: "اللي بيجيب الهدية في آخر يوم… هو اللي بيفكر أكتر 😌", pat: "late", cat: "gifts", tone: "love" },
  { t: "التأخير مش مشكلة… المشكلة تيجي من غير {thing} 🙃", pat: "late", tone: "funny" },

  /* ===== موسم / مناسبة ===== */
  { t: "{occ} قرب… والاختيار ده هيفرق في الصورة 🎂", pat: "season", need: "occ", tone: "love" },
  { t: "كل سنة في {occ} بنفس الحيرة… السنة دي خلصت 🎯", pat: "season", need: "occ", tone: "plain" },
  { t: "قبل {occ} بأسبوع… الناس كلها بتدور على {thing} 📅", pat: "season", need: "occ", tone: "plain" },
  { t: "{occ} من غير {thing}؟ ناقص حاجة ✨", pat: "season", need: "occ", tone: "lux" },
  { t: "الأيام بتجري و{occ} قرب… {thing} جاهزة 🎁", pat: "season", need: "occ", tone: "plain" },
  { t: "أول {occ} بعد الجواز… لازم {thing} تكون مختلفة 💞", pat: "season", need: "occ", cat: "couples", tone: "love" },
  { t: "{occ} السنة دي غير… والاختيار كمان 🎄", pat: "season", need: "occ", tone: "lux" },

  /* ===== شحن / تغطية ===== */
  { t: "وفيه شحن لكل محافظة… {thing} توصلك وانت في بيتك 🚚", pat: "delivery", tone: "plain" },
  { t: "من غير ما تتحرك من مكانك… {thing} في إيدك بكرة 📦", pat: "delivery", tone: "plain" },
  { t: "شحن لكل محافظات مصر… اسأل وأنا أقولك 🗺️", pat: "delivery", tone: "plain" },
  { t: "طلبك بيتغلف قبل ما يطلع… {thing} توصلك كأنها هدية من الأول 🎁", pat: "delivery", cat: "gifts", tone: "lux" },
  { t: "بعيد عن القاهرة؟ مش مشكلة… {thing} بتروح لك 🚚", pat: "delivery", tone: "plain" },
  { t: "لو عايزها بكرة… اطلب النهاردة، وده اللي بيحصل 📆", pat: "delivery", tone: "plain" },

  /* ===== حالة يومية (كابلز) ===== */
  { t: "حالنا بعد ما جبنا {thing}… الدنيا اتقلبت 😂", pat: "state", cat: "couples", tone: "funny" },
  { t: "بقينا نتخانق مين يلبس {thing} النهاردة 🙄", pat: "state", cat: "couples", tone: "funny" },
  { t: "اللي بيقول الكابلز مش بيفهموا بعض… شوف {thing} دي 💞", pat: "state", cat: "couples", tone: "love" },
  { t: "أول مرة نلبس نفس الحاجة… الإحراج كان حقيقي 😅", pat: "state", cat: "couples", tone: "funny" },
  { t: "بقى عندنا {thing} واحدة… ومحدش عارف يسبها فين 🤷", pat: "state", cat: "couples", tone: "funny" },
  { t: "كل ما نخرج، حد يسألنا جبنا {thing} منين 👀", pat: "state", cat: "couples", tone: "plain" },

  /* ===== تسمية الشخصين ===== */
  { t: "{thing} ليك وللي معاك… ومحدش هيلبس زيكم 💞", pat: "names", cat: "couples", tone: "love" },
  { t: "طقم {thing} — واحد ليك وواحد للي بتحبه، نفس التفصيلة 🖤", pat: "names", cat: "couples", tone: "love" },
  { t: "{thing} باسمك وباسمه… ومش هتلاقيها عند حد تاني ✨", pat: "names", cat: "couples", tone: "lux" },
  { t: "لو هتلبسوا نفس الحاجة… خلوها {thing} بتفصيل مختلف 💫", pat: "names", cat: "couples", tone: "lux" },
  { t: "{thing} ليكم انتوا الاتنين… وده اللي بيخليها مختلفة 💌", pat: "names", cat: "couples", tone: "love" },

  /* ===== ترند ===== */
  { t: "ترند {thing}… بس دي المرة اللي هتكسفوا بعض فيها 📸", pat: "trend", tone: "fan" },
  { t: "ترند الكابلز اللي كل الناس بتعمله… جربناه بـ{thing} 🤳", pat: "trend", cat: "couples", tone: "funny" },
  { t: "ترند الصور ورا بعض… والفرق كان في {thing} 📷", pat: "trend", tone: "plain" },
  { t: "الترند ده مش هيفهمه غير اللي بيحب بجد 💞", pat: "trend", cat: "couples", tone: "love" },
  { t: "كل الناس عملت الترند… محدش عمله بـ{thing} 😎", pat: "trend", tone: "fan" },

  /* ===== سوبرلاتيف + مصر ===== */
  { t: "أقوى {thing} في مصر… والسعر مش هو الحكاية 🔥", pat: "superlative", tone: "fan" },
  { t: "أحلى {thing} في مصر دلوقتي… وده رأيي مش إعلان 😌", pat: "superlative", tone: "plain" },
  { t: "أشيك {thing} في مصر… وباين من أول صورة 📸", pat: "superlative", cat: "clothing", tone: "lux" },
  { t: "أفضل {thing} جربتها السنة دي… بجد 👌", pat: "superlative", tone: "plain" },
  { t: "أقوى تشكيلة {thing} في مصر… واحدة واحدة هنشوفها 👇", pat: "superlative", cat: "clothing", tone: "fan" },
  { t: "أحلى حاجة في {thing}… إنك مش هتلاقيها عند كل الناس ✨", pat: "superlative", tone: "lux" },

  /* ===== إثبات وجود / عنوان ===== */
  { t: "تعالى شوفها بنفسك… العنوان في البايو 📍", pat: "address", tone: "plain" },
  { t: "لو حابب تشوفها على الطبيعة… ابعتلنا وهنقولك أقرب فرع 📍", pat: "address", tone: "plain" },
  { t: "مش أونلاين بس… تقدر تيجي تشوف {thing} بنفسك 🚪", pat: "address", tone: "plain" },
  { t: "الشغل مش صور… تعالى بص على {thing} بإيدك 👀", pat: "address", tone: "lux" },

  /* ===== إطلاق / كمية ===== */
  { t: "{thing} الجديدة بتنزل قريب… ودي لمحة قبل الكل 📅", pat: "launch", tone: "fan" },
  { t: "نازلين بكوليكشن {thing} جديد… والموعد قرب 🔔", pat: "launch", cat: "clothing", tone: "fan" },
  { t: "آخر يوم للطلب قبل ما نخلص الكمية… {thing} 🏃", pat: "launch", tone: "plain" },
  { t: "الكمية محدودة… وبعد ما تخلص مش هتتكرر 💝", pat: "launch", tone: "plain" }
];
