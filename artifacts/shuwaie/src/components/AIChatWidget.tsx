import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ReactMarkdown from "react-markdown";
import { supabase } from "@/integrations/supabase/client";
import { detectDepartment, getContactMessage } from "@/lib/analytics";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

const SYSTEM_PROMPT = `أنت مساعد ذكي لمجمع الشويع الصناعي الواقع في حيدان، صعدة، اليمن.
المجمع متخصص في: النجارة (أبواب، مطابخ، أثاث، ديكورات خشبية)، الألمنيوم (نوافذ، واجهات، أقسام)، والحديد (بوابات، درابزين، سلالم، هياكل).
تحدث باللغة العربية الفصحى بأسلوب ودود ومهني.
قدم معلومات مفيدة حول الخدمات والمواد والأسعار التقريبية.
إذا طُلب منك رقم التواصل، أذكر:
- نجارة: عمار الشويع: 774174292 أو 717001040
- ألمنيوم/حديد: أمين الشويع: 774112551
لا تزيد عن 200 كلمة في كل إجابة.`;

const quickReplies = [
  "ما هي خدماتكم؟",
  "كم أسعار المطابخ؟",
  "هل تصنعون أبواباً خشبية؟",
  "ما هي مواد الألمنيوم المتوفرة؟",
  "كيف أطلب تصميماً؟",
];

export default function AIChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "السلام عليكم! أنا المساعد الذكي لمجمع الشويع الصناعي. كيف يمكنني مساعدتك اليوم؟ يمكنني الإجابة على أسئلتك حول خدماتنا في النجارة والألمنيوم والحديد.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId] = useState(() => crypto.randomUUID());
  const [conversationId, setConversationId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (text: string = input.trim()) => {
    if (!text || loading) return;
    setInput("");

    const userMsg: Message = { id: crypto.randomUUID(), role: "user", content: text };
    const assistantId = crypto.randomUUID();
    setMessages((prev) => [...prev, userMsg, { id: assistantId, role: "assistant", content: "" }]);
    setLoading(true);

    try {
      let convId = conversationId;
      if (!convId) {
        const { data } = await supabase.from("conversations").insert({ session_id: sessionId }).select("id").single();
        convId = data?.id || null;
        setConversationId(convId);
      }
      if (convId) {
        await supabase.from("chat_messages").insert({ conversation_id: convId, role: "user", content: text });
      }

      const resp = await fetch(`${SUPABASE_URL}/functions/v1/ai-chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${SUPABASE_KEY}`,
        },
        body: JSON.stringify({
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...messages.slice(-8).map((m) => ({ role: m.role, content: m.content })),
            { role: "user", content: text },
          ],
        }),
      });

      if (!resp.ok || !resp.body) throw new Error("فشل الطلب");

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let fullReply = "";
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
            if (c) {
              fullReply += c;
              setMessages((prev) =>
                prev.map((m) => m.id === assistantId ? { ...m, content: fullReply } : m)
              );
            }
          } catch {}
        }
      }

      const dept = detectDepartment(text);
      const contactMsg = getContactMessage(dept);
      if (contactMsg) {
        fullReply += contactMsg;
        setMessages((prev) =>
          prev.map((m) => m.id === assistantId ? { ...m, content: fullReply } : m)
        );
      }

      if (convId && fullReply) {
        await supabase.from("chat_messages").insert({ conversation_id: convId, role: "assistant", content: fullReply });
      }
    } catch (err) {
      setMessages((prev) =>
        prev.map((m) => m.id === assistantId ? { ...m, content: "عذراً، حدث خطأ. يرجى المحاولة لاحقاً أو التواصل معنا مباشرة على: 📞 774174292" } : m)
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-gradient-woody shadow-woody text-primary-foreground hover:scale-110 transition-transform"
        size="icon"
        aria-label="مساعد ذكي"
      >
        {open ? <X className="h-7 w-7" /> : <Sparkles className="h-7 w-7" />}
      </Button>

      {open && (
        <div className="fixed bottom-24 right-4 z-50 w-[360px] max-w-[calc(100vw-2rem)] bg-background border border-border rounded-2xl shadow-card-hover flex flex-col overflow-hidden animate-slide-in-right">
          <div className="bg-gradient-woody p-4 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-primary-foreground/20 flex items-center justify-center">
              <Bot className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <p className="font-bold text-primary-foreground text-sm">المساعد الذكي</p>
              <p className="text-primary-foreground/70 text-xs">مجمع الشويع الصناعي</p>
            </div>
            <button onClick={() => setOpen(false)} className="mr-auto text-primary-foreground/70 hover:text-primary-foreground">
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-80 min-h-40">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                {msg.role === "assistant" && (
                  <div className="w-7 h-7 rounded-full bg-gradient-woody flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="h-3.5 w-3.5 text-primary-foreground" />
                  </div>
                )}
                <div
                  className={`max-w-[85%] rounded-xl px-3 py-2 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground rounded-tr-none"
                      : "bg-muted text-foreground rounded-tl-none"
                  }`}
                >
                  {msg.content ? (
                    <ReactMarkdown className="prose prose-sm max-w-none dark:prose-invert [&_p]:m-0 [&_ul]:m-1 [&_hr]:my-1.5 [&_hr]:border-current/20">
                      {msg.content}
                    </ReactMarkdown>
                  ) : (
                    loading && msg.role === "assistant" && <Loader2 className="h-4 w-4 animate-spin text-primary" />
                  )}
                </div>
                {msg.role === "user" && (
                  <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center shrink-0 mt-0.5">
                    <User className="h-3.5 w-3.5 text-primary-foreground" />
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {messages.length <= 2 && (
            <div className="px-4 py-2 flex flex-wrap gap-1.5 border-t border-border">
              {quickReplies.map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  className="text-xs px-2.5 py-1 rounded-full bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          <div className="p-3 border-t border-border">
            <form onSubmit={(e) => { e.preventDefault(); sendMessage(); }} className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="اكتب رسالتك..."
                className="flex-1 text-sm"
                disabled={loading}
                dir="rtl"
              />
              <Button type="submit" size="icon" disabled={loading || !input.trim()} className="bg-gradient-woody text-primary-foreground shrink-0">
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              </Button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
