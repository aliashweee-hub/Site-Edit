import { useEffect, useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Plus, Trash2, Save, X, Sparkles, Loader2, Eye, EyeOff } from "lucide-react";

type GalleryItem = {
  id: string; title: string; image_url: string; category: string;
  description?: string; is_active: boolean | null; sort_order?: number;
};

const CATEGORIES = ["نجارة", "ألمنيوم", "حديد", "مطابخ", "أخرى"];

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export default function AdminImages() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ title: "", image_url: "", category: "نجارة", description: "", sort_order: 0 });
  const [analyzing, setAnalyzing] = useState<string | null>(null);
  const { toast } = useToast();

  const load = () => {
    supabase.from("gallery_items").select("*").order("sort_order", { ascending: true })
      .then(({ data }) => setItems((data || []) as GalleryItem[]));
  };

  useEffect(() => { load(); }, []);

  const add = async () => {
    if (!form.title || !form.image_url) {
      toast({ title: "بيانات ناقصة", description: "أدخل العنوان ورابط الصورة", variant: "destructive" });
      return;
    }
    const { error } = await supabase.from("gallery_items").insert({
      title: form.title, image_url: form.image_url, category: form.category,
      description: form.description || null, sort_order: form.sort_order, is_active: true,
    });
    if (error) { toast({ title: "خطأ", description: error.message, variant: "destructive" }); }
    else { toast({ title: "تمت الإضافة" }); setShowAdd(false); setForm({ title: "", image_url: "", category: "نجارة", description: "", sort_order: 0 }); load(); }
  };

  const del = async (id: string) => {
    if (!confirm("هل أنت متأكد من حذف هذه الصورة؟")) return;
    await supabase.from("gallery_items").delete().eq("id", id);
    toast({ title: "تم الحذف" }); load();
  };

  const toggleActive = async (item: GalleryItem) => {
    await supabase.from("gallery_items").update({ is_active: !item.is_active }).eq("id", item.id);
    load();
  };

  const analyzeWithAI = async (item: GalleryItem) => {
    setAnalyzing(item.id);
    try {
      const prompt = `حلل هذه الصورة من معرض مجمع الشويع الصناعي وأعطني وصفاً دقيقاً بالعربية في 2-3 جمل قصيرة مناسبة لمعرض صور موقع ويب. لا تزيد عن 50 كلمة.`;
      const resp = await fetch(`${SUPABASE_URL}/functions/v1/ai-chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${SUPABASE_KEY}` },
        body: JSON.stringify({
          messages: [{ role: "user", content: [{ type: "text", text: prompt }, { type: "image_url", image_url: { url: item.image_url } }] }],
          hasImage: true,
        }),
      });
      if (!resp.ok || !resp.body) throw new Error("فشل");
      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let text = ""; let buf = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += decoder.decode(value, { stream: true });
        let nl: number;
        while ((nl = buf.indexOf("\n")) !== -1) {
          let line = buf.slice(0, nl); buf = buf.slice(nl + 1);
          if (!line.startsWith("data: ")) continue;
          const js = line.slice(6).trim();
          if (js === "[DONE]") break;
          try { const p = JSON.parse(js); const c = p.choices?.[0]?.delta?.content; if (c) text += c; } catch {}
        }
      }
      if (text) {
        await supabase.from("gallery_items").update({ description: text.trim() }).eq("id", item.id);
        toast({ title: "تم التحليل", description: "تم تحديث الوصف بنجاح" }); load();
      }
    } catch {
      toast({ title: "فشل التحليل", variant: "destructive" });
    } finally {
      setAnalyzing(null);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <p className="text-muted-foreground text-sm">{items.length} صورة في المعرض</p>
          <Button className="bg-gradient-woody text-primary-foreground gap-2" onClick={() => setShowAdd(true)}>
            <Plus className="h-4 w-4" /> إضافة صورة
          </Button>
        </div>

        {showAdd && (
          <div className="bg-card border border-border rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-foreground">إضافة صورة جديدة</h3>
              <button onClick={() => setShowAdd(false)}><X className="h-4 w-4 text-muted-foreground" /></button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">العنوان</label>
                <Input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="عنوان الصورة" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">رابط الصورة</label>
                <Input value={form.image_url} onChange={e => setForm(f => ({ ...f, image_url: e.target.value }))} placeholder="https://..." dir="ltr" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">القسم</label>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map(cat => (
                    <button key={cat} onClick={() => setForm(f => ({ ...f, category: cat }))} className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${form.category === cat ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}>
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">الترتيب</label>
                <Input type="number" value={form.sort_order} onChange={e => setForm(f => ({ ...f, sort_order: Number(e.target.value) }))} className="w-24" />
              </div>
              <div className="sm:col-span-2 space-y-1">
                <label className="text-xs font-medium text-muted-foreground">الوصف (اختياري)</label>
                <Input value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="وصف الصورة" />
              </div>
            </div>
            {form.image_url && <img src={form.image_url} alt="preview" className="h-32 w-32 object-cover rounded-lg" onError={e => (e.currentTarget.style.display = "none")} />}
            <div className="flex gap-2">
              <Button className="bg-gradient-woody text-primary-foreground gap-1.5" onClick={add}>
                <Save className="h-3.5 w-3.5" /> حفظ
              </Button>
              <Button variant="outline" onClick={() => setShowAdd(false)}>إلغاء</Button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {items.map((item) => (
            <div key={item.id} className={`bg-card border rounded-xl overflow-hidden group ${!item.is_active ? "opacity-60 border-muted" : "border-border"}`}>
              <div className="aspect-square overflow-hidden relative">
                <img src={item.image_url} alt={item.title} className="w-full h-full object-cover" onError={e => { (e.target as HTMLImageElement).src = "/assets/images/wood_works.jpg"; }} />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button onClick={() => toggleActive(item)} className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/40">
                    {item.is_active ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                  <button onClick={() => analyzeWithAI(item)} className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/40" disabled={analyzing === item.id}>
                    {analyzing === item.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                  </button>
                  <button onClick={() => del(item.id)} className="w-8 h-8 rounded-full bg-red-500/80 flex items-center justify-center text-white hover:bg-red-600">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="p-2">
                <p className="text-xs font-medium text-foreground line-clamp-1">{item.title}</p>
                <p className="text-xs text-muted-foreground">{item.category}</p>
                {item.description && <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{item.description}</p>}
              </div>
            </div>
          ))}
          {items.length === 0 && <div className="col-span-4 text-center py-12 text-muted-foreground">لا توجد صور. أضف صوراً للمعرض.</div>}
        </div>
      </div>
    </AdminLayout>
  );
}
