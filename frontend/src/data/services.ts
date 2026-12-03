export type ServiceContent = {
  slug: string;
  titleFa: string;
  titleEn: string;
  shortFa: string;
  shortEn: string;
  descriptionFa: string;
  descriptionEn: string;
  audienceFa: string;
  audienceEn: string;
  deliverablesFa: string[];
  deliverablesEn: string[];
  outcomesFa: string[];
  outcomesEn: string[];
};

export const services: ServiceContent[] = [
  {
    slug: "power-bi-dashboards",
    titleFa: "طراحی داشبورد Power BI",
    titleEn: "Power BI Dashboard Development",
    shortFa: "داشبوردهای مدیریتی و تحلیلی برای تصمیم‌گیری مبتنی بر داده",
    shortEn: "Management and analytical dashboards for data-driven decisions",
    descriptionFa:
      "داشبورد Power BI را از تعریف شاخص‌ها تا مدل داده و انتشار گزارش می‌سازیم؛ طوری که مدیران به‌جای گزارش‌های دستی، تصویر روشن و به‌روز از عملکرد سازمان ببینند.",
    descriptionEn:
      "We build Power BI dashboards end to end: KPI definition, data modeling, visual design and controlled publishing, so managers see a clear and current view of performance.",
    audienceFa: "مدیران عامل، مدیران مالی، واحدهای فروش، عملیات و منابع انسانی",
    audienceEn: "Executives, finance, sales, operations and HR teams",
    deliverablesFa: [
      "کارگاه تعریف شاخص‌ها و نقشهٔ گزارش",
      "مدل داده و لایهٔ معنایی قابل نگهداری",
      "داشبوردهای مدیریتی و تحلیلی",
      "کنترل دسترسی و انتشار در سرویس Power BI",
      "مستندسازی و آموزش تیم داخلی",
    ],
    deliverablesEn: [
      "KPI definition workshop and report map",
      "Maintainable data model and semantic layer",
      "Executive and analytical dashboards",
      "Row-level access control and Power BI publishing",
      "Documentation and internal team training",
    ],
    outcomesFa: [
      "کاهش گزارش‌های دستی و اکسل‌های موازی",
      "یک تعریف مشترک از شاخص‌ها در سازمان",
      "کشف سریع‌تر انحراف عملکرد",
    ],
    outcomesEn: [
      "Fewer manual reports and parallel spreadsheets",
      "One shared definition of KPIs",
      "Faster detection of performance gaps",
    ],
  },
  {
    slug: "etl-system-integration",
    titleFa: "یکپارچه‌سازی سامانه‌ها و ETL",
    titleEn: "System Integration & ETL",
    shortFa: "اتصال امن سامانه‌ها و ساخت خط لولهٔ دادهٔ قابل اتکا",
    shortEn: "Secure system integration and reliable data pipelines",
    descriptionFa:
      "داده‌های پراکنده در سامانه‌های مالی، فروش، تولید و منابع انسانی را با فرایندهای ETL/ELT به هم وصل می‌کنیم تا یک منبع واحد و قابل اعتماد برای گزارش و تصمیم‌گیری شکل بگیرد.",
    descriptionEn:
      "We connect data spread across finance, sales, operations and HR systems with ETL/ELT pipelines, creating a single reliable source for reporting and decisions.",
    audienceFa: "سازمان‌هایی با چند سامانهٔ ناهمگون و گزارش‌های متناقض",
    audienceEn: "Organizations with multiple disconnected systems and conflicting reports",
    deliverablesFa: [
      "تحلیل منابع داده و کیفیت داده",
      "طراحی معماری یکپارچه‌سازی",
      "پیاده‌سازی جریان‌های ETL/ELT",
      "پایش خطا و اجرای مجدد کنترل‌شده",
      "مستندات فنی و مالکیت داده",
    ],
    deliverablesEn: [
      "Source and data-quality assessment",
      "Integration architecture design",
      "ETL/ELT pipeline implementation",
      "Error monitoring and controlled reruns",
      "Technical documentation and data ownership",
    ],
    outcomesFa: [
      "حذف ورود دستی داده بین سامانه‌ها",
      "کاهش تناقض گزارش‌ها",
      "امکان گزارش‌گیری نزدیک به زمان واقعی",
    ],
    outcomesEn: [
      "No more manual data entry between systems",
      "Fewer conflicting reports",
      "Near real-time reporting capability",
    ],
  },
  {
    slug: "custom-enterprise-software",
    titleFa: "توسعه نرم‌افزار سفارشی سازمانی",
    titleEn: "Custom Enterprise Software",
    shortFa: "سامانه‌های اختصاصی متناسب با فرایند واقعی سازمان",
    shortEn: "Custom systems shaped around your real processes",
    descriptionFa:
      "وقتی نرم‌افزار آماده فرایند سازمان را پوشش نمی‌دهد، سامانهٔ سفارشی با معماری روشن، امنیت، نقش‌های دسترسی و مسیر رشد طراحی و پیاده‌سازی می‌کنیم.",
    descriptionEn:
      "When off-the-shelf software does not fit, we design and build a custom system with clear architecture, security, role-based access and a path for growth.",
    audienceFa: "سازمان‌هایی با فرایندهای خاص یا نیاز به جایگزینی سامانه‌های قدیمی",
    audienceEn: "Organizations with specialized workflows or legacy systems to replace",
    deliverablesFa: [
      "تحلیل نیازمندی و طراحی فرایند",
      "معماری فنی و مدل داده",
      "پیاده‌سازی و تست پذیرش",
      "آموزش کاربران و انتقال دانش",
      "پشتیبانی و نگهداری",
    ],
    deliverablesEn: [
      "Requirements analysis and process design",
      "Technical architecture and data model",
      "Implementation and acceptance testing",
      "User training and knowledge transfer",
      "Support and maintenance",
    ],
    outcomesFa: [
      "تطبیق نرم‌افزار با فرایند واقعی",
      "کاهش کارهای تکراری و موازی",
      "امکان توسعهٔ تدریجی بدون بازنویسی کامل",
    ],
    outcomesEn: [
      "Software that matches the real process",
      "Less duplicate and manual work",
      "Incremental growth without a full rewrite",
    ],
  },
  {
    slug: "process-automation-bpm",
    titleFa: "اتوماسیون فرایندها و BPM",
    titleEn: "Process Automation & BPM",
    shortFa: "حذف گلوگاه‌های دستی و شفاف‌سازی گردش کار",
    shortEn: "Removing manual bottlenecks and clarifying workflows",
    descriptionFa:
      "فرایندهای پرتکرار را نقشه‌برداری می‌کنیم، گلوگاه‌ها را پیدا می‌کنیم و با اتوماسیون و مدیریت فرایند، گردش کار را قابل پیگیری، قابل اندازه‌گیری و کم‌خطاتر می‌کنیم.",
    descriptionEn:
      "We map recurring processes, find bottlenecks, and use automation and process management to make workflows traceable, measurable and less error-prone.",
    audienceFa: "واحدهای اداری، مالی، پشتیبانی و عملیات با گردش کار کاغذی یا ایمیلی",
    audienceEn: "Administration, finance, support and operations teams relying on paper or email workflows",
    deliverablesFa: [
      "نقشهٔ فرایند فعلی و گلوگاه‌ها",
      "طراحی فرایند هدف",
      "پیاده‌سازی گردش کار و فرم‌ها",
      "داشبورد وضعیت و زمان‌سنجی",
      "آموزش و مدیریت تغییر",
    ],
    deliverablesEn: [
      "Current-state process map and bottlenecks",
      "Target process design",
      "Workflow and form implementation",
      "Status and cycle-time dashboard",
      "Training and change management",
    ],
    outcomesFa: [
      "کوتاه‌تر شدن زمان چرخهٔ کار",
      "شفافیت وضعیت درخواست‌ها",
      "کاهش خطا و دوباره‌کاری",
    ],
    outcomesEn: [
      "Shorter cycle times",
      "Clear request status",
      "Fewer errors and rework",
    ],
  },
];

export function findService(slug?: string) {
  return services.find((service) => service.slug === slug);
}
