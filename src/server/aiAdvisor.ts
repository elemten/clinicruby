import { GoogleGenAI } from '@google/genai';
import { AdvisorRecommendation } from '../types';

export interface AIAdvisorInput {
  query?: string;
  intent?: 'service' | 'package';
}

const SERVICE_CATALOG = [
  { id: 's-hydrafacial', title: 'هيدرافيسيال للتنظيف العميق والنضارة', category: 'الجلدية والتجميل' },
  { id: 's-morpheus8', title: 'جلسة مورفيوس 8 لشد الوجه والرقبة', category: 'الجلدية والتجميل' },
  { id: 's-botox', title: 'حقن البوتوكس للوجه والتجاعيد', category: 'الجلدية والتجميل' },
  { id: 's-filler', title: 'حقن الفيلر للشفايف والخدود', category: 'الجلدية والتجميل' },
  { id: 's-exosomes', title: 'حقن الإكزوسوم للنضارة والتجديد', category: 'الجلدية والتجميل' },
  { id: 's-laser-fullbody', title: 'جلسة ليزر جسم كامل + الرتوش', category: 'إزالة الشعر بالليزر' },
  { id: 's-laser-package', title: 'باقة 4 جلسات ليزر جسم كامل', category: 'إزالة الشعر بالليزر' },
  { id: 's-laser-areas', title: 'جلسة ليزر المناطق المحددة', category: 'إزالة الشعر بالليزر' },
  { id: 's-hollywood-smile', title: 'ابتسامة هوليود الماسية (فينير / إيماكس)', category: 'تجميل الأسنان' },
  { id: 's-zoom-whitening', title: 'تبييض الأسنان بالليزر (Philips Zoom 4)', category: 'تجميل الأسنان' },
  { id: 's-coolsculpting', title: 'نحت الجسم وتجميد الدهون (كول اسكلبتنج)', category: 'نحت القوام' },
  { id: 's-prp-hair', title: 'جلسات بلازما الشعر الكثيفة (PRP)', category: 'العناية بالشعر' },
];

const DOCTOR_CATALOG = [
  { id: 'doc-noura', name: 'د. نورة العتيبي', specialty: 'الجلدية والفيلر والبوتوكس' },
  { id: 'doc-khaled', name: 'د. خالد الشمري', specialty: 'نحت القوام وتحديد الوجه' },
  { id: 'doc-sara', name: 'د. سارة الغامدي', specialty: 'الليزر وتقشير البشرة' },
  { id: 'doc-faisal', name: 'د. فيصل الزهراني', specialty: 'ابتسامة هوليود وتجميل الأسنان' },
];

const BRANCH_CATALOG = [
  { id: 'b-riyadh-olaya', name: 'فرع العليا - الرياض', city: 'الرياض' },
  { id: 'b-riyadh-nakheel', name: 'فرع النخيل - الرياض', city: 'الرياض' },
  { id: 'b-jeddah-shati', name: 'فرع الشاطئ - جدة', city: 'جدة' },
  { id: 'b-khobar-hizam', name: 'فرع الحزام الذهبي - الخبر', city: 'الخبر' },
];

const PACKAGE_CATALOG = [
  { id: 'p-refresh', name: 'باقة النضارة الشهرية', price: 899, period: 'شهري' },
  { id: 'p-glow', name: 'باقة التوهج الربعية', price: 2399, period: 'ربع سنوي' },
  { id: 'p-elite', name: 'باقة التميّز السنوية', price: 7499, period: 'سنوي' },
];

const DEVICE_CATALOG = [
  { id: 'dev-hydrafacial', name: 'هيدرافيسيال', description: 'تنظيف عميق وترطيب فوري' },
  { id: 'dev-morpheus8', name: 'مورفيوس 8', description: 'شد ورفع بالطاقة الترددية' },
  { id: 'dev-candela', name: 'Candela GentleLase Pro', description: 'إزالة شعر مريحة مع تبريد ديناميكي' },
  { id: 'dev-zoom4', name: 'Philips Zoom 4', description: 'تبييض أسنان حتى 8 درجات' },
  { id: 'dev-coolsculpting', name: 'كول سكلبتنج', description: 'تجميد الدهون بدون جراحة' },
  { id: 'dev-hyaluronic', name: 'حمض الهيالورونيك', description: 'فيلر طبيعي لتحديد الشفاه والخدود' },
  { id: 'dev-emax', name: 'فينير إيماكس الألماني', description: 'قشور خزفية لابتسامة هوليود' },
  { id: 'dev-rf', name: 'الطاقة الترددية RF', description: 'شد البشرة وتحفيز الكولاجين' },
  { id: 'dev-prp', name: 'البلازما الغنية PRP', description: 'علاج الشعر وتجديد الخلايا' },
];

function buildFallback(intent: 'service' | 'package'): AdvisorRecommendation {
  if (intent === 'package') {
    return {
      summary: 'إذا كنتِ تبحثين عن التزام شهري بخطة واضحة، فباقة التوهج الربعية هي أنسب نقطة بداية: تجمع النضارة والتجديد مع جلسة شد، وبسعر أفضل من الحجز المنفرد. ننصح ببدء استشارة مع د. نورة لتخصيص الخطة على احتياجك.',
      serviceIds: [],
      packageId: 'p-glow',
      doctorIds: ['doc-noura', 'doc-sara'],
      branchId: 'b-riyadh-olaya',
      devices: [
        { id: 'dev-hydrafacial', explanation: 'يؤسس عناية أسبوعية مستقرة في خطة الاشتراك' },
        { id: 'dev-morpheus8', explanation: 'يرفع أثر الشد ويتوافق مع الجلسات الشهرية' },
      ],
      isFallback: true,
    };
  }

  return {
    summary: 'بناءً على وصفك، ننصح بالبدء بهيدرافيسيال للتنظيف العميق مع جلسة إكزوسوم للنضارة، تحت إشراف د. نورة العتيبي في فرع العليا بالرياض. هذا المزيج يعالج البشرة المجهدة والمسام الواسعة بأقل فترة تعافي، مع خطة أجهزة متكاملة متوفرة لدينا.',
    serviceIds: ['s-hydrafacial', 's-exosomes'],
    packageId: null,
    doctorIds: ['doc-noura'],
    branchId: 'b-riyadh-olaya',
    devices: [
      { id: 'dev-hydrafacial', explanation: 'ينظف المسام ويرطب فوراً قبل أي علاج آخر' },
      { id: 'dev-morpheus8', explanation: 'يحفز الكولاجين للنتائج طويلة الأمد' },
    ],
    isFallback: true,
  };
}

function extractJson(text: string): Record<string, unknown> | null {
  const cleaned = text.replace(/```json/gi, '').replace(/```/g, '').trim();
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start === -1 || end <= start) return null;
  try {
    return JSON.parse(cleaned.slice(start, end + 1));
  } catch {
    return null;
  }
}

export async function getAIAdvisorRecommendation({
  query,
  intent = 'service',
}: AIAdvisorInput): Promise<AdvisorRecommendation> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return buildFallback(intent);
  }

  const services = SERVICE_CATALOG.map((service) => `${service.id}: ${service.title} (${service.category})`).join('\n');
  const doctors = DOCTOR_CATALOG.map((doctor) => `${doctor.id}: ${doctor.name} - ${doctor.specialty}`).join('\n');
  const branches = BRANCH_CATALOG.map((branch) => `${branch.id}: ${branch.name} - ${branch.city}`).join('\n');
  const packages = PACKAGE_CATALOG.map((pkg) => `${pkg.id}: ${pkg.name} - ${pkg.price} ر.س ${pkg.period}`).join('\n');
  const devices = DEVICE_CATALOG.map((device) => `${device.id}: ${device.name} (${device.description})`).join('\n');

  const prompt = `
أنت مستشار العناية الذكي لـ "عيادات تاليا للتجميل والجلدية" في المملكة العربية السعودية.
اطلب المريض: "${query || 'غير محدد'}".
نية المريض: ${intent === 'package' ? 'يرغب في باقة اشتراك (subscription)' : 'يرغب في خدمة واحدة لعلاج مشكلة محددة'}.

قائمة الخدمات المتاحة:
${services}

قائمة الأطباء:
${doctors}

قائمة الفروع:
${branches}

قائمة باقات الاشتراك:
${packages}

قائمة الأجهزة والتقنيات:
${devices}

المطلوب: قدم توصية عربية دافئة ومختصرة في حقل summary (3-4 جمل كحد أقصى). اختر:
- service_ids: مصفوفة من معرّفات الخدمات الأنسب لحالة المريض (الأكثر تطابقاً)، أو مصفوفة فارغة إن كان يريد باقة.
- package_id: معرّف الباقة الأنسب للاشتراك، وإذا نيّته خدمة واحدة ضعه null.
- doctor_ids: أفضل الأطباء المتخصصين بهذه الحالة (1-2).
- branch_id: الفرع الأقرب للمريض حسب ما ذكره من مدينة، وإلا فرع الرياض (b-riyadh-olaya).
- devices: أفضل 2-3 أجهزة/تقنيات مناسبة للحالة، كل عنصر { id, explanation } مع شرح مختصر جداً لماذا تناسب هذه الحالة.

أعد فقط JSON صالح بدون أي نص إضافي أو تنسيق Markdown، بالشكل التالي:
{
  "summary": "...",
  "service_ids": ["..."],
  "package_id": null,
  "doctor_ids": ["..."],
  "branch_id": "...",
  "devices": [{"id": "...", "explanation": "..."}]
}
`;

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const parsed = extractJson(response.text || '');
    if (!parsed) return buildFallback(intent);

    const toArray = (value: unknown): string[] => (
      Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : []
    );

    const deviceList = Array.isArray(parsed.devices)
      ? parsed.devices
          .filter((item): item is { id: string; explanation: string } =>
            typeof item === 'object' && item !== null && typeof (item as { id?: unknown }).id === 'string')
          .map((item) => ({ id: item.id, explanation: String(item.explanation ?? '') }))
      : [];

    return {
      summary:
        typeof parsed.summary === 'string' && parsed.summary.trim()
          ? parsed.summary
          : buildFallback(intent).summary,
      serviceIds: toArray(parsed.service_ids),
      packageId: typeof parsed.package_id === 'string' ? parsed.package_id : null,
      doctorIds: toArray(parsed.doctor_ids),
      branchId: typeof parsed.branch_id === 'string' ? parsed.branch_id : null,
      devices: deviceList,
      isFallback: false,
    };
  } catch {
    return buildFallback(intent);
  }
}