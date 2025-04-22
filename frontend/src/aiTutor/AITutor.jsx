import { Navigate, Outlet } from "react-router-dom";
import AITutorSidebar from "./components/AITutorSidebar";

const AITutor = () => {
  // This could be fetched from context or local storage
  const userRole = localStorage.getItem("aiTutorRole");
  
  // If role is not set, redirect to role selection page
  if (!userRole) {
    return <Navigate to="/aitutor/role-selection" />;
  }

  return (
    <div className="flex h-screen">
      <AITutorSidebar />
      <div className="flex-1 overflow-auto">
        <Outlet />
      </div>
    </div>
  );
};

export default AITutor; 