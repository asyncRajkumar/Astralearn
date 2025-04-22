import { useState } from "react";
import { Link, useParams } from "react-router-dom";

// Sample lesson data for module 1
const MODULE_LESSONS = {
  1: [
    {
      id: 1,
      title: "Introduction to Python and Environment Setup",
      sections: [
        {
          id: 1,
          title: "Introduction",
          content: `In this lesson we will embark on an exciting journey into the world of Python programming. Python is a versatile and powerful programming language that has gained immense popularity due to its simplicity and readability. It is widely used in various fields including web development, data analysis, artificial intelligence and scientific computing. By the end of this lesson you will have a solid understanding of what Python is, why it is favored by many developers and how to set up your environment to start coding.`,
        },
        {
          id: 2,
          title: "Installing Python",
          content: "Step-by-step instructions for installing Python on different operating systems...",
        },
        {
          id: 3,
          title: "Setting Up a Development Environment",
          content: "Instructions for setting up code editors and IDEs for Python development...",
        },
        {
          id: 4,
          title: "Conclusion",
          content: "Summary of what was covered in this lesson...",
        },
      ],
    },
    {
      id: 2,
      title: "Understanding Python Syntax and Code Structure",
    },
    {
      id: 3,
      title: "Exploring Variables, Data Types, and Operators",
    },
    {
      id: 4,
      title: "Writing and Running Your First Python Script",
    },
    {
      id: 5,
      title: "Basic Programming Concepts and Best Practices",
    },
  ],
};

const TABS = ["Content", "Simplify", "Quiz", "Example"];

const ModuleDetailPage = () => {
  const { courseId, moduleId, lessonId = 1 } = useParams();
  const [activeTab, setActiveTab] = useState("Content");
  const [activeSection, setActiveSection] = useState(1);
  
  // Get the module data (in a real app, this would be fetched from an API)
  const moduleLessons = MODULE_LESSONS[moduleId] || [];
  const currentLesson = moduleLessons.find(lesson => lesson.id === parseInt(lessonId)) || moduleLessons[0];
  
  // Get module title based on moduleId
  const moduleTitle = {
    1: "Python Fundamentals",
    2: "Control Structures and Data Handling",
    3: "Functions and Modular Programming",
    4: "Object-Oriented Programming",
    5: "Leveraging Libraries and Real-World Applications",
  }[moduleId];

  return (
    <div className="w-full bg-white">
      <div className="border-b border-gray-200 p-4">
        <div className="text-sm text-gray-500 mb-1">Module {moduleId}: {moduleTitle}</div>
        <h1 className="text-xl font-bold">{currentLesson.id}.{currentLesson.id} {currentLesson.title}</h1>
      </div>
      
      <div className="border-b border-gray-200">
        <div className="flex">
          {TABS.map(tab => (
            <button
              key={tab}
              className={`px-6 py-3 text-sm font-medium ${
                activeTab === tab
                  ? "border-b-2 border-blue-600 text-blue-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
      
      <div className="flex">
        {/* Lesson content */}
        <div className="flex-1 p-6">
          {activeTab === "Content" && currentLesson.sections && (
            <div>
              {currentLesson.sections.map((section) => (
                <div key={section.id} className="mb-8">
                  <div 
                    className="flex items-center justify-between cursor-pointer" 
                    onClick={() => setActiveSection(activeSection === section.id ? null : section.id)}
                  >
                    <h3 className="text-lg font-bold mb-2">{currentLesson.id}.{currentLesson.id}.{section.id} {section.title}</h3>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className={`h-5 w-5 transition-transform ${activeSection === section.id ? "transform rotate-180" : ""}`}
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  
                  {activeSection === section.id && (
                    <div className="mt-2 text-gray-700">{section.content}</div>
                  )}
                </div>
              ))}
            </div>
          )}
          
          {activeTab === "Simplify" && (
            <div className="text-gray-700">
              <p>This is a simplified explanation of the lesson content...</p>
            </div>
          )}
          
          {activeTab === "Quiz" && (
            <div className="text-gray-700">
              <p>Quiz questions will appear here...</p>
            </div>
          )}
          
          {activeTab === "Example" && (
            <div className="text-gray-700">
              <p>Example code and demonstrations will appear here...</p>
            </div>
          )}
          
          <div className="flex justify-between mt-8">
            <Link 
              to={parseInt(lessonId) > 1 ? `/aitutor/course/${courseId}/module/${moduleId}/lesson/${parseInt(lessonId) - 1}` : '#'}
              className={`px-4 py-2 rounded-md ${parseInt(lessonId) > 1 ? 'bg-gray-200 hover:bg-gray-300' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
            >
              Previous Lesson
            </Link>
            
            <button 
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
              Mark as Complete
            </button>
            
            <Link 
              to={parseInt(lessonId) < moduleLessons.length ? `/aitutor/course/${courseId}/module/${moduleId}/lesson/${parseInt(lessonId) + 1}` : '#'}
              className={`px-4 py-2 rounded-md ${parseInt(lessonId) < moduleLessons.length ? 'bg-gray-200 hover:bg-gray-300' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
            >
              Next Lesson
            </Link>
          </div>
        </div>
        
        {/* Module sidebar */}
        <div className="w-80 border-l border-gray-200 p-4 bg-gray-50">
          <div className="mb-4">
            <div className="flex items-center">
              <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center mr-2">
                {moduleId}
              </div>
              <h2 className="text-lg font-medium">Programming with Python</h2>
            </div>
            <div className="ml-10 text-sm text-gray-600">{moduleTitle}</div>
          </div>
          
          <div className="space-y-1">
            {moduleLessons.map((lesson) => (
              <Link
                key={lesson.id}
                to={`/aitutor/course/${courseId}/module/${moduleId}/lesson/${lesson.id}`}
                className={`block p-2 rounded ${parseInt(lessonId) === lesson.id ? 'bg-blue-50 border-l-4 border-blue-600' : 'hover:bg-gray-100'}`}
              >
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-6">
                    {parseInt(lessonId) > lesson.id ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      <span className="text-sm">{lesson.id}</span>
                    )}
                  </div>
                  <div className="ml-2 text-sm">{lesson.title}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModuleDetailPage; 