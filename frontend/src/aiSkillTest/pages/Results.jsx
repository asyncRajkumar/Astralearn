import { Brain, BarChart as ChartBar, CheckCircle, XCircle } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTest } from '../../context/TestContext';

function Results() {
  const SESSION_KEY = 'aiskill_session_testResults';

  const navigate = useNavigate();
  const location = useLocation();
  const { results } = useTest();
  const testResults = location.state?.results || results;
  const preferences = location.state?.preferences;

  if (!testResults) {
    navigate('/aiskill/assessment');
    return null;
  }

  
  const skillAreas = [...new Set(
    testResults.detailedFeedback
      .filter(feedback => feedback.skillArea)
      .map(feedback => feedback.skillArea)
  )];

  const finalSkillAreas = skillAreas.length > 0 ? skillAreas : ["General Skills"];

  const calculatePercentage = (detailedFeedback) => {
    const totalQuestions = detailedFeedback.length;
    const correctAnswers = detailedFeedback.filter(feedback => feedback.correct).length;
    return totalQuestions > 0 ? (correctAnswers / totalQuestions) * 100 : 0;
  };

  const percentage = calculatePercentage(testResults.detailedFeedback);

  const handleViewRecommendations = () => {
    navigate('/aiskill/recommendations', { 
      state: { 
        score: percentage,
        feedback: testResults.feedback,
        skillAreas: finalSkillAreas,  
        detailedFeedback: testResults.detailedFeedback,
        preferences: preferences
      }
    });
  };
  // Helper: Get and update session test results
  const getSessionTestResults = () => {
    try {
      return JSON.parse(sessionStorage.getItem(SESSION_KEY)) || [];
    } catch {
      return [];
    }
  };
  const setSessionTestResults = (testResults) => {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(testResults));
  };

  // Add this test to session and go to Progress
  const handleViewProgress = () => {
    // Compose a result object for Progress page
    const skill = preferences?.skillInterest || finalSkillAreas[0] || 'General Skills';
    const score = percentage;
    const date = new Date().toISOString().slice(0, 10);
    const assessment = {
      skill,
      score,
      date,
      feedback: testResults.feedback,
      areas: finalSkillAreas,
      detailedFeedback: testResults.detailedFeedback
    };
    // Add to session
    const prev = getSessionTestResults();
    const updated = [...prev, assessment];
    setSessionTestResults(updated);
    // Navigate to Progress with session data
    navigate('/aiskill/progress', { state: { testResults: updated } });
  };

  const handleGetCertificate = () => {
    // Use the exact skill interest that was typed in the form
    const skillInterest = preferences?.skillInterest || finalSkillAreas[0] || "General Skills";
    const testType = preferences?.testType || 'Assessment';
    
    navigate('/aiskill/certificate', { 
      state: { 
        results: {
          percentage: percentage,
          feedback: testResults.feedback,
          skillArea: skillInterest,  // Pass the exact skill that was typed
          testType: testType
        },
        preferences: preferences
      }
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white shadow-lg rounded-lg p-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold mb-2">Assessment Complete!</h2>
          <div className="flex items-center justify-center space-x-2">
            <p className="text-gray-600">Final Score:</p>
            <p className="text-3xl font-bold text-indigo-600">{percentage.toFixed(2)}%</p>
          </div>
          <p className="text-gray-600 mt-2">{testResults.feedback}</p>
        </div>

        <div className="space-y-6 mb-8">
          <h3 className="text-lg font-semibold">Detailed Feedback</h3>
          {testResults.detailedFeedback.map((feedback, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg ${feedback.correct ? 'bg-green-50' : 'bg-red-50'}`}
            >
              <div className="flex items-start space-x-3">
                {feedback.correct ? (
                  <CheckCircle className="h-6 w-6 text-green-600 mt-1" />
                ) : (
                  <XCircle className="h-6 w-6 text-red-600 mt-1" />
                )}
                <div>
                  <p className={`font-medium ${feedback.correct ? 'text-green-800' : 'text-red-800'}`}>
                    Question {feedback.questionId}
                    {feedback.skillArea && (
                      <span className="ml-2 text-sm text-gray-600">({feedback.skillArea})</span>
                    )}
                  </p>
                  <p className="text-gray-600 mt-1">{feedback.explanation}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
  
        <div className="flex justify-center space-x-4">
          <button
            onClick={handleViewRecommendations}
            className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
          >
            View Recommendations
          </button>

          <button
            onClick={handleViewProgress}
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            View Progress
          </button>
  
          <button
            onClick={handleGetCertificate}
            className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
          >
            Get Certificate
          </button>
        </div>
      </div>
    </div>
  );
}

export default Results;
