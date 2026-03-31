import { useEffect, useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { MessageCircle, Mail } from "lucide-react";

type ContactMessage = { id: string; name: string; phone: string; message: string; is_read: boolean | null; created_at: string };

export default function AdminMessages() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [selected, setSelected] = useState<ContactMessage | null>(null);

  const load = () => {
    supabase.from("contact_messages").select("*").order("created_at", { ascending: false })
      .then(({ data }) => setMessages((data || []) as ContactMessage[]));
  };

  useEffect(() => { load(); }, []);

  const markRead = async (id: string) => {
    await supabase.from("contact_messages").update({ is_read: true }).eq("id", id);
    load();
  };

  const openMessage = (msg: ContactMessage) => {
    setSelected(msg);
    if (!msg.is_read) markRead(msg.id);
  };

  return (
    <AdminLayout>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <div className="p-4 border-b border-border flex items-center justify-between">
            <h3 className="font-bold text-foreground">الرسائل</h3>
            <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
              {messages.filter(m => !m.is_read).length} غير مقروءة
            </span>
          </div>
          {messages.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">لا توجد رسائل</div>
          ) : (
            <div className="divide-y divide-border overflow-y-auto max-h-[600px]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`p-4 cursor-pointer hover:bg-muted/30 transition-colors ${selected?.id === msg.id ? "bg-muted/40" : ""} ${!msg.is_read ? "border-r-4 border-r-primary" : ""}`}
                  onClick={() => openMessage(msg)}
                >
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-full bg-gradient-woody flex items-center justify-center shrink-0">
                      <span className="text-primary-foreground font-bold text-sm">{msg.name[0]}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-foreground text-sm">{msg.name}</p>
                        {!msg.is_read && <span className="w-2 h-2 rounded-full bg-primary shrink-0" />}
                      </div>
                      <p className="text-xs text-muted-foreground truncate">{msg.message}</p>
                    </div>
                    <p className="text-xs text-muted-foreground shrink-0">{new Date(msg.created_at).toLocaleDateString("ar")}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-card border border-border rounded-xl overflow-hidden">
          {selected ? (
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-woody flex items-center justify-center">
                  <span className="text-xl font-bold text-primary-foreground">{selected.name[0]}</span>
                </div>
                <div>
                  <p className="font-bold text-foreground">{selected.name}</p>
                  <p className="text-sm text-muted-foreground" dir="ltr">{selected.phone}</p>
                </div>
              </div>
              <div className="bg-muted rounded-xl p-4">
                <p className="text-sm text-foreground leading-relaxed">{selected.message}</p>
              </div>
              <p className="text-xs text-muted-foreground">
                {new Date(selected.created_at).toLocaleString("ar")}
              </p>
              <div className="flex gap-2">
                <a href={`https://wa.me/967${selected.phone.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer">
                  <Button className="bg-gradient-woody text-primary-foreground gap-1.5">
                    <MessageCircle className="h-4 w-4" /> واتساب
                  </Button>
                </a>
                <a href={`tel:+967${selected.phone.replace(/\D/g, "")}`}>
                  <Button variant="outline" className="border-primary text-primary gap-1.5">
                    <Mail className="h-4 w-4" /> اتصال
                  </Button>
                </a>
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-muted-foreground py-24">
              اختر رسالة لعرض تفاصيلها
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
