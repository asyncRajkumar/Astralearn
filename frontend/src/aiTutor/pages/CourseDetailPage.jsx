import { Link, useParams } from "react-router-dom";

// Sample module data
const MODULES = [
  {
    id: 1,
    title: "Python Fundamentals",
    description: "Establish a solid foundation in Python by exploring its syntax, data types, and basic programming concepts.",
    duration: "1h 30m",
    lessons: 5,
  },
  {
    id: 2,
    title: "Control Structures And Data Handling",
    description: "Gain proficiency in using control structures such as loops and conditionals, and learn to manage data with variables to build, test, and debug applications.",
    duration: "1h 30m",
    lessons: 5,
  },
  {
    id: 3,
    title: "Functions And Modular Programming",
    description: "Learn to write reusable code through functions and modules. This section emphasizes the importance of code organization, error handling, and testing.",
    duration: "1h 30m",
    lessons: 5,
  },
  {
    id: 4,
    title: "Object-Oriented Programming",
    description: "Dive into advanced programming with object-oriented concepts including classes, inheritance, and polymorphism. This module empowers learners to build robust, scalable applications.",
    duration: "1h 30m",
    lessons: 5,
  },
  {
    id: 5,
    title: "Leveraging Libraries And Real-World Applications",
    description: "Explore Python's rich ecosystem of libraries for data analysis, web development, automation, and more. Apply your skills to build practical projects.",
    duration: "1h 30m",
    lessons: 5,
  },
];

const CourseDetailPage = () => {
  const { courseId } = useParams();
  
  // In a real app, you would fetch the course data based on courseId
  const course = {
    id: courseId,
    title: "Programming with Python",
    category: "Generic",
    description: "This course provides a comprehensive introduction to Python programming. Learners will build foundational coding skills, understand key data structures and control mechanisms, and explore advanced topics such as object-oriented programming and the utilization of Python's rich set of libraries. The course is designed to empower learners with both theoretical insights and practical applications.",
  };

  return (
    <div className="w-full max-w-5xl mx-auto p-6">
      <div className="bg-blue-50 p-6 rounded-lg mb-8">
        <div className="flex justify-between items-start">
          <div>
            <div className="mb-1 inline-block px-2 py-1 bg-gray-200 text-xs rounded-full">{course.category}</div>
            <h1 className="text-2xl font-bold mb-2">{course.title}</h1>
            <p className="text-gray-700 mb-4">{course.description}</p>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-2">
        {MODULES.map((module) => (
          <div key={module.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
            <div className="p-5">
              <h3 className="text-lg font-bold mb-2">{module.id}. {module.title}</h3>
              <p className="text-gray-600 text-sm mb-4">{module.description}</p>
              
              <div className="flex items-center text-sm text-gray-500 mb-4">
                <div className="flex items-center mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{module.duration}</span>
                </div>
                <div className="flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 4v12l-4-2-4 2V4M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>{module.lessons} Lessons</span>
                </div>
              </div>
              
              <Link
                to={`/aitutor/course/${courseId}/module/${module.id}`}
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