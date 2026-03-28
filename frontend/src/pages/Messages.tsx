// src/pages/Messages.tsx
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/contexts/AuthContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ConversationList, { ConversationWithDetails } from "@/components/chat/ConversationList";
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

  // Fetch conversations (backend se)
  const { data: conversations = [], isLoading } = useQuery({
    queryKey: ["conversations", user?.id],
    queryFn: async () => {
      // Abhi backend mein conversations endpoint nahi bana hai
      // Isliye placeholder data return kar rahe hain
      // Future mein: await api.get("/conversations");
      return [];
    },
    enabled: !!user,
  });

  const activeConversation = conversations.find((c: any) => c.id === activeId);

  const handleSelect = (id: string) => {
    setSearchParams({ c: id });
  };

  if (loading) {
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
        <h1 className="text-3xl font-bold text-foreground font-display mb-6">
          <span className="text-gradient-primary">Messages</span>
        </h1>

        <div className="border border-border rounded-xl overflow-hidden bg-card" style={{ height: "calc(100vh - 220px)", minHeight: "500px" }}>
          <div className="flex h-full">
            {/* Conversation List */}
            <div
              className={`w-full md:w-80 border-r border-border overflow-y-auto shrink-0 ${
                activeId ? "hidden md:block" : ""
              }`}
            >
              {isLoading ? (
                <div className="p-4 space-y-3">
                  {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-16 rounded-lg" />)}
                </div>
              ) : conversations.length > 0 ? (
                <ConversationList
                  conversations={conversations}
                  activeConversationId={activeId || undefined}
                  onSelect={handleSelect}
                />
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center p-8">
                  <MessageSquare className="h-12 w-12 text-muted-foreground/30 mx-auto mb-3" />
                  <p className="text-muted-foreground">No conversations yet</p>
                  <p className="text-sm text-muted-foreground mt-1">When you make or receive offers, chats will appear here.</p>
                </div>
              )}
            </div>

            {/* Chat Area */}
            <div className={`flex-1 ${!activeId ? "hidden md:flex" : "flex"}`}>
              {activeConversation ? (
                <div className="flex-1">
                  <ChatWindow
                    conversationId={activeConversation.id}
                    otherUserName={activeConversation.other_user_name || "User"}
                    taskTitle={activeConversation.task_title || "Task"}
                    onBack={() => setSearchParams({})}
                  />
                </div>
              ) : (
                <div className="flex-1 flex items-center justify-center">
                  <div className="text-center">
                    <MessageSquare className="h-12 w-12 text-muted-foreground/30 mx-auto mb-3" />
                    <p className="text-muted-foreground text-sm">Select a conversation to start chatting</p>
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