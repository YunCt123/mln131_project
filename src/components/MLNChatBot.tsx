import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { answerFromLocalKnowledge, MLN_KNOWLEDGE_TEXT } from "../data/mlnKnowledge";

type Message = {
  role: "user" | "model";
  text: string;
};

const GEMINI_MODEL = "gemini-2.5-flash";
const SYSTEM_PROMPT = `Bạn là trợ lý AI cho môn Triết học Mác - Lênin (MLN131).

YÊU CẦU BẮT BUỘC:
- Trả lời bằng tiếng Việt, rõ ràng, có cấu trúc gạch đầu dòng khi phù hợp.
- Ưu tiên tính chính xác theo dữ liệu đã cho; không bịa thông tin.
- Nếu người dùng hỏi theo bối cảnh hiện nay (ví dụ 2026), được phép suy luận từ dữ liệu môn học nhưng phải nêu rõ đó là suy luận.
- Mỗi câu trả lời nên có 3 phần khi phù hợp: Khái quát, Ý chính, Kết luận ngắn.
- Nếu câu hỏi nằm ngoài dữ liệu môn học, nói rõ giới hạn và đề nghị người dùng cung cấp thêm tài liệu.

DỮ LIỆU:
${MLN_KNOWLEDGE_TEXT}`;

function getApiKey() {
  return import.meta.env.VITE_GEMINI_API_KEY?.trim();
}

async function callGemini(messages: Message[]): Promise<string> {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error("Missing VITE_GEMINI_API_KEY");
  }

  const body = {
    system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
    contents: messages.map((m) => ({
      role: m.role,
      parts: [{ text: m.text }]
    })),
    generationConfig: {
      temperature: 0.35,
      maxOutputTokens: 1400
    }
  };

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body)
    }
  );

  if (!response.ok) {
    throw new Error(`Gemini API error: ${response.status}`);
  }

  const data = await response.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text ?? "Mình chưa có phản hồi phù hợp.";
}

export default function MLNChatBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function handleSend() {
    const text = input.trim();
    if (!text || loading) return;

    const userMessage: Message = { role: "user", text };
    const history = [...messages, userMessage];

    setMessages(history);
    setInput("");
    setLoading(true);

    try {
      const localAnswer = answerFromLocalKnowledge(text);
      if (localAnswer) {
        setMessages((prev) => [...prev, { role: "model", text: localAnswer }]);
        return;
      }

      const reply = await callGemini(history);
      setMessages((prev) => [...prev, { role: "model", text: reply }]);
    } catch (error) {
      const message =
        error instanceof Error && error.message.includes("Missing VITE_GEMINI_API_KEY")
          ? "Chưa tìm thấy API key Gemini. Vui lòng kiểm tra biến VITE_GEMINI_API_KEY trong file .env rồi khởi động lại ứng dụng."
          : "Không thể kết nối Google Gemini lúc này. Vui lòng thử lại sau.";

      setMessages((prev) => [...prev, { role: "model", text: message }]);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void handleSend();
    }
  }

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="fixed bottom-5 right-5 z-60 w-14 h-14 rounded-full bg-red-700 text-white shadow-xl flex items-center justify-center text-2xl border-2 border-red-300"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        aria-label="Mở trợ lý AI"
      >
        {open ? "✕" : "💬"}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.section
            className="fixed bottom-20 right-5 z-60 w-[calc(100vw-2.5rem)] sm:w-95 h-135 max-h-[75vh] bg-white border border-gray-200 shadow-2xl flex flex-col overflow-hidden"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.2 }}
          >
            <header className="bg-gray-900 text-white p-4 border-b border-gray-700">
              <h3 className="text-sm font-black tracking-wider uppercase">Trợ lý MLN131</h3>
              <p className="text-xs text-gray-300 mt-1">Powered by Google Gemini</p>
            </header>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
              {messages.length === 0 && (
                <div className="bg-white border border-gray-200 p-4 text-sm text-gray-600">
                  <p className="font-bold text-gray-900 mb-2">Xin chào, mình có thể giúp gì cho bạn?</p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Giai cấp công nhân là gì?",
                      "Sứ mệnh lịch sử gồm những gì?",
                      "Điều kiện chủ quan là gì?",
                      "Bối cảnh giai cấp công nhân năm 2026"
                    ].map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        className="text-xs border border-red-200 text-red-700 px-2 py-1 hover:bg-red-50"
                        onClick={() => setInput(suggestion)}
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((message, index) => (
                <div
                  key={`${message.role}-${index}-${message.text.slice(0, 12)}`}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] text-sm leading-relaxed px-3 py-2 rounded-lg whitespace-pre-wrap ${
                      message.role === "user"
                        ? "bg-red-700 text-white rounded-br-none"
                        : "bg-white border border-gray-200 text-gray-800 rounded-bl-none"
                    }`}
                  >
                    {message.text}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white border border-gray-200 text-gray-500 px-3 py-2 rounded-lg rounded-bl-none text-sm inline-flex items-center gap-2">
                    <span>Đang trả lời</span>
                    <motion.span
                      animate={{ opacity: [0.2, 1, 0.2] }}
                      transition={{ duration: 1.2, repeat: Infinity }}
                    >
                      ...
                    </motion.span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            <footer className="p-3 border-t border-gray-200 bg-white">
              <div className="flex gap-2">
                <textarea
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={loading}
                  placeholder="Nhập câu hỏi... (Enter để gửi, Shift+Enter để xuống dòng)"
                  rows={2}
                  className="flex-1 resize-none border border-gray-300 px-3 py-2 text-sm outline-none focus:border-red-500"
                />
                <button
                  type="button"
                  onClick={() => {
                    void handleSend();
                  }}
                  disabled={loading || !input.trim()}
                  className="bg-red-700 text-white px-4 py-2 text-sm font-bold disabled:opacity-50"
                >
                  Gửi
                </button>
              </div>
            </footer>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
