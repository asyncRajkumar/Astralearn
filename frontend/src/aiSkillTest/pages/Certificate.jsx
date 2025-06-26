import html2canvas from 'html2canvas-pro';
import { jsPDF } from 'jspdf';
import { Award, Download } from 'lucide-react';
import { useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';

function Certificate() {
  const location = useLocation();
  const navigate = useNavigate();
  const certificateRef = useRef(null);
  const { data: authUser } = useQuery({ queryKey: ["authUser"] });

  // Always get test results from sessionStorage for fallback list
  const SESSION_KEY = 'aiskill_session_testResults';
  let testResults = [];
  try {
    testResults = JSON.parse(sessionStorage.getItem(SESSION_KEY)) || [];
  } catch {
    testResults = [];
  }

  // Destructure both results and preferences from location state
  const { results, preferences } = location.state || {};

  // If missing, show all certificates taken in this session (like Assessment History)
  if (!results || typeof results.percentage === 'undefined' || !results.skillArea) {
    if (!testResults || testResults.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center min-h-screen">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
            <strong className="font-bold">No certificates found!</strong>
            <span className="block sm:inline ml-2">Take a skill test to earn a certificate.</span>
          </div>
        </div>
      );
    }
    return (
      <div className="max-w-3xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6">Your Certificates</h2>
        <div className="space-y-6">
          {testResults.map((assessment, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-6 flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <div className="text-sm text-gray-500 mb-1">{assessment.date || assessment.createdAt || 'N/A'}</div>
                <div className="font-semibold mb-2">Score: {assessment.score ?? assessment.percentage ?? 'N/A'}%</div>
                <div className="text-lg font-bold text-indigo-700">{assessment.skill || 'General Skills'}</div>
              </div>
              <button
                className="mt-4 md:mt-0 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition-colors text-sm"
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
          ))}
        </div>
      </div>
    );
  }

  // Prioritize using the exact skill that was typed in the form
  const skillArea = preferences?.skillInterest || results.skillArea;
  const testType = results.testType || preferences?.testType || "Assessment";

  
  const downloadCertificate = async () => {
    try {
      const certificate = certificateRef.current;
      if (!certificate) {
        throw new Error("Certificate element not found.");
      }
  
      const canvas = await html2canvas(certificate, {
        scale: 2,
        logging: true,
        useCORS: true,
        allowTaint: false,
      });
  
      // Validate canvas
      if (canvas.width === 0 || canvas.height === 0) {
        throw new Error("Canvas rendering failed.");
      }
  
      const imgData = canvas.toDataURL('image/png');

      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: [imgWidth, imgHeight],
      });
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
      pdf.save(`AstraLearn-${skillArea}-Certificate.pdf`);
    } catch (error) {
      console.error('Error generating certificate:', error);
      alert('Failed to download certificate. Please check the console for details.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div 
        ref={certificateRef}
        className="bg-white shadow-lg rounded-lg p-12 mb-8"
        style={{ 
          backgroundImage: 'linear-gradient(135deg, #f5f7ff 0%, #c3dafe 100%)',
          border: '20px solid #fff'
        }}
      >
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <Award className="h-20 w-20 text-indigo-600" />
          </div>
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">Certificate of Achievement</h1>
            <p className="text-xl text-gray-600">This certifies that</p>
            <p className="text-3xl font-semibold my-6 text-indigo-700">{authUser?.name || 'Student'}</p>
            <p className="text-xl text-gray-600">has successfully completed the</p>
            <p className="text-2xl font-bold text-gray-800 my-6">{skillArea}</p>
            <p className="text-xl text-gray-600">Final Score:</p>
            <p className="text-4xl font-bold text-indigo-600 my-6">{Number(results.percentage).toFixed(2)}%</p>
            <p className="text-lg text-gray-700 italic mt-4">"{results.feedback}"</p>
          </div>
          
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="flex justify-between items-center">
              <div className="text-left">
                <p className="text-sm text-gray-600">Date Issued</p>
                <p className="font-semibold">{new Date().toLocaleDateString()}</p>
              </div>
              <div className="text-center">
                <img 
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAACXBIWXMAAAsTAAALEwEAmpwYAAAEZ0lEQVR4nO2ZbUxbZRjH/+e0PS1tT4stLW2BFihQGBuDrUx2oTI3cW5RnJofNPqBxSxq9IM6NZlL1GgWjVk0mZkfTKbGD34wJn4x0TWaYMTNwcYGrAyQAesuK2tLgfZ0lJ6ec54bSFZK3xfa05a4/pP+k+ep5/T3f+7nvu/nvgv8j/8wCIBBAKYBXCOEXHIdd5yXJTI8KpFPz0kSEaV8QnZ2NjIzM6HT6ZCbm4usrCyo1WrwPA9RFDE7O4vp6WkEg0HMzc1hYWEBoihCkiSIoghZlkFISBhFUUCj0YAQAo7jQFEUKIoCwzAwGo3Iz8+HxWJBQUEBLBYLsrOzodFoEA6HEQgE4Pf7MTU1hcnJSYyPj8Pn82F0dBQTExOYn5+HJEmgKAqEEMiyDEmSQNM0WJYFx3FgWRYMw4CmabAsG7svCAJCoRAkSYIoihBFEeFwGKFQCHNzc5ifn0cwGEQwGEQoFEI4HIYsy6AoChRFgaZp0DQNjuOQlpaG9PR0pKWlIT09HRkZGTAYDDAYDNDr9dBqtVCr1eA4DizLgmVZsCwbm5+iKFAUBUJI7F6CvQG4BuBbQsjFRO+JoghJkhAOhxEKhSBJUoRGoxE0Gg0EQYAgCNBoNLGJOY4Dz/NgWTYmRJZlSJIUo8AwDARBiP2u0+mg0+mg1Wqh0+mg1+sTEVwD8DWAbwD8kWgPbwYh5CyA0wBe2+yYzQQh5CyATwF8BODPzR7vZoAQ8gWATwAcAfDXZo+bDELIlwA+BnAYwPXNHj8RCCFfAfgIwEEA45s9D5BkGxFCvgZwHMB7AIY3ey5g/W3ECTyvzAF3IhG/AzgB4F0AA5s9J7DxbcQDeGGd49+RRFwBcBLAOwD6N3teYP3b6Fl3eRkH8DaAQwD6NntugMI6ByQPSYQPwHEAbwHo2ey5AQoU1f8cAFzRhTlGxBiAowAOAujc7LlpANBzWjzd3QnGYAC0WkCrhVqtBsMwoGkaFEWB4ziQOEVRkGUZkUgEkUgEsixDlmUQQiDLMkRRRDgchiRJEEURoVAIoigikXtJCBkHcArAmwA6NnvuGGgAYBgGOp0OWq0WgiCAZVlwHAeGYcAwDGiaXrEwRVGgKAoURYFhmNi9+PsURYGm6RXviaIISZJiYiKRCERRRCQSQSQSQTgcRigUQigUWlXcEkImAHwI4A0A7Zs9NwCApijwPA+9Xg+DwQCj0Qiz2Yy0tDQYDAZotVrwPA+O48DzPHieB8/z4DgOHMeB4zgwDBMTwTAMaJqOzR0VGY1IVGAkEkE4HEYoFMLi4iIWFxexsLCAhYUFLC0tYWlxEUtLS1haWsLS0hKWl5cRiUQgy3JU3DSADwC8DqBts+cGAJTZbJbz8vJIYWEhKSoqIsXFxaSkpISUlpaS0tJSUlZWRsrLy0lFRQWprKwkVVVVpLq6mtTU1JDa2lpSV1dH6uvrSUNDA2lsbCSNjY2kqamJNDc3k5aWFtLa2kra2tqIy+UiLS0txOl0EqfTSZxOJ3E4HKS4uJgUFRWRwsJCkp+fT3Jzc4nZbCYmk4kYjUai1+uJTqcjgiAQnudXXBzHEYZhCE3ThKIoQlEUSXYxAP4G8qDw5TmvmYsAAAAASUVORK5CYII="
                  alt="Signature"
                  className="h-12"
                />
                <div className="w-48 border-t border-gray-400 mt-2">
                  <p className="text-sm text-gray-600">Authorized Signature</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Certificate ID</p>
                <p className="font-semibold">#ASTRA-{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center space-x-4">
        <button
          onClick={downloadCertificate}
          className="flex items-center space-x-2 px-6 py-3 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
        >
          <Download className="h-5 w-5" />
          <span>Download Certificate</span>
        </button>
        {/* <button className="flex items-center space-x-2 px-6 py-3 border border-indigo-600 text-indigo-600 rounded-md hover:bg-indigo-50 transition-colors">
          <Share2 className="h-5 w-5" />
          <span>Share Certificate</span>
        </button> */}
      </div>
    </div>
  );
}

export default Certificate;