// src/components/RatingDialog.tsx
import { useState } from "react";
import { Star } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";

interface RatingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  taskId: string;
  taskTitle: string;
  offerId: string;
  helperName?: string;
}

const RatingDialog = ({
  open,
  onOpenChange,
  taskId,
  taskTitle,
  offerId,
  helperName,
}: RatingDialogProps) => {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [review, setReview] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const handleSubmit = async () => {
    if (rating === 0) {
      toast({ 
        title: "Please select a rating", 
        variant: "destructive" 
      });
      return;
    }

    if (!offerId) {
      toast({ 
        title: "Error", 
        description: "Offer ID is missing.", 
        variant: "destructive" 
      });
      return;
    }

    setSubmitting(true);

       try {
      console.log("🔍 Sending request with offerId:", offerId);

      // ✅ Final Correct Path
      const res = await api.post(`/offers/${offerId}/complete`, {
        rating,
        review: review.trim() || undefined,
      });

      console.log("✅ Success Response:", res.data);

      toast({
        title: "✅ Rating Submitted Successfully!",
        description: "Thank you for your feedback.",
      });

      // ... rest same

      queryClient.invalidateQueries({ queryKey: ["my-tasks"] });
      queryClient.invalidateQueries({ queryKey: ["received-offers"] });

      onOpenChange(false);

      setRating(0);
      setHoveredRating(0);
      setReview("");
    } catch (err: any) {
      console.error("❌ Rating Error:", err);
      toast({
        title: "Error",
        description: err.response?.data?.message || "Failed to submit rating",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const displayRating = hoveredRating || rating;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Rate this Helper</DialogTitle>
          <DialogDescription>
            How was your experience with <span className="font-medium">"{taskTitle}"</span>?
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {helperName && <p className="text-sm">Helper: <strong>{helperName}</strong></p>}

          <div className="flex flex-col items-center gap-3">
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                  onClick={() => setRating(star)}
                >
                  <Star
                    className={`h-11 w-11 transition-all ${
                      star <= displayRating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-muted-foreground/30"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <Textarea
            placeholder="Write your review (optional)..."
            value={review}
            onChange={(e) => setReview(e.target.value)}
            rows={4}
          />
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={submitting || rating === 0}
            className="bg-gradient-hero"
          >
            {submitting ? "Submitting..." : "Submit Rating"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default RatingDialog;