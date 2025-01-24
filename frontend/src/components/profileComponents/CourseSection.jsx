import axios from 'axios';
import { Pencil, PlusCircle, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const CourseForm = ({ onSubmit, onCancel, initialData, isEditing }) => {
  const [formData, setFormData] = useState(initialData);
  console.log("initial data :",initialData)
  const handleSubmit = async(e) => {
    e.preventDefault();
    const {name,duration,fee,description}=formData;
    if(!name.trim() || !duration.trim() || !fee.trim() || !description.trim()){
      return alert('All field are required');
    }
    const res=await axios.post('http://localhost:5000/api/v1/users/addCourse',formData,{withCredentials:true});
    console.log("add course res :",res);
    if(res){
      onCancel();
      onSubmit(res.data?.newCourse);
      setFormData(initialData);
    }
    onSubmit(formData);
  };

  const handleSaveChanges=async(e)=>{
      e.preventDefault();
      try {
        const {name,duration,fee,description}=formData;
        if(!name.trim() || !duration.trim() || !fee.trim() || !description.trim()){
          return alert('All field are required');
        }
        const res=await axios.post('http://localhost:5000/api/v1/users/updateCourse',{...formData,courseId:initialData._id},{withCredentials:true});
        console.log("add course res :",res);
        if(res){
          onCancel();
          onSubmit(res.data?.updatedCourse);
          setFormData({
            name: "",
            duration: "",
            fee: "",
            isOnline: false,
            description: ""
          });
        }
      onSubmit(formData);
      } catch (error) {
        console.log("handleSaveChanges error:",error);
      }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Course Name</label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Duration</label>
        <input
          type="text"
          value={formData.duration}
          onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Fee</label>
        <input
          type="text"
          value={formData.fee}
          onChange={(e) => setFormData({ ...formData, fee: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 h-24"
          required
        />
      </div>

      <div className="flex items-center gap-2">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={formData.isOnline}
            onChange={(e) => setFormData({ ...formData, isOnline: e.target.checked })}
            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <span className="text-sm font-medium text-gray-700">Online Course</span>
        </label>
      </div>

      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Cancel
        </button>
        {
          isEditing ?<button
          onClick={handleSaveChanges}
          className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
           Save Changes
        </button>:
           <button
           type="submit"
           className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
         >
          Add Course
          </button>

        }
      </div>
    </form>
  );
};

const CourseSection = ({userData, isOwnProfile}) => {
  const [courses, setCourses] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    name: "",
    duration: "",
    fee: "",
    isOnline: false,
    description: ""
  };
  
  const getAllCourses=async()=>{
    try {
      const res=await axios.get(`http://localhost:5000/api/v1/users/allCourses/${userData._id}`,{withCredentials:true});
      setCourses(res?.data?.courses);
      console.log("getAllCourses :",res);
    } catch (error) {
      console.log("getAllCourses Error :",error)
    }
  }

  const handleAddCourse = async(formData) => {
      setCourses([...courses, { ...formData }]);
      setIsModalOpen(false);
    
  };

  const handleEditCourse = (formData) => {
    setCourses(courses.map(course => 
      course._id === editingId ? { ...formData} : course
    ));
    setEditingId(null);
  };

  const startEdit = (course) => {
    setEditingId(course._id);
  };

  const deleteCourse = async(id) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      try {
        const res=await axios.post('http://localhost:5000/api/v1/users/deleteCourse',{courseId:id},{withCredentials:true});
        if(res){
          setCourses(courses.filter(course => course._id !== id));
        }
      } catch (error) {
        console.log("getAllCourses Error :",error)
      }
    }
  };

  useEffect(()=>{
     getAllCourses();
  },[])

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Courses</h2>
        {
          userData.type==='Provider' && (
            <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <PlusCircle className="w-4 h-4" />
            Add Course
          </button>
          )
        }
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Add New Course</h3>
              <button 
                onClick={() => setIsModalOpen(false)} 
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <CourseForm 
              onSubmit={handleAddCourse} 
              onCancel={() => setIsModalOpen(false)}
              initialData={emptyForm}
              isEditing={false}
            />
          </div>
        </div>
      )}

        {courses?.map((course) => (
          <div key={course._id} className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
            {editingId === course._id ? (
              <div className="p-4">
                <CourseForm
                  onSubmit={handleEditCourse}
                  onCancel={() => setEditingId(null)}
                  initialData={course}
                  isEditing={true}
                />
              </div>
            ) : (
              <div>
                <div className="p-4 border-b border-gray-200">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{course.name}</h3>
                      <p className="text-sm text-gray-600">Duration: {course.duration}</p>
                    </div>
                    {
                      (isOwnProfile && userData.type==='Provider') && (
                        <div className="flex gap-2">
                        <button
                          onClick={() => startEdit(course)}
                          className="p-1 text-gray-500 hover:text-blue-600"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => deleteCourse(course._id)}
                          className="p-1 text-gray-500 hover:text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      )
                    }

                  </div>
                </div>
                <div className="p-4">
                  <p className="text-sm text-gray-600 mb-4">{course.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-gray-900">{course.fee}</span>
                    <span className={`text-sm px-2 py-1 rounded-full ${
                      course.isOnline 
                        ? 'bg-green-100 text-green-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {course.isOnline ? 'Online' : 'In-Person'}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
  );
};

export default CourseSection;