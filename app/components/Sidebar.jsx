"use client";

import { useAuth } from "@/app/context/AuthContext";
import toast from "react-hot-toast";

export default function Sidebar() {
  const { logOut } = useAuth();
const handleLogout = ()=>{
  logOut()
  toast.success("logged out successfully!")
}
  return (
    <aside className="w-64 bg-gray-800 text-white p-4">
      <h2 className="text-lg font-bold mb-4">Dashboard</h2>
      <button
        onClick={handleLogout}
        className="bg-red-500 px-3 py-1 rounded mt-4"
      >
        Logout
      </button>
    </aside>
  );
}
