import { useEffect, useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Eye, CheckCircle2, XCircle, Clock, MessageCircle } from "lucide-react";

type Order = {
  id: string; name: string; phone: string; material_type: string;
  description: string; dimensions?: string; status: string;
  created_at: string; image_url?: string; admin_notes?: string;
};

const statusMap: Record<string, { label: string; color: string; icon: typeof Clock }> = {
  pending: { label: "معلق", color: "bg-amber-100 text-amber-700", icon: Clock },
  processing: { label: "قيد المعالجة", color: "bg-blue-100 text-blue-700", icon: Eye },
  completed: { label: "مكتمل", color: "bg-green-100 text-green-700", icon: CheckCircle2 },
  rejected: { label: "مرفوض", color: "bg-red-100 text-red-700", icon: XCircle },
};

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selected, setSelected] = useState<Order | null>(null);
  const [note, setNote] = useState("");
  const [filter, setFilter] = useState("all");
  const { toast } = useToast();

  const loadOrders = () => {
    supabase.from("design_requests").select("*").order("created_at", { ascending: false })
      .then(({ data }) => setOrders((data || []) as Order[]));
  };

  useEffect(() => { loadOrders(); }, []);

  const updateStatus = async (id: string, status: string, adminNotes?: string) => {
    const { error } = await supabase.from("design_requests").update({ status, ...(adminNotes !== undefined ? { admin_notes: adminNotes } : {}) }).eq("id", id);
    if (!error) { toast({ title: "تم التحديث" }); loadOrders(); setSelected(null); }
  };

  const filtered = filter === "all" ? orders : orders.filter(o => o.status === filter);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-wrap gap-2">
          {[["all", "الكل"], ["pending", "معلق"], ["processing", "قيد المعالجة"], ["completed", "مكتمل"], ["rejected", "مرفوض"]].map(([val, label]) => (
            <button key={val} onClick={() => setFilter(val)} className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${filter === val ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}>
              {label} ({val === "all" ? orders.length : orders.filter(o => o.status === val).length})
            </button>
          ))}
        </div>

        <div className="bg-card border border-border rounded-xl overflow-hidden">
          {filtered.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">لا توجد طلبات</div>
          ) : (
            <div className="divide-y divide-border">
              {filtered.map((order) => {
                const status = statusMap[order.status] || statusMap.pending;
                return (
                  <div key={order.id} className="p-4 flex items-center gap-4 hover:bg-muted/30 transition-colors">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-bold text-foreground">{order.name}</p>
                        <span className={`text-xs px-2 py-0.5 rounded-full flex items-center gap-1 ${status.color}`}>
                          <status.icon className="h-3 w-3" />{status.label}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-0.5">{order.material_type} • {order.phone}</p>
                      <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{order.description}</p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <Button size="sm" variant="outline" onClick={() => { setSelected(order); setNote(order.admin_notes || ""); }}>
                        <Eye className="h-3.5 w-3.5" />
                      </Button>
                      <a href={`https://wa.me/967${order.phone.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer">
                        <Button size="sm" className="bg-gradient-woody text-primary-foreground">
                          <MessageCircle className="h-3.5 w-3.5" />
                        </Button>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 bg-background/80 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl w-full max-w-lg shadow-card-hover overflow-y-auto max-h-[90vh]">
            <div className="p-6 space-y-4">
              <h3 className="font-bold text-foreground text-lg">تفاصيل الطلب</h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><p className="text-muted-foreground">الاسم</p><p className="font-medium">{selected.name}</p></div>
                <div><p className="text-muted-foreground">الهاتف</p><p className="font-medium" dir="ltr">{selected.phone}</p></div>
                <div><p className="text-muted-foreground">نوع المادة</p><p className="font-medium">{selected.material_type}</p></div>
                {selected.dimensions && <div><p className="text-muted-foreground">الأبعاد</p><p className="font-medium">{selected.dimensions}</p></div>}
              </div>
              <div><p className="text-muted-foreground text-sm mb-1">الوصف</p><p className="text-sm bg-muted rounded-lg p-3">{selected.description}</p></div>
              {selected.image_url && <div><p className="text-muted-foreground text-sm mb-1">صورة مرجعية</p><a href={selected.image_url} target="_blank" rel="noopener noreferrer" className="text-primary text-sm hover:underline">{selected.image_url}</a></div>}
              <div>
                <p className="text-muted-foreground text-sm mb-1">ملاحظات الإدارة</p>
                <textarea value={note} onChange={e => setNote(e.target.value)} className="w-full text-sm bg-muted rounded-lg p-3 resize-none border border-border outline-none focus:border-primary" rows={3} placeholder="أضف ملاحظات هنا..." />
              </div>
              <div className="flex gap-2 flex-wrap">
                <Button size="sm" className="bg-green-600 text-white" onClick={() => updateStatus(selected.id, "completed", note)}>
                  <CheckCircle2 className="h-3.5 w-3.5 ml-1" /> مكتمل
                </Button>
                <Button size="sm" className="bg-blue-600 text-white" onClick={() => updateStatus(selected.id, "processing", note)}>
                  قيد المعالجة
                </Button>
                <Button size="sm" variant="destructive" onClick={() => updateStatus(selected.id, "rejected", note)}>
                  <XCircle className="h-3.5 w-3.5 ml-1" /> رفض
                </Button>
                <Button size="sm" variant="outline" onClick={() => setSelected(null)}>إغلاق</Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
