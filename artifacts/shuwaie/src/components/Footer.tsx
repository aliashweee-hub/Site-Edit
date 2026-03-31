import { Link } from "react-router-dom";
import { Phone, MapPin, Facebook, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-woody flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">ش</span>
              </div>
              <span className="font-bold text-lg text-foreground">مجمع الشويع الصناعي</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              متخصصون في جميع أعمال النجارة والألمنيوم والحديد بأعلى جودة وأفضل الأسعار في صعدة، اليمن.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-foreground mb-4">روابط سريعة</h3>
            <div className="flex flex-col gap-2">
              <Link to="/" className="text-muted-foreground hover:text-primary text-sm transition-colors">الرئيسية</Link>
              <Link to="/من-نحن" className="text-muted-foreground hover:text-primary text-sm transition-colors">من نحن</Link>
              <Link to="/خدماتنا" className="text-muted-foreground hover:text-primary text-sm transition-colors">خدماتنا</Link>
              <Link to="/معرض-الأعمال" className="text-muted-foreground hover:text-primary text-sm transition-colors">معرض الأعمال</Link>
              <Link to="/تواصل-معنا" className="text-muted-foreground hover:text-primary text-sm transition-colors">تواصل معنا</Link>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-foreground mb-4">تواصل معنا</h3>
            <div className="flex flex-col gap-3">
              <div>
                <p className="text-xs text-muted-foreground mb-1">قسم النجارة (عمار الشويع)</p>
                <a href="tel:+967774174292" className="flex items-center gap-2 text-muted-foreground hover:text-primary text-sm transition-colors" dir="ltr">
                  <Phone className="h-3.5 w-3.5" /> 774174292
                </a>
                <a href="tel:+967717001040" className="flex items-center gap-2 text-muted-foreground hover:text-primary text-sm transition-colors" dir="ltr">
                  <Phone className="h-3.5 w-3.5" /> 717001040
                </a>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">قسم الألمنيوم والحديد (أمين الشويع)</p>
                <a href="tel:+967774112551" className="flex items-center gap-2 text-muted-foreground hover:text-primary text-sm transition-colors" dir="ltr">
                  <Phone className="h-3.5 w-3.5" /> 774112551
                </a>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground text-sm">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>حيدان، صعدة، اليمن</span>
              </div>
              <div className="flex items-center gap-3 mt-1">
                <a href="https://wa.me/967774174292" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors" aria-label="واتساب">
                  <Phone className="h-4 w-4" />
                </a>
                <a href="#" className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors" aria-label="فيسبوك">
                  <Facebook className="h-4 w-4" />
                </a>
                <a href="#" className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors" aria-label="إنستغرام">
                  <Instagram className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-xs">© {new Date().getFullYear()} مجمع الشويع الصناعي. جميع الحقوق محفوظة.</p>
          <div className="flex items-center gap-4 text-xs">
            <Link to="/سياسة-الخصوصية" className="text-muted-foreground hover:text-primary transition-colors">سياسة الخصوصية</Link>
            <Link to="/شروط-الاستخدام" className="text-muted-foreground hover:text-primary transition-colors">شروط الاستخدام</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
