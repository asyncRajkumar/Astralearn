// import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
// import { useParams } from "react-router-dom";
// import { axiosInstance } from "../lib/axios";

// import { useState } from "react";
// import toast from "react-hot-toast";
// import AboutSection from "../components/AboutSection";
// import EducationSection from "../components/EducationSection";
// import ExperienceSection from "../components/ExperienceSection";
// import ProfileHeader from "../components/ProfileHeader";
// import ProfileNavbar from "../components/ProfileNavbar";
// import SkillsSection from "../components/SkillsSection";


// const ProfilePage = () => {
// 	const { username } = useParams();
// 	const queryClient = useQueryClient();

// 	const [activeNav,setActiveNav]=useState('about');

// 	const { data: authUser, isLoading } = useQuery({
// 		queryKey: ["authUser"],
// 	});

// 	const { data: userProfile, isLoading: isUserProfileLoading } = useQuery({
// 		queryKey: ["userProfile", username],
// 		queryFn: () => axiosInstance.get(`/users/${username}`),
// 	});

// 	const { mutate: updateProfile } = useMutation({
// 		mutationFn: async (updatedData) => {
// 			await axiosInstance.put("/users/profile", updatedData);
// 		},
// 		onSuccess: () => {
// 			toast.success("Profile updated successfully");
// 			queryClient.invalidateQueries(["userProfile", username]);
// 		},
// 	});

// 	if (isLoading || isUserProfileLoading) return null;

// 	const isOwnProfile = authUser.username === userProfile.data.username;
// 	const userData = isOwnProfile ? authUser : userProfile.data;

// 	const handleSave = (updatedData) => {
// 		updateProfile(updatedData);
// 	};

// 	return (
// 		<div className='max-w-4xl mx-auto p-4'>
// 			<ProfileHeader userData={userData} isOwnProfile={isOwnProfile} onSave={handleSave} />
// 			<hr className="border-b-2 border-slate-950"/>
// 			<ProfileNavbar activeNav={activeNav} userData={userData} isOwnProfile={isOwnProfile} onSave={handleSave} setActiveNav={setActiveNav}/>
// 			{
// 				activeNav === 'about' && <AboutSection userData={userData} isOwnProfile={isOwnProfile} onSave={handleSave} />
// 			}
// 			{
// 			 activeNav === 'experience' && <ExperienceSection userData={userData} isOwnProfile={isOwnProfile} onSave={handleSave} />
// 			}	
// 			{
// 			 activeNav === 'education' && <EducationSection userData={userData} isOwnProfile={isOwnProfile} onSave={handleSave} />
// 			}
// 			{
// 			  activeNav === 'skills' && <SkillsSection userData={userData} isOwnProfile={isOwnProfile} onSave={handleSave} />
// 			}

// 		</div>
// 	);
// };
// export default ProfilePage;

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { axiosInstance } from "../lib/axios";

import { useState } from "react";
import toast from "react-hot-toast";
import AboutSection from "../components/AboutSection";
import EducationSection from "../components/EducationSection";
import ProfileHeader from "../components/ProfileHeader";
import ProfileNavbar from "../components/ProfileNavbar";
import CourseSection from "../components/profileComponents/CourseSection";
// import DreamCareerSection from "../components/profileComponents/DreamCareerSection";
import ChatRoom from "../components/ChatRoom";
import FollowersSection from "../components/profileComponents/FollowersSection";
import FriendsSection from "../components/profileComponents/FriendsSection";
// import MentorSection from "../components/profileComponents/MentorSection";

const ProfilePage = () => {
  const { username } = useParams();
  const queryClient = useQueryClient();

  const [activeNav, setActiveNav] = useState("myinfo");

  const { data: authUser, isLoading } = useQuery({
    queryKey: ["authUser"],
  });

  const { data: userProfile, isLoading: isUserProfileLoading } = useQuery({
    queryKey: ["userProfile", username],
    queryFn: () => axiosInstance.get(`/users/${username}`),
  });

  const { mutate: updateProfile } = useMutation({
    mutationFn: async (updatedData) => {
      await axiosInstance.put("/users/profile", updatedData);
    },
    onSuccess: () => {
      toast.success("Profile updated successfully");
      queryClient.invalidateQueries(["userProfile", username]);
    },
  });

  if (isLoading || isUserProfileLoading) return null;

  const isOwnProfile = authUser.username === userProfile.data.username;
  const userData = isOwnProfile ? authUser : userProfile.data;

  const handleSave = (updatedData) => {
    updateProfile(updatedData);
  };

  const dummyUserData = {
	username: "john_doe",
	fullName: "John Doe",
	avatar: "https://via.placeholder.com/150", // Replace with a valid image URL if needed
	bio: "Aspiring software engineer with a passion for problem-solving and innovation.",
	dreamCareer: "Full-Stack Developer at a leading tech company",
	educationalBackground: [
	  {
		degree: "Bachelor of Science in Computer Science",
		institution: "University of Techland",
		year: "2024",
	  },
	  {
		degree: "High School Diploma",
		institution: "Tech Valley High School",
		year: "2020",
	  },
	],
	friends: [
	  {
		id: 1,
		name: "Jane Smith",
		avatar: "https://via.placeholder.com/50",
	  },
	  {
		id: 2,
		name: "Michael Brown",
		avatar: "https://via.placeholder.com/50",
	  },
	  {
		id: 3,
		name: "Emily White",
		avatar: "https://via.placeholder.com/50",
	  },
	],
	followers: [
	  {
		id: 1,
		name: "Alice Johnson",
		avatar: "https://via.placeholder.com/50",
		type: "Person",
	  },
	  {
		id: 2,
		name: "Tech Innovations",
		avatar: "https://via.placeholder.com/50",
		type: "Page",
	  },
	  {
		id: 3,
		name: "David Lee",
		avatar: "https://via.placeholder.com/50",
		type: "Person",
	  },
	],
	mentors: [
	  {
		id: 1,
		name: "Dr. Sarah Connor",
		avatar: "https://via.placeholder.com/50",
		expertise: "Artificial Intelligence",
	  },
	  {
		id: 2,
		name: "Prof. Alan Turing",
		avatar: "https://via.placeholder.com/50",
		expertise: "Cryptography",
	  },
	],
	courses: [
	  {
		id: 1,
		title: "React for Beginners",
		provider: "Coursera",
		link: "https://www.coursera.org",
	  },
	  {
		id: 2,
		title: "Advanced Node.js",
		provider: "Udemy",
		link: "https://www.udemy.com",
	  },
	  {
		id: 3,
		title: "Machine Learning Basics",
		provider: "edX",
		link: "https://www.edx.org",
	  },
	],
  };
  

  

  return (
    <div className="max-w-4xl mx-auto p-4">
      <ProfileHeader userData={userData} isOwnProfile={isOwnProfile} onSave={handleSave} />
      <hr className="border-b-2 border-slate-950" />
      <ProfileNavbar
        activeNav={activeNav}
        userData={userData}
        isOwnProfile={isOwnProfile}
        onSave={handleSave}
        setActiveNav={setActiveNav}
      />
      {activeNav === "myinfo" && 
	  <>
		<AboutSection userData={userData} isOwnProfile={isOwnProfile} onSave={handleSave} />
		{/* <DreamCareerSection userData={userData} isOwnProfile={isOwnProfile} /> */}
		<EducationSection userData={userData} isOwnProfile={isOwnProfile} onSave={handleSave} />
	  </>

	  }
      {/* {activeNav === "about" && <AboutSection userData={userData} isOwnProfile={isOwnProfile} onSave={handleSave} />}
      {activeNav === "dreamCareer" && <DreamCareerSection userData={userData} isOwnProfile={isOwnProfile} />}
      {activeNav === "education" && <EducationSection userData={userData} isOwnProfile={isOwnProfile} onSave={handleSave} />} */}
      {activeNav === "friends" && <FriendsSection userData={dummyUserData} />}
      {activeNav === "followers" && <FollowersSection userData={dummyUserData} />}
      {/* {activeNav === "mentors" && <MentorSection userData={dummyUserData} />} */}
      {activeNav === "courses" && <CourseSection />}
      {activeNav === "chats" && <ChatRoom />}
    </div>
  );
};

export default ProfilePage;

