// src/pages/Messages.tsx
import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/contexts/AuthContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ConversationList from "@/components/chat/ConversationList";
import ChatWindow from "@/components/chat/ChatWindow";
import { Skeleton } from "@/components/ui/skeleton";
import { MessageSquare } from "lucide-react";
import api from "@/lib/api";

const Messages = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeId = searchParams.get("c");

  useEffect(() => {
    if (!loading && !user) navigate("/auth");
  }, [loading, user, navigate]);

  // Real API Call
  const { data: conversations = [], isLoading: convLoading } = useQuery({
    queryKey: ["conversations", user?.id],
    queryFn: async () => {
      const res = await api.get("/conversations");
      console.log("📡 Conversations API Response:", res.data);   // Debugging
      console.log("User ID from auth:", user?.id);
      return res.data;
    },
    enabled: !!user,
  });

  const activeConversation = conversations.find((c: any) => c.id === activeId);

  const handleSelect = (id: string) => {
    setSearchParams({ c: id });
  };

  if (loading || convLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-6 pt-24 pb-16 max-w-5xl">
          <Skeleton className="h-[600px] rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-6 pt-24 pb-16 max-w-5xl">
        <h1 className="text-3xl font-bold text-foreground font-display mb-8">
          Messages
        </h1>

        <div className="border border-border rounded-2xl overflow-hidden bg-card" style={{ height: "calc(100vh - 200px)", minHeight: "520px" }}>
          <div className="flex h-full">
            {/* Conversation List */}
            <div className={`w-full md:w-96 border-r border-border overflow-y-auto ${activeId ? "hidden md:block" : "block"}`}>
              {conversations.length > 0 ? (
                <ConversationList
                  conversations={conversations}
                  activeConversationId={activeId || undefined}
                  onSelect={handleSelect}
                />
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center p-8">
                  <MessageSquare className="h-16 w-16 text-muted-foreground/40 mx-auto mb-4" />
                  <p className="text-muted-foreground">No conversations yet</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    When you accept an offer, the chat with the helper will appear here.
                  </p>
                </div>
              )}
            </div>

            {/* Chat Area */}
            <div className={`flex-1 ${!activeId ? "hidden md:flex" : "flex"} items-center justify-center bg-background`}>
              {activeConversation ? (
                <ChatWindow
                  conversationId={activeConversation.id}
                  otherUserName={activeConversation.other_user_name || "Helper"}
                  taskTitle={activeConversation.task_title || "Task"}
                  onBack={() => setSearchParams({})}
                />
              ) : (
                <div className="text-center px-6">
                  <MessageSquare className="h-16 w-16 text-muted-foreground/40 mx-auto mb-4" />
                  <h3 className="text-xl font-medium">No conversation selected</h3>
                  <p className="text-muted-foreground mt-2">Select a conversation from the left to start chatting</p>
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