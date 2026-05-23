import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Plus,
  Clock,
  MapPin,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Inbox,
  User,
  ThumbsUp,
  ThumbsDown,
  Trash2,
} from "lucide-react";
import RatingDialog from "@/components/RatingDialog";
import { format } from "date-fns";
import api from "@/lib/api";

const statusConfig: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline"; icon: React.ElementType }> = {
  open: { label: "Open", variant: "default", icon: AlertCircle },
  "in-progress": { label: "In Progress", variant: "secondary", icon: Clock },
  completed: { label: "Completed", variant: "outline", icon: CheckCircle2 },
  cancelled: { label: "Cancelled", variant: "destructive", icon: XCircle },
};

const Dashboard = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [ratingTask, setRatingTask] = useState<{
    id: string;
    title: string;
    offerId: string;
    helperName?: string;
  } | null>(null);

  useEffect(() => {
    if (!loading && !user) navigate("/auth");
  }, [loading, user, navigate]);

  // Fetch My Tasks
  const { data: myTasks = [], isLoading: tasksLoading } = useQuery({
    queryKey: ["my-tasks"],
    queryFn: async () => {
      const res = await api.get("/tasks/my-tasks");
      return res.data;
    },
    enabled: !!user,
  });

  // Fetch Received Offers
  const { data: receivedOffers = [], isLoading: offersLoading } = useQuery({
    queryKey: ["received-offers", user?.id],
    queryFn: async () => {
      try {
        const res = await api.get("/offers/my-received-offers");
        return res.data;
      } catch (err) {
        console.log("Offers endpoint not ready yet");
        return [];
      }
    },
    enabled: !!user,
  });

  // Fetch My Offers (as helper)
const { data: myOffers = [], isLoading: myOffersLoading } = useQuery({
  queryKey: ["my-offers"],
  queryFn: async () => {
    const res = await api.get("/offers/my-offers");
    return res.data;
  },
  enabled: !!user,
});

  const handleDeleteTask = async (taskId: string) => {
    setUpdatingId(taskId);
    try {
      await api.delete(`/tasks/${taskId}`);
      toast({ title: "Task deleted successfully" });
      queryClient.invalidateQueries({ queryKey: ["my-tasks"] });
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.response?.data?.message || "Failed to delete task",
        variant: "destructive",
      });
    } finally {
      setUpdatingId(null);
    }
  };

  const handleOfferAction = async (offerId: string, status: "accepted" | "rejected") => {
    try {
      await api.put(`/offers/${offerId}/status`, { status });
      toast({
        title: status === "accepted" ? "Offer Accepted!" : "Offer Rejected",
        description: status === "accepted"
          ? "The helper has been notified."
          : "The offer has been declined."
      });
      queryClient.invalidateQueries({ queryKey: ["received-offers"] });
      queryClient.invalidateQueries({ queryKey: ["my-tasks"] });
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.response?.data?.message || "Failed to update offer",
        variant: "destructive",
      });
    }
  };

  // New: Mark Task as Complete
  const handleMarkComplete = async (taskId: string) => {
    setUpdatingId(taskId);
    try {
      await api.put(`/tasks/${taskId}/complete`); // Change endpoint if needed
      toast({ title: "Task marked as completed!" });
      queryClient.invalidateQueries({ queryKey: ["my-tasks"] });
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.response?.data?.message || "Failed to complete task",
        variant: "destructive",
      });
    } finally {
      setUpdatingId(null);
    }
  };

  const openRatingDialog = (task: any) => {
    setRatingTask({
      id: task._id || task.id,
      title: task.title,
      offerId: task.offerId || task._id,
      helperName: task.helperName
    });
  };

  const activeTasks = myTasks.filter((t: any) => t.status === "in-progress");
  const closedTasks = myTasks.filter((t: any) => t.status === "completed" || t.status === "cancelled");

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-6 pt-24 pb-16 max-w-5xl">
          <Skeleton className="h-10 w-48 mb-8" />
          <Skeleton className="h-64 rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-6 pt-24 pb-16 max-w-5xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground font-display">
              My <span className="text-gradient-primary">Dashboard</span>
            </h1>
            <p className="text-muted-foreground mt-1">Manage your tasks and review offers.</p>
          </div>
          <Button
            className="bg-gradient-hero hover:opacity-90 transition-opacity"
            onClick={() => navigate("/post-task")}
          >
            <Plus className="h-4 w-4 mr-1" /> Post a Task
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {[
            { label: "Total Tasks", value: myTasks.length, icon: Inbox },
            { label: "In Progress", value: activeTasks.length, icon: Clock },
            { label: "Completed", value: closedTasks.length, icon: CheckCircle2 },
            { label: "Offers Received", value: receivedOffers.length, icon: Inbox },
            { label: "My Rating", value: (user as any)?.averageRating ? `${(user as any).averageRating}⭐` : "No ratings yet", icon: ThumbsUp },
            { label: "Tasks Helped", value: (user as any)?.completedTasks || 0, icon: CheckCircle2 },
          ].map((stat) => (
            <Card key={stat.label} className="border-border/60">
              <CardContent className="p-4 flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-accent flex items-center justify-center shrink-0">
                  <stat.icon className="h-5 w-5 text-accent-foreground" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tabs */}
        <Tabs defaultValue="tasks" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 max-w-xs">
            <TabsTrigger value="tasks">My Tasks</TabsTrigger>
            <TabsTrigger value="offers">
               <TabsTrigger value="my-offers">My Offers</TabsTrigger>
              Offers Received
              {receivedOffers.length > 0 && (
                <Badge variant="secondary" className="ml-1.5 text-xs px-1.5 py-0">
                  {receivedOffers.length}
                </Badge>
              )}
              <TabsContent value="my-offers" className="space-y-4">
  {myOffersLoading ? (
    <div className="space-y-4">
      {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-24 rounded-xl" />)}
    </div>
  ) : myOffers.length > 0 ? (
    <div className="space-y-3">
      {myOffers.map((offer: any) => (
        <Card key={offer._id} className="border-border/60 hover:shadow-md transition-shadow">
          <CardContent className="p-5">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground mb-1">
                  {offer.taskId?.title || "Unknown Task"}
                </p>
                <p className="text-xs text-muted-foreground mb-2">
                  Rs. {offer.amount} • {offer.message || "No message"}
                </p>
                {offer.rating && (
                  <p className="text-xs text-yellow-600 font-medium">
                    ⭐ Rating received: {offer.rating}/5
                    {offer.review && ` — "${offer.review}"`}
                  </p>
                )}
              </div>
              <div className="shrink-0">
                <Badge variant={
                  offer.status === "completed" ? "outline" :
                  offer.status === "accepted" ? "default" :
                  offer.status === "rejected" ? "destructive" : "secondary"
                }>
                  {offer.status === "completed" ? "✅ Completed" :
                   offer.status === "accepted" ? "In Progress" :
                   offer.status === "rejected" ? "Rejected" : "Pending"}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  ) : (
    <div className="text-center py-16">
      <Inbox className="h-12 w-12 text-muted-foreground/40 mx-auto mb-3" />
      <p className="text-muted-foreground">You haven't made any offers yet.</p>
    </div>
  )}
</TabsContent>
            </TabsTrigger>
          </TabsList>

          {/* My Tasks Tab */}
          <TabsContent value="tasks" className="space-y-4">
            {tasksLoading ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-28 rounded-xl" />)}
              </div>
            ) : myTasks.length > 0 ? (
              <div className="space-y-3">
                                {myTasks.map((task: any) => {
                  const config = statusConfig[task.status] || statusConfig.open;
                  const StatusIcon = config.icon;

                  return (
                    <Card key={task._id || task.id} className="border-border/60 hover:shadow-md transition-shadow">
                      <CardContent className="p-5">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1.5">
                              <h3 className="font-semibold text-foreground truncate">{task.title}</h3>
                              <Badge variant={config.variant} className="shrink-0 text-xs">
                                <StatusIcon className="h-3 w-3 mr-1" />
                                {config.label}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{task.description}</p>
                            <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1">Rs. {task.budget}</span>
                              {task.location && (
                                <span className="flex items-center gap-1">
                                  <MapPin className="h-3.5 w-3.5" /> {task.location}
                                </span>
                              )}
                              <span className="flex items-center gap-1">
                                <Clock className="h-3.5 w-3.5" /> {format(new Date(task.createdAt || task.created_at), "MMM d, yyyy")}
                              </span>
                            </div>
                          </div>

                          {/* Buttons Section */}
                          <div className="flex flex-col items-end gap-2 shrink-0">
                            {/* Debugging Buttons - Hamesha dikhega */}
                            <div className="flex flex-col sm:flex-row gap-2">
                              <Button
                                size="sm"
                                className="bg-green-600 hover:bg-green-700 text-white"
                                disabled={updatingId === (task._id || task.id)}
                                onClick={() => handleMarkComplete(task._id || task.id)}
                              >
                                <CheckCircle2 className="h-4 w-4 mr-1" />
                                Mark Complete
                              </Button>

                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => openRatingDialog(task)}
                              >
                                <ThumbsUp className="h-4 w-4 mr-1" />
                                Rate Helper
                              </Button>
                            </div>

                            {/* Delete Button */}
                            <Button
                              size="sm"
                              variant="ghost"
                              className="text-destructive hover:text-destructive hover:bg-destructive/10"
                              disabled={updatingId === (task._id || task.id)}
                              onClick={() => handleDeleteTask(task._id || task.id)}
                            >
                              <Trash2 className="h-3.5 w-3.5 mr-1" /> Delete
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-16">
                <Inbox className="h-12 w-12 text-muted-foreground/40 mx-auto mb-3" />
                <p className="text-muted-foreground mb-4">You haven't posted any tasks yet.</p>
                <Button onClick={() => navigate("/post-task")} className="bg-gradient-hero hover:opacity-90">
                  <Plus className="h-4 w-4 mr-1" /> Post Your First Task
                </Button>
              </div>
            )}
          </TabsContent>

          {/* Offers Tab (unchanged) */}
          <TabsContent value="offers" className="space-y-4">
            {/* ... your existing offers tab code ... */}
            {offersLoading ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-24 rounded-xl" />)}
              </div>
            ) : receivedOffers.length > 0 ? (
              <div className="space-y-3">
                {receivedOffers.map((offer: any) => (
                  <Card key={offer._id} className="border-border/60 hover:shadow-md transition-shadow">
                    <CardContent className="p-5">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-muted-foreground mb-1">
                            Offer on: <span className="font-medium text-foreground">{offer.taskId?.title || "Unknown Task"}</span>
                          </p>
                          <div className="flex items-center gap-2 mb-1.5">
                            <div className="h-6 w-6 rounded-full bg-accent flex items-center justify-center">
                              <User className="h-3.5 w-3.5 text-accent-foreground" />
                            </div>
                            <span className="text-sm font-medium text-foreground">
                              {offer.helperId?.name || "Anonymous Helper"}
                            </span>
                          </div>
                          {offer.message && (
                            <p className="text-sm text-muted-foreground line-clamp-2 mb-2">"{offer.message}"</p>
                          )}
                        </div>
                        <div className="flex flex-col items-end gap-2 shrink-0">
                          <div className="flex items-center gap-2">
                            <span className="text-lg font-bold text-foreground">Rs. {offer.amount}</span>
                            <Badge variant={offer.status === "accepted" ? "default" : offer.status === "rejected" ? "destructive" : "secondary"}>
                              {offer.status || "Pending"}
                            </Badge>
                          </div>
                          {offer.status === "pending" && (
                            <div className="flex gap-2 mt-2">
                              <Button
                                size="sm"
                                className="bg-green-600 hover:bg-green-700 text-white"
                                onClick={() => handleOfferAction(offer._id, "accepted")}
                              >
                                <ThumbsUp className="h-3.5 w-3.5 mr-1" /> Accept
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="border-red-600 text-red-600 hover:bg-red-50"
                                onClick={() => handleOfferAction(offer._id, "rejected")}
                              >
                                <ThumbsDown className="h-3.5 w-3.5 mr-1" /> Reject
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <Inbox className="h-12 w-12 text-muted-foreground/40 mx-auto mb-3" />
                <p className="text-muted-foreground">No offers received yet.</p>
                <p className="text-sm text-muted-foreground mt-2">
                  When someone makes an offer on your task, it will appear here.
                </p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>

      {ratingTask && (
        <RatingDialog
          open={!!ratingTask}
          onOpenChange={(open) => !open && setRatingTask(null)}
          taskId={ratingTask.id}
          taskTitle={ratingTask.title}
          offerId={ratingTask.offerId}
          helperName={ratingTask.helperName}
        />
      )}
      <Footer />
    </div>
  );
};

export default Dashboard;