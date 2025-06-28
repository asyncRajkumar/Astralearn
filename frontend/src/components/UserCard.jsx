import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { axiosInstance } from "../lib/axios";

function UserCard({ user, isConnection }) {
  const [isPending, setIsPending] = useState(false);
  const [isLoadingStatus, setIsLoadingStatus] = useState(true);

  const sendRequest = async () => {
    setIsPending(true);
    try {
      const res = await axiosInstance.post(`/connections/request/${user._id}`);
      toast.success("Connection request sent!");
      // console.log(res.data);
    } catch (err) {
      console.error(err.message);
      toast.error(err.message);
      setIsPending(false);
    }
  };

  useEffect(() => {
    const checkConnectionStatus = async () => {
      if (isConnection) {
        setIsLoadingStatus(false);
        return;
      }

      try {
        const res = await axiosInstance.get(`/connections/status/${user._id}`);
        setIsPending(res.data?.status === "pending");
        setIsLoadingStatus(false);
      } catch (err) {
        console.error(err);
        setIsLoadingStatus(false);
      }
    };

    checkConnectionStatus();
  }, [user._id, isConnection]);

  if (isLoadingStatus) {
    return (
      <div className='bg-white rounded-lg shadow p-4 flex flex-col items-center'>
        <div className="animate-pulse flex flex-col items-center w-full">
          <div className="rounded-full bg-gray-200 h-24 w-24 mb-4"></div>
          <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="h-10 bg-gray-200 rounded w-full"></div>
        </div>
      </div>
    );
  }

  return (
    <div className='bg-white rounded-lg shadow p-4 flex flex-col items-center transition-all hover:shadow-md'>
      <Link to={`/profile/${user.username}`} className='flex flex-col items-center'>
        <img
          src={user.profilePicture || "/avatar.png"}
          alt={user.name}
          className='w-24 h-24 rounded-full object-cover mb-4'
        />
        <h3 className='font-semibold text-lg text-center'>{user.name}</h3>
      </Link>
      <p className='text-gray-600 text-center'>{user.headline}</p>
      <p className='text-sm text-gray-500 mt-2'>{user.connections?.length} connections</p>
      <button
        onClick={sendRequest}
        disabled={isConnection || isPending}
        className={`mt-4 px-4 py-2 rounded-md transition-colors w-full ${
          isConnection
            ? "bg-gray-300 text-gray-600 cursor-default"
            : isPending
              ? "bg-yellow-500 text-white cursor-wait"
              : "bg-primary text-white hover:bg-primary-dark"
        }`}
      >
        {isConnection ? "Connected" : isPending ? "Pending" : "Connect"}
      </button>
    </div>
  );
}

export default UserCard;