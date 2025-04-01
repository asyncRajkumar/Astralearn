import React from 'react';
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";
import { Loader2, Layout, User, BookOpen, Award, Briefcase, GraduationCap, Code, FileText, Users, MapPin } from 'lucide-react';

// Components
import Certificate from "../components/profileComponents/Certificate";
import Course from "../components/profileComponents/Course";
import Education from "../components/profileComponents/Education";
import Experience from "../components/profileComponents/Experience";
import InternshipProfile from "../components/profileComponents/InternshipProfile";
import Posts from "../components/profileComponents/Posts";
import ProfileHeader from "../components/profileComponents/ProfileHeader";
import Skill from "../components/profileComponents/Skill";

const ProfilePage = () => {
  const { username } = useParams();
  const queryClient = useQueryClient();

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

  if (isLoading || isUserProfileLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  const isOwnProfile = authUser.username === userProfile.data.username;
  const userData = isOwnProfile ? authUser : userProfile.data;

  const handleSave = (updatedData) => {
    updateProfile(updatedData);
  };

  const SectionHeader = ({ icon: Icon, title }) => (
    <div className="flex items-center gap-3 mb-6">
      <div className="p-2 bg-blue-50 rounded-lg">
        <Icon className="w-6 h-6 text-blue-600" />
      </div>
      <h2 className="text-2xl font-semibold text-gray-800">{title}</h2>
    </div>
  );

  const Section = ({ icon, title, children }) => (
    <div className="bg-white rounded-xl shadow-sm p-6 md:p-8 transition-all duration-300 hover:shadow-md border border-gray-100">
      <SectionHeader icon={icon} title={title} />
      {children}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-12 space-y-8">
        {/* Profile Header Section */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md border border-gray-100">
          <ProfileHeader 
            userData={userData} 
            isOwnProfile={isOwnProfile} 
            onSave={handleSave} 
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            <Section icon={FileText} title="Posts">
              <Posts user={userData} />
            </Section>

            <Section icon={Code} title="Skills">
              <Skill user={userData} isOwnProfile={isOwnProfile} />
            </Section>

            {userData.type === 'Provider' && (
              <>
                <Section icon={Briefcase} title="Experience">
                  <Experience user={userData} isOwnProfile={isOwnProfile} />
                </Section>

                <Section icon={BookOpen} title="Courses">
                  <Course user={userData} isOwnProfile={isOwnProfile} />
                </Section>
              </>
            )}
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            <Section icon={GraduationCap} title="Education">
              <Education user={userData} isOwnProfile={isOwnProfile} />
            </Section>

            <Section icon={Award} title="Certificates">
              <Certificate user={userData} isOwnProfile={isOwnProfile} />
            </Section>

            {userData.type === 'Provider' && (
              <Section icon={Users} title="Internship Profile">
                <InternshipProfile user={userData} isOwnProfile={isOwnProfile} />
              </Section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;