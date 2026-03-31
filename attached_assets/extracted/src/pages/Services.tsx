import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";
import CostEstimator from "@/components/CostEstimator";
import carpentryImg from "@/assets/service-carpentry.jpg";
import aluminumImg from "@/assets/service-aluminum.jpg";
import ironImg from "@/assets/service-iron.jpg";

const allServices = [
  {
    title: "أعمال النجارة",
    img: carpentryImg,
    desc: "نقدم أرقى أعمال النجارة بأجود أنواع الأخشاب المحلية والمستوردة. من الأبواب الكلاسيكية إلى المطابخ العصرية.",
    items: ["أبواب خشبية بجميع الأنواع والمقاسات", "مطابخ خشبية حسب الطلب", "غرف نوم وخزائن ملابس", "نوافذ خشبية وديكورات", "أعمال الموبيليا المنزلية", "ترميم وصيانة الأعمال الخشبية"],
  },
  {
    title: "أعمال الألمنيوم",
    img: aluminumImg,
    desc: "تصنيع وتركيب جميع أنواع الألمنيوم بتصاميم حديثة ومواد عالية الجودة مقاومة للعوامل الجوية.",
    items: ["نوافذ ألمنيوم بزجاج مفرد ومزدوج", "أبواب ألمنيوم للمحلات والمنازل", "واجهات ألمنيوم تجارية", "مقاطع ألمنيوم بجميع الألوان", "قواطع ومشربيات ألمنيوم", "صيانة وإصلاح أعمال الألمنيوم"],
  },
  {
    title: "أعمال الحديد",
    img: ironImg,
    desc: "تصنيع وتركيب جميع الأعمال الحديدية المشغولة بدقة عالية وتصاميم متنوعة تناسب جميع الأذواق.",
    items: ["بوابات حديد رئيسية وفرعية", "درابزين سلالم داخلية وخارجية", "نوافذ حديد حماية", "هياكل حديدية ومظلات", "أعمال اللحام والتقطيع", "طلاء وحماية المعادن من الصدأ"],
  },
];

export default function Services() {
  return (
    <Layout>
      <section className="py-20">
        <div className="container">
          <SectionTitle title="خدماتنا" subtitle="نقدم خدمات شاملة ومتكاملة في مجالات النجارة والألمنيوم والحديد" />
          <div className="space-y-20">
            {allServices.map((s, i) => (
              <div key={i} className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-center`}>
                <div className={i % 2 === 1 ? "md:order-2" : ""}>
                  <div className="rounded-xl overflow-hidden shadow-woody">
                    <img src={s.img} alt={s.title} width={800} height={600} loading="lazy" className="w-full object-cover" />
                  </div>
                </div>
                <div className={i % 2 === 1 ? "md:order-1" : ""}>
                  <h3 className="text-2xl font-bold text-foreground mb-4">{s.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">{s.desc}</p>
                  <div className="space-y-3 mb-6">
                    {s.items.map((item, j) => (
                      <div key={j} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-foreground text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                  <a href="https://wa.me/967774174292" target="_blank" rel="noopener noreferrer">
                    <Button className="bg-gradient-woody text-primary-foreground hover:opacity-90">اطلب هذه الخدمة</Button>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Cost Estimator */}
          <div className="mt-20 max-w-lg mx-auto">
            <SectionTitle title="تقدير التكلفة" subtitle="احسب التكلفة التقريبية لمشروعك" />
            <CostEstimator />
          </div>
        </div>
      </section>
    </Layout>
  );
}
