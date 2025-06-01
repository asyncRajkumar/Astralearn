import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { axiosInstance } from "../../lib/axios";
import toast from "react-hot-toast";
import ReactMarkdown from "react-markdown";

const TABS = ["Content", "Simplify", "Quiz", "Example"];

const ModuleDetailPage = () => {
  const { courseId, moduleId, lessonId = 1 } = useParams();

  // ALL HOOKS AT THE TOP
  const [activeTab, setActiveTab] = useState("Content");
  const [completedLessons, setCompletedLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [course, setCourse] = useState(null);
  const [dynamicContent, setDynamicContent] = useState("");
  const [contentLoading, setContentLoading] = useState(false);
  const [moduleConclusion, setModuleConclusion] = useState("");
  const [conclusionLoading, setConclusionLoading] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [quizLoading, setQuizLoading] = useState(false);
  const [quizError, setQuizError] = useState("");
  const [showAnswer, setShowAnswer] = useState({});
  const [exampleContent, setExampleContent] = useState("");
  const [exampleLoading, setExampleLoading] = useState(false);
  const [exampleError, setExampleError] = useState("");

  // Fetch course
  useEffect(() => {
    setLoading(true);
    setError("");
    axiosInstance.get(`/course/${courseId}`)
      .then(res => setCourse(res.data.course || res.data))
      .catch(() => setError("Failed to load course"))
      .finally(() => setLoading(false));
  }, [courseId]);

  // Fetch completed lessons
  useEffect(() => {
    axiosInstance.get(`/progress/${courseId}`)
      .then(res => setCompletedLessons(res.data.completedLessons || []))
      .catch(() => setCompletedLessons([]));
  }, [courseId]);

  // Lookups (SAFE after hooks)
  console.log("course_content:", course && course.course_content, "moduleId:", moduleId);
  const module = course && (course.course_content || [])[parseInt(moduleId, 10) - 1];
  console.log("Selected module:", module);
  const lessonIdx = parseInt(lessonId, 10) - 1;
  const lesson = (module && module.lessons && module.lessons[lessonIdx]) || null;

  // Fetch AI content if lesson content is missing
  useEffect(() => {
    if (lesson && !lesson.content) {
      setContentLoading(true);
      axiosInstance.post("/ai-tutor/generate-lesson", {
        lessonTitle: lesson.title,
        moduleTitle: module.section_title,
        courseTitle: course.title,
      })
        .then(res => setDynamicContent(res.data.content))
        .catch(() => setDynamicContent(""))
        .finally(() => setContentLoading(false));
    } else if (lesson && lesson.content) {
      setDynamicContent(lesson.content);
    }
    // eslint-disable-next-line
  }, [lesson && lesson.title, module && module.section_title, course && course.title]);

  // Fetch module conclusion for Simplify tab
  useEffect(() => {
    if (module && course) {
      setConclusionLoading(true);
      const payload = {
        moduleTitle: module.section_title,
        lessons: module.lessons.map(l => l.title),
        courseTitle: course.title,
      };
      console.log("Sending to /ai-tutor/generate-conclusion:", payload);
      axiosInstance.post("/ai-tutor/generate-conclusion", payload)
        .then(res => {
          console.log("Conclusion response:", res.data);
          setModuleConclusion(res.data.conclusion);
        })
        .catch(() => setModuleConclusion("Could not generate a conclusion for this module."))
        .finally(() => setConclusionLoading(false));
    }
  }, [module, course]);

  // Fetch quiz questions
  useEffect(() => {
    if (activeTab === "Quiz" && module && course) {
      setQuizLoading(true);
      setQuizError("");
      axiosInstance.post("/ai-tutor/generate-quiz", {
        moduleTitle: module.section_title,
        lessons: module.lessons.map(l => l.title),
        courseTitle: course.title,
      })
        .then(res => setQuizQuestions(res.data.quiz || []))
        .catch(() => setQuizError("Could not generate quiz questions."))
        .finally(() => setQuizLoading(false));
    }
  }, [activeTab, module, course]);

  // Fetch example when Example tab is selected
  useEffect(() => {
    if (activeTab === "Example" && lesson && module && course) {
      setExampleLoading(true);
      setExampleError("");
      axiosInstance.post("/ai-tutor/generate-example", {
        lessonTitle: lesson.title,
        moduleTitle: module.section_title,
        courseTitle: course.title,
      })
        .then(res => setExampleContent(res.data.example))
        .catch(() => setExampleError("Failed to generate example."))
        .finally(() => setExampleLoading(false));
    }
  }, [activeTab, lesson, module, course]);

  // CONDITIONAL RETURNS (AFTER HOOKS)
  if (loading) return <div className="p-8 text-center text-gray-500">Loading module...</div>;
  if (error || !course) return <div className="p-8 text-center text-red-500">{error || "Module not found."}</div>;
  if (!module) return <div className="p-8 text-center text-gray-500">No module found for this course.</div>;
  if (!lesson) return <div className="p-8 text-center text-gray-500">No lesson found for this module.</div>;

  // Helper to check if current lesson is completed
  const isLessonCompleted = () => {
    return completedLessons.some(
      (item) =>
        item.courseId === courseId &&
        item.moduleId === moduleId &&
        item.lessonId === lessonId
    );
  };

  // Handler for marking lesson as complete
  const handleMarkComplete = async () => {
    setLoading(true);
    try {
      await axiosInstance.post("/progress/complete-lesson", {
        courseId,
        moduleId,
        lessonId,
      });
      setCompletedLessons((prev) => [
        ...prev,
        { courseId, moduleId, lessonId, completedAt: new Date().toISOString() },
      ]);
      toast.success("Lesson marked as complete!");
    } catch (err) {
      toast.error("Failed to mark lesson as complete.");
    }
    setLoading(false);
  };

  const handleShowAnswer = (index) => {
    setShowAnswer(prevState => ({
      ...prevState,
      [index]: !prevState[index]
    }));
  };

  return (
    <div className="w-full bg-white">
      <div className="border-b border-gray-200 p-4">
        <h1 className="text-xl font-bold">
          {lesson.title}
        </h1>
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
          {activeTab === "Content" && (
            <div>
              {/* Only Lesson content (existing) */}
              <div className="mb-8">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold mb-2">
                    {lesson.title}
                  </h3>
                </div>
                <div className="mt-2 text-gray-700 prose max-w-none">
                  {contentLoading ? (
                    <span>Generating content...</span>
                  ) : dynamicContent ? (
                    <ReactMarkdown>{dynamicContent}</ReactMarkdown>
                  ) : (
                    "No content available for this lesson."
                  )}
                </div>
              </div>
            </div>
          )}
          {activeTab === "Simplify" && (
            <div className="text-gray-700">
              {conclusionLoading ? (
                <span>Generating conclusion...</span>
              ) : (
                <div>
                  <h4 className="font-semibold mb-2">Module Conclusion</h4>
                  <p>{moduleConclusion}</p>
                </div>
              )}
            </div>
          )}
          {activeTab === "Quiz" && (
            <div className="text-gray-700">
              {quizLoading ? (
                <span>Generating quiz...</span>
              ) : quizError ? (
                <span>{quizError}</span>
              ) : quizQuestions.length > 0 ? (
                <div>
                  {quizQuestions.map((q, idx) => (
                    <div key={idx} className="mb-6">
                      <div className="font-semibold mb-2">{idx + 1}. {q.question}</div>
                      <ul>
                        {q.options.map((opt, i) => (
                          <li key={i}>
                            {String.fromCharCode(65 + i)}. {opt}
                          </li>
                        ))}
                      </ul>
                      {/* Optionally show the answer */}
                      <button
                        onClick={() => handleShowAnswer(idx)}
                        className="mt-2 text-blue-600 hover:underline text-sm focus:outline-none"
                      >
                        {showAnswer[idx] ? "Hide Answer" : "Show Answer"}
                      </button>
                      {showAnswer[idx] && (
                        <div className="text-green-600 mt-1">Answer: {q.answer}</div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <span>No quiz questions available.</span>
              )}
            </div>
          )}
          {activeTab === "Example" && (
            <div className="text-gray-700">
              {exampleLoading ? (
                <span>Generating example...</span>
              ) : exampleError ? (
                <span className="text-red-500">{exampleError}</span>
              ) : exampleContent ? (
                <ReactMarkdown>{exampleContent}</ReactMarkdown>
              ) : (
                <span>No example available for this lesson.</span>
              )}
            </div>
          )}
        </div>
        {/* Sidebar: Mark as Complete */}
        <div className="w-64 p-6 border-l border-gray-100">
          <button
            className={`px-4 py-2 rounded-md flex items-center gap-2 ${
              isLessonCompleted()
                ? "bg-green-500 text-white"
                : "bg-blue-600 text-white hover:bg-blue-700"
            } ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
            onClick={handleMarkComplete}
            disabled={isLessonCompleted() || loading}
          >
            {isLessonCompleted() ? (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Completed
              </>
            ) : (
              "Mark as Complete"
            )}
          </button>
        </div>
      </div>
      {/* Navigation between lessons */}
      <div className="flex justify-between mt-8">
        <Link
          to={lessonIdx > 0 ? `/aitutor/course/${courseId}/module/${moduleId}/lesson/${lessonIdx}` : '#'}
          className={`px-4 py-2 rounded-md ${lessonIdx > 0 ? 'bg-gray-200 hover:bg-gray-300' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
        >
          Previous Lesson
        </Link>
        <Link
          to={lessonIdx < (module.lessons.length - 1) ? `/aitutor/course/${courseId}/module/${moduleId}/lesson/${lessonIdx + 2}` : '#'}
          className={`px-4 py-2 rounded-md ${lessonIdx < (module.lessons.length - 1) ? 'bg-gray-200 hover:bg-gray-300' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
        >
          Next Lesson
        </Link>
      </div>
    </div>
  );
};

export default ModuleDetailPage;