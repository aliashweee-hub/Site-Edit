import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";
import { Users, Award, Hammer, Target } from "lucide-react";

const stats = [
  { value: "٢٠+", label: "سنة خبرة" },
  { value: "٥٠٠+", label: "مشروع منجز" },
  { value: "٣", label: "أقسام متخصصة" },
  { value: "١٠٠٪", label: "رضا العملاء" },
];

const values = [
  { icon: Award, title: "الجودة أولاً", desc: "نستخدم أفضل المواد ونتبع معايير جودة صارمة في كل مشروع." },
  { icon: Users, title: "خدمة العملاء", desc: "فريقنا على استعداد دائم للإجابة عن استفساراتك وتلبية احتياجاتك." },
  { icon: Hammer, title: "الحرفية العالية", desc: "نجارون وحدادون مهرة بخبرة عقود في أعمالهم المتخصصة." },
  { icon: Target, title: "الالتزام بالمواعيد", desc: "نلتزم بتسليم المشاريع في الوقت المحدد دون المساس بالجودة." },
];

const team = [
  { name: "عمار الشويع", role: "مدير قسم النجارة", phones: ["774174292", "717001040"], specialty: "أبواب، مطابخ، ديكورات خشبية" },
  { name: "أمين الشويع", role: "مدير قسم الألمنيوم والحديد", phones: ["774112551"], specialty: "نوافذ، بوابات، درابزين، هياكل" },
];

export default function About() {
  return (
    <Layout>
      <section className="py-20 bg-gradient-to-b from-muted/50 to-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                من نحن في <br /><span className="text-gradient-woody">مجمع الشويع</span>
              </h1>
              <p className="text-muted-foreground leading-relaxed mb-6">
                مجمع الشويع الصناعي مؤسسة صناعية رائدة في محافظة صعدة، اليمن، تأسست على يد عائلة الشويع بهدف توفير أعلى جودة في أعمال النجارة والألمنيوم والحديد.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                يضم المجمع فريقاً متخصصاً من الحرفيين المهرة الذين جمعوا بين الخبرة التقليدية والأساليب الحديثة لتقديم منتجات تلبي أعلى معايير الجودة والمتانة.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {stats.map((s, i) => (
                  <div key={i} className="text-center p-4 bg-card border border-border rounded-xl">
                    <p className="text-3xl font-bold text-gradient-woody">{s.value}</p>
                    <p className="text-muted-foreground text-sm mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="/assets/images/wood_works.jpg" alt="أعمال النجارة" className="rounded-2xl object-cover h-48 w-full shadow-woody" />
              <img src="/assets/images/aluminum_work.jpg" alt="أعمال الألمنيوم" className="rounded-2xl object-cover h-48 w-full shadow-woody mt-6" />
              <img src="/assets/images/iron_works.jpg" alt="أعمال الحديد" className="rounded-2xl object-cover h-48 w-full shadow-woody -mt-6" />
              <img src="/assets/images/kitchen_wood.jpg" alt="مطابخ خشبية" className="rounded-2xl object-cover h-48 w-full shadow-woody" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <SectionTitle title="قيمنا" subtitle="المبادئ التي تحكم عملنا وتميزنا عن غيرنا" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <div key={i} className="p-6 bg-card border border-border rounded-xl hover:border-primary/50 hover:shadow-card-hover transition-all group">
                <div className="w-12 h-12 rounded-xl bg-gradient-woody flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <v.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="font-bold text-foreground mb-2">{v.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container">
          <SectionTitle title="فريقنا المتخصص" subtitle="الخبراء الذين يقودون المجمع نحو التميز" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {team.map((m, i) => (
              <div key={i} className="bg-card border border-border rounded-2xl p-6 text-center hover:border-primary/50 transition-all">
                <div className="w-16 h-16 rounded-full bg-gradient-woody mx-auto flex items-center justify-center mb-4">
                  <span className="text-2xl font-bold text-primary-foreground">{m.name[0]}</span>
                </div>
                <h3 className="font-bold text-foreground mb-1">{m.name}</h3>
                <p className="text-muted-foreground text-sm mb-3">{m.role}</p>
                <p className="text-xs text-muted-foreground mb-4 bg-muted px-3 py-1.5 rounded-full inline-block">{m.specialty}</p>
                <div className="flex flex-col gap-1.5">
                  {m.phones.map((p, j) => (
                    <a key={j} href={`tel:+967${p}`} className="text-primary font-medium text-sm hover:underline" dir="ltr">📞 {p}</a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
