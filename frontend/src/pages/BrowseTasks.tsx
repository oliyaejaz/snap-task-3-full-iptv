// src/pages/BrowseTasks.tsx
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TaskCard from "@/components/TaskCard";
import OfferDialog from "@/components/OfferDialog";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Search, Filter } from "lucide-react";
import api from "@/lib/api";

const BrowseTasks = () => {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);

  // Sirf aapke desired categories
  const categories = [
    "All",
    "Shopping",
    "Groceries",
    "Fruits and Vegetables",
    "Food Delivery",
    "Documents Delivery",
    "Others"
  ];

  // Fetch Tasks
  const { data: tasks = [], isLoading, error } = useQuery({
    queryKey: ["tasks"],
    queryFn: async () => {
      const res = await api.get("/tasks");
      return res.data;
    },
  });

  // Filter Tasks (Search + Category)
  const filteredTasks = tasks.filter((task: any) => {
    const matchesSearch = 
      task.title?.toLowerCase().includes(search.toLowerCase()) ||
      task.description?.toLowerCase().includes(search.toLowerCase()) ||
      (task.location && task.location.toLowerCase().includes(search.toLowerCase()));

    const matchesCategory = selectedCategory === "All" || task.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 text-lg">Failed to load tasks</p>
          <p className="text-muted-foreground">Please try again later</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-6 pt-24 pb-16">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Browse <span className="text-gradient-primary">Tasks</span>
            </h1>
            <p className="text-muted-foreground">
              Find tasks near you and make offers to help out.
            </p>
          </div>

          {/* Search + Category Filter */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            {/* Search Bar */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search tasks by title, description or location..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-background border border-input rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Task Count */}
          <div className="mb-4 text-sm text-muted-foreground">
            {filteredTasks.length} tasks found
            {selectedCategory !== "All" && <span> in <strong>{selectedCategory}</strong></span>}
          </div>

          {/* Task List */}
          {isLoading ? (
            <div className="grid gap-4">
              {[...Array(6)].map((_, i) => (
                <Skeleton key={i} className="h-40 rounded-xl" />
              ))}
            </div>
          ) : filteredTasks.length > 0 ? (
            <div className="grid gap-4">
              {filteredTasks.map((task: any) => (
                <TaskCard
                  key={task._id || task.id}
                  task={task}
                  onMakeOffer={() => setSelectedTaskId(task._id || task.id)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">
                No tasks found matching your search.
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                Try changing your search term or filter.
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />

      <OfferDialog
        taskId={selectedTaskId}
        open={!!selectedTaskId}
        onOpenChange={(open) => !open && setSelectedTaskId(null)}
      />
    </div>
  );
};

export default BrowseTasks;