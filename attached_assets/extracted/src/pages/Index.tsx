import { Link } from "react-router-dom";
import { ArrowLeft, Shield, Clock, Award, Phone, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";
import CustomerReviews from "@/components/CustomerReviews";
import heroImg from "@/assets/hero-workshop.jpg";
import carpentryImg from "@/assets/service-carpentry.jpg";
import aluminumImg from "@/assets/service-aluminum.jpg";
import ironImg from "@/assets/service-iron.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";

const services = [
  { title: "أعمال النجارة", desc: "أبواب، نوافذ، مطابخ، غرف نوم، وجميع الأعمال الخشبية بأجود أنواع الأخشاب", img: carpentryImg },
  { title: "أعمال الألمنيوم", desc: "نوافذ، واجهات، أبواب ألمنيوم بتصاميم عصرية ومقاومة عالية للعوامل الجوية", img: aluminumImg },
  { title: "أعمال الحديد", desc: "بوابات، درابزين، هياكل حديدية مشغولة بدقة وحرفية عالية", img: ironImg },
];

const features = [
  { icon: Shield, title: "جودة مضمونة", desc: "نستخدم أفضل المواد الخام مع ضمان على جميع أعمالنا" },
  { icon: Clock, title: "التزام بالمواعيد", desc: "نلتزم بتسليم المشاريع في الوقت المحدد دون تأخير" },
  { icon: Award, title: "خبرة طويلة", desc: "سنوات من الخبرة في مجال الصناعات الخشبية والمعدنية" },
];

export default function Index() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="مجمع الشويع الصناعي - ورشة نجارة وألمنيوم وحديد" width={1920} height={1080} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-l from-background/95 via-background/80 to-background/40" />
        </div>
        <div className="container relative z-10 py-20">
          <div className="max-w-2xl animate-fade-in-up">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">حيدان، صعدة – اليمن</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              مجمع الشويع الصناعي
              <span className="block text-gradient-woody mt-2">لجميع أعمال النجارة والألمنيوم والحديد</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">نقدم لكم أجود أنواع الأعمال الخشبية والمعدنية بحرفية عالية وأسعار منافسة. خبرة سنوات في خدمة أهل صعدة واليمن.</p>
            <div className="flex flex-wrap gap-4">
              <a href="https://wa.me/967774174292" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-gradient-woody text-primary-foreground hover:opacity-90 text-base px-8">
                  <Phone className="h-5 w-5 ml-2" />تواصل معنا الآن
                </Button>
              </a>
              <Link to="/طلب-تصميم">
                <Button size="lg" variant="outline" className="text-base px-8 border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                  <Pencil className="h-5 w-5 ml-2" />طلب تصميم خاص
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-card">
        <div className="container">
          <SectionTitle title="خدماتنا" subtitle="نقدم مجموعة متكاملة من الخدمات الصناعية بأعلى معايير الجودة" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((s, i) => (
              <div key={i} className="group bg-background rounded-xl overflow-hidden border border-border hover:shadow-card-hover transition-all duration-300">
                <div className="h-56 overflow-hidden">
                  <img src={s.img} alt={s.title} width={800} height={600} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-2">{s.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
                  <Link to="/خدماتنا" className="inline-flex items-center gap-1 text-primary text-sm font-medium mt-4 hover:gap-2 transition-all">
                    المزيد <ArrowLeft className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="container">
          <SectionTitle title="لماذا تختارنا؟" subtitle="نتميز بالجودة والالتزام والخبرة الطويلة في مجالنا" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <div key={i} className="text-center p-8 rounded-xl bg-card border border-border hover:shadow-woody transition-shadow">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <f.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{f.title}</h3>
                <p className="text-muted-foreground text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-20 bg-card">
        <div className="container">
          <SectionTitle title="من أعمالنا" subtitle="نماذج من أعمالنا المتميزة في النجارة والألمنيوم والحديد" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[gallery1, gallery2, gallery3, gallery4].map((img, i) => (
              <div key={i} className="aspect-square rounded-xl overflow-hidden group">
                <img src={img} alt={`عمل رقم ${i + 1}`} width={600} height={600} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/معرض-الأعمال">
              <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                عرض جميع الأعمال <ArrowLeft className="h-5 w-5 mr-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Customer Reviews - dynamic from DB */}
      <CustomerReviews />

      {/* CTA */}
      <section className="py-20 bg-gradient-woody">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">هل لديك مشروع تحتاج تنفيذه؟</h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">تواصل معنا الآن واحصل على استشارة مجانية وعرض سعر مناسب لمشروعك</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="https://wa.me/967774174292" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-background text-foreground hover:bg-background/90 text-base px-10">
                <Phone className="h-5 w-5 ml-2" />تواصل عبر واتساب
              </Button>
            </a>
            <Link to="/طلب-تصميم">
              <Button size="lg" variant="outline" className="text-primary-foreground border-primary-foreground/30 hover:bg-primary-foreground/10 text-base px-10">
                <Pencil className="h-5 w-5 ml-2" />طلب تصميم خاص
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
