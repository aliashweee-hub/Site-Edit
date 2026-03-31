import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const materialTypes = ["خشب", "ألمنيوم", "حديد", "خشب وحديد", "ألمنيوم وزجاج", "أخرى"];

export default function DesignRequest() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    description: "",
    material_type: "خشب",
    dimensions: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    setLoading(true);
    try {
      const { error } = await supabase.from("design_requests").insert({
        name: form.name.trim(),
        phone: form.phone.trim(),
        description: form.description.trim(),
        material_type: form.material_type,
        dimensions: form.dimensions.trim() || null,
      });
      if (error) throw error;
      setSubmitted(true);
      toast({ title: "تم إرسال طلبك بنجاح", description: "سيتم التواصل معك قريباً إن شاء الله" });
    } catch (err: any) {
      toast({ title: "خطأ", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <Layout>
        <section className="py-20">
          <div className="container max-w-lg text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
              <CheckCircle className="h-10 w-10 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-3">تم إرسال طلبك بنجاح!</h2>
            <p className="text-muted-foreground mb-6">سنقوم بمراجعة طلبك والتواصل معك في أقرب وقت ممكن.</p>
            <Button onClick={() => { setSubmitted(false); setForm({ name: "", phone: "", description: "", material_type: "خشب", dimensions: "" }); }} variant="outline">
              إرسال طلب آخر
            </Button>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="py-20">
        <div className="container max-w-2xl">
          <SectionTitle title="طلب تصميم خاص" subtitle="أخبرنا بتفاصيل مشروعك وسنتواصل معك بعرض سعر مناسب" />
          <form onSubmit={handleSubmit} className="space-y-5 bg-card border border-border rounded-xl p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>الاسم الكامل *</Label>
                <Input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="أدخل اسمك" required />
              </div>
              <div className="space-y-2">
                <Label>رقم الهاتف *</Label>
                <Input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="+967..." dir="ltr" required />
              </div>
            </div>
            <div className="space-y-2">
              <Label>نوع المادة</Label>
              <div className="flex flex-wrap gap-2">
                {materialTypes.map(m => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setForm({...form, material_type: m})}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      form.material_type === m ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <Label>الأبعاد التقريبية (اختياري)</Label>
              <Input value={form.dimensions} onChange={e => setForm({...form, dimensions: e.target.value})} placeholder="مثال: 2 متر × 3 متر" />
            </div>
            <div className="space-y-2">
              <Label>وصف المشروع</Label>
              <Textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="اوصف لنا ما تريد تصنيعه بالتفصيل..." rows={5} />
            </div>
            <Button type="submit" size="lg" className="w-full bg-gradient-woody text-primary-foreground hover:opacity-90" disabled={loading}>
              <Send className="h-5 w-5 ml-2" />
              {loading ? "جاري الإرسال..." : "إرسال الطلب"}
            </Button>
          </form>
        </div>
      </section>
    </Layout>
  );
}
