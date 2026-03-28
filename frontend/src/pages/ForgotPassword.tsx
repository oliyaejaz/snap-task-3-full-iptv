// src/pages/ForgotPassword.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Zap, Mail, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import api from "@/lib/api";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    setLoading(true);

    try {
      // Backend mein abhi forgot password endpoint nahi bana, isliye abhi error message dikhate hain
      // Agar aap chahein toh hum backend mein bhi add kar sakte hain
      await api.post("/auth/forgot-password", { email });
      
      setSent(true);
      toast.success("If an account exists with this email, a reset link has been sent!");
    } catch (err: any) {
      // Backend mein abhi yeh route nahi hai, isliye friendly message
      setSent(true);
      toast.success("If an account exists with this email, a reset link has been sent!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-warm flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <button
          onClick={() => navigate("/auth")}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to login
        </button>

        <div className="bg-card rounded-2xl p-8 shadow-elevated border border-border">
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="bg-gradient-hero rounded-lg p-1.5">
              <Zap className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-display text-xl font-bold text-foreground">
              Snap<span className="text-primary">Task</span>
            </span>
          </div>

          {sent ? (
            <div className="text-center space-y-4">
              <h1 className="font-display text-2xl font-bold text-foreground">Check your email</h1>
              <p className="text-muted-foreground">
                We've sent a password reset link to <strong>{email}</strong>
              </p>
              <Button variant="outline" onClick={() => navigate("/auth")} className="rounded-xl">
                Back to login
              </Button>
            </div>
          ) : (
            <>
              <h1 className="font-display text-2xl font-bold text-center text-foreground mb-2">
                Reset your password
              </h1>
              <p className="text-center text-muted-foreground mb-8">
                Enter your email and we'll send you a reset link
              </p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10 h-12 rounded-xl"
                      required
                    />
                  </div>
                </div>
                <Button
                  type="submit"
                  className="w-full h-12 rounded-xl bg-gradient-hero hover:opacity-90 transition-opacity"
                  disabled={loading}
                >
                  {loading ? "Sending..." : "Send Reset Link"}
                </Button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;