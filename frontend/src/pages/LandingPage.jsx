// import { BookOpen, Users } from 'lucide-react';

// const LandingPage = () => {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex flex-col items-center justify-center p-4">
//       <div className="text-center mb-12">
//         <h1 className="text-4xl font-bold text-blue-900 mb-4">Welcome to AstraLearn</h1>
//         <p className="text-lg text-gray-600">Choose your learning journey</p>
//       </div>

//       <div className="flex flex-col md:flex-row gap-8 w-full max-w-4xl justify-center">
//         <div 
//           className="group hover:shadow-xl transition-all duration-300 cursor-pointer w-full md:w-96 p-8 bg-white hover:bg-blue-50"
//           onClick={() => console.log('Seeker selected')}
//         >
//           <div className="flex flex-col items-center text-center">
//             <div className="mb-6 p-4 rounded-full bg-blue-100 group-hover:bg-blue-200 transition-colors">
//               <BookOpen className="w-12 h-12 text-blue-600" />
//             </div>
//             <h2 className="text-2xl font-semibold mb-4 text-blue-900">Knowledge Seeker</h2>
//             <p className="text-gray-600">Ready to embark on your learning journey? Join as a student to access courses, mentorship, and a supportive community.</p>
//           </div>
//         </div>

//         <div 
//           className="group hover:shadow-xl transition-all duration-300 cursor-pointer w-full md:w-96 p-8 bg-white hover:bg-purple-50"
//           onClick={() => console.log('Provider selected')}
//         >
//           <div className="flex flex-col items-center text-center">
//             <div className="mb-6 p-4 rounded-full bg-purple-100 group-hover:bg-purple-200 transition-colors">
//               <Users className="w-12 h-12 text-purple-600" />
//             </div>
//             <h2 className="text-2xl font-semibold mb-4 text-purple-900">Knowledge Provider</h2>
//             <p className="text-gray-600">Share your expertise and inspire others. Join as a mentor or educator to create courses and guide learners.</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LandingPage;
import { BookOpen, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex flex-col items-center justify-center p-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-blue-900 mb-4">Welcome to AstraLearn</h1>
        <p className="text-lg text-gray-600 mb-2">Choose your learning journey</p>
        <Link to="/login" className="text-blue-600 hover:text-blue-800 underline text-sm">
          Already have an account? Login here
        </Link>
      </div>

      <div className="flex flex-col md:flex-row gap-8 w-full max-w-4xl justify-center">
        <Link to="/signup/Seeker"
          className="group hover:shadow-xl transition-all duration-300 cursor-pointer w-full md:w-96 p-8 bg-white hover:bg-blue-50 rounded-lg border border-gray-200"
          onClick={() => console.log('Seeker selected')}
        >
          <div className="flex flex-col items-center text-center">
            <div className="mb-6 p-4 rounded-full bg-blue-100 group-hover:bg-blue-200 transition-colors">
              <BookOpen className="w-12 h-12 text-blue-600" />
            </div>
            <h2 className="text-2xl font-semibold mb-4 text-blue-900">Knowledge Seeker</h2>
            <p className="text-gray-600">Ready to embark on your learning journey? Join as a student to access courses, mentorship, and a supportive community.</p>
          </div>
        </Link>

        <Link to="/signup/Provider"
          className="group hover:shadow-xl transition-all duration-300 cursor-pointer w-full md:w-96 p-8 bg-white hover:bg-purple-50 rounded-lg border border-gray-200"
          onClick={() => console.log('Provider selected')}
        >
          <div className="flex flex-col items-center text-center">
            <div className="mb-6 p-4 rounded-full bg-purple-100 group-hover:bg-purple-200 transition-colors">
              <Users className="w-12 h-12 text-purple-600" />
            </div>
            <h2 className="text-2xl font-semibold mb-4 text-purple-900">Knowledge Provider</h2>
            <p className="text-gray-600">Share your expertise and inspire others. Join as a mentor or educator to create courses and guide learners.</p>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default LandingPage;