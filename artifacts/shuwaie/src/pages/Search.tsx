import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SmartSearch from "@/components/SmartSearch";
import SectionTitle from "@/components/SectionTitle";
import { supabase } from "@/integrations/supabase/client";
import { Loader2, Image, Wrench, ArrowLeft } from "lucide-react";
import { trackSearchQuery } from "@/lib/analytics";

type GalleryItem = { id: string; title: string; image_url: string; category: string; description?: string };
type ServiceItem = { id: string; title: string; description: string };

export default function Search() {
  const [params] = useSearchParams();
  const query = params.get("q") || "";
  const [galleryResults, setGalleryResults] = useState<GalleryItem[]>([]);
  const [serviceResults, setServiceResults] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) return;
    setLoading(true);
    trackSearchQuery(query, "text");
    const searchLower = query.toLowerCase();
    Promise.all([
      supabase.from("gallery_items").select("*").eq("is_active", true).or(`title.ilike.%${query}%,description.ilike.%${query}%,category.ilike.%${query}%`).limit(12),
      supabase.from("services").select("*").eq("is_active", true).or(`title.ilike.%${query}%,description.ilike.%${query}%`).limit(6),
    ]).then(([galleryResp, servicesResp]) => {
      setGalleryResults(galleryResp.data || []);
      setServiceResults(servicesResp.data || []);
      setLoading(false);
    });
  }, [query]);

  const totalResults = galleryResults.length + serviceResults.length;

  return (
    <Layout>
      <section className="py-20">
        <div className="container">
          <SectionTitle title="البحث الذكي" subtitle="ابحث عن خدمة أو عمل بالكلمات أو بالصورة" />
          <div className="max-w-2xl mx-auto mb-12">
            <SmartSearch />
          </div>

          {loading && (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <span className="mr-3 text-muted-foreground">جاري البحث...</span>
            </div>
          )}

          {!loading && query && (
            <div>
              <p className="text-muted-foreground mb-8 text-sm">
                نتائج البحث عن "<strong className="text-foreground">{query}</strong>" — {totalResults} نتيجة
              </p>

              {serviceResults.length > 0 && (
                <div className="mb-10">
                  <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                    <Wrench className="h-5 w-5 text-primary" /> الخدمات المتعلقة
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {serviceResults.map((s) => (
                      <div key={s.id} className="bg-card border border-border rounded-xl p-4 hover:border-primary/50 transition-all">
                        <h4 className="font-bold text-foreground mb-2">{s.title}</h4>
                        <p className="text-muted-foreground text-sm line-clamp-3 mb-3">{s.description}</p>
                        <Link to="/خدماتنا" className="text-primary text-sm font-medium hover:underline flex items-center gap-1">
                          عرض الخدمة <ArrowLeft className="h-3 w-3" />
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {galleryResults.length > 0 && (
                <div>
                  <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                    <Image className="h-5 w-5 text-primary" /> من معرض الأعمال
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {galleryResults.map((item) => (
                      <Link key={item.id} to="/معرض-الأعمال" className="group relative overflow-hidden rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-card-hover transition-all">
                        <div className="aspect-square overflow-hidden">
                          <img src={item.image_url} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                        </div>
                        <div className="p-3">
                          <p className="text-xs font-medium text-foreground line-clamp-1">{item.title}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">{item.category}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {!loading && totalResults === 0 && query && (
                <div className="text-center py-16">
                  <p className="text-muted-foreground mb-4">لم يتم العثور على نتائج لـ "{query}"</p>
                  <p className="text-sm text-muted-foreground">جرب كلمات بحث مختلفة أو تصفح <Link to="/معرض-الأعمال" className="text-primary hover:underline">معرض الأعمال</Link></p>
                </div>
              )}
            </div>
          )}

          {!query && (
            <div className="text-center py-10 text-muted-foreground">
              <p>ابدأ بكتابة ما تبحث عنه أو ارفع صورة للبحث عن أعمال مشابهة</p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
