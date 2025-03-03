// import { useState } from 'react';

// const dummyEvents = [
//     {
//       _id: '1',
//       title: 'Advanced JavaScript Workshop',
//       description: 'Deep dive into modern JavaScript features, async programming, and best practices.',
//       type: 'CLASS',
//       host: { name: 'John Doe', email: 'john@example.com' },
//       startTime: '2025-02-01T10:00:00.000Z',
//       duration: 120,
//       maxParticipants: 30,
//       participants: Array(20).fill({ user: { name: 'Student' } }),
//       status: 'SCHEDULED',
//       meetingLink: 'https://zoom.us/j/123456789'
//     },
//     {
//       _id: '2',
//       title: 'React Fundamentals Q&A',
//       description: 'Interactive Q&A session covering React hooks, state management, and component patterns.',
//       type: 'QA_SESSION',
//       host: { name: 'Jane Smith', email: 'jane@example.com' },
//       startTime: '2025-02-03T15:00:00.000Z',
//       duration: 90,
//       maxParticipants: 50,
//       participants: Array(35).fill({ user: { name: 'Student' } }),
//       status: 'SCHEDULED',
//       meetingLink: 'https://zoom.us/j/987654321'
//     },
//     {
//       _id: '3',
//       title: 'Database Design Seminar',
//       description: 'Learn about database normalization, indexing strategies, and performance optimization.',
//       type: 'SEMINAR',
//       host: { name: 'Mike Wilson', email: 'mike@example.com' },
//       startTime: '2025-02-05T13:00:00.000Z',
//       duration: 180,
//       maxParticipants: 100,
//       participants: Array(75).fill({ user: { name: 'Student' } }),
//       status: 'SCHEDULED',
//       meetingLink: 'https://zoom.us/j/456789123'
//     },
//     {
//       _id: '4',
//       title: 'Web Security Best Practices',
//       description: 'Comprehensive overview of web security, common vulnerabilities, and protection strategies.',
//       type: 'CLASS',
//       host: { name: 'Sarah Brown', email: 'sarah@example.com' },
//       startTime: '2025-02-07T11:00:00.000Z',
//       duration: 150,
//       maxParticipants: 40,
//       participants: Array(38).fill({ user: { name: 'Student' } }),
//       status: 'SCHEDULED',
//       meetingLink: 'https://zoom.us/j/741852963'
//     },
//     {
//       _id: '5',
//       title: 'DevOps Fundamentals',
//       description: 'Introduction to CI/CD, containerization, and cloud deployment strategies.',
//       type: 'SEMINAR',
//       host: { name: 'Alex Johnson', email: 'alex@example.com' },
//       startTime: '2025-02-10T14:00:00.000Z',
//       duration: 240,
//       maxParticipants: 60,
//       participants: Array(45).fill({ user: { name: 'Student' } }),
//       status: 'SCHEDULED',
//       meetingLink: 'https://zoom.us/j/369258147'
//     }
//   ];

// const AddEvent = ({ onClose, onEventAdded }) => {
//   const [formData, setFormData] = useState({
//     title: '',
//     description: '',
//     type: 'CLASS',
//     startTime: '',
//     duration: '',
//     maxParticipants: '',
//   });

//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);

//   const validateForm = () => {
//     const newErrors = {};
//     if (!formData.title.trim()) {
//       newErrors.title = 'Title is required';
//     }
//     if (!formData.description.trim()) {
//       newErrors.description = 'Description is required';
//     }
//     if (!formData.startTime) {
//       newErrors.startTime = 'Start time is required';
//     } else {
//       const selectedDate = new Date(formData.startTime);
//       if (selectedDate < new Date()) {
//         newErrors.startTime = 'Start time cannot be in the past';
//       }
//     }
//     if (!formData.duration || formData.duration <= 0) {
//       newErrors.duration = 'Valid duration is required';
//     }
//     if (!formData.maxParticipants || formData.maxParticipants <= 0) {
//       newErrors.maxParticipants = 'Valid maximum participants is required';
//     }
//     return newErrors;
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//     // Clear error when user starts typing
//     if (errors[name]) {
//       setErrors(prev => ({
//         ...prev,
//         [name]: ''
//       }));
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const newErrors = validateForm();
    
//     if (Object.keys(newErrors).length > 0) {
//       setErrors(newErrors);
//       return;
//     }

//     setLoading(true);

//     try {
//       // For dummy data implementation
//       const newEvent = {
//         _id: String(dummyEvents.length + 1),
//         ...formData,
//         status: 'SCHEDULED',
//         host: {
//           name: 'Current Teacher',
//           email: 'teacher@example.com'
//         },
//         participants: [],
//         meetingLink: `https://zoom.us/j/${Math.random().toString().slice(2, 11)}`
//       };

//       // If using real API:
//       // const response = await axios.post('/api/events', formData);
//       // onEventAdded(response.data);

//       onEventAdded(newEvent);
//       onClose();
//     } catch (error) {
//       setErrors({
//         submit: 'Failed to create event. Please try again.'
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//       <div className="bg-white rounded-lg max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-2xl font-bold text-gray-800">Create New Event</h2>
//           <button
//             onClick={onClose}
//             className="text-gray-500 hover:text-gray-700"
//           >
//             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
//             </svg>
//           </button>
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-6">
//           {/* Title Input */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Title
//             </label>
//             <input
//               type="text"
//               name="title"
//               value={formData.title}
//               onChange={handleInputChange}
//               className={`w-full px-3 py-2 border rounded-md ${
//                 errors.title ? 'border-red-500' : 'border-gray-300'
//               } focus:outline-none focus:ring-2 focus:ring-blue-500`}
//               placeholder="Enter event title"
//             />
//             {errors.title && (
//               <p className="mt-1 text-sm text-red-500">{errors.title}</p>
//             )}
//           </div>

//           {/* Description Input */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Description
//             </label>
//             <textarea
//               name="description"
//               value={formData.description}
//               onChange={handleInputChange}
//               rows="4"
//               className={`w-full px-3 py-2 border rounded-md ${
//                 errors.description ? 'border-red-500' : 'border-gray-300'
//               } focus:outline-none focus:ring-2 focus:ring-blue-500`}
//               placeholder="Enter event description"
//             />
//             {errors.description && (
//               <p className="mt-1 text-sm text-red-500">{errors.description}</p>
//             )}
//           </div>

//           {/* Event Type Select */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Event Type
//             </label>
//             <select
//               name="type"
//               value={formData.type}
//               onChange={handleInputChange}
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//             >
//               <option value="CLASS">Class</option>
//               <option value="SEMINAR">Seminar</option>
//               <option value="QA_SESSION">Q&A Session</option>
//             </select>
//           </div>

//           {/* DateTime Input */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Start Time
//             </label>
//             <input
//               type="datetime-local"
//               name="startTime"
//               value={formData.startTime}
//               onChange={handleInputChange}
//               className={`w-full px-3 py-2 border rounded-md ${
//                 errors.startTime ? 'border-red-500' : 'border-gray-300'
//               } focus:outline-none focus:ring-2 focus:ring-blue-500`}
//             />
//             {errors.startTime && (
//               <p className="mt-1 text-sm text-red-500">{errors.startTime}</p>
//             )}
//           </div>

//           {/* Duration Input */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Duration (minutes)
//             </label>
//             <input
//               type="number"
//               name="duration"
//               value={formData.duration}
//               onChange={handleInputChange}
//               min="1"
//               className={`w-full px-3 py-2 border rounded-md ${
//                 errors.duration ? 'border-red-500' : 'border-gray-300'
//               } focus:outline-none focus:ring-2 focus:ring-blue-500`}
//               placeholder="Enter duration in minutes"
//             />
//             {errors.duration && (
//               <p className="mt-1 text-sm text-red-500">{errors.duration}</p>
//             )}
//           </div>

//           {/* Max Participants Input */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Maximum Participants
//             </label>
//             <input
//               type="number"
//               name="maxParticipants"
//               value={formData.maxParticipants}
//               onChange={handleInputChange}
//               min="1"
//               className={`w-full px-3 py-2 border rounded-md ${
//                 errors.maxParticipants ? 'border-red-500' : 'border-gray-300'
//               } focus:outline-none focus:ring-2 focus:ring-blue-500`}
//               placeholder="Enter maximum number of participants"
//             />
//             {errors.maxParticipants && (
//               <p className="mt-1 text-sm text-red-500">{errors.maxParticipants}</p>
//             )}
//           </div>

//           {/* Error Message */}
//           {errors.submit && (
//             <div className="text-red-500 text-sm">{errors.submit}</div>
//           )}

//           {/* Form Actions */}
//           <div className="flex justify-end space-x-4">
//             <button
//               type="button"
//               onClick={onClose}
//               className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500"
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               disabled={loading}
//               className={`px-4 py-2 text-white bg-blue-500 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
//                 loading ? 'opacity-50 cursor-not-allowed' : ''
//               }`}
//             >
//               {loading ? 'Creating...' : 'Create Event'}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default AddEvent

import axios from 'axios';
import {
    Calendar,
    Clock,
    FileText,
    Globe,
    ImagePlus,
    Link,
    Loader2Icon,
    User,
    X
} from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';

// let initialData={
//   coverImage: null,
//   eventType: 'ONLINE',
//   eventName: '',
//   startDate: '',
//   startTime: '',
//   endDate: '',
//   endTime: '',
//   externalLink: '',
//   description: '',
//   hostName: '',
//   type: 'CLASS'
// }

const AddEvent = ({onClose,addNewEvent,eventData, setEventData,eventStatus}) => {
  const [errors, setErrors] = useState({});
  const [imagePreview, setImagePreview] = useState(eventData.coverImage);
  const [working,setWorking]=useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEventData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear specific field error when user starts typing
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = {...prev};
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader=new FileReader();
      reader.onloadend=()=>{
        setEventData(prev =>({
             ...prev,coverImage:reader.result
        }));
        // Set image preview
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
      
  };
}

  const validateForm = () => {
    const newErrors = {};
    
    if (!eventData.eventName.trim()) {
      newErrors.eventName = 'Event name is required';
    }

    if (!eventData.startDate) {
      newErrors.startDate = 'Start date is required';
    }

    if (!eventData.startTime) {
      newErrors.startTime = 'Start time is required';
    }

    if (eventData.endDate && eventData.startDate) {
      const start = new Date(`${eventData.startDate} ${eventData.startTime}`);
      const end = new Date(`${eventData.endDate} ${eventData.endTime}`);
      
      if (end <= start) {
        newErrors.endDate = 'End date must be after start date';
        newErrors.endTime = 'End time must be after start time';
      }
    }

    if (!eventData.hostName.trim()) {
      newErrors.hostName = 'Host name is required';
    }

    return newErrors;
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    try {
      setWorking(true);
      const res=await axios.post(`http://localhost:5000/api/v1/events/${eventStatus}`,eventData,{withCredentials:true});
      if(res){    
        addNewEvent(res.data.event);
        toast.success(res.data.message);
        onClose();
      }
    } catch (error) {
      console.log("create event :",error);
      if(error.response?.data){
        toast.error(error.response?.data?.message);
      }
    }finally{
      setWorking(false);
    }

  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <form onSubmit={handleSubmit} className="relative w-[650px] mx-auto bg-white shadow-md rounded-lg p-6 space-y-6 max-h-[95vh] overflow-y-auto" style={{scrollbarWidth:'thin'}}>
      <button onClick={onClose} className='absolute top-4 right-4'><X className='hover:text-red-500'/></button>
        <h2 className="text-2xl font-bold text-center mb-6">Create Event</h2>
        
        {/* Cover Image Upload */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Cover Image
          </label>
          <div className="flex items-center space-x-4">
            <label className="cursor-pointer">
              <input 
                type="file" 
                accept="image/*" 
                className="hidden"
                onChange={handleImageUpload}
              />
              <div className="w-full border-2 border-dashed border-gray-300 flex items-center justify-center">
                {imagePreview ? (
                  <img 
                    src={imagePreview} 
                    alt="Preview" 
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <ImagePlus className="text-gray-400" />
                )}
              </div>
            </label>
            <p className="text-sm text-gray-500">Upload event cover image</p>
          </div>
        </div>

        {/* Event Type */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Event Platform
            </label>
            <select
              name="eventType"
              value={eventData.eventType}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="ONLINE">Online</option>
              <option value="IN_PERSON">In Person</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Event Type
            </label>
            <select
              name="type"
              value={eventData.type}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="CLASS">Class</option>
              <option value="Q&A_SESSION">Q&A Session</option>
              <option value="SEMINAR">Seminar</option>
              <option value="WORKSHOP">Workshop</option>
              <option value="BOOTCAMP">Bootcamp</option>
              <option value="WEBINAR">Webinar</option>

            </select>
          </div>
        </div>

        {/* Event Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Event Name
          </label>
          <div className="relative">
            <input
              type="text"
              name="eventName"
              value={eventData.eventName}
              onChange={handleInputChange}
              placeholder="Enter event name"
              className={`w-full px-3 py-2 pl-10 border rounded-md focus:outline-none focus:ring-2 ${
                errors.eventName 
                  ? 'border-red-500 focus:ring-red-500' 
                  : 'border-gray-300 focus:ring-blue-500'
              }`}
            />
            <Globe className="absolute left-3 top-3 text-gray-400" />
          </div>
          {errors.eventName && (
            <p className="text-red-500 text-xs mt-1">{errors.eventName}</p>
          )}
        </div>

        {/* Host Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Host Name
          </label>
          <div className="relative">
            <input
              type="text"
              name="hostName"
              value={eventData.hostName}
              onChange={handleInputChange}
              placeholder="Enter host name"
              className={`w-full px-3 py-2 pl-10 border rounded-md focus:outline-none focus:ring-2 ${
                errors.hostName 
                  ? 'border-red-500 focus:ring-red-500' 
                  : 'border-gray-300 focus:ring-blue-500'
              }`}
            />
            <User className="absolute left-3 top-3 text-gray-400" />
          </div>
          {errors.hostName && (
            <p className="text-red-500 text-xs mt-1">{errors.hostName}</p>
          )}
        </div>

        {/* Date and Time */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Start Date
            </label>
            <div className="relative">
              <input
                type="date"
                name="startDate"
                value={eventData.startDate}
                onChange={handleInputChange}
                className={`w-full px-3 py-2 pl-10 border rounded-md focus:outline-none focus:ring-2 ${
                  errors.startDate 
                    ? 'border-red-500 focus:ring-red-500' 
                    : 'border-gray-300 focus:ring-blue-500'
                }`}
              />
              <Calendar className="absolute left-3 top-3 text-gray-400" />
            </div>
            {errors.startDate && (
              <p className="text-red-500 text-xs mt-1">{errors.startDate}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Start Time
            </label>
            <div className="relative">
              <input
                type="time"
                name="startTime"
                value={eventData.startTime}
                onChange={handleInputChange}
                className={`w-full px-3 py-2 pl-10 border rounded-md focus:outline-none focus:ring-2 ${
                  errors.startTime 
                    ? 'border-red-500 focus:ring-red-500' 
                    : 'border-gray-300 focus:ring-blue-500'
                }`}
              />
              <Clock className="absolute left-3 top-3 text-gray-400" />
            </div>
            {errors.startTime && (
              <p className="text-red-500 text-xs mt-1">{errors.startTime}</p>
            )}
          </div>
        </div>

        {/* End Date and Time */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              End Date
            </label>
            <div className="relative">
              <input
                type="date"
                name="endDate"
                value={eventData.endDate}
                onChange={handleInputChange}
                className={`w-full px-3 py-2 pl-10 border rounded-md focus:outline-none focus:ring-2 ${
                  errors.endDate 
                    ? 'border-red-500 focus:ring-red-500' 
                    : 'border-gray-300 focus:ring-blue-500'
                }`}
              />
              <Calendar className="absolute left-3 top-3 text-gray-400" />
            </div>
            {errors.endDate && (
              <p className="text-red-500 text-xs mt-1">{errors.endDate}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              End Time
            </label>
            <div className="relative">
              <input
                type="time"
                name="endTime"
                value={eventData.endTime}
                onChange={handleInputChange}
                className={`w-full px-3 py-2 pl-10 border rounded-md focus:outline-none focus:ring-2 ${
                  errors.endTime 
                    ? 'border-red-500 focus:ring-red-500' 
                    : 'border-gray-300 focus:ring-blue-500'
                }`}
              />
              <Clock className="absolute left-3 top-3 text-gray-400" />
            </div>
            {errors.endTime && (
              <p className="text-red-500 text-xs mt-1">{errors.endTime}</p>
            )}
          </div>
        </div>

        {/* External Link */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            External Event Link (Optional)
          </label>
          <div className="relative">
            <input
              type="url"
              name="externalLink"
              value={eventData.externalLink}
              onChange={handleInputChange}
              placeholder="https://example.com/event"
              className="w-full px-3 py-2 pl-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Link className="absolute left-3 top-3 text-gray-400" />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description
          </label>
          <div className="relative">
            <textarea
              name="description"
              value={eventData.description}
              onChange={handleInputChange}
              rows="4"
              placeholder="Enter event description"
              className="w-full px-3 py-2 pl-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <FileText className="absolute left-3 top-3 text-gray-400" />
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-4">
          {!working ?           <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition-colors"
          >
            {
              eventStatus!=='create' ? 'Update Event':'Create Event'
            }
          </button>:
                <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition-colors"
              >
                <Loader2Icon className='animate-spin'/>
              </button>
          }

        </div>
      </form>
    </div>
  );
};

export default AddEvent;