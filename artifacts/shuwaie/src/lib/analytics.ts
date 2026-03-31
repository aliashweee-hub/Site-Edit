import { supabase } from "@/integrations/supabase/client";

export async function trackPageView(page: string) {
  try {
    await supabase.from("page_views" as any).insert({ page, visited_at: new Date().toISOString() });
  } catch {}
}

export async function trackImageClick(imageId: string, imageTitle: string, category: string) {
  try {
    await supabase.from("image_interactions" as any).insert({
      image_id: imageId,
      image_title: imageTitle,
      category,
      action: "click",
      occurred_at: new Date().toISOString(),
    });
  } catch {}
}

export async function trackSearchQuery(query: string, type: "text" | "image") {
  try {
    await supabase.from("search_queries" as any).insert({
      query,
      type,
      searched_at: new Date().toISOString(),
    });
  } catch {}
}

export function detectDepartment(text: string): "carpentry" | "aluminum_iron" | "unknown" {
  const carpentryKeywords = ["نجارة", "خشب", "خشبي", "خشبية", "باب", "أبواب", "مطبخ", "مطابخ", "أثاث", "دولاب", "خزانة", "سرير", "غرفة", "ديكور", "نافذة خشب", "موبيليا", "كرسي", "طاولة"];
  const aluminumIronKeywords = ["ألمنيوم", "حديد", "حديدي", "حديدية", "شباك", "نافذة ألمنيوم", "بوابة", "درابزين", "سلم", "سلالم", "مظلة", "هيكل", "واجهة", "ألومنيوم", "معدن", "معدني", "صلب", "تحديد"];

  const lowerText = text.toLowerCase();
  const hasCarpentry = carpentryKeywords.some(k => lowerText.includes(k));
  const hasAluminumIron = aluminumIronKeywords.some(k => lowerText.includes(k));

  if (hasCarpentry && !hasAluminumIron) return "carpentry";
  if (hasAluminumIron && !hasCarpentry) return "aluminum_iron";
  if (hasCarpentry && hasAluminumIron) return "carpentry";
  return "unknown";
}

const carpentryMessages = [
  "يشرفنا خدمتك في مجمع الشويع. الأخ **عمار الشويع** وفريقه متخصصون في النجارة، يمكنك التواصل معهم مباشرة للحصول على استشارة مجانية وسعر دقيق.\n📞 774174292 | 717001040",
  "**عمار الشويع** وفريقه ينتظرون اتصالك لخدمتك في جميع أعمال النجارة. تواصل معهم:\n📞 774174292 | 717001040",
  "مجمع الشويع يضع بين يديك خبرة **عمار الشويع** في النجارة. اتصل الآن للحصول على عرض سعر مجاني:\n📞 774174292 | 717001040",
  "قسم النجارة في مجمع الشويع بإشراف **الأخ عمار الشويع** جاهز لخدمتك. تواصل معهم بكل ثقة:\n📞 774174292 | 717001040",
];

const aluminumIronMessages = [
  "أهلاً بك. **الأخ أمين الشويع** هو المسؤول عن قسم الألمنيوم والحديد في مجمع الشويع، وهو على استعداد للإجابة عن استفساراتك. تواصل معه بكل ثقة:\n📞 774112551",
  "قسم الألمنيوم والحديد بإشراف **الأخ أمين الشويع**، اتصل به الآن:\n📞 774112551",
  "مجمع الشويع يضع بين يديك خبرة **أمين الشويع** في الألمنيوم والحديد. الرقم أدناه:\n📞 774112551",
  "**أمين الشويع** متخصص في جميع أعمال الألمنيوم والحديد وينتظر تواصلك:\n📞 774112551",
];

let carpentryIndex = 0;
let aluminumIndex = 0;

export function getContactMessage(department: "carpentry" | "aluminum_iron" | "unknown"): string | null {
  if (department === "carpentry") {
    const msg = carpentryMessages[carpentryIndex % carpentryMessages.length];
    carpentryIndex++;
    return `\n\n---\n${msg}`;
  }
  if (department === "aluminum_iron") {
    const msg = aluminumIronMessages[aluminumIndex % aluminumIronMessages.length];
    aluminumIndex++;
    return `\n\n---\n${msg}`;
  }
  return null;
}
