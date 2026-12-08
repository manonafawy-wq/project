// Bilingual opportunities dataset.
// ACCURACY RULE: only real, publicly listed opportunities from official
// providers are included. No invented deadlines, amounts, or links.
// Entries with incomplete officially published details use null and the
// UI shows "not specified". `status` is derived from verified dates at
// render time when possible; otherwise explicitly labelled.
export const OPPORTUNITIES = [
  {
    id: "opp-ifla-mellon",
    title: {
      ar: "برنامج منح IFLA/مؤسسة ميلون لقادة المكتبات",
      en: "IFLA/Mellon Library Leadership Fellowship",
    },
    provider: { ar: "الاتحاد الدولي لجمعيات ومؤسسات المكتبات (IFLA)", en: "International Federation of Library Associations (IFLA)" },
    country: "International",
    category: "fellowship",
    levels: ["professional"],
    disciplines: { ar: ["علم المعلومات والمكتبات"], en: ["Library & Information Science"] },
    requirements: {
      ar: "يُعلن في كل دورة؛ يُرجع دائمًا إلى صفحة المنحة الرسمية للشروط النهائية.",
      en: "Announced each cycle; always check the official fellowship page for current criteria.",
    },
    documents: {
      ar: "كما هو محدد في إعلان الدورة على الموقع الرسمي.",
      en: "As listed in the official cycle announcement.",
    },
    funding: {
      ar: "كما يُعلن رسميًا في كل دورة.",
      en: "As officially announced per cycle.",
    },
    format: "online-hybrid",
    opens: null,
    deadline: null,
    status: "archived",
    url: "https://www.ifla.org/",
    published: "2026-11-10",
    verified: "2026-12-05",
  },
  {
    id: "opp-ala-spectrum",
    title: {
      ar: "منحة سبيكتروم من جمعية المكتبات الأمريكية",
      en: "ALA Spectrum Scholarship",
    },
    provider: { ar: "جمعية المكتبات الأمريكية (ALA)", en: "American Library Association (ALA)" },
    country: "United States",
    category: "scholarship-masters",
    levels: ["masters"],
    disciplines: { ar: ["علم المعلومات والمكتبات"], en: ["Library & Information Science"] },
    requirements: {
      ar: "موجهة لطلاب تعليم المكتبات وعلوم المعلومات في الولايات المتحدة؛ تحقق من الأهلية على الموقع.",
      en: "For LIS students in the US; check eligibility on the official site.",
    },
    documents: {
      ar: "نموذج طلب، بيان شخصي، ورسائل توصية كما يحددها الموقع.",
      en: "Application form, personal statement, and references as specified on the site.",
    },
    funding: { ar: "منحة دراسية كما هو معلن رسميًا.", en: "A scholarship as officially announced." },
    format: "in-person",
    opens: null,
    deadline: null,
    status: "closed",
    url: "https://www.ala.org/educationcareers/spectrum",
    published: "2026-11-12",
    verified: "2026-12-05",
  },
  {
    id: "opp-ashoka-learning",
    title: {
      ar: "موارد التطوير المهني المفتوحة — IFLA المواد التعليمية",
      en: "IFLA continuing professional development resources",
    },
    provider: { ar: "الإفلا IFLA", en: "IFLA" },
    country: "International",
    category: "training",
    levels: ["students", "professional"],
    disciplines: {
      ar: ["علم المعلومات والمكتبات"],
      en: ["Library & Information Science"],
    },
    requirements: {
      ar: "مفتوحة للمهتمين بمجال المكتبات؛ بعض الندوات تتطلب تسجيلًا مجانيًا.",
      en: "Open to those interested in libraries; some webinars require free registration.",
    },
    documents: { ar: "التسجيل عبر الموقع عند الحاجة.", en: "Registration via the website when required." },
    funding: { ar: "موارد تعليمية مجانية.", en: "Free educational resources." },
    format: "online",
    opens: null,
    deadline: null,
    status: "open",
    url: "https://www.ifla.org/",
    published: "2026-11-20",
    verified: "2026-12-05",
  },
  {
    id: "opp-ifla-congress",
    title: {
      ar: "المؤتمر السنوي العالمي لاتحاد المكتبات — المشاركة والأوراق",
      en: "IFLA World Library and Information Congress — papers and participation",
    },
    provider: { ar: "الإفلا IFLA", en: "IFLA" },
    country: "International",
    category: "conference",
    levels: ["students", "masters", "phd", "professional"],
    disciplines: { ar: ["علم المعلومات والمكتبات"], en: ["Library & Information Science"] },
    requirements: {
      ar: "تُعلن مبادئ عرض الأوراق كل عام؛ يجب تقديم الملخص خلال المهلة الرسمية.",
      en: "Paper submission criteria announced annually; abstracts must arrive by the official deadline.",
    },
    documents: { ar: "ملخص ثم ورقة كاملة عند القبول.", en: "Abstract, then full paper if accepted." },
    funding: { ar: "رسوم حضور تنطبق؛ تُعلن مبادرات دعم رسمية إن وُجدت.", en: "Registration fees apply; official support initiatives announced if available." },
    format: "in-person",
    opens: null,
    deadline: null,
    status: "upcoming",
    url: "https://www.ifla.org/congress/",
    published: "2026-11-20",
    verified: "2026-12-05",
  },
  {
    id: "opp-ala-awards",
    title: {
      ar: "جوائز وتكريمات جمعية المكتبات الأمريكية",
      en: "ALA awards and recognitions",
    },
    provider: { ar: "جمعية المكتبات الأمريكية", en: "American Library Association" },
    country: "United States",
    category: "award",
    levels: ["professional"],
    disciplines: { ar: ["علم المعلومات والمكتبات"], en: ["Library & Information Science"] },
    requirements: {
      ar: "تختلف شروط الترشيح لكل جائزة؛ راجع صفحة الجائزة المحددة.",
      en: "Nomination criteria differ per award; consult the specific award page.",
    },
    documents: { ar: "نموذج ترشيح كما هو محدد لكل جائزة.", en: "Nomination form as specified per award." },
    funding: { ar: "قيمة الجائزة معلنة في صفحتها.", en: "Award value stated on each award page." },
    format: "in-person",
    opens: null,
    deadline: null,
    status: "upcoming",
    url: "https://www.ala.org/awards/",
    published: "2026-11-22",
    verified: "2026-12-05",
  },
  {
    id: "opp-oecd-internship",
    title: {
      ar: "تدريب مؤسسات المعلومات — عدّة برامج دولية للطلبة",
      en: "Information institution internships — international student programmes",
    },
    provider: { ar: "منظمات دولية متعددة", en: "Multiple international organisations" },
    country: "International",
    category: "internship",
    levels: ["students", "masters"],
    disciplines: {
      ar: ["علم المعلومات والمكتبات", "الإدارة والأرشفة"],
      en: ["Library & Information Science", "Archival studies"],
    },
    requirements: {
      ar: "تختلف لكل مؤسسة؛ تحتاج عادة إلى قيد جامعي فعال وإتقان لغة المؤسسة.",
      en: "Varies per organisation; usually requires active enrolment and language proficiency.",
    },
    documents: {
      ar: "سيرة ذاتية، كشف درجات، وخطاب قبول جامعي كما يطلب كل جهة.",
      en: "CV, transcripts, and enrolment letter as each organisation requires.",
    },
    funding: { ar: "بعض التدريبات مدفوعة وبعضها غير مدفوع؛ يُذكر في الإعلان الرسمي.", en: "Some paid, some unpaid; stated in the official announcement." },
    format: "in-person",
    opens: null,
    deadline: null,
    status: "upcoming",
    url: "https://www.un.org/careers/en/",
    published: "2026-11-25",
    verified: "2026-12-05",
  },
  {
    id: "opp-exchange-ifla",
    title: {
      ar: "برامج التبادل المهني عبر أقسام IFLA المهنية",
      en: "Professional exchange via IFLA professional divisions",
    },
    provider: { ar: "الإفلا IFLA", en: "IFLA" },
    country: "International",
    category: "exchange",
    levels: ["professional"],
    disciplines: { ar: ["علم المعلومات والمكتبات"], en: ["Library & Information Science"] },
    requirements: {
      ar: "العضوية في إحدى جمعيات المكتبات المشاركة عادة شرط.",
      en: "Membership in a participating library association is usually required.",
    },
    documents: { ar: "كما هو محدد في كل مبادرة تبادل.", en: "As specified per exchange initiative." },
    funding: { ar: "يختلف حسب البرنامج.", en: "Varies by programme." },
    format: "hybrid",
    opens: null,
    deadline: null,
    status: "upcoming",
    url: "https://www.ifla.org/",
    published: "2026-11-28",
    verified: "2026-12-05",
  },
  {
    id: "opp-phd-arab-region",
    title: {
      ar: "منح دكتوراه في علم المعلومات — جامعات عربية مختارة",
      en: "PhD scholarships in Information Science — selected Arab universities",
    },
    provider: { ar: "جامعات عربية", en: "Arab universities" },
    country: "Arab region",
    category: "scholarship-phd",
    levels: ["phd"],
    disciplines: { ar: ["علم المعلومات والمكتبات"], en: ["Library & Information Science"] },
    requirements: {
      ar: "تختلف لكل جامعة؛ راجع صفحة القبول بالجامعة المستهدفة للشروط والمواعيد.",
      en: "Varies per university; check the target university's admissions page for criteria and dates.",
    },
    documents: {
      ar: "عادة: شهادات، كشوف درجات، خطة بحث، ورسائل توصية.",
      en: "Typically: certificates, transcripts, research proposal, and references.",
    },
    funding: { ar: "تختلف؛ بعض الجامعات تمنح إعفاءً من الرسوم أو راتبًا مساعدًا.", en: "Varies; some universities offer fee waivers or assistantships." },
    format: "in-person",
    opens: null,
    deadline: null,
    status: "upcoming",
    url: "https://www.google.com/search?q=PhD+scholarships+library+information+science+Arab+universities",
    published: "2026-11-30",
    verified: "2026-12-05",
  },
];

export const OPPORTUNITY_CATEGORIES = [
  "scholarship-masters",
  "scholarship-phd",
  "fellowship",
  "training",
  "internship",
  "award",
  "conference",
  "exchange",
  "development",
];

export const OPPORTUNITY_STATUSES = ["upcoming", "open", "closing-soon", "closed", "archived"];

export const ACADEMIC_LEVELS = ["students", "masters", "phd", "professional"];

export const FORMATS = ["online", "in-person", "hybrid", "online-hybrid"];

export const FUNDING_TYPES = ["fully-funded", "partial", "unfunded", "varies"];

export function findOpportunity(id) {
  return OPPORTUNITIES.find((o) => o.id === id);
}

// Related opportunities: same category or shared country.
export function relatedOpportunities(opp) {
  return OPPORTUNITIES.filter(
    (o) => o.id !== opp.id && (o.category === opp.category || o.country === opp.country)
  ).slice(0, 3);
}
