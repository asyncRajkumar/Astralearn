import { useState } from "react";
import { useNavigate } from "react-router-dom";

const SUGGESTED_TOPICS = [
  { id: 1, name: "Productivity Mastery" },
  { id: 2, name: "Creative Writing" },
  { id: 3, name: "Public Speaking" },
  { id: 4, name: "Financial Literacy" },
  { id: 5, name: "Startup Fundamentals" },
  { id: 6, name: "Growth Hacking" },
  { id: 7, name: "Sustainable Living" },
];

const CreateCoursePage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState(null);

  const handleTopicClick = (topic) => {
    setSelectedTopic(topic);
    setSearchQuery(topic.name);
  };

  const handleCreateCourse = () => {
    // In a real app, this would send a request to create the course
    // For now, we'll just navigate to the course library
    navigate("/aitutor/course-library");
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Create New Course</h1>
      
      <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
        <div className="relative mb-6">
          <input
            type="text"
            className="w-full p-3 pl-4 pr-12 border border-gray-300 rounded-lg"
            placeholder="Search any topic to create a custom course..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white px-4 py-1 rounded-md"
            onClick={handleCreateCourse}
          >
            Create Course
          </button>
        </div>
        
        <div className="mb-6">
          <h2 className="text-lg font-medium mb-3">Suggested Topics:</h2>
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_TOPICS.map((topic) => (
              <button
                key={topic.id}
                className={`px-3 py-1 rounded-full text-sm ${
                  selectedTopic?.id === topic.id
                    ? "bg-blue-600 text-white"
                    : "bg-blue-100 text-blue-800 hover:bg-blue-200"
                }`}
                onClick={() => handleTopicClick(topic)}
              >
                {topic.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateCoursePage; 