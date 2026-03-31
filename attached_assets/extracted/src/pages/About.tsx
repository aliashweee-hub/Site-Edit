import { CheckCircle } from "lucide-react";
import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";
import heroImg from "@/assets/hero-workshop.jpg";

const achievements = [
  "خبرة تمتد لسنوات طويلة في مجال الصناعات الخشبية والمعدنية",
  "تنفيذ مئات المشاريع للمنازل والمحلات التجارية والمباني",
  "استخدام أحدث المعدات والأدوات الصناعية",
  "فريق عمل ماهر ومتخصص في كل قسم",
  "التزام تام بالمواعيد وجودة التسليم",
  "أسعار منافسة مع الحفاظ على أعلى معايير الجودة",
];

export default function About() {
  return (
    <Layout>
      <section className="py-20">
        <div className="container">
          <SectionTitle title="من نحن" subtitle="تعرف على مجمع الشويع الصناعي وقصة نجاحنا" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="rounded-xl overflow-hidden shadow-woody">
              <img src={heroImg} alt="مجمع الشويع الصناعي" width={1920} height={1080} className="w-full h-full object-cover" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-4">مجمع الشويع الصناعي</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                يقع مجمع الشويع الصناعي في مديرية حيدان بمحافظة صعدة، اليمن. نحن متخصصون في تقديم أفضل الخدمات في مجالات النجارة والألمنيوم والحديد. نسعى دائماً لتقديم منتجات عالية الجودة تلبي احتياجات عملائنا وتفوق توقعاتهم.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                رؤيتنا هي أن نكون المرجع الأول في صعدة واليمن لجميع الأعمال الصناعية المتعلقة بالنجارة والألمنيوم والحديد، مع الحفاظ على أعلى معايير الجودة والحرفية.
              </p>
              <div className="space-y-3">
                {achievements.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-foreground text-sm">{item}</span>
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
