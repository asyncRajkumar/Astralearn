import { useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { CameraIcon, Edit2Icon } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import toast from "react-hot-toast";

import NProgress from "nprogress";
import "nprogress/nprogress.css";
import EditProfile from "./EditProfile";

// Configure NProgress
NProgress.configure({
    showSpinner: false,
    minimum: 0.3,
    trickleSpeed: 200
});

const ProfileHeader = ({ userData, isOwnProfile, isFlipping }) => {
    const { data: authUser } = useQuery({ queryKey: ["authUser"] });
    const queryClient = useQueryClient();
    const bannerRef = useRef();
    const imageRef = useRef();

    const [showEdit, setShowEdit] = useState(false);
    const [showDefaultAvatar, setShowDefaultAvatar] = useState(false);
    const defaultAvatar = "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_640.png";

    useEffect(() => {
        const interval = setInterval(() => {
            setShowDefaultAvatar(prev => !prev);
        }, 5000); // Toggle every 5 seconds

        return () => clearInterval(interval);
    }, []);

    const changeBanner = () => {
        bannerRef.current.click();
    }

    const changeProfileImage = () => {
        imageRef.current.click();
    }

    const handleBannerChange = async (e, url) => {
        e.preventDefault();
        try {
            const file = e.target.files[0];
            if (!file) return toast.error("Select the file");

            NProgress.start();
            const reader = new FileReader();
            reader.readAsDataURL(file);

            reader.onload = async () => {
                const image = reader.result;
                const res = await axios.post(`http://localhost:5001/api/v1/users/${url}`, { image }, { withCredentials: true });
                if (res) {
                    toast.success(res.data?.message);
                    queryClient.invalidateQueries({ queryKey: ["authUser"] });
                    NProgress.done();
                }
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Something went wrong. Try again");
            NProgress.done();
        }
    }

    const handleEdit = () => {
        setShowEdit(true);
    }

    const onClose = () => {
        setShowEdit(false);
    }

    return (
        <div className="w-full bg-white relative">
            {
                (authUser?._id === userData?._id) && (
                    <>
                        <div className="absolute right-4 top-56" title="Edit Profile">
                            <Edit2Icon onClick={handleEdit} className="size-5 hover:text-red-600 cursor-pointer" />
                        </div>
                        {showEdit && <EditProfile userData={authUser} onClose={onClose} />}
                    </>
                )
            }
            <div className="relative w-full h-44 mb-20">
                <img src={userData?.bannerImg} className="w-full h-full object-cover" alt="Banner" />
                <div className={`w-32 h-32 absolute rounded-full ml-2 top-32 ${isFlipping ? 'animate-coin-flip' : ''}`}>
                    <img 
                        src={showDefaultAvatar ? defaultAvatar : userData?.profilePicture} 
                        className="w-full h-full rounded-full object-cover" 
                        alt="Profile" 
                    />
                    {isOwnProfile && (
                        <div 
                            onClick={changeProfileImage}  
                            title="Edit Profile Picture" 
                            className="w-32 h-32 flex justify-center items-center absolute rounded-full inset-0 opacity-0 hover:opacity-100 cursor-pointer bg-white bg-opacity-0 hover:bg-opacity-50"
                        >
                            <CameraIcon className="m-auto" />
                        </div>
                    )}
                </div>
                {isOwnProfile && (
                    <div 
                        onClick={changeBanner} 
                        title="Update Banner Image" 
                        className="w-12 h-12 flex justify-center items-center absolute rounded-full right-3 -bottom-3 opacity-30 hover:opacity-100 cursor-pointer bg-white bg-opacity-60"
                    >
                        <CameraIcon className="m-auto" />
                    </div>
                )}
                <input type="file" hidden accept="image/*" ref={bannerRef} onChange={(e) => handleBannerChange(e, "changeBanner")} />
                <input type="file" hidden accept="image/*" ref={imageRef} onChange={(e) => handleBannerChange(e, "changeProfileImage")} />
            </div>
            <div className="px-4">
                <div className="flex justify-between">
                    <p className="font-semibold text-lg">
                        {userData?.name} | {userData?.dream} <span className="pl-1 text-gray-500 text-sm font-normal">{userData?.type}</span>
                    </p>
                    <p className="font-semibold text-lg">{userData?.universityName}</p>
                </div>
                <p>{userData?.bio}</p>
                <p>{userData?.location}</p>
                <hr className="border border-gray-500 my-2" />
                <h2 className="font-bold">About</h2>
                <p className="text-justify pb-2">{userData?.about}</p>
                <p className="text-justify pb-2 font-semibold font-mono">
                    <span className="font-semibold">Email :</span> {userData?.email}
                </p>
                <p className="text-justify pb-2 font-semibold font-mono">
                    <span className="font-semibold">Phone :</span> {userData?.phone}
                </p>
            </div>

            {/* Add the animation style */}
            <style jsx global>{`
                @keyframes coin-flip {
                    0% { transform: rotateY(0); }
                    50% { transform: rotateY(90deg); }
                    100% { transform: rotateY(0); }
                }
                .animate-coin-flip {
                    animation: coin-flip 0.6s ease-out;
                }
            `}</style>
        </div>
    )
}

export default ProfileHeader;