// [stable id, { ar, en } label]: the id is what gets stored and compared; only the label is translated.
export const REGIONS = [
  ["all", { ar: "جميع مناطق المملكة", en: "All regions of the Kingdom" }],
  ["west", { ar: "الحجاز والطائف", en: "Hejaz and Taif" }],
  ["central", { ar: "نجد", en: "Najd" }],
  ["south", { ar: "الجنوب", en: "The South" }],
  ["east", { ar: "المنطقة الشرقية", en: "Eastern Province" }],
];

export const CONCEPTS = [
  {
    id: "rose", title: "عبق الطائف", tag: "ورد الطائف", region: "west", type: "seasonal", icon: "🌹",
    summary: "قصة الورد الطائفي تتحول إلى تجربة حسية لحملة تبرز قيمة الأصالة في منتجك.",
    story: "حملة مستوحاة من ارتباط الورد الطائفي بالمكان والحرفة، تربط الرائحة بالحكاية والذاكرة.",
    why: "يناسب علامات العطور والتجميل والمنتجات الراقية، ويمكن تكييفه مع هوية العلامة بدل استبدالها.",
    visual: "لقطات مقرّبة للورد، خامات طبيعية، واستخدام ألوان العلامة الحالية مع لمسة مستوحاة من درجات الورد.",
    formats: "فيديو قصير عن الرحلة من الوردة إلى الرائحة، بطاقات قصة المنتج، تغليف محدود، محتوى خلف الكواليس.",
    message: "«للرائحة حكاية، وللحكاية مكان.»",
    steps: "1. التحقق من المصدر الثقافي\n2. كتابة قصة الحملة\n3. تجهيز التصاميم والإنتاج\n4. فحص المحتوى قبل النشر\n5. جدولة التفعيل",
    timing: "موسمي؛ اربط الحملة بموسم الورد بعد التحقق من تاريخه الرسمي.",
    caution: "التحقق من دقة المعلومات الخاصة بالموسم والاستخلاص وعدم الادعاء بأن المنتج يحتوي على مكوّن محلي دون إثبات.",
  },
  {
    id: "rawashin", title: "نوافذ الحكاية", tag: "رواشين جدة", region: "west", type: "yearlong", icon: "🪟",
    summary: "سلسلة بصرية تستوحي خطوط الرواشين الحجازية كإطار معاصر للحكايات التسويقية.",
    story: "لكل نافذة قصة؛ يتم استلهام مفهوم النوافذ والتفاصيل المعمارية لعرض جوانب مختلفة من العلامة.",
    why: "تناسب العلامات التي تعتمد على المحتوى البصري والتغليف مع الحفاظ على شعارها وألوانها.",
    visual: "إطارات هندسية مستوحاة من الرواشين وتكوينات ظلال وطبقات خشبية مجردة، دون نسخ زخارف محددة عشوائيًا.",
    formats: "قالب منشورات متسلسل، تغليف، ريلز، قصص تفاعلية.",
    message: "«من كل نافذة، تبدأ حكاية.»",
    steps: "1. توثيق المرجع المعماري\n2. اختيار عناصر قابلة للاستلهام\n3. تطوير قوالب بصرية\n4. مراجعة ثقافية\n5. نشر السلسلة",
    timing: "مناسب طوال العام؛ ويمكن ربط حلقة بمناسبة محلية ذات صلة.",
    caution: "لا تنسب العناصر المعمارية لمنطقة بعينها دون تدقيق المصدر.",
  },
  {
    id: "coffee", title: "عطر الضيافة", tag: "القهوة السعودية", region: "central", type: "yearlong", icon: "☕",
    summary: "محتوى وتجربة عميل تربط قيمة الترحيب السعودية بلحظات استخدام المنتج.",
    story: "توظيف قيم الكرم والضيافة بوصفها سردًا إنسانيًا لا مجرد استخدام رمز الدلة.",
    why: "قابل للتكييف مع الضيافة والعطور والتجزئة والخدمات.",
    visual: "مشاهد دافئة، تفاصيل اللقاء والمشاركة، ألوان متسقة مع الهوية الأصلية.",
    formats: "سلسلة قصص، رسائل لبطاقات الهدايا، تجربة متجر، محتوى مجتمعي.",
    message: "«الترحيب إحساس يبقى.»",
    steps: "1. تحديد زاوية القصة\n2. صياغة الرسائل\n3. إنتاج نماذج المحتوى\n4. الفحص الثقافي\n5. خطة نشر منتظمة",
    timing: "مستمر طوال العام، مع إمكانية تخصيص حلقات للمناسبات.",
    caution: "عدم اختزال ثقافات المملكة المتنوعة في شكل واحد للضيافة.",
  },
  {
    id: "sadu", title: "خيوط من تراثنا", tag: "السدو", region: "central", type: "yearlong", icon: "🧵",
    summary: "فكرة تصميمية تمزج أسلوب العلامة بأنماط إيقاعية مستوحاة من حرفة السدو.",
    story: "رحلة من الحرفة إلى تصميم معاصر يحتفي بقيمة العمل اليدوي والمهارة.",
    why: "مناسبة للأزياء والهدايا والتغليف والإكسسوارات والتجارب التعليمية.",
    visual: "شبكات زخرفية مجردة، إيقاعات هندسية، ومحاكاة ملمس النسيج ضمن لوحة ألوان العلامة.",
    formats: "تغليف، صفحات منتج، فيديو تعليمي، تعاون مع حرفيين.",
    message: "«تفاصيل تُنسج لتُروى.»",
    steps: "1. تحديد مرجع السدو\n2. استشارة مختصين عند الحاجة\n3. إعداد رسومات أصلية\n4. مراجعة الاستخدام\n5. إطلاق التجربة",
    timing: "مناسب طوال العام ويمكن ربطه بمعارض الحرف.",
    caution: "مراعاة حقوق الحرفيين وتجنب نسخ أعمال محمية دون إذن.",
  },
  {
    id: "asiri", title: "ألوان الجذور", tag: "القط العسيري", region: "south", type: "seasonal", icon: "🎨",
    summary: "إلهام لفعالية أو حملة فنية تعتمد على الحكايات والألوان المرتبطة بفن القط العسيري.",
    story: "إبراز دور الفن الجداري والحرفيات من خلال قصة إبداعية معاصرة.",
    why: "يناسب قطاع الفنون والضيافة والتجارب والمناسبات المرتبطة بالتراث.",
    visual: "تكوينات هندسية ملونة بتطوير بصري مستقل، بعيدًا عن نسخ لوحة فنية بعينها.",
    formats: "ورشة تفاعلية، فيديو توثيقي، محتوى فني، تصميم مساحة.",
    message: "«ألوان تحكي جذور المكان.»",
    steps: "1. البحث عن مرجع موثوق\n2. التعاون مع فنانة/مختصة\n3. تصميم تجربة\n4. مراجعة ثقافية وحقوقية\n5. التفعيل",
    timing: "يمكن جدولته مع حدث ثقافي موثوق التاريخ، أو تنفيذه مستقلًا.",
    caution: "تجنب اقتباس أعمال الفنانات حرفيًا دون تصريح، وبيان مصدر الاستلهام.",
  },
  {
    id: "pearls", title: "رحلة اللؤلؤ", tag: "تراث الخليج البحري", region: "east", type: "yearlong", icon: "🦪",
    summary: "سلسلة قصص عن رحلة البحث والصبر والحرفة في الموروث البحري للمنطقة الشرقية.",
    story: "تتحول رحلة اللؤلؤ إلى استعارة إبداعية للجودة والعناية بالتفاصيل.",
    why: "ملائم للمجوهرات والهدايا والمنتجات الراقية والتجارب السياحية.",
    visual: "درجات هادئة وملامس بحرية، مع عناصر أصلية مستوحاة من الحرفة.",
    formats: "محتوى قصصي، صفحات هبوط، تغليف، معرض مصغر.",
    message: "«كل تفصيلة وراءها رحلة.»",
    steps: "1. توثيق سردية الغوص\n2. تطوير قصة الحملة\n3. إعداد مواد بصرية\n4. التحقق الثقافي\n5. جدولة النشر",
    timing: "مستمر، أو ضمن برنامج موسمي مرتبط بالتراث البحري.",
    caution: "تجنب تعميم تفاصيل ممارسات الغوص بين المناطق دون تحقق.",
  },
  {
    id: "dates", title: "ثمار المكان", tag: "النخيل والتمور", region: "central", type: "seasonal", icon: "🌴",
    summary: "حملة مرتبطة بالمنتج المحلي تُظهر التنوع في أنواع التمور والحكايات المرتبطة بها.",
    story: "احتفاء بتنوع الثمار والحرفة والعمل المحلي عبر محتوى معاصر.",
    why: "يناسب الغذاء والهدايا والضيافة والمنتجات المحلية.",
    visual: "ألوان أرضية وخامات مأخوذة من المنتج نفسه ضمن هوية العلامة.",
    formats: "سلسلة تعريفية، عبوات خاصة، وصفات، محتوى تجريبي.",
    message: "«من أرضنا، تتجدّد الحكاية.»",
    steps: "1. اختيار زاوية ثقافية\n2. تدقيق معلومات التمور\n3. بناء قصص مرئية\n4. فحص المواد\n5. تفعيل الموسم",
    timing: "موسمي حسب الموسم الفعلي والمنطقة.",
    caution: "التحقق من مصدر الثمار ومن المعلومات الزراعية قبل نشرها.",
  },
  {
    id: "incense", title: "ذاكرة البخور", tag: "البخور والمباخر", region: "all", type: "yearlong", icon: "✨",
    summary: "تجربة قصصية تربط الروائح بالذكريات والتقاليد المتنوعة دون تنميط.",
    story: "تحويل التفاصيل اليومية للمكان والذاكرة إلى قصة محتوى حسية.",
    why: "مناسبة للعطور والضيافة والهدايا ومتاجر نمط الحياة.",
    visual: "ملامس دافئة ولقطات قريبة للبخور مع اعتماد عناصر العلامة الأصلية.",
    formats: "ريلز، حملة صور، بطاقات منتج، تجارب متجر.",
    message: "«تفاصيل صغيرة، أثرها طويل.»",
    steps: "1. جمع قصص موثوقة\n2. تطوير المحتوى\n3. تصوير المواد\n4. مراجعة الثقافة\n5. النشر",
    timing: "مناسب طوال العام.",
    caution: "لا تستخدم ادعاءات طبية أو تعميمات ثقافية غير موثقة.",
  },
  {
    id: "heritage", title: "تفاصيل تحكي", tag: "الحرف المحلية", region: "all", type: "yearlong", icon: "🏺",
    summary: "كل شهر تحكي العلامة قصة عنصر حرفي مختلف مع مراعاة خصوصية المنطقة.",
    story: "مساحة مستمرة لإبراز التنوع الثقافي السعودي وإنتاج محتوى يتطور مع الوقت.",
    why: "يناسب العلامات التي تحتاج إلى حضور ثقافي غير مرتبط فقط بالمواسم.",
    visual: "هوية قالب ثابتة للعلامة تتغير فيها العناصر الثقافية الموثقة.",
    formats: "سلسلة شهرية، مقابلات قصيرة، محتوى تثقيفي، تجارب مشتركة.",
    message: "«كل شهر، حكاية جديدة.»",
    steps: "1. بناء تقويم شهري\n2. تحديد مصادر ثقافية\n3. إنتاج المحتوى\n4. فحصه\n5. جدولة الحلقات",
    timing: "برنامج ممتد على مدار العام.",
    caution: "الحصول على الموافقات عند استخدام صور أو أعمال أشخاص وحرفيين.",
  },
];

/** English text for each concept, keyed by id. The Arabic in CONCEPTS stays the canonical (stored) version. */
const CONCEPTS_EN = {
  rose: {
    title: "Essence of Taif", tag: "Taif rose",
    summary: "The story of the Taif rose becomes a sensory experience for a campaign that highlights the authenticity of your product.",
    story: "A campaign inspired by the Taif rose's ties to its place and craft, linking scent to story and memory.",
    why: "Suits fragrance, beauty and premium brands, and can be adapted to the brand's identity rather than replacing it.",
    visual: "Close-ups of roses, natural materials, and the brand's existing colours with a touch inspired by rose tones.",
    formats: "A short video on the journey from rose to scent, product story cards, limited-edition packaging, behind-the-scenes content.",
    message: "“Every scent has a story, and every story has a place.”",
    steps: "1. Verify the cultural source\n2. Write the campaign story\n3. Prepare designs and production\n4. Review content before publishing\n5. Schedule the launch",
    timing: "Seasonal; tie the campaign to the rose season after confirming its official dates.",
    caution: "Check facts about the season and extraction, and don't claim the product contains a local ingredient without proof.",
  },
  rawashin: {
    title: "Windows of Story", tag: "Rawashin of Jeddah",
    summary: "A visual series that draws on the lines of Hejazi rawashin as a contemporary frame for marketing stories.",
    story: "Every window has a story; the idea of windows and architectural detail is used to show different sides of the brand.",
    why: "Suits brands that rely on visual content and packaging, while keeping their logo and colours.",
    visual: "Geometric frames inspired by rawashin, plays of shadow and abstract wooden layers, without copying specific motifs at random.",
    formats: "A serial post template, packaging, reels, interactive stories.",
    message: "“Every window opens a story.”",
    steps: "1. Document the architectural reference\n2. Choose elements to draw on\n3. Develop visual templates\n4. Cultural review\n5. Publish the series",
    timing: "Works all year round; an episode can be tied to a relevant local occasion.",
    caution: "Don't attribute architectural elements to a particular region without checking the source.",
  },
  coffee: {
    title: "The Scent of Hospitality", tag: "Saudi coffee",
    summary: "Content and a customer experience that link the Saudi value of welcome to the moments the product is used.",
    story: "Uses generosity and hospitality as a human story, not just the image of the dallah.",
    why: "Adaptable to hospitality, fragrance, retail and services.",
    visual: "Warm scenes, moments of meeting and sharing, colours consistent with the original identity.",
    formats: "A story series, gift card messages, an in-store experience, community content.",
    message: "“A welcome is a feeling that stays.”",
    steps: "1. Define the story angle\n2. Write the messages\n3. Produce sample content\n4. Cultural review\n5. A regular publishing plan",
    timing: "Ongoing all year, with episodes that can be tailored to occasions.",
    caution: "Don't reduce the Kingdom's diverse cultures to a single form of hospitality.",
  },
  sadu: {
    title: "Threads of Our Heritage", tag: "Sadu",
    summary: "A design idea that blends the brand's style with rhythmic patterns inspired by the craft of Sadu weaving.",
    story: "A journey from craft to contemporary design that celebrates handwork and skill.",
    why: "Suits fashion, gifts, packaging, accessories and educational experiences.",
    visual: "Abstract decorative grids, geometric rhythms and woven textures within the brand's colour palette.",
    formats: "Packaging, product pages, an educational video, collaborations with artisans.",
    message: "“Details woven to be told.”",
    steps: "1. Define the Sadu reference\n2. Consult specialists where needed\n3. Create original artwork\n4. Review the usage\n5. Launch the experience",
    timing: "Works all year round and can be tied to craft exhibitions.",
    caution: "Respect artisans' rights and avoid copying protected work without permission.",
  },
  asiri: {
    title: "Colours of the Roots", tag: "Al-Qatt Al-Asiri",
    summary: "Inspiration for an event or art campaign built on the stories and colours associated with Al-Qatt Al-Asiri.",
    story: "Highlights mural art and crafts through a contemporary creative story.",
    why: "Suits the arts, hospitality, experiences and heritage-related occasions.",
    visual: "Colourful geometric compositions developed independently, rather than copying a specific artwork.",
    formats: "An interactive workshop, a documentary video, art content, space design.",
    message: "“Colours that tell the roots of a place.”",
    steps: "1. Find a reliable reference\n2. Collaborate with an artist or specialist\n3. Design the experience\n4. Cultural and rights review\n5. Launch",
    timing: "Can be scheduled around a cultural event with confirmed dates, or run on its own.",
    caution: "Don't reproduce the artists' work literally without permission, and credit the source of inspiration.",
  },
  pearls: {
    title: "The Pearl Journey", tag: "Gulf maritime heritage",
    summary: "A series of stories about the search, patience and craft in the maritime heritage of the Eastern Province.",
    story: "The pearl journey becomes a creative metaphor for quality and care in the details.",
    why: "Suits jewellery, gifts, premium products and tourism experiences.",
    visual: "Calm tones and sea textures, with original elements inspired by the craft.",
    formats: "Story-led content, landing pages, packaging, a small exhibition.",
    message: "“Behind every detail is a journey.”",
    steps: "1. Document the pearl-diving narrative\n2. Develop the campaign story\n3. Prepare visual materials\n4. Cultural check\n5. Schedule publishing",
    timing: "Ongoing, or part of a seasonal programme linked to maritime heritage.",
    caution: "Don't generalise details of diving practices across regions without checking.",
  },
  dates: {
    title: "Fruits of the Land", tag: "Palms and dates",
    summary: "A campaign tied to local produce that shows the variety of dates and the stories behind them.",
    story: "Celebrates the variety of the harvest, the craft and local work through contemporary content.",
    why: "Suits food, gifts, hospitality and local products.",
    visual: "Earthy colours and textures taken from the product itself, within the brand's identity.",
    formats: "An introductory series, special packaging, recipes, tasting content.",
    message: "“From our land, the story grows anew.”",
    steps: "1. Choose a cultural angle\n2. Check facts about the dates\n3. Build visual stories\n4. Review the materials\n5. Launch for the season",
    timing: "Seasonal, following the actual harvest season and region.",
    caution: "Verify where the dates come from and any agricultural facts before publishing.",
  },
  incense: {
    title: "Memory of Incense", tag: "Incense and burners",
    summary: "A story-led experience linking scents to memories and diverse traditions, without stereotyping.",
    story: "Turns everyday details of place and memory into a sensory content story.",
    why: "Suits fragrance, hospitality, gifts and lifestyle stores.",
    visual: "Warm textures and close-ups of incense, using the brand's original elements.",
    formats: "Reels, a photo campaign, product cards, in-store experiences.",
    message: "“Small details, lasting impressions.”",
    steps: "1. Gather reliable stories\n2. Develop the content\n3. Shoot the materials\n4. Cultural review\n5. Publish",
    timing: "Works all year round.",
    caution: "Don't use medical claims or undocumented cultural generalisations.",
  },
  heritage: {
    title: "Details That Speak", tag: "Local crafts",
    summary: "Each month the brand tells the story of a different craft, respecting the character of its region.",
    story: "An ongoing space to highlight Saudi cultural diversity and build content that grows over time.",
    why: "Suits brands that need a cultural presence beyond seasonal moments.",
    visual: "A fixed brand template in which the documented cultural elements change.",
    formats: "A monthly series, short interviews, educational content, joint experiences.",
    message: "“Every month, a new story.”",
    steps: "1. Build a monthly calendar\n2. Identify cultural sources\n3. Produce the content\n4. Review it\n5. Schedule the episodes",
    timing: "A programme that runs throughout the year.",
    caution: "Get permission before using images or work by individuals and artisans.",
  },
};

/** The concept with its text in the given language (id, region, type and icon are unchanged). */
export function localizeConcept(concept, lang) {
  if (!concept || lang !== "en") return concept;
  return { ...concept, ...(CONCEPTS_EN[concept.id] || {}) };
}

const FRAGRANCE_LINKS = {
  rose: "يربط العطر بحكاية الورد الطائفي، ويستطيع الحفاظ على بساطة العلامة وفخامتها.",
  rawashin: "يمنح تغليف العطور تفصيلًا معماريًا مميزًا دون تغيير ألوان العلامة أو شعارها.",
  coffee: "يقرّب تجربة العطر من لحظات الضيافة السعودية الراقية.",
  sadu: "يضيف ملمسًا مستوحى من الحرفة إلى تغليف فاخر دون المبالغة بالزخارف.",
  asiri: "يمكن تكييف الفكرة في إصدار فني محدود مع ضبط الألوان وفق دليل العلامة.",
  pearls: "يربط دقة تركيب العطر بحكاية اللؤلؤ مع أسلوب بصري أنيق.",
  dates: "يوظف الذاكرة الحسية للطبيعة السعودية مع الحفاظ على شخصية العلامة.",
  incense: "يرتبط مباشرة بعالم الروائح والتقاليد المحلية، وهو مناسب لأسلوب العلامة الراقي.",
  heritage: "يوفر قصصًا ثقافية متجددة لمحتوى العطور دون حصر العلامة بموسم واحد.",
};

const FRAGRANCE_LINKS_EN = {
  rose: "Links the fragrance to the story of the Taif rose, while keeping the brand's simplicity and elegance.",
  rawashin: "Gives fragrance packaging a distinctive architectural detail without changing the brand's colours or logo.",
  coffee: "Brings the fragrance experience closer to moments of refined Saudi hospitality.",
  sadu: "Adds a craft-inspired texture to premium packaging without overdoing the patterns.",
  asiri: "Can be adapted into a limited artistic edition, with colours tuned to the brand guidelines.",
  pearls: "Links the precision of the fragrance's composition to the pearl story, with an elegant visual style.",
  dates: "Draws on the sensory memory of Saudi nature while keeping the brand's personality.",
  incense: "Connects directly to the world of scents and local traditions, and fits the brand's refined style.",
  heritage: "Offers fresh cultural stories for fragrance content without tying the brand to a single season.",
};

/** Why an idea suits the brand, in the given language; fragrance brands (Arabic or English description) get a tailored explanation. */
export function relevance(concept, brand, lang = "ar") {
  const text = `${brand.description} ${brand.name}`.toLowerCase();
  const why = localizeConcept(concept, lang).why;
  if (/عطر|عطور|perfume|fragrance|\bscents?\b|parfum|cologne|لوما|luma/.test(text)) {
    return (lang === "en" ? FRAGRANCE_LINKS_EN : FRAGRANCE_LINKS)[concept.id] || why;
  }
  return why;
}

/** Six ideas: the chosen region first, then nationwide ideas, then the rest; `round` rotates each group. */
export function pickIdeas(region, round) {
  const regional = CONCEPTS.filter((c) => region === "all" || c.region === region);
  const general = CONCEPTS.filter((c) => c.region === "all" && !regional.includes(c));
  const others = CONCEPTS.filter((c) => !regional.includes(c) && !general.includes(c));
  const cycle = (list) => (list.length ? [...list.slice(round % list.length), ...list.slice(0, round % list.length)] : []);
  return [...cycle(regional), ...cycle(general), ...cycle(others)].slice(0, 6);
}
