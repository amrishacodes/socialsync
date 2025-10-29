"use client";
import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";

type Message = { role: "user" | "assistant"; content: string };

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hi! I'm your SocialSync assistant. Ask me anything about our social media marketing services." },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const send = async () => {
    if (!input.trim() || isLoading) return;
    
    const userMsg: Message = { role: "user", content: input.trim() };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      // Call your API route that will connect to Gemini
      console.log('Sending message to API:', userMsg.content);
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMsg.content,
          conversation: messages
        }),
      });

      console.log('API response status:', response.status);

      if (!response.ok) {
        const errorData = await response.text();
        console.error('API error response:', errorData);
        throw new Error(`API Error: ${response.status} - ${errorData}`);
      }

      const data = await response.json();
      console.log('API response data:', data);
      
      setMessages((m) => [
        ...m,
        { role: "assistant", content: data.response || "I received your message but couldn't generate a response." },
      ]);
    } catch (error) {
      console.error('Error calling chat API:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      setMessages((m) => [
        ...m,
        { role: "assistant", content: `I'm having trouble connecting right now. Error: ${errorMessage}. Please try again later or contact us directly.` },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {open && (
        <div className="mb-3 w-[320px] rounded-2xl bg-white/90 backdrop-blur ring-1 ring-black/10 shadow-2xl overflow-hidden">
          <div className="px-4 py-3 text-sm font-medium bg-white/60">SocialSync Chat</div>
          <div className="h-64 overflow-y-auto px-4 py-3 space-y-2">
            {messages.map((m, i) => (
              <div key={i} className={`text-sm ${m.role === "user" ? "text-right" : "text-left"}`}>
                <span className={`inline-block px-3 py-2 rounded-xl ${m.role === "user" ? "bg-[var(--accent)] text-white" : "bg-black/5"}`}>
                  {m.content}
                </span>
              </div>
            ))}
          </div>
          <div className="flex border-t border-black/10">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Type your message..."
              className="flex-1 px-3 py-2 text-sm bg-transparent focus:outline-none"
              disabled={isLoading}
            />
            <button 
              onClick={send} 
              disabled={isLoading}
              className="px-3 py-2 text-[var(--accent)] hover:text-[var(--accent-2)] disabled:opacity-50 transition-colors"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen((v) => !v)}
        className="rounded-full h-12 w-12 bg-[var(--accent)] text-white shadow-lg hover:bg-[var(--accent-2)] transition-all duration-200 hover:scale-105 flex items-center justify-center"
        aria-label="Toggle chat"
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
    </div>
  );
}

