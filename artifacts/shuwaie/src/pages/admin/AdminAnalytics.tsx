import { useEffect, useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { supabase } from "@/integrations/supabase/client";
import { BarChart2, Eye, MessageSquare, Search, TrendingUp, Image } from "lucide-react";

type PageView = { page: string; visited_at: string };
type ChatMessage = { content: string; role: string; created_at: string };
type GalleryItem = { id: string; title: string; category: string; click_count?: number };

export default function AdminAnalytics() {
  const [pageViews, setPageViews] = useState<PageView[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [totalOrders, setTotalOrders] = useState(0);
  const [totalMessages, setTotalMessages] = useState(0);

  useEffect(() => {
    Promise.all([
      supabase.from("page_views" as any).select("*").order("visited_at", { ascending: false }).limit(200),
      supabase.from("chat_messages").select("content, role, created_at").eq("role", "user").order("created_at", { ascending: false }).limit(50),
      supabase.from("gallery_items").select("id, title, category, click_count").order("click_count", { ascending: false }).limit(10),
      supabase.from("design_requests").select("id"),
      supabase.from("contact_messages").select("id"),
    ]).then(([pvRes, msgRes, galleryRes, ordersRes, contactRes]) => {
      setPageViews((pvRes.data || []) as PageView[]);
      setMessages((msgRes.data || []) as ChatMessage[]);
      setGallery((galleryRes.data || []) as GalleryItem[]);
      setTotalOrders((ordersRes.data || []).length);
      setTotalMessages((contactRes.data || []).length);
    });
  }, []);

  const pageCountMap = pageViews.reduce((acc, pv) => {
    acc[pv.page] = (acc[pv.page] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const topPages = Object.entries(pageCountMap)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 8);

  const maxPageCount = topPages.length > 0 ? topPages[0][1] : 1;

  const pageLabels: Record<string, string> = {
    "/": "الرئيسية",
    "/من-نحن": "من نحن",
    "/خدماتنا": "الخدمات",
    "/معرض-الأعمال": "المعرض",
    "/تواصل-معنا": "التواصل",
    "/طلب-تصميم": "طلب تصميم",
    "/بحث": "البحث",
  };

  const today = new Date();
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    return d.toISOString().split("T")[0];
  }).reverse();

  const dailyVisits = last7Days.map(day => ({
    date: day,
    count: pageViews.filter(pv => pv.visited_at?.startsWith(day)).length,
  }));
  const maxDaily = Math.max(...dailyVisits.map(d => d.count), 1);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { icon: Eye, label: "زيارات مسجّلة", value: pageViews.length, color: "from-blue-500 to-blue-700" },
            { icon: MessageSquare, label: "رسائل الدردشة", value: messages.length, color: "from-purple-500 to-purple-700" },
            { icon: BarChart2, label: "طلبات التصميم", value: totalOrders, color: "from-amber-500 to-amber-700" },
            { icon: TrendingUp, label: "رسائل التواصل", value: totalMessages, color: "from-green-500 to-green-700" },
          ].map((stat, i) => (
            <div key={i} className="bg-card border border-border rounded-xl p-4">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3`}>
                <stat.icon className="h-5 w-5 text-white" />
              </div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-muted-foreground text-xs mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>

        {pageViews.length > 0 ? (
          <>
            <div className="bg-card border border-border rounded-xl p-5">
              <h3 className="font-bold text-foreground mb-4">الزيارات — آخر 7 أيام</h3>
              <div className="flex items-end gap-2 h-32">
                {dailyVisits.map((day, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <p className="text-xs text-muted-foreground">{day.count}</p>
                    <div
                      className="w-full bg-gradient-woody rounded-t-md transition-all"
                      style={{ height: `${Math.max((day.count / maxDaily) * 100, 4)}%` }}
                    />
                    <p className="text-xs text-muted-foreground">{day.date.slice(5)}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-5">
              <h3 className="font-bold text-foreground mb-4">أكثر الصفحات زيارةً</h3>
              <div className="space-y-3">
                {topPages.map(([page, count], i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground w-4">{i + 1}</span>
                    <span className="text-sm text-foreground w-28 shrink-0">{pageLabels[page] || page}</span>
                    <div className="flex-1 bg-muted rounded-full h-2">
                      <div className="bg-gradient-woody h-2 rounded-full" style={{ width: `${(count / maxPageCount) * 100}%` }} />
                    </div>
                    <span className="text-xs font-medium text-foreground w-8 text-left">{count}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="bg-card border border-border rounded-xl p-8 text-center">
            <BarChart2 className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground mb-2">لا توجد بيانات زيارات بعد</p>
            <p className="text-xs text-muted-foreground">تحتاج إلى إنشاء جدول <code className="bg-muted px-1 rounded">page_views</code> في Supabase لتتبع الزيارات</p>
          </div>
        )}

        {gallery.some(g => g.click_count && g.click_count > 0) && (
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
              <Image className="h-4 w-4 text-primary" /> أكثر صور المعرض تفاعلاً
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {gallery.filter(g => g.click_count && g.click_count > 0).slice(0, 6).map((item, i) => (
                <div key={item.id} className="flex items-center gap-2 p-3 bg-muted/40 rounded-lg">
                  <span className="text-xs font-bold text-primary w-4">{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-foreground truncate">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.category}</p>
                  </div>
                  <span className="text-xs font-bold text-foreground">{item.click_count}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {messages.length > 0 && (
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-primary" /> آخر رسائل الدردشة الذكية
            </h3>
            <div className="space-y-2">
              {messages.slice(0, 8).map((msg, i) => (
                <div key={i} className="flex items-start gap-2 p-2 bg-muted/40 rounded-lg">
                  <Search className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                  <p className="text-xs text-muted-foreground line-clamp-2">{msg.content}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
