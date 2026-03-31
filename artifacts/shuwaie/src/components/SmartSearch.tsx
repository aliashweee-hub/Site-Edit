import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Camera, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { trackSearchQuery } from "@/lib/analytics";

interface SmartSearchProps {
  onClose?: () => void;
  className?: string;
}

export default function SmartSearch({ onClose, className }: SmartSearchProps) {
  const [query, setQuery] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleSearch = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!query.trim() && !imagePreview) return;
    await trackSearchQuery(query || "بحث بالصورة", imagePreview ? "image" : "text");
    navigate(`/بحث?q=${encodeURIComponent(query)}&img=${imagePreview ? "1" : "0"}`);
    onClose?.();
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      alert("حجم الصورة كبير جداً. الحد الأقصى 5 ميجابايت.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setImagePreview(reader.result as string);
      sessionStorage.setItem("searchImage", reader.result as string);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const clearImage = () => {
    setImagePreview(null);
    sessionStorage.removeItem("searchImage");
  };

  return (
    <div className={className}>
      <form onSubmit={handleSearch} className="relative">
        <div className="flex gap-2 items-center bg-background border border-border rounded-xl overflow-hidden shadow-sm focus-within:ring-2 focus-within:ring-primary/30 focus-within:border-primary">
          <Search className="h-5 w-5 text-muted-foreground shrink-0 mr-3" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث عن خدمة، باب، مطبخ، نافذة..."
            className="border-0 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 flex-1 text-sm"
            dir="rtl"
          />
          {imagePreview && (
            <div className="relative shrink-0">
              <img src={imagePreview} alt="صورة البحث" className="h-8 w-8 object-cover rounded" />
              <button type="button" onClick={clearImage} className="absolute -top-1 -left-1 bg-destructive rounded-full w-4 h-4 flex items-center justify-center">
                <X className="h-2.5 w-2.5 text-white" />
              </button>
            </div>
          )}
          <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="shrink-0 text-muted-foreground hover:text-primary"
            onClick={() => fileInputRef.current?.click()}
            title="بحث بالصورة"
          >
            <Camera className="h-5 w-5" />
          </Button>
          <Button type="submit" className="shrink-0 bg-gradient-woody text-primary-foreground rounded-none h-full px-4" disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "بحث"}
          </Button>
        </div>
      </form>
      <div className="mt-2 flex flex-wrap gap-2">
        {["أبواب خشبية", "مطابخ", "نوافذ ألمنيوم", "بوابات حديد", "درابزين"].map(tag => (
          <button
            key={tag}
            onClick={() => { setQuery(tag); }}
            className="text-xs px-3 py-1 rounded-full bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
}
