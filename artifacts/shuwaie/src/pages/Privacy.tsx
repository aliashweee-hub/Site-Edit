import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";

export default function Privacy() {
  return (
    <Layout>
      <section className="py-20">
        <div className="container max-w-3xl">
          <SectionTitle title="سياسة الخصوصية" subtitle="كيف نحمي بياناتك الشخصية" />
          <div className="prose prose-sm max-w-none text-foreground space-y-6">
            <div className="bg-card border border-border rounded-xl p-6 space-y-4">
              <h3 className="font-bold text-foreground">جمع المعلومات</h3>
              <p className="text-muted-foreground leading-relaxed">يجمع مجمع الشويع الصناعي المعلومات التي تقدمها طوعاً عند ملء نماذج التواصل أو طلب التصميم، مثل الاسم ورقم الهاتف ووصف المشروع.</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-6 space-y-4">
              <h3 className="font-bold text-foreground">استخدام المعلومات</h3>
              <p className="text-muted-foreground leading-relaxed">نستخدم معلوماتك حصراً للرد على استفساراتك وتنفيذ طلباتك. لا نشارك بياناتك مع أطراف ثالثة بأي شكل من الأشكال.</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-6 space-y-4">
              <h3 className="font-bold text-foreground">الكوكيز</h3>
              <p className="text-muted-foreground leading-relaxed">قد نستخدم ملفات تعريف الارتباط (الكوكيز) لتحسين تجربتك على موقعنا. يمكنك تعطيل الكوكيز من إعدادات متصفحك.</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-6 space-y-4">
              <h3 className="font-bold text-foreground">الذكاء الاصطناعي</h3>
              <p className="text-muted-foreground leading-relaxed">نستخدم تقنيات الذكاء الاصطناعي لتحليل الصور وتقديم الاستشارات. هذه التحليلات ليست مشاركة بيانات حساسة، وتُستخدم فقط لتقديم خدمة أفضل.</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-6 space-y-4">
              <h3 className="font-bold text-foreground">تواصل معنا</h3>
              <p className="text-muted-foreground leading-relaxed">إذا كان لديك أي أسئلة حول سياسة الخصوصية، يمكنك التواصل معنا على الرقم 774174292.</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
