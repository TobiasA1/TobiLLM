import SideNav from "@/components/SideNav";
import { useAppContext } from "@/context/AllContext";
import { Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Chatbox from "./DashBoard/Chatbox";
import Loading from "./Loading";

const DashBoard = () => {
  const [view, setView] = useState(true);
  const { loading, user, navigate } = useAppContext();

  useEffect(() => {
    if (!loading && !user) {
      const timer = setTimeout(() => {
        navigate("/login");
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [loading, user, navigate]);

  if (loading) {
    return (
      <div className="w-screen h-screen flex items-center justify-center border overflow-hidden">
        <Loading />
      </div>
    );
  }

  return (
    <div className="flex h-screen relative overflow-hidden w-screen">
      {!view && (
        <button
          onClick={() => setView(true)}
          className="absolute top-3 left-3 cursor-pointer lg:hidden"
        >
          <Menu size={40} />
        </button>
      )}
      <SideNav view={view} setView={setView} />
      {/* <Chatbox /> */}
      <Outlet />
    </div>
  );
};

export default DashBoard;
