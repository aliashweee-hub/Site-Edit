import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Send, CheckCircle } from "lucide-react";

const materialTypes = ["نجارة خشبية", "ألمنيوم", "حديد", "مختلط"];

export default function DesignRequest() {
  const [form, setForm] = useState({ name: "", phone: "", description: "", material_type: "", dimensions: "", image_url: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const update = (field: string, value: string) => setForm(prev => ({ ...prev, [field]: value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.description || !form.material_type) {
      toast({ title: "بيانات ناقصة", description: "يرجى ملء جميع الحقول الإلزامية", variant: "destructive" });
      return;
    }
    setLoading(true);
    const { error } = await supabase.from("design_requests").insert({
      name: form.name,
      phone: form.phone,
      description: form.description,
      material_type: form.material_type,
      dimensions: form.dimensions || null,
      image_url: form.image_url || null,
    });
    setLoading(false);
    if (error) {
      toast({ title: "خطأ في الإرسال", description: error.message, variant: "destructive" });
    } else {
      setSuccess(true);
    }
  };

  if (success) {
    return (
      <Layout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="text-center p-8 max-w-md">
            <div className="w-20 h-20 rounded-full bg-gradient-woody mx-auto flex items-center justify-center mb-6">
              <CheckCircle className="h-10 w-10 text-primary-foreground" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-3">تم إرسال طلبك!</h2>
            <p className="text-muted-foreground mb-6">سيتواصل معك فريقنا قريباً لمناقشة تفاصيل مشروعك وتقديم عرض سعر مناسب.</p>
            <Button onClick={() => navigate("/")} className="bg-gradient-woody text-primary-foreground">العودة للرئيسية</Button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="py-20">
        <div className="container max-w-2xl">
          <SectionTitle title="طلب تصميم" subtitle="أخبرنا بتفاصيل مشروعك وسنتواصل معك بأسرع وقت" />
          <form onSubmit={submit} className="bg-card border border-border rounded-2xl p-8 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">الاسم الكامل *</Label>
                <Input id="name" value={form.name} onChange={e => update("name", e.target.value)} placeholder="اسمك الكامل" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">رقم الهاتف *</Label>
                <Input id="phone" value={form.phone} onChange={e => update("phone", e.target.value)} placeholder="رقم للتواصل" dir="ltr" required />
              </div>
            </div>
            <div className="space-y-2">
              <Label>نوع المادة *</Label>
              <div className="flex flex-wrap gap-2">
                {materialTypes.map(m => (
                  <button
                    key={m} type="button"
                    onClick={() => update("material_type", m)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${form.material_type === m ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
                  >{m}</button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="desc">وصف المشروع *</Label>
              <Textarea id="desc" value={form.description} onChange={e => update("description", e.target.value)} placeholder="اوصف مشروعك بالتفصيل: ما الذي تريده؟ أين سيُنصب؟ ما متطلباته؟" rows={4} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dim">الأبعاد (اختياري)</Label>
              <Input id="dim" value={form.dimensions} onChange={e => update("dimensions", e.target.value)} placeholder="مثال: طول 3م × عرض 2م × ارتفاع 2.5م" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="img">رابط صورة مرجعية (اختياري)</Label>
              <Input id="img" value={form.image_url} onChange={e => update("image_url", e.target.value)} placeholder="https://..." dir="ltr" type="url" />
            </div>
            <Button type="submit" className="w-full bg-gradient-woody text-primary-foreground gap-2" disabled={loading}>
              <Send className="h-4 w-4" />
              {loading ? "جاري الإرسال..." : "إرسال الطلب"}
            </Button>
          </form>
        </div>
      </section>
    </Layout>
  );
}
