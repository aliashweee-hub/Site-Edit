import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Sun, Moon, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "الرئيسية", path: "/" },
  { label: "من نحن", path: "/من-نحن" },
  { label: "خدماتنا", path: "/خدماتنا" },
  { label: "معرض الأعمال", path: "/معرض-الأعمال" },
  { label: "طلب تصميم", path: "/طلب-تصميم" },
  { label: "تواصل معنا", path: "/تواصل-معنا" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const location = useLocation();

  const toggleDark = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <nav className="fixed top-0 right-0 left-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-gradient-woody flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">ش</span>
          </div>
          <span className="font-bold text-lg hidden sm:block text-foreground">مجمع الشويع</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                location.pathname === link.path
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground hover:bg-muted"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link to="/بحث">
            <Button variant="ghost" size="icon" className="text-foreground" title="بحث">
              <Search className="h-5 w-5" />
            </Button>
          </Link>
          <Button variant="ghost" size="icon" onClick={toggleDark} className="text-foreground">
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
          <a href="https://wa.me/967774174292" target="_blank" rel="noopener noreferrer" className="hidden md:inline-flex">
            <Button className="bg-gradient-woody text-primary-foreground hover:opacity-90">اتصل بنا</Button>
          </a>
          <Button variant="ghost" size="icon" className="md:hidden text-foreground" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-background border-b border-border">
          <div className="container py-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === link.path
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link to="/بحث" onClick={() => setIsOpen(false)} className="px-4 py-3 rounded-lg text-sm font-medium text-foreground hover:bg-muted flex items-center gap-2">
              <Search className="h-4 w-4" /> البحث
            </Link>
            <a href="https://wa.me/967774174292" target="_blank" rel="noopener noreferrer">
              <Button className="w-full bg-gradient-woody text-primary-foreground mt-2">اتصل بنا</Button>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
