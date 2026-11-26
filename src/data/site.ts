// صور أعمال العميل الحقيقية (مرفوعة على CDN). لإضافة صورة: ارفعها وأضف مؤشرها هنا.
import a from "@/assets/work/decor_w411.jpg.asset.json";
import b from "@/assets/work/decor_w412.jpg.asset.json";
import c from "@/assets/work/decor_w416.jpg.asset.json";
import d from "@/assets/work/decor_w417.jpg.asset.json";
import e from "@/assets/work/decor_w418.jpg.asset.json";
import f from "@/assets/work/decor_w422.jpg.asset.json";
import g from "@/assets/work/decor_w426.jpg.asset.json";
import h from "@/assets/work/decor_w428.jpg.asset.json";
import i from "@/assets/work/decor_w432.jpg.asset.json";
import j from "@/assets/work/decor_w437.jpg.asset.json";
// صور الدهانات الحقيقية
import p1 from "@/assets/paint/paint_walls_offwhite.jpg.asset.json";
import p2 from "@/assets/paint/paint_hall_cream.jpg.asset.json";
import p4 from "@/assets/paint/paint_wall_caramel.jpg.asset.json";
import p5 from "@/assets/paint/paint_lounge_bone.jpg.asset.json";
// صور أعمال إضافية (ديكور ودهانات)
import d1 from "@/assets/decor2/decor_tv_wall.jpg.asset.json";
import d2 from "@/assets/decor2/decor_hall_panels.jpg.asset.json";
import d3 from "@/assets/decor2/decor_partition.jpg.asset.json";
import d4 from "@/assets/decor2/decor_elevator.jpg.asset.json";
// صور الفوم الجدري (نقوش جدارية ثلاثية الأبعاد)
import f1 from "@/assets/foam/foam_relief_horse.jpg.asset.json";
import f2 from "@/assets/foam/foam_relief_horses.jpg.asset.json";

export const photos = [a, b, c, d, e, f, g, h, i, j].map((x) => x.url);
const p = (x: number, y: number): [string, string] => [photos[x]!, photos[y]!];

export const PHONE = "0538462349";
export const WHATSAPP = "https://wa.me/966538462349";
export const TEL = "tel:+966538462349";
export const HERO_PAIR = p(0, 5);
export const ABOUT_PAIR = p(3, 8);

export const services = [
  { title: "الديكورات الداخلية والخارجية", desc: "تصاميم متناغمة تمنح المكان هوية فريدة، من الصالات والمجالس إلى الواجهات الخارجية بلمسات راقية.", pair: p(1, 6) },
  { title: "الدهانات الحديثة والديكورية", desc: "دهانات عالية الجودة وتأثيرات ديكورية مميزة بألوان مدروسة وتشطيب ناعم يدوم طويلًا.", pair: p(2, 7) },
  { title: "تشطيب الشقق والفلل", desc: "تشطيب متكامل من الأساس حتى التسليم، بجودة عالية والتزام بالمواعيد والمواصفات.", pair: p(3, 9) },
  { title: "ترميم وصيانة المباني", desc: "معالجة التشققات والرطوبة وإعادة الحيوية للمباني القديمة بأساليب فنية آمنة.", pair: p(4, 0) },
  { title: "تصميم وتنفيذ الجدران والديكورات العصرية", desc: "جدران ثلاثية الأبعاد، بديل الخشب والرخام، وتجاليد عصرية تضيف عمقًا وفخامة.", pair: p(5, 8) },
  { title: "تجديد وتطوير المساحات السكنية والتجارية", desc: "نعيد تخطيط المساحات وتحديثها لتصبح أكثر عملية وجمالًا للمنازل والمكاتب والمحلات.", pair: p(6, 2) },
];

// معرض "من أعمالنا": كل بطاقة تعرض صورتين تتبدلان
export const gallery = [p(0, 1), p(2, 3), p(4, 5), p(6, 7), p(8, 9)];

// قسم "الدهانات": 3 بطاقات، كل بطاقة صورتين تتبدلان
export const paints = [
  {
    title: "دهانات الجدران الداخلية",
    desc: "دهانات عالية الجودة للجدران الداخلية بألوان هادئة وتشطيب ناعم وموحد، مع تجهيز دقيق للسطح قبل الدهان ليظهر النتيجة نظيفة وتبقى طويلة.",
    pair: [p1.url, p2.url] as [string, string],
  },
  {
    title: "الدهانات الديكورية والألوان المميزة",
    desc: "ألوان ديكورية وتأثيرات خاصة تمنح الجدار شخصية واضحة، من الدرجات الترابية الدافئة إلى اللمسات اللامعة، مع تنسيق مدروس مع بقية عناصر المكان.",
    pair: [p4.url, photos[5]!] as [string, string],
  },
  {
    title: "دهانات الأسقف واللمسات النهائية",
    desc: "دهانات الأسقف والكرانيش والنعلات بلمسات نهائية دقيقة، مع معالجة الوصلات والزوايا لتظهر الحواف حادة والنظافة واضحة في كل ركن.",
    pair: [p5.url, photos[2]!] as [string, string],
  },
];

// قسم "خدماتنا في الدهانات والديكور": بطاقتان، كل بطاقة صورتان تتبدلان
export const decorWorks = [
  {
    title: "وحدات التلفزيون والفاصل الخشبي",
    desc: "تنفيذ وحدات تلفزيون وفاصل خشبي بمقاسات مخصصة للمكان، مع أرفف مفتوحة وإضاءة مخفية وتوزيع عملي للمساحة.",
    pair: [d1.url, d3.url] as [string, string],
  },
  {
    title: "البانوهات وتكسية المداخل",
    desc: "بانوهات وإطارات جدارية وتكسية خشبية للمداخل والصالات، مع تشطيب دقيق للحواف والأسقف ليظهر العمل نظيفًا ومتكاملًا.",
    pair: [d2.url, d4.url] as [string, string],
  },
];

// قسم "الفوم الجدري": لوحتان تتبدلان بنفس حركة التلاشي
export const foam = {
  title: "لوحات الفوم الجدري ثلاثية الأبعاد",
  desc: "نقوش جدارية منفذة من الفوم الجدري بحواف نظيفة ومقاسات مخصصة للمكان، مع إمكانية إضافة إضاءة مخفية تبرز عمق النقش. تناسب المجالس والصالات والمداخل الرئيسية.",
  pair: [f1.url, f2.url] as [string, string],
};

export const reasons = [
  "الاهتمام بجودة التنفيذ",
  "الدقة في التفاصيل",
  "تصاميم عصرية وأنيقة",
  "الالتزام بمتطلبات العميل",
  "حلول تناسب مختلف المساحات",
];
