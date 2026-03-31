import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";
import CustomerReviews from "@/components/CustomerReviews";
import SmartSearch from "@/components/SmartSearch";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Hammer, Layers, ShieldCheck, Sparkles, Star, Award } from "lucide-react";

const services = [
  {
    title: "النجارة",
    desc: "أبواب، مطابخ، ديكورات خشبية، وأثاث بأرقى الخامات وأحدث التصاميم.",
    image: "/assets/images/wood_works.jpg",
    icon: "🪵",
    contact: "774174292",
  },
  {
    title: "الألمنيوم",
    desc: "نوافذ وأبواب ألمنيوم، واجهات زجاجية، وأقسام بمعايير أوروبية.",
    image: "/assets/images/aluminum_work.jpg",
    icon: "🔲",
    contact: "774112551",
  },
  {
    title: "الحديد",
    desc: "بوابات، درابزين، سلالم، وهياكل حديدية بتصاميم مميزة ومعالجة عالية الجودة.",
    image: "/assets/images/iron_works.jpg",
    icon: "⚙️",
    contact: "774112551",
  },
];

const features = [
  { icon: Hammer, title: "حرفية عالية", desc: "فريق من أمهر الحرفيين بخبرة تزيد عن 20 عاماً" },
  { icon: Layers, title: "مواد فاخرة", desc: "نستخدم أجود المواد المحلية والمستوردة" },
  { icon: ShieldCheck, title: "ضمان الجودة", desc: "ضمان شامل على جميع أعمالنا" },
  { icon: Award, title: "خبرة واسعة", desc: "أكثر من 500 مشروع منجز بنجاح" },
];

const gallery = [
  { src: "/assets/images/wood_works.jpg", alt: "أعمال نجارة" },
  { src: "/assets/images/kitchen_wood.jpg", alt: "مطابخ خشبية" },
  { src: "/assets/images/aluminum_work.jpg", alt: "نوافذ ألمنيوم" },
  { src: "/assets/images/iron_works.jpg", alt: "أعمال حديد" },
  { src: "/assets/images/iron_railing.jpg", alt: "درابزين حديدي" },
  { src: "/assets/images/wood_decor.jpg", alt: "ديكور خشبي" },
];

export default function Index() {
  return (
    <Layout>
      <section className="min-h-[90vh] flex items-center relative overflow-hidden bg-gradient-to-br from-muted/60 via-background to-background">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
          backgroundImage: `url('/assets/images/wood_works.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(12px) saturate(0.4)",
        }} />
        <div className="container relative z-10 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Sparkles className="h-4 w-4" />
                مجمع الشويع الصناعي
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
                حيدان، صعدة<br />
                <span className="text-gradient-woody">جودة لا تُضاهى</span><br />
                في كل عمل
              </h1>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                متخصصون في النجارة والألمنيوم والحديد بأعلى معايير الجودة. نحول أحلامك إلى واقع ملموس بأيدي حرفيين مهرة وخامات فاخرة.
              </p>
              <div className="mb-8">
                <SmartSearch />
              </div>
              <div className="flex flex-wrap gap-3">
                <Link to="/خدماتنا">
                  <Button className="bg-gradient-woody text-primary-foreground shadow-woody hover:opacity-90 gap-2 h-11 px-6">
                    استكشف خدماتنا <ArrowLeft className="h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/معرض-الأعمال">
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground h-11 px-6">
                    معرض الأعمال
                  </Button>
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {gallery.slice(0, 4).map((img, i) => (
                <div key={i} className={`overflow-hidden rounded-2xl shadow-woody ${i === 1 ? "mt-6" : i === 2 ? "-mt-6" : ""}`}>
                  <img src={img.src} alt={img.alt} className="w-full h-44 object-cover hover:scale-105 transition-transform duration-700" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-card border-y border-border">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "20+", label: "سنة خبرة" },
              { value: "500+", label: "مشروع منجز" },
              { value: "3", label: "أقسام متخصصة" },
              { value: "100%", label: "رضا العملاء" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-4xl font-bold text-gradient-woody mb-1">{stat.value}</p>
                <p className="text-muted-foreground text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <SectionTitle title="خدماتنا" subtitle="ثلاثة أقسام متخصصة تحت سقف واحد لتلبية جميع احتياجاتك" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <div key={i} className="group rounded-2xl overflow-hidden bg-card border border-border hover:border-primary/50 hover:shadow-card-hover transition-all">
                <div className="overflow-hidden h-48">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="p-6">
                  <div className="text-3xl mb-3">{service.icon}</div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{service.desc}</p>
                  <div className="flex items-center justify-between">
                    <a href={`tel:+967${service.contact}`} className="text-primary text-sm font-medium hover:underline" dir="ltr">📞 {service.contact}</a>
                    <Link to="/خدماتنا">
                      <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10 gap-1">
                        تفاصيل <ArrowLeft className="h-3 w-3" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container">
          <SectionTitle title="لماذا نختلف؟" subtitle="نجمع بين التراث الحرفي والتقنيات الحديثة" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <div key={i} className="text-center p-6 bg-card border border-border rounded-2xl hover:border-primary/50 hover:shadow-card-hover transition-all group">
                <div className="w-14 h-14 rounded-xl bg-gradient-woody mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <f.icon className="h-7 w-7 text-primary-foreground" />
                </div>
                <h3 className="font-bold text-foreground mb-2">{f.title}</h3>
                <p className="text-muted-foreground text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <SectionTitle title="نماذج من أعمالنا" />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
            {gallery.map((img, i) => (
              <div key={i} className="overflow-hidden rounded-xl aspect-square">
                <img src={img.src} alt={img.alt} className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" loading="lazy" />
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/معرض-الأعمال">
              <Button className="bg-gradient-woody text-primary-foreground shadow-woody gap-2">
                عرض كل الأعمال <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <CustomerReviews />

      <section className="py-20 bg-gradient-woody">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">جاهز لبدء مشروعك؟</h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">تواصل معنا الآن وسيقوم فريقنا المتخصص بمساعدتك في تحقيق تصورك بأعلى جودة وأفضل سعر</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/طلب-تصميم">
              <Button className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 h-12 px-8">طلب تصميم</Button>
            </Link>
            <a href="https://wa.me/967774174292" target="_blank" rel="noopener noreferrer">
              <Button className="bg-white/20 text-primary-foreground hover:bg-white/30 border border-primary-foreground/30 h-12 px-8">تواصل عبر واتساب</Button>
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
