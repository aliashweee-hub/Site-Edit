import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";

export default function Privacy() {
  return (
    <Layout>
      <section className="py-20">
        <div className="container max-w-3xl">
          <SectionTitle title="سياسة الخصوصية" />
          <div className="prose prose-sm text-foreground space-y-6">
            <p className="text-muted-foreground leading-relaxed">نحن في مجمع الشويع الصناعي نحترم خصوصيتكم ونلتزم بحماية بياناتكم الشخصية.</p>
            <h3 className="text-lg font-bold text-foreground">البيانات التي نجمعها</h3>
            <p className="text-muted-foreground leading-relaxed">نجمع فقط البيانات التي تقدمونها طوعاً عند التواصل معنا مثل الاسم، رقم الهاتف، والرسائل.</p>
            <h3 className="text-lg font-bold text-foreground">كيف نستخدم بياناتكم</h3>
            <p className="text-muted-foreground leading-relaxed">نستخدم بياناتكم فقط للرد على استفساراتكم وتقديم خدماتنا. لا نشارك بياناتكم مع أي طرف ثالث.</p>
            <h3 className="text-lg font-bold text-foreground">حماية البيانات</h3>
            <p className="text-muted-foreground leading-relaxed">نتخذ جميع الإجراءات اللازمة لحماية بياناتكم من الوصول غير المصرح به.</p>
            <h3 className="text-lg font-bold text-foreground">التواصل</h3>
            <p className="text-muted-foreground leading-relaxed">لأي استفسار حول سياسة الخصوصية، يرجى التواصل معنا عبر الهاتف: 774174292</p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
