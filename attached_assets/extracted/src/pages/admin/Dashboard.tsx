import { useEffect, useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { ClipboardList, MessageSquare, Star, TrendingUp } from "lucide-react";

export default function Dashboard() {
  const [stats, setStats] = useState({ orders: 0, newOrders: 0, messages: 0, unreadMessages: 0, reviews: 0, pendingReviews: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      const [orders, newOrders, messages, unread, reviews, pending] = await Promise.all([
        supabase.from("design_requests").select("id", { count: "exact", head: true }),
        supabase.from("design_requests").select("id", { count: "exact", head: true }).eq("status", "جديد"),
        supabase.from("contact_messages").select("id", { count: "exact", head: true }),
        supabase.from("contact_messages").select("id", { count: "exact", head: true }).eq("is_read", false),
        supabase.from("reviews").select("id", { count: "exact", head: true }),
        supabase.from("reviews").select("id", { count: "exact", head: true }).eq("is_approved", false),
      ]);
      setStats({
        orders: orders.count || 0,
        newOrders: newOrders.count || 0,
        messages: messages.count || 0,
        unreadMessages: unread.count || 0,
        reviews: reviews.count || 0,
        pendingReviews: pending.count || 0,
      });
    };
    fetchStats();
  }, []);

  const cards = [
    { title: "إجمالي الطلبات", value: stats.orders, sub: `${stats.newOrders} طلب جديد`, icon: ClipboardList, color: "text-primary" },
    { title: "الرسائل", value: stats.messages, sub: `${stats.unreadMessages} غير مقروءة`, icon: MessageSquare, color: "text-accent" },
    { title: "التقييمات", value: stats.reviews, sub: `${stats.pendingReviews} بانتظار الموافقة`, icon: Star, color: "text-woody" },
    { title: "المحادثات", value: "—", sub: "الدردشة الذكية نشطة", icon: TrendingUp, color: "text-primary" },
  ];

  return (
    <AdminLayout>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map((c, i) => (
          <Card key={i}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{c.title}</CardTitle>
              <c.icon className={`h-5 w-5 ${c.color}`} />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-foreground">{c.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{c.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">مرحباً بك في لوحة التحكم</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-sm">يمكنك من هنا إدارة الطلبات والرسائل والتقييمات ومحتوى الموقع.</p>
        </CardContent>
      </Card>
    </AdminLayout>
  );
}
