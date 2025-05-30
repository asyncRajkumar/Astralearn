import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { axiosInstance } from "../../lib/axios";

const CourseDetailPage = () => {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCourse = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await axiosInstance.get(`/course/${courseId}`);
        setCourse(res.data.course || res.data);
        console.log('Fetched course:', res.data.course || res.data);
      } catch (err) {
        setError("Failed to load course");
      }
      setLoading(false);
    };
    fetchCourse();
  }, [courseId]);

  if (loading) {
    return <div className="p-8 text-center text-gray-500">Loading course...</div>;
  }
  if (error || !course) {
    return <div className="p-8 text-center text-red-500">{error || "Course not found."}</div>;
  }

  return (
    <div className="w-full max-w-5xl mx-auto p-6">
      <div className="bg-blue-50 p-6 rounded-lg mb-8">
        <div className="flex justify-between items-start">
          <div>
            <div className="mb-1 inline-block px-2 py-1 bg-gray-200 text-xs rounded-full">{course.category || "General"}</div>
            <h1 className="text-2xl font-bold mb-2">{course.title}</h1>
            <p className="text-gray-700 mb-4">{course.description}</p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-2">
        {(course.course_content || []).map((module, idx) => (
          <div key={idx} className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
            <div className="p-5">
              <h3 className="text-lg font-bold mb-2">{idx + 1}. {module.section_title}</h3>
              <p className="text-gray-600 text-sm mb-4">{module.description || ""}</p>
              <div className="flex items-center text-sm text-gray-500 mb-4">
                <div className="flex items-center mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{module.duration || course.duration || "1h 30m"}</span>
                </div>
                <div className="flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 4v12l-4-2-4 2V4M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>{(module.lessons && module.lessons.length) || 0} Lessons</span>
                </div>
              </div>
              <Link
                to={`/aitutor/course/${courseId}/module/${idx + 1}`}
                className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md"
              >
                Start Module
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseDetailPage; 