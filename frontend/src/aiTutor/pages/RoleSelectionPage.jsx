import { useState } from "react";
import { useNavigate } from "react-router-dom";

const RoleSelectionPage = () => {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState("");
  const [ageGroup, setAgeGroup] = useState("");
  const [educationLevel, setEducationLevel] = useState("");
  const [subscribeNewsletter, setSubscribeNewsletter] = useState(true);

  const handleContinue = () => {
    if (!selectedRole) return;
    
    // Save user role in localStorage
    localStorage.setItem("aiTutorRole", selectedRole);
    
    // Save other preferences
    localStorage.setItem("aiTutorAgeGroup", ageGroup);
    localStorage.setItem("aiTutorEducationLevel", educationLevel);
    localStorage.setItem("aiTutorSubscribeNewsletter", subscribeNewsletter);
    
    // Redirect based on role
    if (selectedRole === "educator" || selectedRole === "both") {
      navigate("/aitutor/create-course");
    } else {
      navigate("/aitutor/course-library");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-md">
        <h2 className="mb-6 text-2xl font-bold text-center">Please help us personalize!</h2>
        
        <div className="mb-6">
          <p className="mb-3">I want to use AI Tutor as an</p>
          
          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="radio"
                name="role"
                className="w-4 h-4 text-blue-600"
                onChange={() => setSelectedRole("educator")}
                checked={selectedRole === "educator"}
              />
              <div className="ml-2">
                <span className="font-medium">Educator</span>
                <p className="text-sm text-gray-500">Somebody who wants to educate others</p>
              </div>
            </label>
            
            <label className="flex items-center">
              <input
                type="radio"
                name="role"
                className="w-4 h-4 text-blue-600"
                onChange={() => setSelectedRole("learner")}
                checked={selectedRole === "learner"}
              />
              <div className="ml-2">
                <span className="font-medium">Learner</span>
                <p className="text-sm text-gray-500">Somebody who wants to learn</p>
              </div>
            </label>
            
            <label className="flex items-center">
              <input
                type="radio"
                name="role"
                className="w-4 h-4 text-blue-600"
                onChange={() => setSelectedRole("both")}
                checked={selectedRole === "both"}
              />
              <div className="ml-2">
                <span className="font-medium">Both</span>
                <p className="text-sm text-gray-500">Somebody who wants to do both</p>
              </div>
            </label>
          </div>
        </div>
        
        <div className="mb-6">
          <label className="block mb-2">What is your age group?</label>
          <select
            className="w-full p-2 border border-gray-300 rounded-md"
            value={ageGroup}
            onChange={(e) => setAgeGroup(e.target.value)}
          >
            <option value="">Select age group</option>
            <option value="under18">Under 18</option>
            <option value="18-24">18-24</option>
            <option value="25-34">25-34</option>
            <option value="35-44">35-44</option>
            <option value="45-54">45-54</option>
            <option value="55+">55+</option>
          </select>
        </div>
        
        <div className="mb-6">
          <label className="block mb-2">What is your current highest completed education level?</label>
          <select
            className="w-full p-2 border border-gray-300 rounded-md"
            value={educationLevel}
            onChange={(e) => setEducationLevel(e.target.value)}
          >
            <option value="">Select education level</option>
            <option value="highSchool">High School</option>
            <option value="associate">Associate Degree</option>
            <option value="bachelor">Bachelor's Degree</option>
            <option value="master">Master's Degree</option>
            <option value="doctorate">Doctorate</option>
            <option value="other">Other</option>
          </select>
        </div>
        
        <div className="mb-6">
          <h3 className="mb-2 font-medium">Agreement</h3>
          <p className="mb-2 text-sm text-gray-500">
            By continuing, you agree with our{" "}
            <a href="#" className="text-blue-600">Privacy Policy</a>{" "}
            and{" "}
            <a href="#" className="text-blue-600">Terms of Service</a>
          </p>
          
          <label className="flex items-center">
            <input
              type="checkbox"
              className="w-4 h-4 text-blue-600"
              checked={subscribeNewsletter}
              onChange={(e) => setSubscribeNewsletter(e.target.checked)}
            />
            <span className="ml-2 text-sm text-gray-500">
              Subscribe to the newsletter to receive tutorials, updates, discount codes and more.
            </span>
          </label>
        </div>
        
        <button
          className="w-full py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
          onClick={handleContinue}
          disabled={!selectedRole}
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default RoleSelectionPage; 