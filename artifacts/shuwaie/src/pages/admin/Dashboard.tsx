import { useEffect, useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { supabase } from "@/integrations/supabase/client";
import { ClipboardList, MessageSquare, Star, Image, Clock, CheckCircle2, XCircle } from "lucide-react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [stats, setStats] = useState({
    orders: { total: 0, pending: 0, done: 0 },
    messages: { total: 0, unread: 0 },
    reviews: { total: 0, pending: 0 },
    gallery: { total: 0 },
  });
  const [recentOrders, setRecentOrders] = useState<any[]>([]);
  const [recentMessages, setRecentMessages] = useState<any[]>([]);

  useEffect(() => {
    Promise.all([
      supabase.from("design_requests").select("id, status"),
      supabase.from("contact_messages").select("id, is_read"),
      supabase.from("reviews").select("id, is_approved"),
      supabase.from("gallery_items").select("id"),
      supabase.from("design_requests").select("*").order("created_at", { ascending: false }).limit(5),
      supabase.from("contact_messages").select("*").order("created_at", { ascending: false }).limit(5),
    ]).then(([ordersRes, messagesRes, reviewsRes, galleryRes, recentOrdersRes, recentMessagesRes]) => {
      const orders = ordersRes.data || [];
      const messages = messagesRes.data || [];
      const reviews = reviewsRes.data || [];
      setStats({
        orders: {
          total: orders.length,
          pending: orders.filter((o: any) => o.status === "pending").length,
          done: orders.filter((o: any) => o.status === "completed").length,
        },
        messages: {
          total: messages.length,
          unread: messages.filter((m: any) => !m.is_read).length,
        },
        reviews: {
          total: reviews.length,
          pending: reviews.filter((r: any) => !r.is_approved).length,
        },
        gallery: { total: (galleryRes.data || []).length },
      });
      setRecentOrders(recentOrdersRes.data || []);
      setRecentMessages(recentMessagesRes.data || []);
    });
  }, []);

  const statCards = [
    {
      title: "طلبات التصميم",
      value: stats.orders.total,
      sub: `${stats.orders.pending} معلق`,
      icon: ClipboardList,
      path: "/admin/orders",
      color: "from-amber-500 to-amber-700",
    },
    {
      title: "الرسائل",
      value: stats.messages.total,
      sub: `${stats.messages.unread} غير مقروءة`,
      icon: MessageSquare,
      path: "/admin/messages",
      color: "from-blue-500 to-blue-700",
    },
    {
      title: "التقييمات",
      value: stats.reviews.total,
      sub: `${stats.reviews.pending} تنتظر موافقة`,
      icon: Star,
      path: "/admin/reviews",
      color: "from-purple-500 to-purple-700",
    },
    {
      title: "صور المعرض",
      value: stats.gallery.total,
      sub: "إجمالي الصور",
      icon: Image,
      path: "/admin/images",
      color: "from-green-500 to-green-700",
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {statCards.map((card, i) => (
            <Link key={i} to={card.path} className="bg-card border border-border rounded-xl p-5 hover:border-primary/50 hover:shadow-card-hover transition-all group">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center`}>
                  <card.icon className="h-6 w-6 text-white" />
                </div>
                <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">{card.sub}</span>
              </div>
              <p className="text-3xl font-bold text-foreground">{card.value}</p>
              <p className="text-muted-foreground text-sm mt-1">{card.title}</p>
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-card border border-border rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-foreground">آخر الطلبات</h3>
              <Link to="/admin/orders" className="text-xs text-primary hover:underline">عرض الكل</Link>
            </div>
            <div className="space-y-3">
              {recentOrders.length === 0 && <p className="text-muted-foreground text-sm text-center py-4">لا توجد طلبات</p>}
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted/40">
                  <div className="w-9 h-9 rounded-full bg-gradient-woody flex items-center justify-center shrink-0">
                    <span className="text-primary-foreground font-bold text-sm">{order.name?.[0]}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{order.name}</p>
                    <p className="text-xs text-muted-foreground">{order.material_type} • {order.phone}</p>
                  </div>
                  <div className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full ${order.status === "completed" ? "bg-green-100 text-green-700" : order.status === "rejected" ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-700"}`}>
                    {order.status === "completed" ? <CheckCircle2 className="h-3 w-3" /> : order.status === "rejected" ? <XCircle className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                    {order.status === "completed" ? "مكتمل" : order.status === "rejected" ? "مرفوض" : "معلق"}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-foreground">آخر الرسائل</h3>
              <Link to="/admin/messages" className="text-xs text-primary hover:underline">عرض الكل</Link>
            </div>
            <div className="space-y-3">
              {recentMessages.length === 0 && <p className="text-muted-foreground text-sm text-center py-4">لا توجد رسائل</p>}
              {recentMessages.map((msg) => (
                <div key={msg.id} className={`flex items-start gap-3 p-3 rounded-lg ${!msg.is_read ? "bg-primary/5 border border-primary/20" : "bg-muted/40"}`}>
                  <div className="w-9 h-9 rounded-full bg-gradient-woody flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-primary-foreground font-bold text-sm">{msg.name?.[0]}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-foreground">{msg.name}</p>
                      {!msg.is_read && <span className="w-2 h-2 rounded-full bg-primary" />}
                    </div>
                    <p className="text-xs text-muted-foreground truncate">{msg.message}</p>
                    <p className="text-xs text-muted-foreground mt-0.5" dir="ltr">{msg.phone}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
