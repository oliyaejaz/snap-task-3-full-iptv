// src/contexts/AuthContext.tsx
import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import api from "@/lib/api";

interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';  // ← yeh add karein
  isSuspended: boolean;     // ← yeh bhi
  averageRating: number;    // ← add karo
  totalRatings: number;     // ← add karo
  completedTasks: number;   // ← add karo
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signUp: (name: string, email: string, password: string) => Promise<{ error: string | null }>;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Check if user is already logged in (on page refresh)
  useEffect(() => {
    const checkUser = async () => {
      try {
        const token = localStorage.getItem('token');
        if (token) {
          const res = await api.get('/users/me');
          setUser(res.data);
        }
      } catch (err) {
        localStorage.removeItem('token');
      } finally {
        setLoading(false);
      }
    };

    checkUser();
  }, []);

  const signUp = async (name: string, email: string, password: string) => {
    try {
      const res = await api.post('/auth/register', { name, email, password });
      
      localStorage.setItem('token', res.data.token);
      setUser(res.data.user);
      
      return { error: null };
    } catch (err: any) {
      const message = err.response?.data?.message || "Signup failed";
      return { error: message };
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      const res = await api.post('/auth/login', { email, password });
      
      localStorage.setItem('token', res.data.token);
      setUser(res.data.user);
      
      return { error: null };
    } catch (err: any) {
      const message = err.response?.data?.message || "Invalid credentials";
      return { error: message };
    }
  };

  const signOut = () => {
    localStorage.removeItem('token');
    setUser(null);
    window.location.href = '/auth';   // Login page pe redirect
  };

  return (
    <AuthContext.Provider value={{ user, loading, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};