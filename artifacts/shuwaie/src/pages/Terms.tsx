import Layout from "@/components/Layout";
import SectionTitle from "@/components/SectionTitle";

export default function Terms() {
  return (
    <Layout>
      <section className="py-20">
        <div className="container max-w-3xl">
          <SectionTitle title="شروط الاستخدام" subtitle="يرجى قراءة الشروط التالية قبل استخدام خدماتنا" />
          <div className="space-y-6">
            {[
              { title: "قبول الشروط", content: "باستخدامك لخدمات مجمع الشويع الصناعي أو موقعه الإلكتروني، فإنك توافق على الشروط والأحكام الواردة في هذه الصفحة." },
              { title: "الخدمات المقدمة", content: "يقدم مجمع الشويع الصناعي خدمات النجارة والألمنيوم والحديد. الأسعار المعروضة على الموقع تقريبية وقد تختلف حسب متطلبات كل مشروع." },
              { title: "الدفع والأسعار", content: "تُحدد الأسعار الفعلية بعد الاتفاق المباشر مع الفريق الفني. لا تُعد عروض الأسعار ملزمة قبل إصدار عقد رسمي." },
              { title: "حقوق الملكية الفكرية", content: "جميع الصور والتصاميم الواردة في الموقع هي ملكية حصرية لمجمع الشويع الصناعي. يُمنع إعادة نشرها أو استخدامها دون إذن مسبق." },
              { title: "إخلاء المسؤولية", content: "لا يتحمل مجمع الشويع الصناعي أي مسؤولية عن أي أضرار ناتجة عن الاستخدام غير الصحيح للمعلومات المتوفرة على الموقع." },
              { title: "التعديلات", content: "يحتفظ المجمع بالحق في تعديل هذه الشروط في أي وقت. يُعد استمرارك في استخدام الموقع بعد التعديلات قبولاً للشروط الجديدة." },
            ].map((item, i) => (
              <div key={i} className="bg-card border border-border rounded-xl p-6">
                <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
