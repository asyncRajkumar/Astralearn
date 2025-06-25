import { useQuery } from "@tanstack/react-query";
import { BookImage, MailOpen, Newspaper, Users, X, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import MessagesList from "../components/MessagesList";
import Post from "../components/Post";
import PostCreation from "../components/PostCreation";
import RecommendedUser from "../components/RecommendedUser";
import Sidebar from "../components/Sidebar";
import { axiosInstance } from "../lib/axios";
import { motion, AnimatePresence } from "framer-motion";

const HomePage = () => {
  const { data: authUser } = useQuery({ queryKey: ["authUser"] });
  const [addPost, setAddPost] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showSidebar, setShowSidebar] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const sliderRef = useRef(null);

  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    checkIfMobile();
    window.addEventListener('resize', checkIfMobile);
    
    return () => {
      window.removeEventListener('resize', checkIfMobile);
    };
  }, []);

  const { data: recommendedUsers } = useQuery({
    queryKey: ["recommendedUsers"],
    queryFn: async () => {
      const res = await axiosInstance.get("/users/suggestions");
      return res.data;
    },
  });

  const { data: posts } = useQuery({
    queryKey: ["posts"],
    queryFn: async () => {
      const res = await axiosInstance.get("/posts");
      return res.data;
    },
  });

  const actionItems = [
    { icon: <BookImage className="text-blue-600 size-5" />, text: "Media" },
    { icon: <MailOpen className="text-orange-500 size-5" />, text: "Contribute expertise" },
    { icon: <Newspaper className="text-red-500 size-5" />, text: "Write article" }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === actionItems.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? actionItems.length - 1 : prev - 1));
  };

  return (
    <div className='grid grid-cols-1 lg:grid-cols-4 gap-6 relative'>
      <MessagesList/>
      
      {/* Mobile Sidebar Overlay - Slides from left */}
      <AnimatePresence>
        {showSidebar && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSidebar(false)}
              className="fixed inset-0 z-40 bg-black lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed lg:hidden inset-y-0 left-0 z-50 w-3/4 max-w-sm bg-white shadow-xl"
            >
              <div className="absolute top-4 right-4">
                <motion.button 
                  onClick={() => setShowSidebar(false)}
                  className="p-1 rounded-full hover:bg-gray-100"
                  whileHover={{ scale: 1.1 }}
                >
                  <X className="text-gray-500" />
                </motion.button>
              </div>
              <div className="h-full pt-16 pb-8 overflow-y-auto">
                <Sidebar user={authUser} mobileView />
                {recommendedUsers?.length > 0 && (
                  <div className="mt-8 px-4">
                    <div className="bg-gray-100 rounded-lg shadow p-4">
                      <h2 className="font-semibold mb-4">People you may know</h2>
                      {recommendedUsers?.map((user) => (
                        <motion.div
                          key={user._id}
                          whileHover={{ x: 5 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <RecommendedUser user={user} />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar - Original Position */}
      <div className='hidden lg:block lg:col-span-1'>
        <Sidebar user={authUser} />
      </div>

      {/* Main Content - Original Position */}
      <div className='col-span-1 lg:col-span-2 order-first lg:order-none'>
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-white p-4 mb-4 rounded-lg drop-shadow-[0_4px_4px_rgba(0,0,0,0.1)]"
        >
          <div className="flex justify-center gap-4">
            <motion.div 
              whileHover={{ scale: isMobile ? 1 : 1.05 }}
              className="w-12 h-12 rounded-full overflow-hidden cursor-pointer lg:cursor-default"
              onClick={isMobile ? () => setShowSidebar(true) : undefined}
            >
              <img 
                className="w-full h-full rounded-full object-cover" 
                src={authUser?.profilePicture} 
                alt="Profile" 
              />
            </motion.div>
            <motion.button 
              onClick={() => setAddPost(true)}
              whileHover={{ backgroundColor: "#e5e7eb" }}
              whileTap={{ scale: 0.98 }}
              className="bg-gray-100 flex-1 rounded-3xl text-left pl-6 transition-colors duration-200"
            >
              Add a post
            </motion.button>
          </div>
          
          {/* Desktop Action Items - Original */}
          <div className="hidden md:flex justify-between items-center p-2">
            {actionItems.map((item, index) => (
              <motion.div 
                key={index}
                whileHover={{ scale: 1.05, backgroundColor: "#f3f4f6" }}
                className="flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-all duration-200"
              >
                {item.icon}
                <p>{item.text}</p>
              </motion.div>
            ))}
          </div>
          
          {/* Mobile Slider */}
          <div className="md:hidden relative mt-3">
            <div className="flex items-center justify-center gap-2">
              <motion.button 
                onClick={prevSlide}
                className="p-1 rounded-full hover:bg-gray-100"
                whileTap={{ scale: 0.9 }}
              >
                <ChevronLeft className="text-gray-600" />
              </motion.button>
              
              <div className="flex-1 overflow-hidden">
                <div 
                  ref={sliderRef}
                  className="flex transition-transform duration-300"
                  style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                  {actionItems.map((item, index) => (
                    <motion.div
                      key={index}
                      className="flex-shrink-0 w-full flex justify-center"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <div className="flex items-center gap-2 p-2">
                        {item.icon}
                        <p className="whitespace-nowrap">{item.text}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              <motion.button 
                onClick={nextSlide}
                className="p-1 rounded-full hover:bg-gray-100"
                whileTap={{ scale: 0.9 }}
              >
                <ChevronRight className="text-gray-600" />
              </motion.button>
            </div>
            
            <div className="flex justify-center gap-1 mt-2">
              {actionItems.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${currentSlide === index ? 'bg-blue-500' : 'bg-gray-300'}`}
                />
              ))}
            </div>
          </div>
        </motion.div>

        <AnimatePresence>
          {addPost && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-gray-300 bg-opacity-35 flex justify-center items-center"
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="w-[98vw] sm:w-[60vw] md:w-[600px] relative bg-white rounded-lg shadow-xl"
              >
                <motion.div 
                  whileHover={{ scale: 1.1 }}
                  className="absolute right-2 top-2 cursor-pointer"
                >
                  <X 
                    onClick={() => setAddPost(false)} 
                    className="text-gray-500 hover:text-red-600 transition-colors duration-200"
                  />
                </motion.div>
                <PostCreation user={authUser} setAddPost={setAddPost}/>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {posts?.map((post) => (
          <motion.div
            key={post._id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            whileHover={{ scale: 1.005 }}
            className="mb-4"
          >
            <Post post={post} />
          </motion.div>
        ))}

        {posts?.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-lg shadow p-8 text-center"
          >
            <div className="mb-6">
              <Users size={64} className="mx-auto text-blue-500" />
            </div>
            <h2 className="text-2xl font-bold mb-4 text-gray-800">No Posts Yet</h2>
            <p className="text-gray-600 mb-6">Connect with others to start seeing posts in your feed!</p>
          </motion.div>
        )}
      </div>

      {/* Desktop Recommended Users - Original Position */}
      {recommendedUsers?.length > 0 && (
        <div className='col-span-1 lg:col-span-1 hidden lg:block'>
          <div className='bg-secondary rounded-lg shadow p-4'>
            <h2 className='font-semibold mb-4'>People you may know</h2>
            {recommendedUsers?.map((user) => (
              <RecommendedUser key={user._id} user={user} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;