import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";

export default function Terms() {
  return (
    <Layout>
      <section className="py-20">
        <div className="container max-w-3xl">
          <SectionTitle title="شروط الاستخدام" />
          <div className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">باستخدامك لهذا الموقع، فإنك توافق على الشروط والأحكام التالية:</p>
            <h3 className="text-lg font-bold text-foreground">استخدام الموقع</h3>
            <p className="text-muted-foreground leading-relaxed">هذا الموقع مخصص لعرض خدمات ومنتجات مجمع الشويع الصناعي. يمنع استخدامه لأي غرض غير قانوني.</p>
            <h3 className="text-lg font-bold text-foreground">الملكية الفكرية</h3>
            <p className="text-muted-foreground leading-relaxed">جميع المحتويات والصور والنصوص في هذا الموقع هي ملك لمجمع الشويع الصناعي ولا يجوز نسخها أو استخدامها دون إذن.</p>
            <h3 className="text-lg font-bold text-foreground">الأسعار</h3>
            <p className="text-muted-foreground leading-relaxed">الأسعار المعروضة تقريبية وقد تختلف حسب المواصفات والمقاسات المطلوبة. يرجى التواصل للحصول على سعر دقيق.</p>
            <h3 className="text-lg font-bold text-foreground">المسؤولية</h3>
            <p className="text-muted-foreground leading-relaxed">نسعى لتقديم معلومات دقيقة، لكن لا نتحمل المسؤولية عن أي أخطاء غير مقصودة في المحتوى.</p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
