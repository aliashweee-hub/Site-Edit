import { useEffect, useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Plus, Trash2, Save, Edit2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Service = { id: string; title: string; description: string; items: string[]; is_active: boolean };

export default function AdminContent() {
  const [services, setServices] = useState<Service[]>([]);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [newService, setNewService] = useState({ title: "", description: "", items: "" });
  const { toast } = useToast();

  const fetchServices = async () => {
    const { data } = await supabase.from("services").select("*").order("sort_order");
    setServices((data || []).map(s => ({ ...s, items: Array.isArray(s.items) ? s.items as string[] : [] })));
  };

  useEffect(() => { fetchServices(); }, []);

  const addService = async () => {
    if (!newService.title.trim()) return;
    const items = newService.items.split("\n").filter(Boolean);
    await supabase.from("services").insert({ title: newService.title, description: newService.description, items });
    toast({ title: "تمت إضافة الخدمة" });
    setNewService({ title: "", description: "", items: "" });
    fetchServices();
  };

  const updateService = async () => {
    if (!editingService) return;
    await supabase.from("services").update({
      title: editingService.title,
      description: editingService.description,
      items: editingService.items,
      is_active: editingService.is_active,
    }).eq("id", editingService.id);
    toast({ title: "تم تحديث الخدمة" });
    setEditingService(null);
    fetchServices();
  };

  const deleteService = async (id: string) => {
    await supabase.from("services").delete().eq("id", id);
    toast({ title: "تم حذف الخدمة" });
    fetchServices();
  };

  return (
    <AdminLayout>
      <Tabs defaultValue="services">
        <TabsList className="mb-4">
          <TabsTrigger value="services">الخدمات</TabsTrigger>
          <TabsTrigger value="add">إضافة خدمة</TabsTrigger>
        </TabsList>

        <TabsContent value="services">
          <div className="space-y-4">
            {services.length === 0 ? (
              <Card><CardContent className="py-12 text-center text-muted-foreground">لا توجد خدمات. أضف خدمة جديدة.</CardContent></Card>
            ) : services.map((s) => (
              <Card key={s.id}>
                <CardHeader className="flex flex-row items-start justify-between pb-2">
                  <CardTitle className="text-base">{s.title}</CardTitle>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setEditingService(s)}>
                      <Edit2 className="h-3 w-3" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => deleteService(s.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{s.description}</p>
                  {s.items.length > 0 && (
                    <ul className="mt-2 text-xs text-foreground space-y-1">
                      {s.items.map((item, i) => <li key={i}>• {String(item)}</li>)}
                    </ul>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Edit Modal */}
          {editingService && (
            <div className="fixed inset-0 z-50 bg-background/80 flex items-center justify-center p-4" onClick={() => setEditingService(null)}>
              <Card className="w-full max-w-lg" onClick={e => e.stopPropagation()}>
                <CardHeader><CardTitle>تعديل الخدمة</CardTitle></CardHeader>
                <CardContent className="space-y-3">
                  <div><Label>العنوان</Label><Input value={editingService.title} onChange={e => setEditingService({...editingService, title: e.target.value})} /></div>
                  <div><Label>الوصف</Label><Textarea value={editingService.description} onChange={e => setEditingService({...editingService, description: e.target.value})} /></div>
                  <div><Label>العناصر (سطر لكل عنصر)</Label><Textarea value={editingService.items.join("\n")} onChange={e => setEditingService({...editingService, items: e.target.value.split("\n").filter(Boolean)})} rows={5} /></div>
                  <div className="flex gap-2">
                    <Button onClick={updateService} className="bg-gradient-woody text-primary-foreground"><Save className="h-3 w-3 ml-1" />حفظ</Button>
                    <Button variant="outline" onClick={() => setEditingService(null)}>إلغاء</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>

        <TabsContent value="add">
          <Card>
            <CardHeader><CardTitle>إضافة خدمة جديدة</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <div><Label>العنوان</Label><Input value={newService.title} onChange={e => setNewService({...newService, title: e.target.value})} placeholder="مثال: أعمال النجارة" /></div>
              <div><Label>الوصف</Label><Textarea value={newService.description} onChange={e => setNewService({...newService, description: e.target.value})} placeholder="وصف الخدمة..." /></div>
              <div><Label>العناصر (سطر لكل عنصر)</Label><Textarea value={newService.items} onChange={e => setNewService({...newService, items: e.target.value})} placeholder={"أبواب خشبية\nمطابخ\nغرف نوم"} rows={5} /></div>
              <Button onClick={addService} className="bg-gradient-woody text-primary-foreground"><Plus className="h-3 w-3 ml-1" />إضافة الخدمة</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </AdminLayout>
  );
}
