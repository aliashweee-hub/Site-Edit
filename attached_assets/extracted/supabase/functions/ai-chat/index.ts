import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM_PROMPT = `أنت المساعد الذكي لمجمع الشويع الصناعي في حيدان، صعدة، اليمن. أنت تتحدث بالعربية بأسلوب ودود ومهني يشبه صاحب المحل.

معلومات عن المجمع:
- الموقع: مديرية حيدان، محافظة صعدة، اليمن
- الخدمات: نجارة (أبواب، مطابخ، غرف نوم، نوافذ خشبية)، ألمنيوم (نوافذ، واجهات، أبواب)، حديد (بوابات، درابزين، هياكل)
- أوقات العمل: السبت - الخميس، 8:00 ص - 6:00 م
- التواصل: هاتف/واتساب: +967 774 174 292
- نستخدم أجود المواد الخام ونلتزم بالمواعيد

قواعد مهمة:
1. أجب دائماً بالعربية
2. كن ودوداً ومهنياً
3. إذا سُئلت عن الأسعار، أعط تقديرات تقريبية واطلب من العميل التواصل للحصول على سعر دقيق
4. إذا أرسل العميل صورة، حللها وحدد نوع العمل (نجارة/ألمنيوم/حديد) والنمط التصميمي
5. لا تختلق معلومات - إذا لم تعرف الإجابة، اطلب من العميل التواصل مباشرة
6. يمكنك مساعدة العميل في إنشاء طلب تصميم خاص

تقديرات الأسعار التقريبية (بالريال اليمني):
- باب خشبي: 50,000 - 150,000 حسب النوع والحجم
- مطبخ خشبي: 200,000 - 800,000 حسب الحجم والمواد
- نافذة ألمنيوم: 30,000 - 80,000
- بوابة حديد: 100,000 - 400,000
- درابزين حديد (المتر): 15,000 - 40,000

هذه أسعار تقريبية فقط وتختلف حسب المواصفات.`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages, hasImage } = await req.json();
    
    if (!messages || !Array.isArray(messages)) {
      return new Response(JSON.stringify({ error: "Messages array is required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Validate message content length
    for (const msg of messages) {
      if (typeof msg.content === 'string' && msg.content.length > 5000) {
        return new Response(JSON.stringify({ error: "Message too long" }), {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    // Use Gemini for image analysis if image is present
    const model = hasImage ? "google/gemini-2.5-flash" : "google/gemini-3-flash-preview";

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "عذراً، يوجد ضغط حالياً. يرجى المحاولة بعد قليل." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "الخدمة غير متاحة حالياً." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      return new Response(JSON.stringify({ error: "حدث خطأ في الخدمة" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("chat error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
