import { Link, useNavigate } from "react-router-dom";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { Users, BookOpen, Briefcase, GraduationCap } from 'lucide-react';

const NewLandingPage = () => {

const navigate = useNavigate();

  const goTOLogin=()=>{
   navigate('/type');
  }

  return (
    <div className="relative w-full min-h-screen bg-gradient-to-b from-white to-blue-50 flex flex-col items-center">
      {/* Navbar */}
      <div className="w-full flex justify-between items-center p-4 sm:p-6 border-b bg-white/80 backdrop-blur-sm fixed top-0 z-50">
        <Link to="/" className="font-bold text-blue-700">
          <img src="/Logo.png" alt="AstraLearn" className="w-32 sm:w-52 h-auto"/>
        </Link>
        <div className="flex items-center space-x-4 sm:space-x-8">
          <div className="flex space-x-4 sm:space-x-6 text-gray-700">
            <div className="text-center cursor-pointer hover:text-blue-600 transition-colors">
              <img 
                src="/Rectangle2.png"
                alt="People" 
                className="w-6 h-6 sm:w-8 sm:h-8 mx-auto" 
              />
              <p className="hidden sm:block text-sm mt-1">People</p>
            </div>
            <div className="text-center cursor-pointer hover:text-blue-600 transition-colors">
              <img 
                src="/Rectangle3.png" 
                alt="Learning" 
                className="w-6 h-6 sm:w-8 sm:h-8 mx-auto" 
              />
              <p className="hidden sm:block text-sm mt-1">Learning</p>
            </div>
            <div className="text-center cursor-pointer hover:text-blue-600 transition-colors">
              <img 
                src="/Rectangle4.png" 
                alt="Jobs" 
                className="w-6 h-6 sm:w-8 sm:h-8 mx-auto" 
              />
              <p className="hidden sm:block text-sm mt-1">Internships</p>
            </div>
            <div className="text-center cursor-pointer hover:text-blue-600 transition-colors">
              <img 
                src="/Rectangle5.png" 
                alt="Training" 
                className="w-6 h-6 sm:w-8 sm:h-8 mx-auto" 
              />
              <p className="hidden sm:block text-sm mt-1">Training</p>
            </div>
          </div>
          <div className="hidden sm:block h-8 w-px bg-gray-300"></div>
          <Link 
            to="/type" 
            className="hidden sm:block text-blue-600 hover:text-blue-700 font-semibold transition-colors"
          >
            Join Now
          </Link>
          <Link 
            to="/login" 
            className="bg-blue-600 text-white px-4 sm:px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors text-sm sm:text-base whitespace-nowrap shadow-sm"
          >
            Sign In
          </Link>
        </div>
      </div>

      <div className="w-full max-w-7xl mx-auto mt-24 px-4 sm:px-6 lg:px-8 flex items-center justify-center min-h-[calc(100vh-6rem)]">
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={0}
          slidesPerView={1}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true
          }}
          pagination={{ 
            clickable: true,
            bulletActiveClass: 'swiper-pagination-bullet-active bg-blue-600'
          }}
          navigation
          loop={true}
          className="rounded-xl shadow-xl bg-white w-full"
        >
          {/* Slide 1 */}
          <SwiperSlide>
            <div className="flex flex-col lg:flex-row items-center justify-center p-8 lg:p-12">
              <div className="lg:max-w-xl text-center lg:text-left">
                <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 leading-tight">
                  World values what you can <span className="text-blue-600">do</span>, not just what you know!
                </h2>
                <p className="mt-6 text-lg text-gray-600">
                  New to <span className="font-bold">AstraLearn</span>?{" "}
                  <Link to="/type" className="text-blue-600 font-bold hover:text-blue-700 transition-colors">
                    Join Now
                  </Link>
                </p>
              </div>
              <div className="mt-8 lg:mt-0 lg:ml-12">
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80"
                  alt="Skills vs Degrees" 
                  className="w-full max-w-lg rounded-lg shadow-lg object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 2 */}
          <SwiperSlide>
            <div className="flex flex-col lg:flex-row items-center justify-center p-8 lg:p-12">
              <div className="lg:max-w-xl text-center lg:text-left">
                <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 leading-tight">
                  Master any skill, anytime, anywhere – <span className="text-blue-600">Distraction-free!</span>
                </h2>
                <p className="mt-6 text-lg text-gray-600">
                  New to <span className="font-bold">AstraLearn</span>?{" "}
                  <Link to="/type" className="text-blue-600 font-bold hover:text-blue-700 transition-colors">
                    Join Now
                  </Link>
                </p>
              </div>
              <div className="mt-8 lg:mt-0 lg:ml-12">
                <img 
                  src="https://images.unsplash.com/photo-1513258496099-48168024aec0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80"
                  alt="Learning" 
                  className="w-full max-w-lg rounded-lg shadow-lg object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 3 */}
          <SwiperSlide>
            <div className="flex flex-col lg:flex-row items-center justify-center p-8 lg:p-12">
              <div className="lg:max-w-xl text-center lg:text-left">
                <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 leading-tight">
                  Connect, learn, and grow <span className="text-blue-600">together</span>
                </h2>
                <p className="mt-6 text-lg text-gray-600">
                  New to <span className="font-bold">AstraLearn</span>?{" "}
                  <Link to="/type" className="text-blue-600 font-bold hover:text-blue-700 transition-colors">
                    Join Now
                  </Link>
                </p>
              </div>
              <div className="mt-8 lg:mt-0 lg:ml-12">
                <img 
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80"
                  alt="Community Learning" 
                  className="w-full max-w-lg rounded-lg shadow-lg object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 4 */}
          <SwiperSlide>
            <div className="flex flex-col lg:flex-row items-center justify-center p-8 lg:p-12">
              <div className="lg:max-w-xl space-y-6">
                <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 leading-tight text-center lg:text-left">
                  Your Journey to Success Starts <span className="text-blue-600">Here</span>
                </h2>
                <button className="w-full py-3 px-4 flex items-center justify-center space-x-3 border-2 border-gray-300 rounded-xl hover:border-gray-400 transition-colors">
                  <img src="/googleIcon.png" alt="Google" className="w-6 h-6" />
                  <span onClick={goTOLogin} className="text-gray-700 font-medium">Continue with Google</span>
                </button>
                <button onClick={goTOLogin} className="w-full py-3 px-4 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors">
                  Sign in with Email
                </button>
                <p className="text-sm text-gray-600 text-center">
                  By continuing, you agree to AstraLearn's{" "}
                  <Link to="/terms" className="text-blue-600 hover:text-blue-700">User Agreement</Link>,{" "}
                  <Link to="/privacy" className="text-blue-600 hover:text-blue-700">Privacy Policy</Link>, and{" "}
                  <Link to="/cookies" className="text-blue-600 hover:text-blue-700">Cookie Policy</Link>.
                </p>
              </div>
              <div className="mt-8 lg:mt-0 lg:ml-12">
                <img 
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80"
                  alt="Login" 
                  className="w-full max-w-lg rounded-lg shadow-lg object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
};

export default NewLandingPage;