import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { axiosInstance } from "../../lib/axios";

const CourseLibraryPage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCourses = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await axiosInstance.get("/course/all");
        setCourses(res.data.courses || res.data || []);
      } catch (err) {
        setError("Failed to load courses");
      }
      setLoading(false);
    };
    fetchCourses();
  }, []);

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-6 mx-auto max-w-7xl">
      <div className="flex items-center mb-6">
        <div className="text-blue-700 mr-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold">Course Library</h1>
      </div>
      <div className="mb-6">
        <h2 className="text-xl font-medium mb-4">All Courses</h2>
        {loading ? (
          <div className="text-center text-gray-500">Loading courses...</div>
        ) : error ? (
          <div className="text-center text-red-500">{error}</div>
        ) : courses.length === 0 ? (
          <div className="text-center text-gray-500">No courses found.</div>
        ) : (
          <div className="grid gap-4">
            {courses.map((course) => (
              <div 
                key={course._id || course.id} 
                className="bg-gray-50 rounded-lg p-4 flex flex-col sm:flex-row items-start sm:items-center shadow-sm"
              >
                <div className="text-blue-600 mr-4 mb-3 sm:mb-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <div className="flex-grow w-full">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                    <div className="flex-1">
                      <h3 className="text-lg font-medium">{course.title}</h3>
                      <div className="text-sm text-gray-500 flex flex-wrap gap-x-2">
                        <span>{course.description}</span>
                        {course.createdAt && (
                          <>
                            <span className="hidden sm:inline">•</span>
                            <span>Created On: {new Date(course.createdAt).toLocaleDateString()}</span>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="sm:ml-4">
                      <span className="px-2 py-1 bg-gray-200 text-xs rounded-full">{course.category || "General"}</span>
                    </div>
                  </div>
                </div>
                <div className="mt-3 sm:mt-0 sm:ml-4 w-full sm:w-auto">
                  <Link 
                    to={`/aitutor/course/${course._id || course.id}`} 
                    className="block text-center bg-blue-600 text-white px-4 sm:px-6 py-2 rounded-md font-semibold shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 whitespace-nowrap"
                  >
                    Go to Course
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseLibraryPage;