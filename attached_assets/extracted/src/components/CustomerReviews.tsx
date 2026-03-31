import { useEffect, useState } from "react";
import { Star, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import SectionTitle from "./SectionTitle";

type Review = { id: string; name: string; rating: number; comment: string; created_at: string };

export default function CustomerReviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    supabase.from("reviews").select("*").eq("is_approved", true).order("created_at", { ascending: false }).limit(6)
      .then(({ data }) => setReviews(data || []));
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;
    setLoading(true);
    const { error } = await supabase.from("reviews").insert({ name: name.trim(), rating, comment: comment.trim() });
    setLoading(false);
    if (error) {
      toast({ title: "خطأ", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "شكراً لتقييمك!", description: "سيظهر تقييمك بعد موافقة الإدارة" });
      setShowForm(false);
      setName(""); setComment(""); setRating(5);
    }
  };

  return (
    <section className="py-20">
      <div className="container">
        <SectionTitle title="آراء عملائنا" subtitle="ما يقوله عملاؤنا عن تجربتهم معنا" />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {reviews.map((r) => (
            <div key={r.id} className="p-6 rounded-xl bg-card border border-border">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className={`h-4 w-4 ${j < r.rating ? "text-primary fill-primary" : "text-muted"}`} />
                ))}
              </div>
              <p className="text-foreground text-sm mb-4 leading-relaxed">"{r.comment}"</p>
              <p className="text-muted-foreground text-sm font-medium">— {r.name}</p>
            </div>
          ))}
          {reviews.length === 0 && (
            <div className="col-span-3 text-center py-8 text-muted-foreground">
              لا توجد تقييمات بعد. كن أول من يقيّم!
            </div>
          )}
        </div>

        {!showForm ? (
          <div className="text-center">
            <Button onClick={() => setShowForm(true)} variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              أضف تقييمك
            </Button>
          </div>
        ) : (
          <form onSubmit={submit} className="max-w-lg mx-auto bg-card border border-border rounded-xl p-6 space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">الاسم</label>
              <Input value={name} onChange={e => setName(e.target.value)} placeholder="اسمك" required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">التقييم</label>
              <div className="flex gap-1">
                {[1,2,3,4,5].map(s => (
                  <button key={s} type="button" onClick={() => setRating(s)}>
                    <Star className={`h-6 w-6 cursor-pointer transition-colors ${s <= rating ? "text-primary fill-primary" : "text-muted"}`} />
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">تعليقك</label>
              <Textarea value={comment} onChange={e => setComment(e.target.value)} placeholder="اكتب تجربتك معنا..." rows={3} required />
            </div>
            <div className="flex gap-2">
              <Button type="submit" className="bg-gradient-woody text-primary-foreground" disabled={loading}>
                <Send className="h-4 w-4 ml-1" />{loading ? "جاري..." : "إرسال التقييم"}
              </Button>
              <Button type="button" variant="outline" onClick={() => setShowForm(false)}>إلغاء</Button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
