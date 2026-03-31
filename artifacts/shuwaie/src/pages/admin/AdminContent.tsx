import { useEffect, useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Save, Plus, Trash2, ChevronDown, ChevronUp } from "lucide-react";

type Service = { id: string; title: string; description: string; is_active: boolean | null; sort_order: number | null };

export default function AdminContent() {
  const [services, setServices] = useState<Service[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [editData, setEditData] = useState<Partial<Service>>({});
  const { toast } = useToast();

  const load = () => {
    supabase.from("services").select("*").order("sort_order", { ascending: true })
      .then(({ data }) => setServices((data || []) as Service[]));
  };

  useEffect(() => { load(); }, []);

  const openEdit = (service: Service) => {
    if (expandedId === service.id) { setExpandedId(null); return; }
    setExpandedId(service.id);
    setEditData({ title: service.title, description: service.description, is_active: service.is_active, sort_order: service.sort_order });
  };

  const save = async (id: string) => {
    const { error } = await supabase.from("services").update({
      title: editData.title,
      description: editData.description,
      is_active: editData.is_active,
      sort_order: editData.sort_order,
    }).eq("id", id);
    if (error) { toast({ title: "خطأ", description: error.message, variant: "destructive" }); }
    else { toast({ title: "تم الحفظ" }); setExpandedId(null); load(); }
  };

  const toggle = async (service: Service) => {
    await supabase.from("services").update({ is_active: !service.is_active }).eq("id", service.id);
    load();
  };

  return (
    <AdminLayout>
      <div className="space-y-4">
        <div className="bg-card border border-border rounded-xl p-4 space-y-4">
          <h3 className="font-bold text-foreground">إدارة الخدمات</h3>
          {services.length === 0 && <p className="text-muted-foreground text-sm text-center py-8">لا توجد خدمات. أضف بيانات في جداول Supabase.</p>}
          {services.map((service) => (
            <div key={service.id} className="border border-border rounded-xl overflow-hidden">
              <div className="flex items-center gap-3 p-4 cursor-pointer hover:bg-muted/30 transition-colors" onClick={() => openEdit(service)}>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-foreground">{service.title}</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${service.is_active ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                      {service.is_active ? "مفعّل" : "معطّل"}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{service.description}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={(e) => { e.stopPropagation(); toggle(service); }} className={`text-xs px-2 py-1 rounded ${service.is_active ? "bg-red-100 text-red-700 hover:bg-red-200" : "bg-green-100 text-green-700 hover:bg-green-200"}`}>
                    {service.is_active ? "تعطيل" : "تفعيل"}
                  </button>
                  {expandedId === service.id ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
                </div>
              </div>

              {expandedId === service.id && (
                <div className="border-t border-border p-4 space-y-3 bg-muted/20">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-muted-foreground">العنوان</label>
                    <Input value={editData.title || ""} onChange={e => setEditData(d => ({ ...d, title: e.target.value }))} />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-muted-foreground">الوصف</label>
                    <Textarea value={editData.description || ""} onChange={e => setEditData(d => ({ ...d, description: e.target.value }))} rows={3} />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-muted-foreground">ترتيب العرض</label>
                    <Input type="number" value={editData.sort_order || 0} onChange={e => setEditData(d => ({ ...d, sort_order: Number(e.target.value) }))} className="w-24" />
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="bg-gradient-woody text-primary-foreground gap-1.5" onClick={() => save(service.id)}>
                      <Save className="h-3.5 w-3.5" /> حفظ
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => setExpandedId(null)}>إلغاء</Button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
