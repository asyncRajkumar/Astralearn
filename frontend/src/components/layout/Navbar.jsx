import { useState, useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Bell, LogOut, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import homeIcon from "../../../public/homeIcon.png";
import msgIcon from "../../../public/messageIconCroped.png";
import peopleIcon from "../../../public/Rectangle2.png";
import { axiosInstance } from "../../lib/axios";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { data: authUser } = useQuery({ queryKey: ["authUser"] });
  const queryClient = useQueryClient();

  // Prevent body scrolling when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isMenuOpen]);

  const { data: notifications } = useQuery({
    queryKey: ["notifications"],
    queryFn: async () => axiosInstance.get("/notifications"),
    enabled: !!authUser,
  });

  const { data: connectionRequests } = useQuery({
    queryKey: ["connectionRequests"],
    queryFn: async () => axiosInstance.get("/connections/requests"),
    enabled: !!authUser,
  });

  const { mutate: logout } = useMutation({
    mutationFn: () => axiosInstance.post("/auth/logout"),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
    },
  });

  const unreadNotificationCount = notifications?.data.filter((notif) => !notif.read).length;
  const unreadConnectionRequestsCount = connectionRequests?.data?.length;

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  // Navigation links component
  const NavLink = ({ to, children, badgeCount = 0, isMobile = false }) => (
    <Link 
      to={to} 
      className={`flex items-center ${isMobile ? "gap-3 px-4 py-3 hover:bg-gray-100 rounded-lg" : "flex-col"}`}
      onClick={closeMenu}
    >
      <div className="relative">
        {children[0]}
        {badgeCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs rounded-full size-4 flex items-center justify-center">
            {badgeCount}
          </span>
        )}
      </div>
      <span className={`${isMobile ? "text-sm" : "text-xs hidden md:block"}`}>
        {children[1]}
      </span>
    </Link>
  );

  // Render navigation links
  const renderNavLinks = (isMobile = false) => {
    if (!authUser) {
      return (
        <div className={`flex ${isMobile ? "flex-col gap-4 px-4" : "gap-2"}`}>
          <Link 
            to='/login' 
            className={`btn btn-ghost ${isMobile ? "w-full text-center" : ""}`} 
            onClick={closeMenu}
          >
            Sign In
          </Link>
          <Link 
            to='/type' 
            className={`btn btn-primary ${isMobile ? "w-full text-center" : ""}`} 
            onClick={closeMenu}
          >
            Join now
          </Link>
        </div>
      );
    }

    return (
      <div className={`${isMobile ? "space-y-2" : "flex items-center gap-2 md:gap-6"}`}>
        <NavLink to="/" isMobile={isMobile}>
          <img src={homeIcon} className="size-8" alt="Home" />
          <span>Home</span>
        </NavLink>

        <NavLink to='/network' isMobile={isMobile} badgeCount={unreadConnectionRequestsCount}>
          <img src={peopleIcon} className="size-8" alt="People" />
          <span>People</span>
        </NavLink>

        {authUser.type === 'Seeker' ? (
          <NavLink to={"/internships"} isMobile={isMobile}>
            <img src="/internshipIcon.png" className="size-8" alt="Internships" />
            <span>Internships</span>
          </NavLink>
        ) : (
          <NavLink to={"/analytics"} isMobile={isMobile}>
            <img src="/analyticsIconCroped.png" className="size-8" alt="Analytics" />
            <span>Analytics</span>
          </NavLink>
        )}

        <NavLink to={"/messages"} isMobile={isMobile}>
          <img src={msgIcon} className="size-8" alt="Messages" />
          <span>Messages</span>
        </NavLink>

        <NavLink to='/notifications' isMobile={isMobile} badgeCount={unreadNotificationCount}>
          <Bell size={32} />
          <span>Notifications</span>
        </NavLink>

        {!isMobile && <div className="h-11 border border-r-black"></div>}

        <NavLink to={`/profile/${authUser.username}`} isMobile={isMobile}>
          {authUser.profilePicture ? 
            <img src={authUser.profilePicture} className="size-9 rounded-full" alt="Profile" /> : 
            <img src="/me.png" className="size-8" alt="Profile" />
          }
          <span>Me</span>
        </NavLink>

        <button
          className={`flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-800 ${isMobile ? "gap-3 px-4 py-3 hover:bg-gray-100 rounded-lg w-full" : "flex-col"}`}
          onClick={() => {
            logout();
            closeMenu();
          }}
        >
          <LogOut size={isMobile ? 24 : 28} />
          <span className={isMobile ? "" : "hidden md:inline"}>Logout</span>
        </button>
      </div>
    );
  };

  return (
    <nav className='bg-secondary shadow-md sticky top-0 z-50'>
      <div className='max-w-7xl mx-auto px-4'>
        <div className='flex justify-between items-center py-3'>
          <div className='flex items-center space-x-4'>
            <Link to='/' onClick={closeMenu}>
              <img className='h-6 sm:h-8 rounded' src='/Logo.png' alt='AstraLearn' />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className='hidden md:flex items-center gap-2 md:gap-6'>
            {renderNavLinks()}
          </div>

          {/* Mobile Menu Button */}
          <div className='md:hidden flex items-center'>
            <button 
              onClick={toggleMenu}
              className='text-neutral focus:outline-none'
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation - Slide from right */}
      <div className={`md:hidden fixed inset-0 z-40 transition-all duration-300 ease-in-out ${isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}>
        {/* Backdrop */}
        <div 
          className={`fixed inset-0 bg-black transition-opacity duration-300 ${isMenuOpen ? "opacity-50" : "opacity-0"}`}
          onClick={closeMenu}
        />
        
        {/* Menu Panel */}
        <div 
          className={`fixed top-0 right-0 h-full w-4/5 max-w-sm bg-white shadow-xl transform transition-transform duration-300 ease-in-out ${isMenuOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="h-full flex flex-col">
            <div className="p-4 border-b border-gray-200">
              <div className="flex justify-end">
                <button 
                  onClick={closeMenu}
                  className="text-gray-500 hover:text-gray-700"
                  aria-label="Close menu"
                >
                  <X size={24} />
                </button>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto py-4">
              {renderNavLinks(true)}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;