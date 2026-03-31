import { useState } from "react";
import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Phone, MapPin, Clock, MessageCircle, Send, CheckCircle } from "lucide-react";

const departments = [
  { name: "عمار الشويع", role: "قسم النجارة", phones: ["774174292", "717001040"], icon: "🪵" },
  { name: "أمين الشويع", role: "قسم الألمنيوم والحديد", phones: ["774112551"], icon: "🔩" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const { toast } = useToast();

  const update = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.message) return;
    setLoading(true);
    const { error } = await supabase.from("contact_messages").insert({ name: form.name, phone: form.phone, message: form.message });
    setLoading(false);
    if (error) {
      toast({ title: "خطأ", description: error.message, variant: "destructive" });
    } else {
      setSent(true);
      toast({ title: "تم الإرسال!", description: "سيتواصل معك فريقنا قريباً" });
      setForm({ name: "", phone: "", message: "" });
    }
  };

  return (
    <Layout>
      <section className="py-20">
        <div className="container">
          <SectionTitle title="تواصل معنا" subtitle="نحن هنا للإجابة عن أسئلتك وتنفيذ مشاريعك" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16">
            <div className="space-y-8">
              <div>
                <h3 className="font-bold text-foreground mb-4 text-lg">الأقسام</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {departments.map((dept, i) => (
                    <div key={i} className="bg-card border border-border rounded-xl p-4 hover:border-primary/50 transition-all">
                      <div className="text-2xl mb-2">{dept.icon}</div>
                      <h4 className="font-bold text-foreground mb-0.5">{dept.name}</h4>
                      <p className="text-xs text-muted-foreground mb-3">{dept.role}</p>
                      <div className="flex flex-col gap-1">
                        {dept.phones.map((p, j) => (
                          <a key={j} href={`tel:+967${p}`} className="text-primary text-sm font-medium hover:underline flex items-center gap-1.5" dir="ltr">
                            <Phone className="h-3 w-3" /> {p}
                          </a>
                        ))}
                      </div>
                      <a
                        href={`https://wa.me/967${dept.phones[0]}?text=السلام عليكم، أريد الاستفسار عن خدماتكم`}
                        target="_blank" rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
                      >
                        <MessageCircle className="h-3 w-3" /> واتساب
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-card border border-border rounded-xl p-5 space-y-4">
                <h3 className="font-bold text-foreground">معلومات إضافية</h3>
                <div className="flex items-center gap-3 text-muted-foreground text-sm">
                  <MapPin className="h-5 w-5 text-primary shrink-0" />
                  <span>حيدان، صعدة، اليمن</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground text-sm">
                  <Clock className="h-5 w-5 text-primary shrink-0" />
                  <span>السبت - الخميس: 8 صباحاً - 8 مساءً</span>
                </div>
              </div>

              <div className="bg-gradient-woody rounded-xl p-5 text-primary-foreground">
                <h3 className="font-bold mb-2">تحتاج مساعدة فورية؟</h3>
                <p className="text-primary-foreground/80 text-sm mb-4">تواصل معنا عبر واتساب للحصول على رد سريع وعرض سعر فوري</p>
                <a href="https://wa.me/967774174292?text=السلام عليكم، أريد الاستفسار عن خدماتكم" target="_blank" rel="noopener noreferrer">
                  <Button className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 gap-2">
                    <MessageCircle className="h-4 w-4" />
                    تواصل عبر واتساب
                  </Button>
                </a>
              </div>
            </div>

            <div>
              {sent ? (
                <div className="bg-card border border-border rounded-2xl p-8 text-center h-full flex flex-col items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-woody mx-auto flex items-center justify-center mb-4">
                    <CheckCircle className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">تم إرسال رسالتك!</h3>
                  <p className="text-muted-foreground mb-6">سنتواصل معك قريباً على الرقم الذي أدخلته.</p>
                  <Button onClick={() => setSent(false)} variant="outline" className="border-primary text-primary">إرسال رسالة أخرى</Button>
                </div>
              ) : (
                <form onSubmit={submit} className="bg-card border border-border rounded-2xl p-6 space-y-5">
                  <h3 className="font-bold text-foreground text-lg">أرسل لنا رسالة</h3>
                  <div className="space-y-2">
                    <Label htmlFor="cn">الاسم</Label>
                    <Input id="cn" value={form.name} onChange={e => update("name", e.target.value)} placeholder="اسمك الكامل" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cp">رقم الهاتف</Label>
                    <Input id="cp" value={form.phone} onChange={e => update("phone", e.target.value)} placeholder="رقمك للتواصل" dir="ltr" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cm">الرسالة</Label>
                    <Textarea id="cm" value={form.message} onChange={e => update("message", e.target.value)} placeholder="ما الذي يمكننا مساعدتك به؟" rows={5} required />
                  </div>
                  <Button type="submit" className="w-full bg-gradient-woody text-primary-foreground gap-2" disabled={loading}>
                    <Send className="h-4 w-4" />
                    {loading ? "جاري الإرسال..." : "إرسال الرسالة"}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
