import { Link } from "react-router-dom";

export default function Sidebar({ user }) {
  return (
    <div className="bg-white border shadow-lg rounded-lg w-72 p-4 text-center">
      {/* Profile Image */}
      <div className="flex flex-col items-center">
        <img
          src={user.profilePicture || "/avatar.png"}
          alt={user.name}
          className="w-24 h-24 rounded-full border-4 border-gray-300"
        />
        <h2 className="text-xl font-bold mt-2">{user.name || "Name"}</h2>
        <p className="text-lg font-semibold">{user.headline || 'My Dream / Bio'}</p>
      </div>

      {/* Skill Test Section */}
      <div className="border-t border-t-black my-4 py-2">
        <Link to="/aiskill/assessment" className="text-lg font-semibold flex justify-center items-center">
          Skill Test
        </Link>
        <Link to="/aitutor/role-selection" className="text-lg font-semibold flex justify-center items-center">
          AI Tutor
        </Link>
        {
          user.type === 'Seeker' ? (
            <Link to='/aiguru' className="text-lg font-semibold cursor-pointer">AI Guru</Link>
          ) : (
            <>
              <p className="text-lg font-semibold flex justify-center items-center">
                Rating
              </p>
              <p className="text-lg font-semibold flex justify-center items-center">
                Reviews
              </p>
            </>
          )
        }
      </div>

      {/* Learning Path Section */}
      {/* <div className="pt-4 border-t border-t-black">
        {
          user.type === 'Seeker'?(
            <>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">My Learning Path</h3>
                <div className="relative w-16 h-16">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      className="text-gray-200"
                      strokeWidth="4"
                      stroke="currentColor"
                      fill="transparent"
                      r="20"
                      cx="32"
                      cy="32"
                    />
                    <circle
                      className="text-blue-500"
                      strokeWidth="4"
                      strokeDasharray={176}
                      strokeDashoffset={140.8}
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="transparent"
                      r="20"
                      cx="32"
                      cy="32"
                    />
                  </svg>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <span className="text-sm font-semibold text-blue-500">20%</span>
                  </div>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-center">Saved Courses</h3>
            </>
          ):(
            <>
               <h3 className="text-lg font-semibold text-center">Course Catelog</h3>
               <h3 className="text-lg font-semibold text-center">Resources</h3>
            </>
          )
        }
      </div> */}

      {/* Additional Links */}
      <div className="border-t border-t-black my-4 py-2 text-center">
        {/* {user.type==='Provider' &&  <p className="text-lg font-semibold">Pages</p>} */}
        {/* <p className="text-lg font-semibold">Groups</p> */}
        <Link to='/events' className="text-lg font-semibold">Events</Link>
        {/* <p className="text-lg font-semibold">Workshops</p>
        <p className="text-lg font-semibold">Internships</p> */}
        {/* {
          user.type==='Seeker' ?  <p className="text-lg font-semibold">**Attend**</p> :
          <p className="text-lg font-semibold">**Create**</p>
        } */}
       
      </div>
    </div>
  );
}

