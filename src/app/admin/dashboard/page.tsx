"use client"

import { account } from '@/lib/Appwrite.config';
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

const Dashboard = () => {
    const router = useRouter();
    const handleLogout = async () => {
    try {
      await account.deleteSession("current");
      router.push("/login")
      Cookies.remove("session");
      Cookies.remove("role");
    } catch (error) {
      console.error("Logout failed:", error);
      alert("Error while logging out!");
    }
  };
  return (
    <div>
      Dashboard
      <button
              onClick={handleLogout}
              className="flex justify-center w-full px-4 py-3 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out disabled:opacity-50"
            >
              logout
            </button>
    </div>
  );
}

export default Dashboard;
