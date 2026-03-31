import { useState } from "react";
import { Sparkles, Loader2, ChevronDown, ChevronUp, Palette, List, Tag, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import ReactMarkdown from "react-markdown";

interface ImageAnalysisPanelProps {
  imageUrl: string;
  imageTitle: string;
  category: string;
  onRequestQuote?: (description: string) => void;
}

interface AnalysisResult {
  type: string;
  material: string;
  style: string;
  features: string[];
  colors: string[];
  priceHint: string;
  department: "carpentry" | "aluminum_iron";
}

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

async function analyzeImageWithAI(imageUrl: string, title: string): Promise<AnalysisResult> {
  const prompt = `حلل هذه الصورة التي تعرض عملاً صناعياً من مجمع الشويع الصناعي في اليمن (نجارة، ألمنيوم، أو حديد).
أعطني تحليلاً شاملاً بتنسيق JSON فقط بدون أي نص إضافي، بهذا الهيكل بالضبط:
{
  "type": "نوع العمل",
  "material": "المادة المستخدمة",
  "style": "النمط التصميمي",
  "features": ["ميزة 1", "ميزة 2", "ميزة 3", "ميزة 4"],
  "colors": ["لون 1", "لون 2"],
  "priceHint": "تلميح بالسعر بشكل غير مباشر مثل: يبدأ هذا النوع غالباً من 50,000 ريال يمني",
  "department": "carpentry أو aluminum_iron"
}
العنوان: ${title}`;

  const resp = await fetch(`${SUPABASE_URL}/functions/v1/ai-chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${SUPABASE_KEY}`,
    },
    body: JSON.stringify({
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: prompt },
            { type: "image_url", image_url: { url: imageUrl } },
          ],
        },
      ],
      hasImage: true,
    }),
  });

  if (!resp.ok || !resp.body) throw new Error("فشل التحليل");

  const reader = resp.body.getReader();
  const decoder = new TextDecoder();
  let fullText = "";
  let buf = "";
  let done = false;

  while (!done) {
    const { done: d, value } = await reader.read();
    if (d) break;
    buf += decoder.decode(value, { stream: true });
    let nl: number;
    while ((nl = buf.indexOf("\n")) !== -1) {
      let line = buf.slice(0, nl);
      buf = buf.slice(nl + 1);
      if (line.endsWith("\r")) line = line.slice(0, -1);
      if (!line.startsWith("data: ")) continue;
      const js = line.slice(6).trim();
      if (js === "[DONE]") { done = true; break; }
      try {
        const p = JSON.parse(js);
        const c = p.choices?.[0]?.delta?.content;
        if (c) fullText += c;
      } catch {}
    }
  }

  const jsonMatch = fullText.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error("Invalid response");
  return JSON.parse(jsonMatch[0]) as AnalysisResult;
}

export default function ImageAnalysisPanel({ imageUrl, imageTitle, category, onRequestQuote }: ImageAnalysisPanelProps) {
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(true);

  const runAnalysis = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await analyzeImageWithAI(imageUrl, imageTitle);
      setAnalysis(result);
    } catch (err: any) {
      setError("تعذر التحليل. تأكد من الاتصال بالإنترنت.");
    } finally {
      setLoading(false);
    }
  };

  const getContactMessage = (dept: "carpentry" | "aluminum_iron") => {
    if (dept === "carpentry") {
      return "هذا النوع من الأعمال تخصص فريق النجارة بإشراف **عمار الشويع**. للاستفسار: 📞 774174292 | 717001040";
    }
    return "هذا النوع من الأعمال تخصص **أمين الشويع** وفريق الألمنيوم والحديد. للاستفسار: 📞 774112551";
  };

  if (!analysis && !loading) {
    return (
      <Button
        onClick={runAnalysis}
        className="w-full bg-gradient-woody text-primary-foreground hover:opacity-90 gap-2"
        size="sm"
      >
        <Sparkles className="h-4 w-4" />
        تحليل ذكي للصورة
      </Button>
    );
  }

  return (
    <div className="bg-muted/50 rounded-xl border border-border overflow-hidden">
      <button
        className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-foreground hover:bg-muted/80"
        onClick={() => setExpanded(!expanded)}
      >
        <span className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          التحليل الذكي
        </span>
        {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
      </button>

      {expanded && (
        <div className="px-4 pb-4 space-y-3">
          {loading && (
            <div className="flex items-center gap-2 text-muted-foreground py-4 justify-center">
              <Loader2 className="h-5 w-5 animate-spin text-primary" />
              <span className="text-sm">جارٍ تحليل الصورة بالذكاء الاصطناعي...</span>
            </div>
          )}

          {error && <p className="text-sm text-destructive">{error}</p>}

          {analysis && (
            <div className="space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-background rounded-lg p-2">
                  <p className="text-xs text-muted-foreground">النوع</p>
                  <p className="font-medium text-foreground">{analysis.type}</p>
                </div>
                <div className="bg-background rounded-lg p-2">
                  <p className="text-xs text-muted-foreground">المادة</p>
                  <p className="font-medium text-foreground">{analysis.material}</p>
                </div>
              </div>

              {analysis.features?.length > 0 && (
                <div>
                  <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                    <List className="h-3 w-3" /> المميزات
                  </p>
                  <ul className="space-y-1">
                    {analysis.features.map((f, i) => (
                      <li key={i} className="text-xs text-foreground flex items-start gap-1">
                        <span className="text-primary mt-0.5">•</span> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {analysis.colors?.length > 0 && (
                <div>
                  <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
                    <Palette className="h-3 w-3" /> الألوان
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {analysis.colors.map((c, i) => (
                      <Badge key={i} variant="outline" className="text-xs">{c}</Badge>
                    ))}
                  </div>
                </div>
              )}

              {analysis.priceHint && (
                <div className="bg-primary/5 rounded-lg p-2 border border-primary/20">
                  <p className="text-xs text-muted-foreground mb-0.5 flex items-center gap-1">
                    <DollarSign className="h-3 w-3" /> التكلفة
                  </p>
                  <p className="text-xs text-foreground">{analysis.priceHint}</p>
                </div>
              )}

              {analysis.department && (
                <div className="bg-gradient-woody rounded-lg p-3 text-primary-foreground/90 text-xs leading-relaxed">
                  <ReactMarkdown>{getContactMessage(analysis.department)}</ReactMarkdown>
                </div>
              )}

              {onRequestQuote && (
                <Button
                  size="sm"
                  className="w-full bg-gradient-woody text-primary-foreground hover:opacity-90"
                  onClick={() => onRequestQuote(`${analysis.type} - ${analysis.material} - ${analysis.style}`)}
                >
                  طلب عرض سعر لهذا العمل
                </Button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
