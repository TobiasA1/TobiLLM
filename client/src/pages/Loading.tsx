import ConcentricLoader from "@/components/mvpblocks/concentric-loader";
import { useAppContext } from "@/context/AllContext";
import { useEffect } from "react";

const Loading = () => {
  const {navigate} = useAppContext()
  useEffect(() => {
  const timeOut = setTimeout(() => {
    navigate("login")
  },10000)
  return () => clearTimeout(timeOut)
  }, [navigate])
  
  return <div className="w-full h-full border"><ConcentricLoader/></div>;
};

export default Loading;
