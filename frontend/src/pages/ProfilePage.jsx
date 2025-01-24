import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { axiosInstance } from "../lib/axios";

import { useState } from "react";
import toast from "react-hot-toast";
import AboutSection from "../components/AboutSection";
import ChatRoom from "../components/ChatRoom";
import EducationSection from "../components/EducationSection";
import ProfileHeader from "../components/ProfileHeader";
import ProfileNavbar from "../components/ProfileNavbar";
import CourseSection from "../components/profileComponents/CourseSection";
import FollowersSection from "../components/profileComponents/FollowersSection";
import SkillsSection from "../components/seeker/SkillsSection";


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
      {(activeNav === "myinfo" && userData.type==='Provider') &&
	  <>
		<AboutSection userData={userData} isOwnProfile={isOwnProfile} onSave={handleSave} />
		<EducationSection userData={userData} isOwnProfile={isOwnProfile} onSave={handleSave} />
	  </>}
	  {
		(activeNav === "myinfo" && userData.type==='Seeker') && 
		<>
		<AboutSection userData={userData} isOwnProfile={isOwnProfile} onSave={handleSave} />
		<EducationSection userData={userData} isOwnProfile={isOwnProfile} onSave={handleSave} />
        <SkillsSection userData={userData} isOwnProfile={isOwnProfile} onSave={handleSave} />
	  </>
	  }
	   

      {activeNav === "followers" && <FollowersSection userData={userData} />}
      {activeNav === "courses" && <CourseSection userData={userData} isOwnProfile={isOwnProfile}/>}
      {activeNav === "chats" && <ChatRoom />}

    </div>
  );
};

export default ProfilePage;

