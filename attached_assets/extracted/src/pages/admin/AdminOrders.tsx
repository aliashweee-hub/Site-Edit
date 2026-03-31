import { useEffect, useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Eye, ChevronDown } from "lucide-react";

type DesignRequest = {
  id: string;
  name: string;
  phone: string;
  description: string;
  material_type: string;
  dimensions: string | null;
  status: string;
  admin_notes: string | null;
  created_at: string;
};

const statusColors: Record<string, string> = {
  "جديد": "bg-primary/10 text-primary border-primary/20",
  "قيد المراجعة": "bg-accent/10 text-accent border-accent/20",
  "تم التواصل": "bg-woody/10 text-woody border-woody/20",
  "منجز": "bg-green-100 text-green-700 border-green-200",
};

const statuses = ["جديد", "قيد المراجعة", "تم التواصل", "منجز"];

export default function AdminOrders() {
  const [orders, setOrders] = useState<DesignRequest[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const { toast } = useToast();

  const fetchOrders = async () => {
    const { data } = await supabase.from("design_requests").select("*").order("created_at", { ascending: false });
    setOrders(data || []);
  };

  useEffect(() => { fetchOrders(); }, []);

  const updateStatus = async (id: string, status: string) => {
    await supabase.from("design_requests").update({ status }).eq("id", id);
    toast({ title: "تم تحديث الحالة" });
    fetchOrders();
  };

  return (
    <AdminLayout>
      <div className="space-y-4">
        {orders.length === 0 ? (
          <Card><CardContent className="py-12 text-center text-muted-foreground">لا توجد طلبات حالياً</CardContent></Card>
        ) : (
          orders.map((order) => (
            <Card key={order.id} className="overflow-hidden">
              <CardHeader className="flex flex-row items-start justify-between gap-4 pb-3">
                <div>
                  <CardTitle className="text-base">{order.name}</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1" dir="ltr">{order.phone}</p>
                </div>
                <Badge variant="outline" className={statusColors[order.status] || ""}>{order.status}</Badge>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                  <span>المادة: <strong className="text-foreground">{order.material_type}</strong></span>
                  {order.dimensions && <span>الأبعاد: <strong className="text-foreground">{order.dimensions}</strong></span>}
                  <span>{new Date(order.created_at).toLocaleDateString("ar-YE")}</span>
                </div>
                {selected === order.id && (
                  <div className="bg-muted rounded-lg p-3 text-sm text-foreground">{order.description || "لا يوجد وصف"}</div>
                )}
                <div className="flex flex-wrap gap-2 items-center">
                  <Button variant="ghost" size="sm" onClick={() => setSelected(selected === order.id ? null : order.id)}>
                    <Eye className="h-3 w-3 ml-1" />{selected === order.id ? "إخفاء" : "التفاصيل"}
                  </Button>
                  <div className="flex gap-1 mr-auto">
                    {statuses.filter(s => s !== order.status).map(s => (
                      <Button key={s} variant="outline" size="sm" className="text-xs h-7" onClick={() => updateStatus(order.id, s)}>
                        {s}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </AdminLayout>
  );
}
