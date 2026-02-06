import type { JSX } from "react";
import { Toaster } from "react-hot-toast";
import { Navigate, Route, Routes } from "react-router-dom";
import { useAppContext } from "./context/AllContext";
import DashBoard from "./pages/DashBoard";
import Chatbox from "./pages/DashBoard/Chatbox";
import Community from "./pages/DashBoard/Community";
import Form from "./pages/Form";
import HomePage from "./pages/HomePage";
import Loading from "./pages/Loading";
import NotFound404 from "./pages/NotFound404";

interface ProtectedRouteProps {
  children: JSX.Element;
}

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { user, loading } = useAppContext();
  if (loading) return <Loading />;

  if (!user) return <Navigate to="/login" />;
  return children;
};
function App() {
  return (
    <>
      <Toaster />
      <div className="h-screen w-screen">
        <Routes>
          <Route index element={<HomePage />}>
          </Route>
          <Route path="/login" element={<Form />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashBoard />
              </ProtectedRoute>
            }
          >
            <Route index element={<Chatbox />} />{" "}
            {/* default dashboard content */}
            <Route path="community" element={<Community />} />
          </Route>
          <Route path="*" element={<NotFound404 />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
