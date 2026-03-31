import { useState } from "react";
import { X } from "lucide-react";
import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";
import SocialShare from "@/components/SocialShare";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";

const galleryItems = [
  { img: gallery1, title: "خزانة مطبخ خشبية", category: "نجارة" },
  { img: gallery2, title: "واجهة ألمنيوم تجارية", category: "ألمنيوم" },
  { img: gallery3, title: "بوابة حديد مشغولة", category: "حديد" },
  { img: gallery4, title: "خزانة ملابس خشبية", category: "نجارة" },
  { img: gallery5, title: "درابزين ألمنيوم بالزجاج", category: "ألمنيوم" },
  { img: gallery6, title: "درابزين سلم حديد وخشب", category: "حديد" },
];

const categories = ["الكل", "نجارة", "ألمنيوم", "حديد"];

export default function Gallery() {
  const [filter, setFilter] = useState("الكل");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = filter === "الكل" ? galleryItems : galleryItems.filter((g) => g.category === filter);

  return (
    <Layout>
      <section className="py-20">
        <div className="container">
          <SectionTitle title="معرض الأعمال" subtitle="نماذج من أعمالنا في النجارة والألمنيوم والحديد" />

          <div className="flex justify-center gap-2 mb-10 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                  filter === cat ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filtered.map((item, i) => (
              <div
                key={i}
                className="group rounded-xl overflow-hidden border border-border hover:shadow-card-hover transition-all"
              >
                <div className="aspect-square overflow-hidden cursor-pointer" onClick={() => setLightbox(i)}>
                  <img src={item.img} alt={item.title} width={600} height={600} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-4 flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-foreground">{item.title}</h3>
                    <span className="text-xs text-primary font-medium">{item.category}</span>
                  </div>
                  <SocialShare title={item.title} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {lightbox !== null && (
        <div className="fixed inset-0 z-[100] bg-background/90 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <button className="absolute top-6 left-6 text-foreground hover:text-primary" onClick={() => setLightbox(null)}>
            <X className="h-8 w-8" />
          </button>
          <div className="max-w-3xl w-full" onClick={(e) => e.stopPropagation()}>
            <img src={filtered[lightbox].img} alt={filtered[lightbox].title} className="w-full rounded-xl" />
            <div className="text-center mt-4 flex flex-col items-center gap-2">
              <h3 className="text-xl font-bold text-foreground">{filtered[lightbox].title}</h3>
              <span className="text-primary text-sm">{filtered[lightbox].category}</span>
              <SocialShare title={filtered[lightbox].title} />
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
