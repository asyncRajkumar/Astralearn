import { useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { LoaderCircleIcon, X } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";

const EditProfile = ({ userData, onClose }) => {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    name: userData.name,
    dream: userData.dream,
    phone: userData.phone,
    headline: userData.headline,
    location: userData.location,
    bio: userData.bio,
    about: userData.about,
    universityName: userData.universityName || ''
  });

  const [updating, setUpdating] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSave = async () => {
    try {
      setUpdating(true);
      if (!formData.name || formData.name === '') return toast.error("Name field is required");
      const res = await axios.post("http://localhost:5001/api/v1/users/updateProfile", formData, { withCredentials: true });
      if (res) {
        toast.success(res.data.message);
        queryClient.invalidateQueries({ queryKey: ["authUser"] });
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong. Try again");
    } finally {
      setUpdating(false);
    }
    onClose(); // Close modal after save
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-lg p-6 w-full max-w-lg shadow-lg flex flex-col" style={{ maxHeight: '90vh' }}>
        {/* Modal Header */}
        <div className="flex justify-between items-center border-b pb-2 mb-4">
          <h2 className="text-xl font-semibold">Edit Profile</h2>
          <X className="cursor-pointer text-gray-500 hover:text-gray-700" onClick={onClose} />
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1 space-y-3 pr-2">
          {["name", "dream", "phone", "headline", "universityName", "location", "bio", "about"].map((field) => (
            <div key={field} className="mb-3">
              <label className="block text-sm font-medium capitalize">{field === 'universityName' ? 'University/Institution Name' : field}</label>
              {field === 'bio' || field === 'about' ? (
                <textarea
                  name={field}
                  value={formData[field] || ""}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]"
                />
              ) : (
                <input
                  type="text"
                  name={field}
                  value={formData[field] || ""}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              )}
            </div>
          ))}
        </div>

        {/* Fixed Footer with Save Button */}
        <div className="pt-4 border-t mt-4">
          {updating ? (
            <button
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 text-center"
              disabled
            >
              <LoaderCircleIcon className="animate-spin mx-auto" />
            </button>
          ) : (
            <button
              onClick={handleSave}
              className="w-full bg-blue-600 text-white py-2 cursor-pointer rounded-lg hover:bg-blue-700"
            >
              Save Changes
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default EditProfile;