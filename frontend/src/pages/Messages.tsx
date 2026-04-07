// src/pages/Messages.tsx
import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ConversationList from "@/components/chat/ConversationList";
import ChatWindow from "@/components/chat/ChatWindow";
import { MessageSquare } from "lucide-react";

const Messages = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeId = searchParams.get("c");

  useEffect(() => {
    if (!loading && !user) navigate("/auth");
  }, [loading, user, navigate]);

  // Temporary strong dummy data for testing
  const conversations = [
    {
      id: "demo-1",
      task_id: "task-123",
      poster_id: user?.id || "",
      helper_id: "helper-123",
      task_title: "Website Design Help",
      other_user_name: "Helper User",           // Yeh naam dikhna chahiye
      last_message: "Hi, I can start working tomorrow.",
      last_message_at: new Date().toISOString(),
      unread_count: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }
  ];

  const activeConversation = conversations.find((c) => c.id === activeId);

  const handleSelect = (id: string) => {
    setSearchParams({ c: id });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-6 pt-24 pb-16 max-w-5xl">
        <h1 className="text-3xl font-bold text-foreground font-display mb-8">
          Messages
        </h1>

        <div className="border border-border rounded-2xl overflow-hidden bg-card" style={{ height: "calc(100vh - 200px)", minHeight: "520px" }}>
          <div className="flex h-full">
            {/* Left - Conversation List */}
            <div className={`w-full md:w-96 border-r border-border overflow-y-auto ${activeId ? "hidden md:block" : "block"}`}>
              <ConversationList
                conversations={conversations}
                activeConversationId={activeId || undefined}
                onSelect={handleSelect}
              />
            </div>

            {/* Right - Chat Window */}
            <div className={`flex-1 ${!activeId ? "hidden md:flex" : "flex"}`}>
              {activeConversation ? (
                <ChatWindow
                  conversationId={activeConversation.id}
                  otherUserName={activeConversation.other_user_name}
                  taskTitle={activeConversation.task_title}
                  onBack={() => setSearchParams({})}
                />
              ) : (
                <div className="flex-1 flex items-center justify-center text-center px-6">
                  <div>
                    <MessageSquare className="h-16 w-16 text-muted-foreground/40 mx-auto mb-4" />
                    <h3 className="text-xl font-medium mb-2">No conversation selected</h3>
                    <p className="text-muted-foreground">Click on a conversation from the left to start chatting</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Messages;