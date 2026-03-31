import { useEffect, useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Star, CheckCircle2, XCircle, Trash2 } from "lucide-react";

type Review = { id: string; name: string; rating: number; comment: string; is_approved: boolean | null; created_at: string };

export default function AdminReviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [filter, setFilter] = useState<"all" | "pending" | "approved">("pending");
  const { toast } = useToast();

  const load = () => {
    supabase.from("reviews").select("*").order("created_at", { ascending: false })
      .then(({ data }) => setReviews((data || []) as Review[]));
  };

  useEffect(() => { load(); }, []);

  const approve = async (id: string) => {
    await supabase.from("reviews").update({ is_approved: true }).eq("id", id);
    toast({ title: "تمت الموافقة" }); load();
  };

  const reject = async (id: string) => {
    await supabase.from("reviews").update({ is_approved: false }).eq("id", id);
    toast({ title: "تم الرفض" }); load();
  };

  const del = async (id: string) => {
    if (!confirm("هل أنت متأكد من الحذف؟")) return;
    await supabase.from("reviews").delete().eq("id", id);
    toast({ title: "تم الحذف" }); load();
  };

  const filtered = filter === "all" ? reviews : filter === "pending" ? reviews.filter(r => !r.is_approved) : reviews.filter(r => r.is_approved);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex gap-2">
          {[["pending", `تنتظر موافقة (${reviews.filter(r => !r.is_approved).length})`], ["approved", `مقبولة (${reviews.filter(r => r.is_approved).length})`], ["all", `الكل (${reviews.length})`]].map(([val, label]) => (
            <button key={val} onClick={() => setFilter(val as any)} className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${filter === val ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}>
              {label}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filtered.length === 0 && <div className="text-center py-12 text-muted-foreground bg-card border border-border rounded-xl">لا توجد تقييمات</div>}
          {filtered.map((review) => (
            <div key={review.id} className={`bg-card border rounded-xl p-4 ${!review.is_approved ? "border-amber-300" : "border-border"}`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <p className="font-bold text-foreground">{review.name}</p>
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <Star key={j} className={`h-3.5 w-3.5 ${j < review.rating ? "text-amber-400 fill-amber-400" : "text-muted-foreground"}`} />
                      ))}
                    </div>
                    {!review.is_approved && <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">تنتظر موافقة</span>}
                    {review.is_approved && <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">مقبولة</span>}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{review.comment}</p>
                  <p className="text-xs text-muted-foreground mt-2">{new Date(review.created_at).toLocaleDateString("ar")}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  {!review.is_approved && (
                    <Button size="sm" className="bg-green-600 text-white" onClick={() => approve(review.id)}>
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    </Button>
                  )}
                  {review.is_approved && (
                    <Button size="sm" variant="outline" onClick={() => reject(review.id)}>
                      <XCircle className="h-3.5 w-3.5" />
                    </Button>
                  )}
                  <Button size="sm" variant="destructive" onClick={() => del(review.id)}>
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
