import { Link, useLocation } from "react-router-dom";

const AITutorSidebar = () => {
  const location = useLocation();
  const userRole = localStorage.getItem("aiTutorRole");
  
  const isActive = (path) => {
    return location.pathname.includes(path) ? "bg-blue-100 text-blue-700" : "";
  };

  return (
    <div className="w-64 border-r border-gray-200 bg-white">
      <div className="p-4 border-b border-gray-200">
        <Link to="/" className="text-3xl font-bold text-blue-700">AstraLearn</Link>
      </div>
      
      <div className="p-4">
        <nav>
          <ul className="space-y-2">
            <li>
              <Link 
                to="/aitutor/current-course" 
                className={`block p-2 rounded-md hover:bg-blue-50 ${isActive("/current-course")}`}
              >
                Current Course
              </Link>
            </li>
            <li>
              <Link
                to="/aitutor/course-library"
                className={`block p-2 rounded-md hover:bg-blue-50 ${isActive("/course-library")}`}
              >
                Courses
              </Link>
            </li>
            
            {/* Show Create Course link for educators and both roles */}
            {(userRole === "educator" || userRole === "both") && (
              <li>
                <Link 
                  to="/aitutor/create-course" 
                  className={`block p-2 rounded-md hover:bg-blue-50 ${isActive("/create-course")}`}
                >
                  Create Course
                </Link>
              </li>
            )}
            
            {/* Additional links can be added here */}
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default AITutorSidebar; 