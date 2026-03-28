// src/components/TaskCard.tsx
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Calendar, DollarSign, User } from "lucide-react";
import { format } from "date-fns";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";

interface Task {
  _id?: string;
  id?: string;
  title: string;
  description: string;
  budget: number;
  location?: string | null;
  due_date?: string | null;
  createdAt?: string;
  created_at?: string;
  postedBy?: string | { _id?: string; name?: string; email?: string } | null;
}

interface TaskCardProps {
  task: Task;
  onMakeOffer: () => void;
}

const TaskCard = ({ task, onMakeOffer }: TaskCardProps) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const taskId = task._id || task.id;

  // Check if current user is the owner of the task
  const isOwner = 
    user?.id === task.postedBy || 
    (typeof task.postedBy === "object" && user?.id === task.postedBy?._id) ||
    false;

  // Get postedBy name safely
  const postedByName = 
    typeof task.postedBy === "object" && task.postedBy?.name 
      ? task.postedBy.name 
      : "Anonymous";

  const displayDate = task.createdAt || task.created_at;
  const displayLocation = task.location;

  const handleOfferClick = () => {
    if (!user) {
      navigate("/auth");
      return;
    }
    onMakeOffer();
  };

  return (
    <Card className="shadow-card hover:shadow-elevated transition-shadow duration-300 border-border/60">
      <CardContent className="p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            {displayDate && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
                <Calendar className="h-3 w-3" />
                {format(new Date(displayDate), "MMM d, yyyy")}
              </div>
            )}

            <h3 className="text-lg font-semibold text-foreground mb-1 line-clamp-1">
              {task.title}
            </h3>
            
            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
              {task.description}
            </p>

            <div className="flex items-center gap-4 text-xs text-muted-foreground flex-wrap">
              {displayLocation && (
                <span className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {displayLocation}
                </span>
              )}
              <span className="flex items-center gap-1">
                <User className="h-3 w-3" />
                {postedByName}
              </span>
            </div>
          </div>

          <div className="flex sm:flex-col items-center sm:items-end gap-3">
            <div className="flex items-center gap-1 text-lg font-bold text-foreground">
              <DollarSign className="h-4 w-4 text-primary" />
              {Number(task.budget).toFixed(0)}
            </div>

            {!isOwner && (
              <Button
                size="sm"
                className="bg-gradient-hero hover:opacity-90 transition-opacity"
                onClick={handleOfferClick}
              >
                Make Offer
              </Button>
            )}

            {isOwner && (
              <Badge variant="secondary" className="text-xs">
                My Task
              </Badge>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default TaskCard;