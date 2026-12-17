// [stable id, { ar, en } label]: the id is what gets stored and compared; only the label is translated.
export const REGIONS = [
  ["all", { ar: "كل مناطق المملكة", en: "All regions of the Kingdom" }],
  ["west", { ar: "الحجاز والطائف", en: "Hejaz and Taif" }],
  ["central", { ar: "نجد", en: "Najd" }],
  ["south", { ar: "الجنوب", en: "The South" }],
  ["east", { ar: "المنطقة الشرقية", en: "Eastern Province" }],
];

export const CONCEPTS = [
  {
    id: "rose", title: "عبق الطائف", tag: "ورد الطائف", region: "west", type: "seasonal", icon: "🌹",
    summary: "قصة ورد الطائف في تجربة حسية تُبرز أصالة منتجك.",
    story: "حملة مستوحاة من صلة ورد الطائف بأرضه وحرفته، تربط الرائحة بالحكاية والذاكرة.",
    why: "تناسب علامات العطور والتجميل والمنتجات الراقية، وتتكيف مع هوية العلامة ولا تحل محلها.",
    visual: "لقطات قريبة للورد، وخامات طبيعية، وألوان العلامة الحالية مع لمسة من درجات الورد.",
    formats: "فيديو قصير عن رحلة الوردة إلى العطر، وبطاقات لقصة المنتج، وتغليف بإصدار محدود، ومحتوى من خلف الكواليس.",
    message: "«للرائحة حكاية، وللحكاية مكان.»",
    steps: "1. تحقق من المصدر الثقافي\n2. اكتب قصة الحملة\n3. جهّز التصاميم والإنتاج\n4. افحص المحتوى قبل النشر\n5. حدّد موعد الإطلاق",
    timing: "موسمي: اربط الحملة بموسم الورد بعد التأكد من مواعيده الرسمية.",
    caution: "تحقق من دقة المعلومات عن الموسم والاستخلاص، ولا تدّعِ أن منتجك يحتوي مكوّنًا محليًا دون إثبات.",
  },
  {
    id: "rawashin", title: "نوافذ الحكاية", tag: "رواشين جدة", region: "west", type: "yearlong", icon: "🪟",
    summary: "سلسلة بصرية تستلهم خطوط الرواشين الحجازية إطارًا معاصرًا لحكاياتك التسويقية.",
    story: "لكل نافذة قصة: نستلهم فكرة النوافذ وتفاصيلها المعمارية لنعرض جوانب مختلفة من علامتك.",
    why: "تناسب العلامات التي تعتمد على المحتوى البصري والتغليف، مع الحفاظ على شعارها وألوانها.",
    visual: "إطارات هندسية مستوحاة من الرواشين، وظلال، وطبقات خشبية مجردة، دون نسخ زخارف بعينها عشوائيًا.",
    formats: "قالب منشورات متسلسلة، وتغليف، ومقاطع ريلز، وقصص تفاعلية.",
    message: "«من كل نافذة، تبدأ حكاية.»",
    steps: "1. وثّق المرجع المعماري\n2. اختر عناصر للاستلهام\n3. طوّر قوالب بصرية\n4. راجع ثقافيًا\n5. انشر السلسلة",
    timing: "مناسبة طوال العام، ويمكن ربط إحدى حلقاتها بمناسبة محلية قريبة منها.",
    caution: "لا تنسب العناصر المعمارية إلى منطقة بعينها قبل التحقق من المصدر.",
  },
  {
    id: "coffee", title: "عطر الضيافة", tag: "القهوة السعودية", region: "central", type: "yearlong", icon: "☕",
    summary: "محتوى وتجربة عميل تربط قيمة الترحيب السعودي بلحظات استخدام المنتج.",
    story: "قيم الكرم والضيافة حكايةٌ إنسانية، لا مجرد صورة للدلة.",
    why: "تتكيف مع الضيافة والعطور والتجزئة والخدمات.",
    visual: "مشاهد دافئة، وتفاصيل اللقاء والمشاركة، وألوان متسقة مع هوية العلامة.",
    formats: "سلسلة قصص، ورسائل لبطاقات الهدايا، وتجربة في المتجر، ومحتوى مجتمعي.",
    message: "«الترحيب إحساس يبقى.»",
    steps: "1. حدّد زاوية القصة\n2. اكتب الرسائل\n3. أنتج نماذج من المحتوى\n4. افحص ثقافيًا\n5. ضع خطة نشر منتظمة",
    timing: "مستمرة طوال العام، ويمكن تخصيص حلقات للمناسبات.",
    caution: "لا تختزل ثقافات المملكة المتنوعة في شكل واحد للضيافة.",
  },
  {
    id: "sadu", title: "خيوط من تراثنا", tag: "السدو", region: "central", type: "yearlong", icon: "🧵",
    summary: "فكرة تصميمية تمزج أسلوب علامتك بأنماط إيقاعية مستوحاة من حرفة السدو.",
    story: "رحلة من الحرفة إلى تصميم معاصر يحتفي بالعمل اليدوي والمهارة.",
    why: "تناسب الأزياء والهدايا والتغليف والإكسسوارات والتجارب التعليمية.",
    visual: "شبكات زخرفية مجردة، وإيقاعات هندسية، وملمس يحاكي النسيج، ضمن ألوان علامتك.",
    formats: "تغليف، وصفحات منتجات، وفيديو تعليمي، وتعاون مع حرفيين.",
    message: "«تفاصيل تُنسج لتُروى.»",
    steps: "1. حدّد مرجع السدو\n2. استشر المختصين عند الحاجة\n3. أعدّ رسومات أصلية\n4. راجع طريقة الاستخدام\n5. أطلق التجربة",
    timing: "مناسبة طوال العام، ويمكن ربطها بمعارض الحرف.",
    caution: "احترم حقوق الحرفيين، ولا تنسخ أعمالًا محمية دون إذن.",
  },
  {
    id: "asiri", title: "ألوان الجذور", tag: "القط العسيري", region: "south", type: "seasonal", icon: "🎨",
    summary: "إلهام لفعالية أو حملة فنية تقوم على حكايات فن القط العسيري وألوانه.",
    story: "قصة إبداعية معاصرة تُبرز فن الجداريات والحرف.",
    why: "تناسب الفنون والضيافة والتجارب والمناسبات التراثية.",
    visual: "تكوينات هندسية ملونة بأسلوب بصري خاص، لا نسخ للوحة بعينها.",
    formats: "ورشة تفاعلية، وفيديو توثيقي، ومحتوى فني، وتصميم مساحة.",
    message: "«ألوان تحكي جذور المكان.»",
    steps: "1. ابحث عن مرجع موثوق\n2. تعاون مع فنانة أو مختصة\n3. صمّم التجربة\n4. راجع الجانب الثقافي والحقوقي\n5. أطلق الحملة",
    timing: "يمكن جدولتها مع حدث ثقافي مؤكد الموعد، أو تنفيذها مستقلة.",
    caution: "لا تقتبس أعمال الفنانات حرفيًا دون إذن، واذكر مصدر الإلهام.",
  },
  {
    id: "pearls", title: "رحلة اللؤلؤ", tag: "التراث البحري الخليجي", region: "east", type: "yearlong", icon: "🦪",
    summary: "سلسلة قصص عن البحث والصبر والحرفة في الموروث البحري للمنطقة الشرقية.",
    story: "رحلة اللؤلؤ استعارةٌ إبداعية للجودة والعناية بالتفاصيل.",
    why: "تناسب المجوهرات والهدايا والمنتجات الراقية والتجارب السياحية.",
    visual: "درجات هادئة وملامس بحرية، مع عناصر أصلية مستوحاة من الحرفة.",
    formats: "محتوى قصصي، وصفحات هبوط، وتغليف، ومعرض مصغّر.",
    message: "«كل تفصيلة وراءها رحلة.»",
    steps: "1. وثّق حكاية الغوص\n2. طوّر قصة الحملة\n3. جهّز المواد البصرية\n4. تحقق ثقافيًا\n5. حدّد مواعيد النشر",
    timing: "مستمرة، أو ضمن برنامج موسمي مرتبط بالتراث البحري.",
    caution: "لا تعمّم تفاصيل الغوص بين المناطق دون تحقق.",
  },
  {
    id: "dates", title: "ثمار المكان", tag: "النخيل والتمور", region: "central", type: "seasonal", icon: "🌴",
    summary: "حملة تحتفي بالمنتج المحلي، وتُظهر تنوع التمور والحكايات المرتبطة بها.",
    story: "احتفاء بتنوع الثمار والحرفة والعمل المحلي في محتوى معاصر.",
    why: "تناسب الأغذية والهدايا والضيافة والمنتجات المحلية.",
    visual: "ألوان ترابية وخامات من المنتج نفسه، ضمن هوية علامتك.",
    formats: "سلسلة تعريفية، وعبوات خاصة، ووصفات، ومحتوى تذوّق.",
    message: "«من أرضنا، تتجدّد الحكاية.»",
    steps: "1. اختر زاوية ثقافية\n2. دقّق معلومات التمور\n3. ابنِ قصصًا مرئية\n4. افحص المواد\n5. أطلق الحملة في موسمها",
    timing: "موسمية، حسب موسم الحصاد الفعلي والمنطقة.",
    caution: "تحقق من مصدر التمور ومن المعلومات الزراعية قبل النشر.",
  },
  {
    id: "incense", title: "ذاكرة البخور", tag: "البخور والمباخر", region: "all", type: "yearlong", icon: "✨",
    summary: "تجربة قصصية تربط الروائح بالذكريات والتقاليد المتنوعة، دون تنميط.",
    story: "تفاصيل المكان والذاكرة اليومية تصبح قصة حسية.",
    why: "تناسب العطور والضيافة والهدايا ومتاجر أسلوب الحياة.",
    visual: "ملامس دافئة ولقطات قريبة للبخور، مع عناصر هوية علامتك.",
    formats: "مقاطع ريلز، وحملة صور، وبطاقات منتجات، وتجارب في المتجر.",
    message: "«تفاصيل صغيرة، أثرها طويل.»",
    steps: "1. اجمع قصصًا موثوقة\n2. طوّر المحتوى\n3. صوّر المواد\n4. راجع ثقافيًا\n5. انشر",
    timing: "مناسبة طوال العام.",
    caution: "لا تستخدم ادعاءات طبية أو تعميمات ثقافية غير موثقة.",
  },
  {
    id: "heritage", title: "تفاصيل تحكي", tag: "الحرف المحلية", region: "all", type: "yearlong", icon: "🏺",
    summary: "كل شهر تروي العلامة قصة حرفة مختلفة، مع مراعاة خصوصية منطقتها.",
    story: "مساحة مستمرة تُبرز تنوع الثقافة السعودية، بمحتوى يتطور مع الوقت.",
    why: "تناسب العلامات التي تريد حضورًا ثقافيًا لا يقتصر على المواسم.",
    visual: "قالب ثابت بهوية العلامة، تتغير فيه العناصر الثقافية الموثقة.",
    formats: "سلسلة شهرية، ومقابلات قصيرة، ومحتوى تثقيفي، وتجارب مشتركة.",
    message: "«كل شهر، حكاية جديدة.»",
    steps: "1. بناء تقويم شهري\n2. تحديد مصادر ثقافية\n3. إنتاج المحتوى\n4. فحصه\n5. جدولة الحلقات",
    timing: "برنامج ممتد طوال العام.",
    caution: "احصل على الموافقات قبل استخدام صور الأشخاص والحرفيين أو أعمالهم.",
  },
];

/** English text for each concept, keyed by id. The Arabic in CONCEPTS stays the canonical (stored) version. */
const CONCEPTS_EN = {
  rose: {
    title: "Essence of Taif", tag: "Taif rose",
    summary: "The story of the Taif rose as a sensory experience that brings out your product's authenticity.",
    story: "A campaign inspired by the Taif rose's ties to its land and craft, linking scent to story and memory.",
    why: "Suits fragrance, beauty and premium brands, and adapts to the brand's identity rather than replacing it.",
    visual: "Close-ups of roses, natural materials and the brand's current colours with a touch of rose tones.",
    formats: "A short video on the journey from rose to scent, product story cards, limited-edition packaging and behind-the-scenes content.",
    message: "“Every scent has a story, and every story has a place.”",
    steps: "1. Verify the cultural source\n2. Write the campaign story\n3. Prepare designs and production\n4. Check the content before publishing\n5. Schedule the launch",
    timing: "Seasonal: tie the campaign to the rose season once its official dates are confirmed.",
    caution: "Check facts about the season and distillation, and don't claim your product contains a local ingredient without proof.",
  },
  rawashin: {
    title: "Windows of Story", tag: "Rawashin of Jeddah",
    summary: "A visual series that uses the lines of Hejazi rawashin as a contemporary frame for your marketing stories.",
    story: "Every window has a story: we use the idea of windows and their architectural detail to show different sides of your brand.",
    why: "Suits brands that rely on visual content and packaging, while keeping their logo and colours.",
    visual: "Geometric frames inspired by rawashin, shadows and abstract wooden layers, without copying specific motifs at random.",
    formats: "A serial post template, packaging, reels and interactive stories.",
    message: "“Every window opens a story.”",
    steps: "1. Document the architectural reference\n2. Choose elements to draw on\n3. Develop visual templates\n4. Review culturally\n5. Publish the series",
    timing: "Works all year round; an episode can be tied to a related local occasion.",
    caution: "Don't attribute architectural elements to a particular region before checking the source.",
  },
  coffee: {
    title: "The Scent of Hospitality", tag: "Saudi coffee",
    summary: "Content and a customer experience that link the Saudi spirit of welcome to the moments the product is used.",
    story: "Generosity and hospitality as a human story, not just a picture of the dallah.",
    why: "Adapts to hospitality, fragrance, retail and services.",
    visual: "Warm scenes, moments of meeting and sharing, and colours consistent with the brand identity.",
    formats: "A story series, gift card messages, an in-store experience and community content.",
    message: "“A welcome is a feeling that stays.”",
    steps: "1. Define the story angle\n2. Write the messages\n3. Produce sample content\n4. Review culturally\n5. Set a regular publishing plan",
    timing: "Ongoing all year, with episodes tailored to occasions.",
    caution: "Don't reduce the Kingdom's diverse cultures to a single form of hospitality.",
  },
  sadu: {
    title: "Threads of Our Heritage", tag: "Sadu",
    summary: "A design idea that blends your brand's style with rhythmic patterns inspired by Sadu weaving.",
    story: "A journey from craft to contemporary design that celebrates handwork and skill.",
    why: "Suits fashion, gifts, packaging, accessories and educational experiences.",
    visual: "Abstract decorative grids, geometric rhythms and woven textures within your brand colours.",
    formats: "Packaging, product pages, an educational video and collaborations with artisans.",
    message: "“Details woven to be told.”",
    steps: "1. Define the Sadu reference\n2. Consult specialists where needed\n3. Create original artwork\n4. Review the usage\n5. Launch the experience",
    timing: "Works all year round and can be tied to craft exhibitions.",
    caution: "Respect artisans' rights and don't copy protected work without permission.",
  },
  asiri: {
    title: "Colours of the Roots", tag: "Al-Qatt Al-Asiri",
    summary: "Inspiration for an event or art campaign built on the stories and colours of Al-Qatt Al-Asiri.",
    story: "A contemporary creative story that brings out mural art and crafts.",
    why: "Suits the arts, hospitality, experiences and heritage occasions.",
    visual: "Colourful geometric compositions in their own visual style, not a copy of a specific artwork.",
    formats: "An interactive workshop, a documentary video, art content and space design.",
    message: "“Colours that tell the roots of a place.”",
    steps: "1. Find a reliable reference\n2. Work with an artist or specialist\n3. Design the experience\n4. Review culture and rights\n5. Launch",
    timing: "Can be scheduled around a cultural event with confirmed dates, or run on its own.",
    caution: "Don't reproduce the artists' work without permission, and credit the source of inspiration.",
  },
  pearls: {
    title: "The Pearl Journey", tag: "Gulf maritime heritage",
    summary: "A series of stories about searching, patience and craft in the Eastern Province's maritime heritage.",
    story: "The pearl journey as a creative metaphor for quality and care in the details.",
    why: "Suits jewellery, gifts, premium products and tourism experiences.",
    visual: "Calm tones and sea textures, with original elements inspired by the craft.",
    formats: "Story-led content, landing pages, packaging and a small exhibition.",
    message: "“Behind every detail is a journey.”",
    steps: "1. Document the pearl-diving story\n2. Develop the campaign story\n3. Prepare visual materials\n4. Check culturally\n5. Schedule publishing",
    timing: "Ongoing, or part of a seasonal programme linked to maritime heritage.",
    caution: "Don't generalise diving practices across regions without checking.",
  },
  dates: {
    title: "Fruits of the Land", tag: "Palms and dates",
    summary: "A campaign that celebrates local produce and shows the variety of dates and their stories.",
    story: "Celebrates the variety of the harvest, the craft and local work in contemporary content.",
    why: "Suits food, gifts, hospitality and local products.",
    visual: "Earthy colours and textures from the product itself, within your brand identity.",
    formats: "An introductory series, special packaging, recipes and tasting content.",
    message: "“From our land, the story grows anew.”",
    steps: "1. Choose a cultural angle\n2. Check facts about the dates\n3. Build visual stories\n4. Review the materials\n5. Launch in season",
    timing: "Seasonal, following the actual harvest and region.",
    caution: "Verify where the dates come from and any farming facts before publishing.",
  },
  incense: {
    title: "Memory of Incense", tag: "Incense and burners",
    summary: "A story-led experience linking scents to memories and diverse traditions, without stereotyping.",
    story: "Everyday details of place and memory become a sensory story.",
    why: "Suits fragrance, hospitality, gifts and lifestyle stores.",
    visual: "Warm textures and close-ups of incense, with your brand's own elements.",
    formats: "Reels, a photo campaign, product cards and in-store experiences.",
    message: "“Small details, lasting impressions.”",
    steps: "1. Gather reliable stories\n2. Develop the content\n3. Shoot the materials\n4. Cultural review\n5. Publish",
    timing: "Works all year round.",
    caution: "Don't use medical claims or undocumented cultural generalisations.",
  },
  heritage: {
    title: "Details That Speak", tag: "Local crafts",
    summary: "Each month the brand tells the story of a different craft, respecting the character of its region.",
    story: "An ongoing space that highlights Saudi cultural diversity, with content that grows over time.",
    why: "Suits brands that want a cultural presence beyond the seasons.",
    visual: "A fixed brand template in which the documented cultural elements change.",
    formats: "A monthly series, short interviews, educational content and joint experiences.",
    message: "“Every month, a new story.”",
    steps: "1. Build a monthly calendar\n2. Identify cultural sources\n3. Produce the content\n4. Review it\n5. Schedule the episodes",
    timing: "A programme that runs all year.",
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
