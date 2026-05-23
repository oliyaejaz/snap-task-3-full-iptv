// src/components/chat/ChatWindow.tsx
import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Send, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import api from "@/lib/api";

interface Message {
  _id: string;
  senderId: any;
  content: string;
  createdAt: string;
}

interface ChatWindowProps {
  conversationId: string;
  otherUserName: string;
  taskTitle: string;
  onBack?: () => void;
}

const ChatWindow = ({ conversationId, otherUserName, taskTitle, onBack }: ChatWindowProps) => {
  const { user } = useAuth();
  const [newMessage, setNewMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load messages
  useEffect(() => {
    const loadMessages = async () => {
      try {
        const res = await api.get(`/messages/${conversationId}`);
        const sortedMessages = [...res.data].sort((a, b) => 
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        );
        setMessages(sortedMessages);
      } catch (err) {
        console.log("No previous messages");
        setMessages([]);
      }
    };

    if (conversationId) loadMessages();
  }, [conversationId]);

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!newMessage.trim() || !user || sending) return;

    setSending(true);

    try {
      const res = await api.post('/messages', {
        conversationId,
        content: newMessage.trim(),
      });

      const newMsg: Message = {
        _id: res.data.data?._id || Date.now().toString(),
        senderId: user.id,                    // Safe - sirf user.id
        content: newMessage.trim(),
        createdAt: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, newMsg]);
      setNewMessage("");
    } catch (err: any) {
      console.error("Failed to send message", err);
    } finally {
      setSending(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="border-b border-border px-4 py-3 flex items-center gap-3 shrink-0 bg-card">
        {onBack && (
          <Button variant="ghost" size="icon" className="shrink-0 md:hidden" onClick={onBack}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
        )}
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-sm text-foreground truncate">{otherUserName}</p>
          <p className="text-xs text-muted-foreground truncate">Re: {taskTitle}</p>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center py-12">
            <div className="text-4xl mb-3">💬</div>
            <p className="text-sm text-muted-foreground">No messages yet</p>
            <p className="text-xs text-muted-foreground mt-1">Send the first message to start chatting</p>
          </div>
        ) : (
          messages.map((msg) => {
            // Strong comparison
            const senderIdStr = String(msg.senderId?._id || msg.senderId || "");
            const userIdStr = String(user?.id || "");

            const isMe = senderIdStr === userIdStr && senderIdStr !== "";

            return (
              <div key={msg._id} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-3 ${
                    isMe 
                      ? "bg-primary text-primary-foreground rounded-br-md" 
                      : "bg-secondary text-secondary-foreground rounded-bl-md"
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap break-words">{msg.content}</p>
                  <p className={`text-[10px] mt-1.5 ${isMe ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                    {format(new Date(msg.createdAt), "h:mm a")}
                  </p>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t border-border p-3 shrink-0 bg-card">
        <div className="flex items-end gap-2">
          <textarea
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a message..."
            rows={1}
            className="flex-1 resize-none rounded-xl border border-input bg-background px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring max-h-32"
          />
          <Button
            size="icon"
            className="bg-gradient-hero hover:opacity-90 shrink-0 rounded-xl h-11 w-11"
            disabled={!newMessage.trim() || sending}
            onClick={handleSend}
          >
            <Send className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;