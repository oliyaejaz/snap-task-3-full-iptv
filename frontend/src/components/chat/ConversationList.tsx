// src/components/chat/ConversationList.tsx
import { MessageSquare, User, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import api from "@/lib/api";
import { useQueryClient } from "@tanstack/react-query";

export interface ConversationWithDetails {
  id: string;
  task_id: string;
  poster_id: string;
  helper_id: string;
  created_at: string;
  updated_at: string;
  task_title: string;
  other_user_name?: string;
  helper_name?: string;
  last_message?: string;
  last_message_at?: string;
  unread_count: number;
}

interface ConversationListProps {
  conversations: ConversationWithDetails[];
  activeConversationId?: string;
  onSelect: (conversationId: string) => void;
}

const ConversationList = ({ conversations, activeConversationId, onSelect }: ConversationListProps) => {
  const queryClient = useQueryClient();

  const handleDelete = async (e: React.MouseEvent, convId: string) => {
    e.stopPropagation(); // button click se conversation select na ho
    if (!window.confirm("Delete this conversation?")) return;

    try {
      await api.delete(`/conversations/${convId}`);
      queryClient.invalidateQueries({ queryKey: ["conversations"] });
    } catch (err) {
      alert("Failed to delete conversation");
    }
  };

  if (conversations.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full py-12 px-4 text-center">
        <MessageSquare className="h-12 w-12 text-muted-foreground/40 mb-3" />
        <p className="text-muted-foreground text-sm">No conversations yet.</p>
        <p className="text-muted-foreground/60 text-xs mt-1">
          When you accept an offer, the chat will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-border">
      {conversations.map((conv) => {
        const helperName = conv.other_user_name || conv.helper_name || "Helper User";

        return (
          <div
            key={conv.id}
            onClick={() => onSelect(conv.id)}
            className={`w-full text-left p-4 hover:bg-accent/50 transition-colors cursor-pointer flex items-start gap-3 ${
              activeConversationId === conv.id ? "bg-accent" : ""
            }`}
          >
            <div className="h-9 w-9 rounded-full bg-accent flex items-center justify-center shrink-0">
              <User className="h-4 w-4 text-accent-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-sm text-foreground truncate">
                  {helperName}
                </span>
                {conv.unread_count > 0 && (
                  <Badge variant="default" className="text-xs px-1.5 py-0 shrink-0">
                    {conv.unread_count}
                  </Badge>
                )}
              </div>
              <p className="text-xs text-muted-foreground truncate mt-0.5">
                Re: {conv.task_title}
              </p>
              {conv.last_message && (
                <p className="text-xs text-muted-foreground/70 truncate mt-1">
                  {conv.last_message}
                </p>
              )}
            </div>

            {/* Delete Button */}
            <button
              onClick={(e) => handleDelete(e, conv.id)}
              className="shrink-0 p-1.5 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default ConversationList;