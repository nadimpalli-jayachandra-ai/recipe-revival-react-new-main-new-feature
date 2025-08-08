import { useAuth } from "@/contexts/AuthContext";

export function AuthDebugger() {
  const { user, isAuthenticated, isLoading } = useAuth();

  return (
    <div className="fixed bottom-4 right-4 bg-black text-white p-4 rounded-lg text-xs max-w-sm z-50">
      <h3 className="font-bold mb-2">Auth Debug Info</h3>
      <div className="space-y-1">
        <div>Loading: {isLoading ? "Yes" : "No"}</div>
        <div>Authenticated: {isAuthenticated ? "Yes" : "No"}</div>
        <div>User: {user ? `${user.name} (${user.role})` : "None"}</div>
        <div>localStorage: {localStorage.getItem('kitchen_auth') ? "Has data" : "Empty"}</div>
      </div>
    </div>
  );
}

