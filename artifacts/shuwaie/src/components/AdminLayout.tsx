import { ReactNode, useEffect, useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import {
  LayoutDashboard, ClipboardList, MessageSquare, Star,
  Settings, LogOut, Menu, X, Image, Tag, BarChart2
} from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { label: "الرئيسية", path: "/admin", icon: LayoutDashboard },
  { label: "الطلبات", path: "/admin/orders", icon: ClipboardList },
  { label: "الرسائل", path: "/admin/messages", icon: MessageSquare },
  { label: "التقييمات", path: "/admin/reviews", icon: Star },
  { label: "إدارة الصور", path: "/admin/images", icon: Image },
  { label: "العروض", path: "/admin/offers", icon: Tag },
  { label: "التحليلات", path: "/admin/analytics", icon: BarChart2 },
  { label: "إدارة المحتوى", path: "/admin/content", icon: Settings },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
      if (!session?.user) navigate("/admin/login");
    });
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
      if (!session?.user) navigate("/admin/login");
    });
    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/admin/login");
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );
  if (!user) return null;

  return (
    <div className="min-h-screen flex bg-background" dir="rtl">
      <aside className={`fixed inset-y-0 right-0 z-40 w-64 bg-card border-l border-border transform transition-transform duration-300 md:translate-x-0 ${sidebarOpen ? "translate-x-0" : "translate-x-full md:translate-x-0"}`}>
        <div className="p-4 border-b border-border">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-gradient-woody flex items-center justify-center">
              <span className="text-primary-foreground font-bold">ش</span>
            </div>
            <span className="font-bold text-foreground">لوحة التحكم</span>
          </Link>
        </div>
        <nav className="p-3 space-y-1 flex-1 overflow-y-auto">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                location.pathname === item.path
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="absolute bottom-0 right-0 left-0 p-3 border-t border-border bg-card">
          <p className="text-xs text-muted-foreground mb-2 truncate px-3">{user.email}</p>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-destructive hover:bg-destructive/10 w-full transition-colors"
          >
            <LogOut className="h-4 w-4" />
            تسجيل الخروج
          </button>
        </div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 z-30 bg-background/50 md:hidden" onClick={() => setSidebarOpen(false)} />}

      <div className="flex-1 md:mr-64">
        <header className="sticky top-0 z-20 bg-background/80 backdrop-blur-lg border-b border-border px-4 h-14 flex items-center gap-3">
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setSidebarOpen(true)}>
            {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
          <h1 className="font-bold text-foreground">
            {navItems.find((i) => i.path === location.pathname)?.label || "لوحة التحكم"}
          </h1>
        </header>
        <main className="p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
