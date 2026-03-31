import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { X, Tag } from "lucide-react";

type Offer = {
  id: string;
  title: string;
  description: string;
  end_date: string;
};

export default function OffersBanner() {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [dismissed, setDismissed] = useState(false);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const now = new Date().toISOString();
    supabase.from("offers" as any)
      .select("*")
      .eq("is_active", true)
      .lte("start_date", now)
      .gte("end_date", now)
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        if (data && data.length > 0) setOffers(data as Offer[]);
      }).catch(() => {});
  }, []);

  useEffect(() => {
    if (offers.length <= 1) return;
    const interval = setInterval(() => {
      setCurrent(c => (c + 1) % offers.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [offers.length]);

  if (dismissed || offers.length === 0) return null;

  const offer = offers[current];

  return (
    <div className="bg-gradient-woody text-primary-foreground py-2 px-4 relative">
      <div className="container flex items-center justify-center gap-3 text-sm">
        <Tag className="h-4 w-4 shrink-0" />
        <span className="font-semibold">{offer.title}</span>
        {offer.description && <span className="opacity-80 hidden sm:inline">— {offer.description}</span>}
        {offer.end_date && (
          <span className="opacity-70 text-xs hidden md:inline">
            ينتهي: {new Date(offer.end_date).toLocaleDateString("ar-YE")}
          </span>
        )}
      </div>
      <button
        onClick={() => setDismissed(true)}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-primary-foreground/70 hover:text-primary-foreground"
        aria-label="إغلاق"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
