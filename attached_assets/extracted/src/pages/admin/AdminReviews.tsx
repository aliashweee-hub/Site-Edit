import { useEffect, useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Star, Check, Trash2 } from "lucide-react";

type Review = {
  id: string;
  name: string;
  rating: number;
  comment: string;
  is_approved: boolean;
  created_at: string;
};

export default function AdminReviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const { toast } = useToast();

  const fetchReviews = async () => {
    const { data } = await supabase.from("reviews").select("*").order("created_at", { ascending: false });
    setReviews(data || []);
  };

  useEffect(() => { fetchReviews(); }, []);

  const approve = async (id: string) => {
    await supabase.from("reviews").update({ is_approved: true }).eq("id", id);
    toast({ title: "تمت الموافقة على التقييم" });
    fetchReviews();
  };

  const remove = async (id: string) => {
    await supabase.from("reviews").delete().eq("id", id);
    toast({ title: "تم حذف التقييم" });
    fetchReviews();
  };

  return (
    <AdminLayout>
      <div className="space-y-4">
        {reviews.length === 0 ? (
          <Card><CardContent className="py-12 text-center text-muted-foreground">لا توجد تقييمات حالياً</CardContent></Card>
        ) : (
          reviews.map((rev) => (
            <Card key={rev.id} className={rev.is_approved ? "" : "border-accent/30"}>
              <CardHeader className="flex flex-row items-start justify-between gap-4 pb-2">
                <div>
                  <CardTitle className="text-base flex items-center gap-2">
                    {rev.name}
                    {!rev.is_approved && <Badge variant="outline" className="text-[10px] border-accent text-accent">بانتظار الموافقة</Badge>}
                    {rev.is_approved && <Badge variant="outline" className="text-[10px] border-green-300 text-green-600">معتمد</Badge>}
                  </CardTitle>
                  <div className="flex gap-0.5 mt-1">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} className={`h-3 w-3 ${j < rev.rating ? "text-primary fill-primary" : "text-muted"}`} />
                    ))}
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">{new Date(rev.created_at).toLocaleDateString("ar-YE")}</span>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-foreground mb-3">{rev.comment}</p>
                <div className="flex gap-2">
                  {!rev.is_approved && (
                    <Button variant="outline" size="sm" onClick={() => approve(rev.id)}>
                      <Check className="h-3 w-3 ml-1" />موافقة
                    </Button>
                  )}
                  <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive" onClick={() => remove(rev.id)}>
                    <Trash2 className="h-3 w-3 ml-1" />حذف
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </AdminLayout>
  );
}
