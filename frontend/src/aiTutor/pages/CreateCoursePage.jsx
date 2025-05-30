import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { axiosInstance } from "../../lib/axios";
import toast from "react-hot-toast";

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
  const [loading, setLoading] = useState(false);
  const [generatedCourse, setGeneratedCourse] = useState(null);
  const [error, setError] = useState("");

  const handleTopicClick = (topic) => {
    setSelectedTopic(topic);
    setSearchQuery(topic.name);
  };

  const handleCreateCourse = async () => {
    if (!searchQuery.trim()) {
      toast.error("Please enter a course topic.");
      return;
    }
    setLoading(true);
    setError("");
    setGeneratedCourse(null);
    try {
      const res = await axiosInstance.post("/ai-tutor/generate", { topic: searchQuery });
      setGeneratedCourse(res.data);
      toast.success("Course generated! Review and save.");
    } catch (err) {
      setError("Failed to generate course. Try again.");
      toast.error("Failed to generate course.");
    }
    setLoading(false);
  };

  const handleSaveCourse = async () => {
    if (!generatedCourse) return;
    setLoading(true);
    try {
      // Map AI structure to DB structure (basic example)
      const res = await axiosInstance.post("/course/add", {
        title: generatedCourse.title,
        description: generatedCourse.description,
        category: "General", // Default category
        duration: "1h 30m", // Default duration
        course_content: generatedCourse.modules.map((mod) => ({
          section_title: mod.title,
          lessons: mod.lessons.map((lesson) => ({
            title: lesson.title,
            content: lesson.content,
            type: "text",
            duration_minutes: 10,
            is_free_preview: true,
          })),
        })),
      });
      toast.success("Course saved!");
      navigate("/aitutor/course-library");
    } catch (err) {
      toast.error("Failed to save course.");
    }
    setLoading(false);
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
            disabled={loading}
          />
          <button
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white px-4 py-1 rounded-md"
            onClick={handleCreateCourse}
            disabled={loading}
          >
            {loading ? "Generating..." : "Create Course"}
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
                disabled={loading}
              >
                {topic.name}
              </button>
            ))}
          </div>
        </div>
        {error && <div className="text-red-500 mb-4">{error}</div>}
        {generatedCourse && (
          <div className="bg-white p-4 rounded shadow mb-4">
            <h2 className="text-xl font-bold mb-2">{generatedCourse.title}</h2>
            <p className="mb-2">{generatedCourse.description}</p>
            <h3 className="font-semibold mb-1">Modules:</h3>
            <ol className="list-decimal ml-6">
              {generatedCourse.modules.map((mod, i) => (
                <li key={i} className="mb-2">
                  <div className="font-medium">{mod.title}</div>
                  <ul className="list-disc ml-6">
                    {mod.lessons.map((lesson, j) => (
                      <li key={j}>{lesson.title}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
            <button
              className="mt-4 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              onClick={handleSaveCourse}
              disabled={loading}
            >
              {loading ? "Saving..." : "Save Course"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreateCoursePage; 