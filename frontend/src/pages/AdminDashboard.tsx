// src/pages/AdminDashboard.tsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import Navbar from "@/components/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import api from "@/lib/api";

const AdminDashboard = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [users, setUsers] = useState<any[]>([]);        // ← any use kiya
  const [loadingUsers, setLoadingUsers] = useState(true);

  // Redirect if not admin
  useEffect(() => {
    if (!loading && (!user || (user as any).role !== "admin")) {
      navigate("/");
    }
  }, [user, loading, navigate]);

  // Fetch All Users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get("/admin/users");
        setUsers(res.data);
      } catch (err) {
        console.error("Failed to fetch users:", err);
      } finally {
        setLoadingUsers(false);
      }
    };

    if (user && (user as any).role === "admin") {
      fetchUsers();
    }
  }, [user]);

  const handleSuspend = async (userId: string) => {
    if (!window.confirm("Are you sure you want to suspend this user?")) return;

    try {
      await api.put(`/admin/users/${userId}/suspend`);
      alert("User suspended successfully");
      window.location.reload();
    } catch (err) {
      alert("Failed to suspend user");
    }
  };

  if (loading || loadingUsers) {
    return <div className="min-h-screen flex items-center justify-center">Loading Admin Panel...</div>;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-6 pt-24 pb-16">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">Admin Dashboard</h1>
          <Badge variant="secondary" className="text-lg px-4 py-1">
            Admin Mode
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <Card>
            <CardContent className="p-6 text-center">
              <h3 className="text-4xl font-bold">{users.length}</h3>
              <p className="text-muted-foreground">Total Users</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardContent className="p-6">
            <h2 className="text-2xl font-semibold mb-6">All Users</h2>
            
            <div className="overflow-x-auto">
              <table className="w-full min-w-full">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="text-left py-3 px-4">Name</th>
                    <th className="text-left py-3 px-4">Email</th>
                    <th className="text-left py-3 px-4">Role</th>
                    <th className="text-left py-3 px-4">Status</th>
                    <th className="text-center py-3 px-4">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u: any) => (
                    <tr key={u._id} className="border-b hover:bg-muted/50">
                      <td className="py-4 px-4 font-medium">{u.name}</td>
                      <td className="py-4 px-4">{u.email}</td>
                      <td className="py-4 px-4">
                        <Badge>{u.role || "user"}</Badge>
                      </td>
                      <td className="py-4 px-4">
                        <Badge variant={u.isSuspended ? "destructive" : "default"}>
                          {u.isSuspended ? "Suspended" : "Active"}
                        </Badge>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleSuspend(u._id)}
                          disabled={u.isSuspended}
                        >
                          {u.isSuspended ? "Suspended" : "Suspend"}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default AdminDashboard;