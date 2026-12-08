// Bilingual directory of LIS research databases and discovery platforms.
// Every field is stated conservatively from each platform's own public
// information; access and registration notes avoid absolute claims.
// `verified` is the date each entry was last checked (YYYY-MM-DD).
export const DATABASES = [
  {
    id: "db-google-scholar",
    category: "academic-search",
    name: { ar: "جوجل سكولار", en: "Google Scholar" },
    url: "https://scholar.google.com/",
    purpose: {
      ar: "محرك بحث يفهرس الأوراق والأطروحات والتقارير والكتب الأكاديمية عبر الناشرين والمستودعات.",
      en: "A search engine indexing scholarly papers, theses, preprints, and books across publishers and repositories.",
    },
    coverage: {
      ar: "تخصصات متعددة، من بينها علم المعلومات والمكتبات.",
      en: "Multidisciplinary, including library and information science.",
    },
    materials: {
      ar: "مقالات محكمة، أعمال مؤتمرات، أطروحات، مسودات، وقرضانات قضائية ومنهجيات.",
      en: "Journal articles, conference papers, theses, preprints, and citations.",
    },
    searchFeatures: {
      ar: "بحث بالكلمات، تصفية بالسنة والمؤلف والمجلة، وسلسلة الاستشهادات.",
      en: "Keyword search, year/author/journal filters, citation chaining.",
    },
    accessModel: "free",
    registration: {
      ar: "لا يتطلب حسابًا للبحث؛ حساب جوجل يفعّل المكتبة الشخصية والتنبيهات.",
      en: "No account needed to search; a Google account enables the personal library and alerts.",
    },
    fullText: {
      ar: "يرشد إلى صفحات الناشر أو النسخ المجانية عند توفرها؛ قد تُقف خلف جدار بعض النسخ.",
      en: "Links to publisher pages or free copies where available; some versions remain paywalled.",
    },
    lisUse: {
      ar: "نقطة انطلاق سريعة لتتبع الاستشهادات والعثور على نسخ مجانية من الأبحاث.",
      en: "A quick starting point for citation chasing and locating free copies of research.",
    },
    verified: "2026-12-05",
  },
  {
    id: "db-worldcat",
    category: "library-catalogs",
    name: { ar: "وورلد كات", en: "WorldCat" },
    url: "https://search.worldcat.org/",
    purpose: {
      ar: "فهرس جماعي موحد لمجموعات آلاف المكتبات حول العالم.",
      en: "A unified catalogue of the collections of thousands of libraries worldwide.",
    },
    coverage: { ar: "كل التخصصات، بمواد بأكثر من 470 لغة.", en: "All subjects, in materials across 470+ languages." },
    materials: {
      ar: "كتب، دوريات، رسائل، مواد سمعية بصرية، وموارد رقمية.",
      en: "Books, journals, theses, audiovisual materials, and digital resources.",
    },
    searchFeatures: {
      ar: "بحث بالعنوان أو المؤلف أو الرقم المعياري، وتحديد الموقع الجغرافي للمكتبات الحائزة.",
      en: "Title/author/ISBN search, with geographic location of holding libraries.",
    },
    accessModel: "free",
    registration: {
      ar: "بحث مجاني؛ إنشاء حساب مجاني يتيح إنشاء قوائم ومراجعات.",
      en: "Searching is free; a free account allows creating lists and reviews.",
    },
    fullText: {
      ar: "يؤشر على وجود المادة في مكتبة، ولا يقدم النص الكامل بحد ذاته.",
      en: "Indicates library holdings rather than providing full text itself.",
    },
    lisUse: {
      ar: "مرجع أساسي لتحقيق الببليوجرافيا وتحديد مواقع النسخ.",
      en: "A core tool for bibliographic verification and locating copies.",
    },
    verified: "2026-12-05",
  },
  {
    id: "db-lista",
    category: "lis-databases",
    name: { ar: "قاعدة LISTA لمكتبات المعلومات", en: "LISTA (Library, Information Science & Technology Abstracts)" },
    url: "https://www.ebsco.com/products/research-databases/library-information-science-technology-abstracts",
    purpose: {
      ar: "قاعدة بيانات متخصصة بالفهرسة والملخصات في علوم المعلومات والمكتبات.",
      en: "A specialised abstracting and indexing database for library and information science.",
    },
    coverage: { ar: "علم المكتبات، الفهرسة، إدارة المعلومات، وتقنية المكتبات.", en: "Library science, cataloguing, information management, and library technology." },
    materials: {
      ar: "مقالات دوريات، أعمال مؤتمرات، تقارير، وأطروحات.",
      en: "Journal articles, conference proceedings, reports, and theses.",
    },
    searchFeatures: {
      ar: "بحث متقدم وحقول محددة عبر واجهات EBSCO؛ تغطية فهرسية تمتد لعقود.",
      en: "Advanced fielded search via EBSCO interfaces, with decades of indexed coverage.",
    },
    accessModel: "freemium",
    registration: {
      ar: "النسخة المجانية عبر منصة «الشعلة» تقدم فهرسة وملخصات؛ الوصول الكامل عبر اشتراكات المؤسسات.",
      en: "A free version (via the 'Flame' platform) offers indexing and abstracts; full access is via institutional subscription.",
    },
    fullText: {
      ar: "الملخصات متاحة على نطاق واسع؛ النصوص الكاملة حسب الاشتراك.",
      en: "Abstracts widely available; full texts depend on subscription.",
    },
    lisUse: {
      ar: "المرجع الأساسي لمراجعة أدبيات التخصص بالإنجليزية.",
      en: "The core tool for reviewing English-language LIS literature.",
    },
    verified: "2026-12-05",
  },
  {
    id: "db-doaj",
    category: "open-access",
    name: { ar: "دليل المجلات مفتوحة الوصول", en: "Directory of Open Access Journals (DOAJ)" },
    url: "https://doaj.org/",
    purpose: {
      ar: "دليل مستقل للمجلات العلمية المحكمة مفتوحة الوصول.",
      en: "An independent directory of quality-controlled open-access scholarly journals.",
    },
    coverage: { ar: "كل التخصصات، وتشمل مجلات علم المعلومات.", en: "All disciplines, including LIS journals." },
    materials: {
      ar: "مقالات مجلات محكمة مفتوحة الوصول بالكامل.",
      en: "Fully open-access peer-reviewed journal articles.",
    },
    searchFeatures: {
      ar: "بحث بالمجلة أو المقال، وتصفية بالموضوع والترخيص واللغة.",
      en: "Journal and article search with subject, licence, and language filters.",
    },
    accessModel: "open",
    registration: { ar: "لا يتطلب تسجيلًا للبحث أو القراءة.", en: "No registration needed to search or read." },
    fullText: { ar: "النص الكامل متاح مجانًا لكل الإدخالات.", en: "Full text is free for all indexed entries." },
    lisUse: {
      ar: "للعثور على مجلات مفتوحة موثوقة للنشر والقراءة في التخصص.",
      en: "For finding reliable open-access journals for reading and publishing in LIS.",
    },
    verified: "2026-12-05",
  },
  {
    id: "db-openalex",
    category: "analytics",
    name: { ar: "أوبن أليكس", en: "OpenAlex" },
    url: "https://openalex.org/",
    purpose: {
      ar: "فهرس مفتوح للكيانات البحثية: أعمال، مؤلفون، مؤسسات، ومجلات.",
      en: "An open index of research entities: works, authors, institutions, and journals.",
    },
    coverage: { ar: "تخصصات متعددة مع بيانات وصفية غنية.", en: "Multidisciplinary with rich metadata." },
    materials: {
      ar: "أعمال بحثية مع بياناتها الوصفية والاستشهادية.",
      en: "Research works with their metadata and citation links.",
    },
    searchFeatures: {
      ar: "واجهة برمجية مجانية وبحث عبر الموقع، وتصفية حسب الكيان.",
      en: "A free API plus website search, filterable by entity.",
    },
    accessModel: "open",
    registration: { ar: "لا يتطلب تسجيلًا؛ المفتاح مطلوب للبريد للطلبات المكثفة فقط.", en: "No registration; an email for API courtesy pooling is optional." },
    fullText: { ar: "يوفر وصفًا وروابط؛ النص الكامل حسب مصدر المادة.", en: "Provides metadata and links; full text depends on the source." },
    lisUse: {
      ar: "لتحليل البيانات الببليومترية واستكشاف شبكات الاستشهاد.",
      en: "For bibliometric analysis and exploring citation networks.",
    },
    verified: "2026-12-05",
  },
  {
    id: "db-crossref",
    category: "data-platforms",
    name: { ar: "كروس ريف", en: "Crossref" },
    url: "https://www.crossref.org/",
    purpose: {
      ar: "وكالة تسجيل الرقم المعياري للأشياء DOI، تربط الأعمال البحثية ببياناتها الوصفية.",
      en: "The DOI registration agency linking scholarly works to their metadata.",
    },
    coverage: { ar: "كل التخصصات عبر الناشرين المشاركين.", en: "All disciplines via participating publishers." },
    materials: {
      ar: "بيانات وصفية للمنشورات وعلاقات الاستشهاد.",
      en: "Publication metadata and citation relations.",
    },
    searchFeatures: {
      ar: "بحث مجاني عبر واجهة برمجية وأداة استعلام البيانات الوصفية.",
      en: "Free API and metadata query tool for lookups.",
    },
    accessModel: "open",
    registration: { ar: "البحث والاستعلام المجاني؛ العضوية للناشرين فقط.", en: "Free searching and querying; membership applies to publishers." },
    fullText: { ar: "لا يقدم نصوصًا؛ يوفر بيانات وصفية وروابط.", en: "Does not host texts; provides metadata and links." },
    lisUse: {
      ar: "للتحقق من معرفات DOI وتنظيف البيانات الببليوجرافية.",
      en: "For verifying DOIs and cleaning bibliographic data.",
    },
    verified: "2026-12-05",
  },
  {
    id: "db-core",
    category: "repositories",
    name: { ar: "كور CORE", en: "CORE" },
    url: "https://core.ac.uk/",
    purpose: {
      ar: "أكبر مجمّع لأبحاث الوصول المفتوح من المستودعات والمجلات.",
      en: "The largest aggregator of open-access research from repositories and journals.",
    },
    coverage: { ar: "تخصصات متعددة، بمحتوى من مئات المستودعات.", en: "Multidisciplinary, drawing from hundreds of repositories." },
    materials: { ar: "أوراق بحثية ورسائل مفتوحة الوصول.", en: "Open-access papers and theses." },
    searchFeatures: {
      ar: "بحث نصي كامل داخل المستندات، وواجهة برمجية وبيانات مجموعات.",
      en: "Full-text search across documents, plus an API and dataset access.",
    },
    accessModel: "freemium",
    registration: {
      ar: "الاستخدام الفردي مجاني؛ الخدمات المتقدمة للباحثين (API ومجموعات البيانات) عبر خطط مدفوعة.",
      en: "Individual use is free; advanced researcher services (API, datasets) come via paid plans.",
    },
    fullText: { ar: "يقدم النص الكامل للمواد مفتوحة الوصول.", en: "Provides full text for open-access materials." },
    lisUse: {
      ar: "لتنزيل نصوص كاملة مفتوحة من مستودعات متعددة من مكان واحد.",
      en: "For downloading open full texts from multiple repositories in one place.",
    },
    verified: "2026-12-05",
  },
  {
    id: "db-oatd",
    category: "thesis-databases",
    name: { ar: "أرشيف الأطروحات المفتوحة OATD", en: "Open Access Theses and Dissertations (OATD)" },
    url: "https://oatd.org/",
    purpose: {
      ar: "محرك بحث لأطروحات الماجستير والدكتوراه من المستودعات المفتوحة.",
      en: "A search engine for graduate theses and dissertations from open repositories.",
    },
    coverage: { ar: "تخصصات متعددة، بمحتوى من مستودعات جامعية.", en: "Multidisciplinary, sourced from university repositories." },
    materials: { ar: "أطروحات ماجستير ودكتوراه بنصها الكامل.", en: "Master's and doctoral theses with full text." },
    searchFeatures: {
      ar: "بحث بالكلمات وتصفية بالتاريخ والمستوى الدراسي واللغة.",
      en: "Keyword search with date, degree level, and language filters.",
    },
    accessModel: "open",
    registration: { ar: "لا يتطلب تسجيلًا.", en: "No registration required." },
    fullText: { ar: "يرتبط بالنسخ الكاملة المتاحة في المستودعات المصدر.", en: "Links to full copies in source repositories." },
    lisUse: {
      ar: "لمراجعة الأدبيات في الأطروحات ودراسات المنهجية.",
      en: "For literature reviews and methodological studies in theses.",
    },
    verified: "2026-12-05",
  },
  {
    id: "db-opendoar",
    category: "repositories",
    name: { ar: "دليل المستودعات مفتوحة الوصول OpenDOAR", en: "Directory of Open Access Repositories (OpenDOAR)" },
    url: "https://v2.sherpa.ac.uk/opendoar/",
    purpose: {
      ar: "دليل جودة لمستودعات البحث مفتوحة الوصول حول العالم.",
      en: "A quality-assured directory of open-access research repositories worldwide.",
    },
    coverage: { ar: "تخصصات متعددة، مع وصف سياسات كل مستودع.", en: "Multidisciplinary, with each repository's policy profile." },
    materials: {
      ar: "مستودعات مؤسسات وتخصصات، ومحتواها وصلاحيات إعادة استخدامها.",
      en: "Institutional and disciplinary repositories, their content and reuse policies.",
    },
    searchFeatures: {
      ar: "بحث وتصفية بالموقع والمحتوى والبرمجيات.",
      en: "Search and filter by region, content type, and software.",
    },
    accessModel: "open",
    registration: { ar: "لا يتطلب تسجيلًا.", en: "No registration required." },
    fullText: { ar: "دليل للمستودعات، وليس استضافة للنصوص.", en: "A directory of repositories, not a host of texts." },
    lisUse: {
      ar: "لاختيار مستودعات موثوقة عند بناء سياسات الوصول المفتوح.",
      en: "For identifying reputable repositories when building open-access policies.",
    },
    verified: "2026-12-05",
  },
];

// Arabic–English LIS terminology used across the site.
export const TERMINOLOGY = [
  { ar: "الببليوغرافيا", en: "Bibliography", gloss: { ar: "قائمة منظمه للمراجع.", en: "An organised list of references." } },
  { ar: "الفهرسة", en: "Cataloguing", gloss: { ar: "توصيف المواد وفق قواعد موحدة.", en: "Describing materials under unified rules." } },
  { ar: "التصنيف", en: "Classification", gloss: { ar: "ترتيب المواد في فئات منهجية.", en: "Arranging materials into systematic categories." } },
  { ar: "الميتاداتا", en: "Metadata", gloss: { ar: "بيانات وصفية عن المورد.", en: "Descriptive data about a resource." } },
  { ar: "الوصول المفتوح", en: "Open Access", gloss: { ar: "توفير البحوث مجانًا عبر الإنترنت.", en: "Free online availability of research." } },
  { ar: "المستودع المؤسسي", en: "Institutional Repository", gloss: { ar: "أرشيف رقمي لمخرجات مؤسسة.", en: "A digital archive of an institution's output." } },
  { ar: "الرقم المعياري للوثيقة", en: "DOI", gloss: { ar: "معرف رقمي دائم للمستندات.", en: "A persistent digital identifier for documents." } },
  { ar: "خدمة المراجع", en: "Reference Service", gloss: { ar: "مساعدة المستفيدين في الوصول للمعلومات.", en: "Assisting users in finding information." } },
  { ar: "استرجاع المعلومات", en: "Information Retrieval", gloss: { ar: "علم إيجاد المعلومات ضمن مجموعات.", en: "The science of finding information within collections." } },
  { ar: "الفهرس الاستشهادي", en: "Citation Index", gloss: { ar: "قاعدة تربط الأبحاث باستشهاداتها.", en: "A database linking papers to their citations." } },
];

export function findDatabase(id) {
  return DATABASES.find((d) => d.id === id);
}

export function relatedDatabases(db) {
  return DATABASES.filter((d) => d.id !== db.id && d.accessModel === db.accessModel).slice(0, 3);
}
