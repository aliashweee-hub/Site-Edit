import { useEffect, useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Check, Mail } from "lucide-react";

type ContactMessage = {
  id: string;
  name: string;
  phone: string;
  message: string;
  is_read: boolean;
  created_at: string;
};

export default function AdminMessages() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const { toast } = useToast();

  const fetchMessages = async () => {
    const { data } = await supabase.from("contact_messages").select("*").order("created_at", { ascending: false });
    setMessages(data || []);
  };

  useEffect(() => { fetchMessages(); }, []);

  const markRead = async (id: string) => {
    await supabase.from("contact_messages").update({ is_read: true }).eq("id", id);
    toast({ title: "تم التحديث" });
    fetchMessages();
  };

  return (
    <AdminLayout>
      <div className="space-y-4">
        {messages.length === 0 ? (
          <Card><CardContent className="py-12 text-center text-muted-foreground">لا توجد رسائل حالياً</CardContent></Card>
        ) : (
          messages.map((msg) => (
            <Card key={msg.id} className={msg.is_read ? "opacity-70" : "border-primary/30"}>
              <CardHeader className="flex flex-row items-start justify-between gap-4 pb-2">
                <div>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Mail className="h-4 w-4" />{msg.name}
                    {!msg.is_read && <Badge className="bg-primary text-primary-foreground text-[10px]">جديد</Badge>}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground" dir="ltr">{msg.phone}</p>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap">{new Date(msg.created_at).toLocaleDateString("ar-YE")}</span>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-foreground bg-muted rounded-lg p-3 mb-3">{msg.message}</p>
                <div className="flex gap-2">
                  {!msg.is_read && (
                    <Button variant="outline" size="sm" onClick={() => markRead(msg.id)}>
                      <Check className="h-3 w-3 ml-1" />تم القراءة
                    </Button>
                  )}
                  <a href={`https://wa.me/${msg.phone.replace(/[^0-9]/g, "")}`} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" size="sm" className="text-xs">رد عبر واتساب</Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </AdminLayout>
  );
}
