import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";
import CostEstimator from "@/components/CostEstimator";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

const services = [
  {
    title: "أعمال النجارة",
    category: "نجارة",
    description: "نصنع أرقى التصاميم الخشبية من أجود أنواع الخشب المحلي والمستورد.",
    image: "/assets/images/wood_works.jpg",
    items: ["أبواب خشبية داخلية وخارجية", "مطابخ عصرية وكلاسيكية", "خزائن وأدراج مدمجة", "ديكورات خشبية وأسقف", "أثاث غرف النوم والمعيشة", "نوافذ ومصاريع خشبية"],
    contact: { name: "عمار الشويع", phones: ["774174292", "717001040"] },
    color: "bg-amber-50 border-amber-200",
  },
  {
    title: "أعمال الألمنيوم",
    category: "ألمنيوم",
    description: "نوفر أحدث أنظمة الألمنيوم الأوروبية والمحلية بأعلى معايير الجودة.",
    image: "/assets/images/aluminum_work.jpg",
    items: ["نوافذ وأبواب ألمنيوم", "واجهات زجاجية وألمنيوم", "أقسام داخلية ألمنيوم", "ستائر ألمنيوم رول", "أسطح ومظلات ألمنيوم", "بروازات وإطارات ألمنيوم"],
    contact: { name: "أمين الشويع", phones: ["774112551"] },
    color: "bg-slate-50 border-slate-200",
  },
  {
    title: "أعمال الحديد",
    category: "حديد",
    description: "تصنيع وتركيب جميع أنواع الهياكل الحديدية بمتانة عالية ومعالجة ضد الصدأ.",
    image: "/assets/images/iron_works.jpg",
    items: ["بوابات ومداخل حديدية", "درابزين سلالم وشرفات", "سلالم حديدية مزخرفة", "أسقف وهياكل حديدية", "شبابيك وقضبان أمان", "معدات وأدوات صناعية"],
    contact: { name: "أمين الشويع", phones: ["774112551"] },
    color: "bg-zinc-50 border-zinc-200",
  },
];

export default function Services() {
  return (
    <Layout>
      <section className="py-20">
        <div className="container">
          <SectionTitle title="خدماتنا" subtitle="نقدم خدمات متكاملة في النجارة والألمنيوم والحديد بجودة عالية وأسعار تنافسية" />
          <div className="space-y-16">
            {services.map((service, i) => (
              <div key={i} className={`rounded-2xl border overflow-hidden ${service.color}`}>
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-0 ${i % 2 === 1 ? "lg:grid-flow-dense" : ""}`}>
                  <div className="overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className={`w-full h-80 lg:h-full object-cover hover:scale-105 transition-transform duration-700 ${i % 2 === 1 ? "lg:order-last" : ""}`}
                    />
                  </div>
                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <h2 className="text-3xl font-bold text-foreground mb-4">{service.title}</h2>
                    <p className="text-muted-foreground mb-6">{service.description}</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                      {service.items.map((item, j) => (
                        <li key={j} className="flex items-center gap-2 text-sm text-foreground">
                          <span className="w-5 h-5 rounded-full bg-gradient-woody flex items-center justify-center shrink-0">
                            <span className="text-primary-foreground text-xs">✓</span>
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="border-t border-border pt-4 mb-4">
                      <p className="text-sm text-muted-foreground mb-2">للتواصل مع قسم {service.category}:</p>
                      <p className="font-bold text-foreground mb-1">{service.contact.name}</p>
                      <div className="flex flex-wrap gap-3">
                        {service.contact.phones.map((p, j) => (
                          <a key={j} href={`tel:+967${p}`} className="text-primary font-medium text-sm hover:underline" dir="ltr">📞 {p}</a>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <Link to="/طلب-تصميم">
                        <Button className="bg-gradient-woody text-primary-foreground gap-2">
                          طلب تصميم <ArrowLeft className="h-4 w-4" />
                        </Button>
                      </Link>
                      <Link to={`/معرض-الأعمال`}>
                        <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">معرض الأعمال</Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <SectionTitle title="تقدير التكلفة" subtitle="احسب التكلفة التقريبية لمشروعك" centered={false} />
              <CostEstimator />
            </div>
            <div>
              <SectionTitle title="لماذا تختارنا؟" centered={false} />
              <div className="space-y-4">
                {["خبرة تزيد عن 20 عاماً في الصناعات الخشبية والمعدنية", "مواد خام عالية الجودة مستوردة ومحلية مختارة بعناية", "فريق مهندسين وحرفيين متخصصين ومدربين", "أسعار تنافسية مع ضمان الجودة على كل منتج", "خدمة ما بعد البيع والصيانة الدورية", "تسليم في الوقت المحدد مع الاهتمام بأدق التفاصيل"].map((f, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 bg-card border border-border rounded-xl">
                    <span className="w-6 h-6 rounded-full bg-gradient-woody flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold text-primary-foreground">{i + 1}</span>
                    <p className="text-sm text-foreground">{f}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
