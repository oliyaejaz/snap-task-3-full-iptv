// src/components/Navbar.tsx
import { Zap, Menu, X, LogOut, User, MessageSquare, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = () => {
    signOut();
    setIsOpen(false);
  };

  // Safe Admin Check (TypeScript ke liye)
  const isAdmin = !!user && 
    // @ts-ignore
    (user.role === "admin" || 
     // @ts-ignore
     user.isAdmin === true || 
     // @ts-ignore
     user.accountType === "admin");

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => navigate("/")}
        >
          <div className="bg-gradient-hero rounded-lg p-1.5">
            <Zap className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-display text-xl font-bold text-foreground">
            Snap<span className="text-primary">Task</span>
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            How It Works
          </a>
          <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Features
          </a>
          <span
            onClick={() => navigate("/browse")}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          >
            Browse Tasks
          </span>
        </div>

        {/* Desktop User Menu */}
        <div className="hidden md:flex items-center gap-3">
          {loading ? (
            <div className="h-9 w-9 rounded-full bg-muted animate-pulse" />
          ) : user ? (
            <>
              <Button
                size="sm"
                className="bg-gradient-hero hover:opacity-90 transition-opacity"
                onClick={() => navigate("/post-task")}
              >
                Post a Task
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="gap-2">
                    <div className="h-7 w-7 rounded-full bg-gradient-hero flex items-center justify-center text-primary-foreground text-xs font-bold">
                      {user.name?.charAt(0).toUpperCase() || user.email?.charAt(0).toUpperCase()}
                    </div>
                    <span className="max-w-[140px] truncate text-sm">
                      {user.name || user.email?.split("@")[0]}
                    </span>
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem onClick={() => navigate("/dashboard")} className="cursor-pointer">
                    <User className="h-4 w-4 mr-2" />
                    Dashboard
                  </DropdownMenuItem>

                  {/* ADMIN PANEL LINK */}
                  {isAdmin && (
                    <DropdownMenuItem 
                      onClick={() => navigate("/admin")} 
                      className="cursor-pointer text-orange-600 hover:text-orange-700 font-medium"
                    >
                      <ShieldCheck className="h-4 w-4 mr-2" />
                      Admin Panel
                    </DropdownMenuItem>
                  )}

                  <DropdownMenuItem onClick={() => navigate("/messages")} className="cursor-pointer">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Messages
                  </DropdownMenuItem>

                  <DropdownMenuItem className="text-xs text-muted-foreground">
                    {user.email}
                  </DropdownMenuItem>

                  <DropdownMenuItem 
                    onClick={handleSignOut} 
                    className="text-destructive cursor-pointer focus:text-destructive"
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" onClick={() => navigate("/auth")}>
                Log In
              </Button>
              <Button size="sm" className="bg-gradient-hero hover:opacity-90 transition-opacity" onClick={() => navigate("/auth")}>
                Sign Up Free
              </Button>
            </>
          )}
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-background border-b border-border px-6 py-4 space-y-4">
            <a href="#how-it-works" className="block text-sm text-muted-foreground">How It Works</a>
            <a href="#features" className="block text-sm text-muted-foreground">Features</a>
            <span onClick={() => { navigate("/browse"); setIsOpen(false); }} className="block text-sm text-muted-foreground cursor-pointer">
              Browse Tasks
            </span>

            {user && (
              <>
                <span onClick={() => { navigate("/post-task"); setIsOpen(false); }} className="block text-sm text-muted-foreground cursor-pointer">
                  Post a Task
                </span>
                <span onClick={() => { navigate("/dashboard"); setIsOpen(false); }} className="block text-sm text-muted-foreground cursor-pointer">
                  Dashboard
                </span>

                {isAdmin && (
                  <span 
                    onClick={() => { navigate("/admin"); setIsOpen(false); }} 
                    className="block text-sm text-orange-600 font-medium cursor-pointer"
                  >
                    Admin Panel
                  </span>
                )}

                <span onClick={() => { navigate("/messages"); setIsOpen(false); }} className="block text-sm text-muted-foreground cursor-pointer">
                  Messages
                </span>
              </>
            )}

            <div className="pt-4 border-t border-border flex flex-col gap-2">
              {user ? (
                <Button variant="destructive" onClick={handleSignOut} className="w-full">
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </Button>
              ) : (
                <>
                  <Button variant="outline" onClick={() => { navigate("/auth"); setIsOpen(false); }} className="w-full">
                    Log In
                  </Button>
                  <Button className="bg-gradient-hero w-full" onClick={() => { navigate("/auth"); setIsOpen(false); }}>
                    Sign Up Free
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;