import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Calculator } from "lucide-react";

const materials = [
  { name: "خشب محلي", factor: 1.0 },
  { name: "خشب مستورد", factor: 1.6 },
  { name: "ألمنيوم عادي", factor: 0.8 },
  { name: "ألمنيوم مقاوم", factor: 1.3 },
  { name: "حديد مشغول", factor: 1.1 },
  { name: "حديد عادي", factor: 0.7 },
];

const complexityLabels = ["بسيط", "متوسط", "معقد", "مخصص"];

export default function CostEstimator() {
  const [area, setArea] = useState(2);
  const [materialIdx, setMaterialIdx] = useState(0);
  const [complexity, setComplexity] = useState(1);

  const basePricePerSqm = 25000; // YER per sq meter
  const price = Math.round(area * basePricePerSqm * materials[materialIdx].factor * (1 + complexity * 0.4));
  const formatted = price.toLocaleString("ar-YE");

  return (
    <Card className="border-primary/20">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <Calculator className="h-5 w-5 text-primary" />
          أداة تقدير التكلفة
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="space-y-2">
          <Label className="text-sm">المساحة: <strong>{area} م²</strong></Label>
          <Slider value={[area]} onValueChange={v => setArea(v[0])} min={1} max={50} step={1} />
        </div>

        <div className="space-y-2">
          <Label className="text-sm">نوع المادة</Label>
          <div className="flex flex-wrap gap-2">
            {materials.map((m, i) => (
              <button
                key={i}
                onClick={() => setMaterialIdx(i)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  i === materialIdx ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {m.name}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label className="text-sm">درجة التعقيد: <strong>{complexityLabels[complexity]}</strong></Label>
          <Slider value={[complexity]} onValueChange={v => setComplexity(v[0])} min={0} max={3} step={1} />
        </div>

        <div className="bg-gradient-woody rounded-xl p-4 text-center">
          <p className="text-primary-foreground/80 text-sm mb-1">التكلفة التقريبية</p>
          <p className="text-3xl font-bold text-primary-foreground">{formatted}</p>
          <p className="text-primary-foreground/70 text-xs mt-1">ريال يمني (تقريبي)</p>
        </div>
        <p className="text-xs text-muted-foreground text-center">* الأسعار تقريبية وقد تختلف حسب التفاصيل الدقيقة للمشروع</p>
      </CardContent>
    </Card>
  );
}
