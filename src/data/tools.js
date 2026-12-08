// Bilingual directory of professional LIS tools.
// Access models are stated conservatively; verify pricing on each
// official site before relying on it.
export const TOOLS = [
  {
    id: "tool-zotero",
    name: { ar: "زوتيرو", en: "Zotero" },
    category: "reference",
    url: "https://www.zotero.org/",
    description: {
      ar: "أداة مجانية مفتوحة المصدر لجمع المراجع وتنظيمها وتوثيقها تلقائيًا.",
      en: "A free, open-source tool to collect, organise, and automatically cite references.",
    },
    purpose: {
      ar: "إدارة المراجع الشخصية والاستشهاد أثناء الكتابة.",
      en: "Managing personal references and citing while writing.",
    },
    accessModel: "freemium",
    useCase: {
      ar: "بناء مكتبة مراجعك ومزامنتها واستشهادها داخل محرر النصوص.",
      en: "Building a synced reference library and citing inside a word processor.",
    },
    verified: "2026-12-05",
  },
  {
    id: "tool-mendeley",
    name: { ar: "منديلي", en: "Mendeley" },
    category: "reference",
    url: "https://www.mendeley.com/",
    description: {
      ar: "منظم مراجع ومدير أوراق بحثية من إلزفير، يشمل شبكة بحثية.",
      en: "A reference manager and PDF organiser from Elsevier, with a researcher network.",
    },
    purpose: { ar: "تنظيم الأوراق والتعاون داخل مجموعات بحثية.", en: "Organising papers and collaborating in groups." },
    accessModel: "freemium",
    useCase: {
      ar: "تخزين الأوراق وقراءتها وتأشيرها ومشاركتها مع فريق بحث.",
      en: "Storing, annotating, and sharing papers with a research team.",
    },
    verified: "2026-12-05",
  },
  {
    id: "tool-bibtex",
    name: { ar: "JabRef — مدير ملفات BibTeX", en: "JabRef — BibTeX reference manager" },
    category: "citation",
    url: "https://www.jabref.org/",
    description: {
      ar: "مدير مراجع مفتوح المصدر يعمل بملفات BibTeX و LaTeX.",
      en: "An open-source reference manager built around BibTeX and LaTeX files.",
    },
    purpose: { ar: "إدارة مراجع LaTeX بدقة.", en: "Managing LaTeX references precisely." },
    accessModel: "free",
    useCase: { ar: "إعداد مراجع الرسائل العلمية بصيغة BibTeX.", en: "Preparing thesis bibliographies in BibTeX." },
    verified: "2026-12-05",
  },
  {
    id: "tool-overleaf",
    name: { ar: "أوفرليف", en: "Overleaf" },
    category: "writing",
    url: "https://www.overleaf.com/",
    description: {
      ar: "محرر LaTeX تعاوني سحابي لإعداد الأوراق والرسائل العلمية.",
      en: "A collaborative cloud LaTeX editor for papers and theses.",
    },
    purpose: { ar: "كتابة الأبحاث بصيغة LaTeX مع زملاءك.", en: "Writing research in LaTeX with collaborators." },
    accessModel: "freemium",
    useCase: { ar: "التحرير المشترك لرسالة أو ورقة بقالب جامعي.", en: "Co-editing a thesis or paper with a university template." },
    verified: "2026-12-05",
  },
  {
    id: "tool-connected-papers",
    name: { ar: "كونيكتد بيبيرز", en: "Connected Papers" },
    category: "discovery",
    url: "https://www.connectedpapers.com/",
    description: {
      ar: "أداة بصرية تبني رسمًا بيانيًا للأوراق المرتبطة بأي ورقة بداية.",
      en: "A visual tool building a graph of papers related to any starting paper.",
    },
    purpose: { ar: "استكشاف أدبيات مجهولة عبر شبكات التشابه.", en: "Exploring unfamiliar literature via similarity graphs." },
    accessModel: "freemium",
    useCase: {
      ar: "توسيع مراجعة الأدبيات من ورقة محورية إلى شبكة أوسع.",
      en: "Expanding a literature review outward from a pivotal paper.",
    },
    verified: "2026-12-05",
  },
  {
    id: "tool-openrefine",
    name: { ar: "أوبن ريفاين", en: "OpenRefine" },
    category: "data",
    url: "https://openrefine.org/",
    description: {
      ar: "أداة مفتوحة المصدر لتنظيف البيانات الفوضوية وتوحيدها.",
      en: "An open-source tool for cleaning and reconciling messy data.",
    },
    purpose: { ar: "تنظيف بيانات الفهرسة والميتاداتا المكتبية.", en: "Cleaning cataloguing and library metadata." },
    accessModel: "free",
    useCase: {
      ar: "توحيد أسماء المؤلفين وتنقية السجلات قبل الاستيراد للفهرس.",
      en: "Normalising author names and reconciling records before catalogue import.",
    },
    verified: "2026-12-05",
  },
  {
    id: "tool-archivematica",
    name: { ar: "أركيفيماتيكا", en: "Archivematica" },
    category: "preservation",
    url: "https://www.archivematica.org/",
    description: {
      ar: "نظام مفتوح المصدر للأرشفة الرقمية طويلة الأمد وفق معيار OAIS.",
      en: "An open-source digital preservation system following the OAIS standard.",
    },
    purpose: { ar: "حفظ المجموعات الرقمية على المدى الطويل.", en: "Long-term preservation of digital collections." },
    accessModel: "freemium",
    useCase: {
      ar: "بناء سير عمل أرشفة للمجموعات التاريخية المكتسبة رقميًا.",
      en: "Building a preservation workflow for digitised historical collections.",
    },
    verified: "2026-12-05",
  },
  {
    id: "tool-marcedit",
    name: { ar: "مارك إيديت", en: "MarcEdit" },
    category: "metadata",
    url: "https://marcedit.reeset.net/",
    description: {
      ar: "أداة مجانية لتحرير وتحويل سجلات MARC وبيانات الميتاداتا.",
      en: "A free utility for editing and converting MARC records and metadata.",
    },
    purpose: { ar: "معالجة سجلات الفهرسة بالجملة.", en: "Batch-processing catalogue records." },
    accessModel: "free",
    useCase: {
      ar: "تحويل سجلات MARC إلى صيغ أخرى أو إصلاحها قبل التحميل للفهرس.",
      en: "Converting or fixing MARC records before loading into a catalogue.",
    },
    verified: "2026-12-05",
  },
  {
    id: "tool-tesseract",
    name: { ar: "تيسيراكت — محرك OCR", en: "Tesseract OCR" },
    category: "ocr",
    url: "https://github.com/tesseract-ocr/tesseract",
    description: {
      ar: "محرك تعرف ضوئي على الحروف مفتوح المصدر يدعم أكثر من 100 لغة.",
      en: "An open-source optical character recognition engine supporting 100+ languages.",
    },
    purpose: { ar: "تحويل المستندات الممسوحة إلى نص قابل للبحث.", en: "Turning scanned documents into searchable text." },
    accessModel: "free",
    useCase: { ar: "رقمنة أرشيف ورقي وجعله قابلاً للفهرسة والبحث.", en: "Digitising a paper archive and making it searchable." },
    verified: "2026-12-05",
  },
  {
    id: "tool-koha",
    name: { ar: "كوها", en: "Koha" },
    category: "lms",
    url: "https://koha-community.org/",
    description: {
      ar: "نظام متكامل لإدارة المكتبات مفتوح المصدر، من الفهرسة إلى الإعارة.",
      en: "A full-featured open-source integrated library system, from cataloguing to circulation.",
    },
    purpose: { ar: "تشغيل عمليات المكتبة اليومية.", en: "Running daily library operations." },
    accessModel: "free",
    useCase: { ar: "إدارة الفهرسة والإعارة والمستفيدين في مكتبة صغيرة.", en: "Managing cataloguing, circulation, and patrons in a small library." },
    verified: "2026-12-05",
  },
  {
    id: "tool-dspace",
    name: { ar: "دي سبيس", en: "DSpace" },
    category: "lms",
    url: "https://dspace.lyrasis.org/",
    description: {
      ar: "منصة مفتوحة المصدر لبناء المستودعات المؤسسية للأبحاث والرسائل.",
      en: "Open-source platform for building institutional repositories of research and theses.",
    },
    purpose: { ar: "استضافة مخرجات مؤسستك البحثية.", en: "Hosting your institution's research output." },
    accessModel: "free",
    useCase: { ar: "نشر رسائل وأبحاث الجامعة في مستودع مفتوح.", en: "Publishing university theses and papers in an open repository." },
    verified: "2026-12-05",
  },
  {
    id: "tool-tableau-public",
    name: { ar: "تابلو ببلك", en: "Tableau Public" },
    category: "visualization",
    url: "https://public.tableau.com/",
    description: {
      ar: "منصة مجانية لإنشاء تصورات بصرية تفاعلية للبيانات ونشرها.",
      en: "A free platform for building and publishing interactive data visualisations.",
    },
    purpose: { ar: "تصور إحصاءات المكتبة والاستخدام.", en: "Visualising library and usage statistics." },
    accessModel: "freemium",
    useCase: {
      ar: "عرض لوحات تفاعلية عن إحصاءات الإعارة أو الاستخدام للإدارة.",
      en: "Presenting interactive dashboards of circulation or usage to management.",
    },
    verified: "2026-12-05",
  },
  {
    id: "tool-trello",
    name: { ar: "تريلو", en: "Trello" },
    category: "productivity",
    url: "https://trello.com/",
    description: {
      ar: "أداة لإدارة المشاريع بلوحات وقوائم مهارات مرنة.",
      en: "A project management tool using boards and flexible task lists.",
    },
    purpose: { ar: "تنظيم مهام فريق المكتبة أو مشروع دراسي.", en: "Organising library-team or study tasks." },
    accessModel: "freemium",
    useCase: { ar: "تتبع مراحل مشروع رقمنة أو واجب جماعي.", en: "Tracking phases of a digitisation project or group assignment." },
    verified: "2026-12-05",
  },
  {
    id: "tool-obsidian",
    name: { ar: "أوبسيديان", en: "Obsidian" },
    category: "productivity",
    url: "https://obsidian.md/",
    description: {
      ar: "تطبيق ملاحظات يعمل بملفات محلية وروابط بين الملاحظات (بيانات شخصية).",
      en: "A note-taking app on local files with linked notes (a personal knowledge base).",
    },
    purpose: { ar: "بناء قاعدة معرفية شخصية للمذاكرة والبحث.", en: "Building a personal knowledge base for study and research." },
    accessModel: "freemium",
    useCase: { ar: "ربط ملاحظات المقررات والمصطلحات في شبكة واحدة.", en: "Linking course notes and terminology into one network." },
    verified: "2026-12-05",
  },
  {
    id: "tool-vosviewer",
    name: { ar: "فوس فيور", en: "VOSviewer" },
    category: "data",
    url: "https://www.vosviewer.com/",
    description: {
      ar: "أداة مجانية لبناء وتصور خرائط ببليومترية وشبكات الاستشهاد.",
      en: "A free tool for constructing and visualising bibliometric maps and citation networks.",
    },
    purpose: { ar: "تحليل شبكات التأليف والاستشهاد بصريًا.", en: "Visually analysing co-authorship and citation networks." },
    accessModel: "free",
    useCase: { ar: "رسم خريطة مؤسسية لتعاون بحثي في مجلة ما.", en: "Mapping collaboration in a journal's research output." },
    verified: "2026-12-05",
  },
];

export const TOOL_CATEGORIES = [
  "reference",
  "citation",
  "writing",
  "discovery",
  "data",
  "preservation",
  "metadata",
  "ocr",
  "lms",
  "visualization",
  "productivity",
];

export function findTool(id) {
  return TOOLS.find((tool) => tool.id === id);
}

export function relatedTools(tool) {
  return TOOLS.filter((t) => t.id !== tool.id && t.category === tool.category).slice(0, 3);
}
