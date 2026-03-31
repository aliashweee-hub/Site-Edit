import { useEffect, useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Plus, Trash2, Save, X, Tag, ToggleLeft, ToggleRight } from "lucide-react";

type Offer = {
  id: string; title: string; description: string;
  start_date: string; end_date: string; is_active: boolean;
  created_at: string;
};

export default function AdminOffers() {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", start_date: "", end_date: "" });
  const { toast } = useToast();

  const load = () => {
    supabase.from("offers" as any).select("*").order("created_at", { ascending: false })
      .then(({ data }) => setOffers((data || []) as Offer[]))
      .catch(() => setOffers([]));
  };

  useEffect(() => { load(); }, []);

  const add = async () => {
    if (!form.title || !form.start_date || !form.end_date) {
      toast({ title: "بيانات ناقصة", description: "أدخل العنوان والتواريخ", variant: "destructive" }); return;
    }
    const { error } = await supabase.from("offers" as any).insert({
      title: form.title, description: form.description,
      start_date: form.start_date, end_date: form.end_date, is_active: true,
    });
    if (error) {
      toast({ title: "خطأ", description: "تأكد من وجود جدول 'offers' في Supabase بهذه الأعمدة: title, description, start_date, end_date, is_active", variant: "destructive" });
    } else {
      toast({ title: "تمت الإضافة" });
      setShowAdd(false);
      setForm({ title: "", description: "", start_date: "", end_date: "" });
      load();
    }
  };

  const del = async (id: string) => {
    if (!confirm("هل أنت متأكد؟")) return;
    await supabase.from("offers" as any).delete().eq("id", id);
    toast({ title: "تم الحذف" }); load();
  };

  const toggleActive = async (offer: Offer) => {
    await supabase.from("offers" as any).update({ is_active: !offer.is_active }).eq("id", offer.id);
    load();
  };

  const isActive = (offer: Offer) => {
    const now = new Date();
    return offer.is_active && new Date(offer.start_date) <= now && new Date(offer.end_date) >= now;
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-muted-foreground text-sm">{offers.length} عرض • {offers.filter(isActive).length} نشط</p>
            <p className="text-xs text-muted-foreground mt-0.5">العروض النشطة تظهر تلقائياً في شريط الإشعارات بأعلى الموقع</p>
          </div>
          <Button className="bg-gradient-woody text-primary-foreground gap-2" onClick={() => setShowAdd(true)}>
            <Plus className="h-4 w-4" /> إضافة عرض
          </Button>
        </div>

        {showAdd && (
          <div className="bg-card border border-border rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-foreground">إضافة عرض جديد</h3>
              <button onClick={() => setShowAdd(false)}><X className="h-4 w-4 text-muted-foreground" /></button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2 space-y-1">
                <label className="text-xs font-medium text-muted-foreground">عنوان العرض</label>
                <Input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="مثال: خصم 20% على المطابخ الخشبية" />
              </div>
              <div className="sm:col-span-2 space-y-1">
                <label className="text-xs font-medium text-muted-foreground">وصف إضافي (اختياري)</label>
                <Input value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="تفاصيل إضافية..." />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">تاريخ البداية</label>
                <Input type="datetime-local" value={form.start_date} onChange={e => setForm(f => ({ ...f, start_date: e.target.value }))} dir="ltr" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">تاريخ النهاية</label>
                <Input type="datetime-local" value={form.end_date} onChange={e => setForm(f => ({ ...f, end_date: e.target.value }))} dir="ltr" />
              </div>
            </div>
            <div className="flex gap-2">
              <Button className="bg-gradient-woody text-primary-foreground gap-1.5" onClick={add}>
                <Save className="h-3.5 w-3.5" /> حفظ
              </Button>
              <Button variant="outline" onClick={() => setShowAdd(false)}>إلغاء</Button>
            </div>
          </div>
        )}

        <div className="space-y-3">
          {offers.length === 0 && (
            <div className="text-center py-12 bg-card border border-border rounded-xl">
              <Tag className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground mb-1">لا توجد عروض</p>
              <p className="text-xs text-muted-foreground">ملاحظة: يتطلب هذا الجدول إنشاءه في Supabase يدوياً</p>
            </div>
          )}
          {offers.map((offer) => {
            const active = isActive(offer);
            return (
              <div key={offer.id} className={`bg-card border rounded-xl p-4 flex items-center gap-4 ${active ? "border-primary/50" : "border-border"}`}>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${active ? "bg-gradient-woody" : "bg-muted"}`}>
                  <Tag className={`h-5 w-5 ${active ? "text-primary-foreground" : "text-muted-foreground"}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-foreground">{offer.title}</p>
                    {active && <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">نشط الآن</span>}
                    {!offer.is_active && <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">معطّل</span>}
                  </div>
                  {offer.description && <p className="text-xs text-muted-foreground mt-0.5">{offer.description}</p>}
                  <p className="text-xs text-muted-foreground mt-1" dir="ltr">
                    {new Date(offer.start_date).toLocaleDateString("ar")} — {new Date(offer.end_date).toLocaleDateString("ar")}
                  </p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button onClick={() => toggleActive(offer)} className="text-muted-foreground hover:text-primary">
                    {offer.is_active ? <ToggleRight className="h-5 w-5 text-primary" /> : <ToggleLeft className="h-5 w-5" />}
                  </button>
                  <button onClick={() => del(offer.id)} className="text-muted-foreground hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AdminLayout>
  );
}
