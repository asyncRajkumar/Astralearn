import { Award, Clock, Target, TrendingUp } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

// NOTE: This page now uses session-only test results passed via navigation state.
// It does NOT use backend or context progress.

function Progress() {
  const navigate = useNavigate();
  const location = useLocation();
  // Always read testResults from sessionStorage if available, fallback to navigation state
  const SESSION_KEY = 'aiskill_session_testResults';
  let testResults = [];
  try {
    testResults = JSON.parse(sessionStorage.getItem(SESSION_KEY)) || [];
  } catch {
    testResults = [];
  }
  if (testResults.length === 0 && location.state?.testResults) {
    testResults = location.state.testResults;
  }

  // Calculate session stats
  const certificates = testResults.length;
  // Hours spent: 1 hour for first test, +0.5 for each additional test
  const hoursSpent = certificates > 0 ? (1 + (certificates - 1) * 0.5) : 0;
  const skillsMastered = new Set(testResults.map(t => t.skill)).size;
  // Use average score as overallProgress, or 0 if none
  const overallProgress = testResults.length > 0
    ? Math.round(testResults.reduce((sum, t) => sum + (t.score ?? t.percentage ?? 0), 0) / testResults.length)
    : 0;
  const assessments = testResults;

  // Show empty/default state if no session tests
  if (certificates === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <p className="text-gray-500">No skill tests taken in this session.</p>
        <button
          className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
          onClick={() => navigate('/aiskill/test')}
        >
          Take a Skill Test
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white shadow-lg rounded-lg p-8">
        <h2 className="text-2xl font-bold mb-8">Learning Progress</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-indigo-50 p-6 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp className="h-5 w-5 text-indigo-600" />
              <h3 className="font-semibold">Overall Progress</h3>
            </div>
            <p className="text-2xl font-bold text-indigo-600">{overallProgress}%</p>
          </div>

          <div className="bg-indigo-50 p-6 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Award className="h-5 w-5 text-indigo-600" />
              <h3 className="font-semibold">Certificates</h3>
            </div>
            <p className="text-2xl font-bold text-indigo-600">{certificates}</p>
          </div>

          <div className="bg-indigo-50 p-6 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Clock className="h-5 w-5 text-indigo-600" />
              <h3 className="font-semibold">Hours Spent</h3>
            </div>
            <p className="text-2xl font-bold text-indigo-600">{hoursSpent}</p>
          </div>

          <div className="bg-indigo-50 p-6 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Target className="h-5 w-5 text-indigo-600" />
              <h3 className="font-semibold">Skills Mastered</h3>
            </div>
            <p className="text-2xl font-bold text-indigo-600">{skillsMastered}</p>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-lg font-semibold mb-4">Assessment History</h3>
          {assessments.length === 0 ? (
            <div className="text-center text-gray-500">No assessments found.</div>
          ) : (
            assessments.map((assessment, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="text-sm text-gray-500 mb-1">{assessment.date || assessment.createdAt || 'N/A'}</div>
                    <div className="font-semibold mb-2">Score: {assessment.score ?? assessment.percentage ?? 'N/A'}%</div>
                    {assessment.improvement && (
                      <div className="text-sm text-green-600">Improvement: {assessment.improvement}</div>
                    )}
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-500 mb-1">Areas Covered:</div>
                    <div className="space-x-2">
                      <span
                        className="inline-block px-2 py-1 text-xs bg-indigo-100 text-indigo-600 rounded"
                      >
                        {assessment.skill || 'General Skills'}
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 text-right">
                    <button
                      className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition-colors text-sm"
                      onClick={() => {
                        navigate('/aiskill/certificate', {
                          state: {
                            results: {
                              percentage: assessment.score ?? assessment.percentage ?? 0,
                              feedback: `Certificate for ${assessment.skill || 'General Skills'}`,
                              skillArea: assessment.skill || 'General Skills',
                              testType: 'Assessment',
                            },
                            preferences: {
                              skillInterest: assessment.skill || 'General Skills',
                              testType: 'Assessment',
                            }
                          }
                        });
                      }}
                    >
                      View Certificate
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}

        </div>
      </div>
    </div>
  );
}

export default Progress;