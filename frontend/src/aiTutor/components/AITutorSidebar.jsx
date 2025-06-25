import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const AITutorSidebar = () => {
  const location = useLocation();
  const userRole = localStorage.getItem("aiTutorRole");
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  const isActive = (path) => {
    return location.pathname.includes(path) ? "bg-blue-100 text-blue-700" : "";
  };

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile) {
        setIsCollapsed(true);
      } else {
        setIsCollapsed(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <>
      {/* Mobile toggle button - only visible on small screens */}
      {isMobile && (
        <button
          onClick={toggleSidebar}
          className={`fixed z-50 p-2 rounded-full bg-white shadow-md text-gray-500 hover:text-gray-700 focus:outline-none transition-all duration-300
            ${isCollapsed ? 
              "right-4 top-4" : 
              "right-64 top-4 md:right-4"}`}
        >
          {isCollapsed ? <FiChevronLeft size={24} /> : <FiChevronRight size={24} />}
        </button>
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full bg-white border-l border-gray-200 transition-all duration-300 ease-in-out z-40
          ${isMobile ? 
            (isCollapsed ? "translate-x-full" : "translate-x-0") : 
            "translate-x-0"}
          ${isMobile ? "w-64" : "w-64"}`}
      >
        <div className="p-4 border-b border-gray-200 flex justify-between items-center">
          <Link to="/" className="text-3xl font-bold text-blue-700">
            AstraLearn
          </Link>
          {!isMobile && (
            <button
              onClick={toggleSidebar}
              className="text-gray-500 hover:text-gray-700 focus:outline-none"
            >
              <FiChevronLeft size={24} />
            </button>
          )}
        </div>

        <div className="p-4">
          <nav>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/aitutor/current-course"
                  className={`block p-2 rounded-md hover:bg-blue-50 ${isActive(
                    "/current-course"
                  )}`}
                >
                  Current Course
                </Link>
              </li>
              <li>
                <Link
                  to="/aitutor/course-library"
                  className={`block p-2 rounded-md hover:bg-blue-50 ${isActive(
                    "/course-library"
                  )}`}
                >
                  Courses
                </Link>
              </li>

              {(userRole === "educator" || userRole === "both") && (
                <li>
                  <Link
                    to="/aitutor/create-course"
                    className={`block p-2 rounded-md hover:bg-blue-50 ${isActive(
                      "/create-course"
                    )}`}
                  >
                    Create Course
                  </Link>
                </li>
              )}
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
};

export default AITutorSidebar;