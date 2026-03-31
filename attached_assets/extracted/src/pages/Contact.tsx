import { useState } from "react";
import { Phone, MapPin, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) return;
    setLoading(true);
    try {
      const { error } = await supabase.from("contact_messages").insert({
        name: form.name.trim(),
        phone: form.phone.trim(),
        message: form.message.trim(),
      });
      if (error) throw error;
      toast({ title: "تم إرسال رسالتك بنجاح", description: "سيتم التواصل معك قريباً إن شاء الله" });
      setForm({ name: "", phone: "", message: "" });
    } catch (err: any) {
      toast({ title: "خطأ", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <section className="py-20">
        <div className="container">
          <SectionTitle title="تواصل معنا" subtitle="نسعد بتواصلكم ونرحب باستفساراتكم في أي وقت" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-bold text-foreground mb-6">معلومات التواصل</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">الهاتف</h4>
                    <a href="tel:+967774174292" className="text-muted-foreground hover:text-primary" dir="ltr">+967 774 174 292</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">العنوان</h4>
                    <p className="text-muted-foreground">مديرية حيدان، محافظة صعدة، اليمن</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">أوقات العمل</h4>
                    <p className="text-muted-foreground">السبت - الخميس: 8:00 ص - 6:00 م</p>
                  </div>
                </div>
              </div>
              <div className="mt-8 rounded-xl overflow-hidden border border-border h-64">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30000!2d43.45!3d16.7667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDQ2JzAwLjEiTiA0M8KwMjcnMDAuMCJF!5e0!3m2!1sar!2s!4v1234567890"
                  width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                  title="موقع مجمع الشويع الصناعي"
                />
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground mb-6">أرسل لنا رسالة</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">الاسم الكامل</label>
                  <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="أدخل اسمك" required />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">رقم الهاتف</label>
                  <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="أدخل رقم هاتفك" dir="ltr" required />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">الرسالة</label>
                  <Textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="اكتب رسالتك هنا..." rows={5} required />
                </div>
                <Button type="submit" size="lg" className="w-full bg-gradient-woody text-primary-foreground hover:opacity-90" disabled={loading}>
                  <Send className="h-5 w-5 ml-2" />
                  {loading ? "جاري الإرسال..." : "إرسال الرسالة"}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
