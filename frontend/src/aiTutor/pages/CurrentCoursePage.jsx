import { Link } from "react-router-dom";

// For this example, we'll assume the user has started the Python course
const CURRENT_COURSE = {
  id: 1,
  title: "Programming with Python",
  category: "Generic",
  progress: 15, // percentage complete
  lastModule: 1,
  lastLesson: 1,
};

const CurrentCoursePage = () => {
  if (!CURRENT_COURSE) {
    return (
      <div className="w-full max-w-4xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-6">Current Course</h1>
        <div className="bg-gray-50 p-8 rounded-lg text-center">
          <h2 className="text-xl font-medium mb-4">You don't have any active courses yet</h2>
          <p className="text-gray-600 mb-6">Start a new course to begin your learning journey</p>
          <Link
            to="/aitutor/course-library"
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700"
          >
            Browse Courses
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Current Course</h1>
      
      <div className="bg-blue-50 p-6 rounded-lg mb-8">
        <div className="flex items-start justify-between">
          <div>
            <div className="mb-1 inline-block px-2 py-1 bg-gray-200 text-xs rounded-full">{CURRENT_COURSE.category}</div>
            <h2 className="text-xl font-bold mb-2">{CURRENT_COURSE.title}</h2>
            
            <div className="mb-4">
              <div className="flex items-center mb-1">
                <div className="text-sm text-gray-600">Progress: {CURRENT_COURSE.progress}%</div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div
                  className="bg-blue-600 h-2.5 rounded-full"
                  style={{ width: `${CURRENT_COURSE.progress}%` }}
                ></div>
              </div>
            </div>
            
            <Link
              to={`/aitutor/course/${CURRENT_COURSE.id}/module/${CURRENT_COURSE.lastModule}/lesson/${CURRENT_COURSE.lastLesson}`}
              className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 inline-block"
            >
              Continue Learning
            </Link>
          </div>
          
          <div className="text-right">
            <div className="text-sm text-gray-500 mb-1">Last Studied: Today</div>
            <div className="text-sm text-gray-500">15 minutes ago</div>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-medium mb-4">Recent Activity</h3>
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mr-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                </svg>
              </div>
              <div>
                <div className="font-medium">Completed Lesson: Introduction to Python</div>
                <div className="text-sm text-gray-500">2 days ago</div>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600 mr-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <div className="font-medium">Completed Quiz: Python Basics</div>
                <div className="text-sm text-gray-500">3 days ago</div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-medium mb-4">Course Overview</h3>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between items-center mb-1">
                <div className="font-medium">Module 1: Python Fundamentals</div>
                <div className="text-sm text-green-600">20% Complete</div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-1.5">
                <div className="bg-green-600 h-1.5 rounded-full" style={{ width: "20%" }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-1">
                <div className="font-medium">Module 2: Control Structures</div>
                <div className="text-sm text-gray-400">Not Started</div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-1.5">
                <div className="bg-gray-200 h-1.5 rounded-full" style={{ width: "0%" }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-1">
                <div className="font-medium">Module 3: Functions</div>
                <div className="text-sm text-gray-400">Not Started</div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-1.5">
                <div className="bg-gray-200 h-1.5 rounded-full" style={{ width: "0%" }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-1">
                <div className="font-medium">Module 4: Object-Oriented Programming</div>
                <div className="text-sm text-gray-400">Not Started</div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-1.5">
                <div className="bg-gray-200 h-1.5 rounded-full" style={{ width: "0%" }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-1">
                <div className="font-medium">Module 5: Libraries and Applications</div>
                <div className="text-sm text-gray-400">Not Started</div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-1.5">
                <div className="bg-gray-200 h-1.5 rounded-full" style={{ width: "0%" }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrentCoursePage; 