import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";
import ImageAnalysisPanel from "@/components/ImageAnalysisPanel";
import SocialShare from "@/components/SocialShare";
import { supabase } from "@/integrations/supabase/client";
import { trackImageClick } from "@/lib/analytics";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { Link } from "react-router-dom";

type GalleryItem = {
  id: string;
  title: string;
  image_url: string;
  category: string;
  description?: string;
};

const CATEGORIES = ["الكل", "نجارة", "ألمنيوم", "حديد", "مطابخ"];

const fallbackItems: GalleryItem[] = [
  { id: "1", title: "باب خشبي كلاسيكي", image_url: "/assets/images/wood_works.jpg", category: "نجارة", description: "باب خشبي بتصميم كلاسيكي من خشب عالي الجودة" },
  { id: "2", title: "مطبخ عصري", image_url: "/assets/images/kitchen_wood.jpg", category: "مطابخ", description: "مطبخ عصري بخشب متين مع لمسات ألمنيوم أنيقة" },
  { id: "3", title: "نافذة ألمنيوم", image_url: "/assets/images/aluminum_work.jpg", category: "ألمنيوم", description: "نافذة ألمنيوم مقاومة للعوامل الجوية" },
  { id: "4", title: "بوابة حديدية", image_url: "/assets/images/iron_works.jpg", category: "حديد", description: "بوابة حديدية مشغولة بتصميم أنيق" },
  { id: "5", title: "درابزين حديدي", image_url: "/assets/images/iron_railing.jpg", category: "حديد", description: "درابزين حديدي مزخرف ومتين" },
  { id: "6", title: "ديكور خشبي", image_url: "/assets/images/wood_decor.jpg", category: "نجارة", description: "ديكور خشبي داخلي بلمسات احترافية" },
  { id: "7", title: "واجهة ألمنيوم", image_url: "/assets/images/aluminum_facade.jpg", category: "ألمنيوم", description: "واجهة ألمنيوم وزجاج حديثة" },
  { id: "8", title: "أعمال نجارة متنوعة", image_url: "/assets/images/wood_works2.jpg", category: "نجارة", description: "مجموعة أعمال نجارة بأفضل المواد" },
];

export default function Gallery() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [category, setCategory] = useState("الكل");
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.from("gallery_items").select("*").eq("is_active", true).order("sort_order", { ascending: true })
      .then(({ data }) => {
        setItems(data && data.length > 0 ? data as GalleryItem[] : fallbackItems);
        setLoading(false);
      }).catch(() => {
        setItems(fallbackItems);
        setLoading(false);
      });
  }, []);

  const filtered = category === "الكل" ? items : items.filter(i => i.category === category);

  const openLightbox = (item: GalleryItem, index: number) => {
    trackImageClick(item.id, item.title, item.category);
    setLightbox(item);
    setLightboxIndex(index);
  };

  const prevImage = () => {
    const newIdx = (lightboxIndex - 1 + filtered.length) % filtered.length;
    setLightboxIndex(newIdx);
    setLightbox(filtered[newIdx]);
  };

  const nextImage = () => {
    const newIdx = (lightboxIndex + 1) % filtered.length;
    setLightboxIndex(newIdx);
    setLightbox(filtered[newIdx]);
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!lightbox) return;
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowLeft") nextImage();
      if (e.key === "ArrowRight") prevImage();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightbox, lightboxIndex, filtered]);

  return (
    <Layout>
      <section className="py-20">
        <div className="container">
          <SectionTitle title="معرض الأعمال" subtitle="نماذج من أعمالنا المتميزة في النجارة والألمنيوم والحديد" />

          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${cat === category ? "bg-gradient-woody text-primary-foreground shadow-woody" : "bg-card border border-border text-muted-foreground hover:border-primary/50 hover:text-primary"}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="aspect-square bg-muted rounded-xl animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filtered.map((item, index) => (
                <div
                  key={item.id}
                  className="group relative overflow-hidden rounded-xl cursor-pointer bg-card border border-border hover:border-primary/50 hover:shadow-card-hover transition-all"
                  onClick={() => openLightbox(item, index)}
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={item.image_url}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                      onError={(e) => { (e.target as HTMLImageElement).src = "/assets/images/wood_works.jpg"; }}
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3">
                    <p className="text-white text-sm font-bold line-clamp-2">{item.title}</p>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="text-white/70 text-xs">{item.category}</span>
                      <ZoomIn className="h-3.5 w-3.5 text-white/70 mr-auto" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {filtered.length === 0 && !loading && (
            <div className="text-center py-16 text-muted-foreground">لا توجد صور في هذا القسم حالياً</div>
          )}
        </div>
      </section>

      {lightbox && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <div className="relative w-full max-w-5xl flex gap-4 items-start" onClick={e => e.stopPropagation()}>
            <div className="flex-1 min-w-0">
              <div className="relative rounded-xl overflow-hidden">
                <img
                  src={lightbox.image_url}
                  alt={lightbox.title}
                  className="w-full max-h-[70vh] object-contain"
                  onError={(e) => { (e.target as HTMLImageElement).src = "/assets/images/wood_works.jpg"; }}
                />
                <button onClick={prevImage} className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70">
                  <ChevronRight className="h-5 w-5" />
                </button>
                <button onClick={nextImage} className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70">
                  <ChevronLeft className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-3 flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-white">{lightbox.title}</h3>
                  <p className="text-white/60 text-sm">{lightbox.category}</p>
                  {lightbox.description && <p className="text-white/70 text-sm mt-1">{lightbox.description}</p>}
                </div>
                <SocialShare title={lightbox.title} />
              </div>
            </div>
            <div className="w-72 shrink-0 space-y-4">
              <button onClick={() => setLightbox(null)} className="absolute top-0 left-0 w-8 h-8 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70">
                <X className="h-4 w-4" />
              </button>
              <div className="mt-8">
                <ImageAnalysisPanel
                  imageUrl={lightbox.image_url}
                  imageTitle={lightbox.title}
                  category={lightbox.category}
                  onRequestQuote={(desc) => {
                    setLightbox(null);
                    window.location.href = `/طلب-تصميم?desc=${encodeURIComponent(desc)}`;
                  }}
                />
              </div>
              <div className="bg-white/10 rounded-xl p-4 space-y-2">
                <p className="text-white text-sm font-medium">هل تريد مثل هذا العمل؟</p>
                <Link to="/طلب-تصميم" onClick={() => setLightbox(null)} className="block w-full">
                  <button className="w-full py-2 rounded-lg bg-gradient-woody text-primary-foreground text-sm font-medium">طلب تصميم مشابه</button>
                </Link>
                <a href="https://wa.me/967774174292" target="_blank" rel="noopener noreferrer" className="block w-full">
                  <button className="w-full py-2 rounded-lg bg-white/20 text-white text-sm font-medium hover:bg-white/30">تواصل عبر واتساب</button>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
