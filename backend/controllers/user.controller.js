// import cloudinary from "../lib/cloudinary.js";
import Course from "../models/course.Model.js";
import User from "../models/user.model.js";

export const getSuggestedConnections = async (req, res) => {
	try {
		const currentUser = await User.findById(req.user._id).select("connections");

		// find users who are not already connected, and also do not recommend our own profile!! right?
		const suggestedUser = await User.find({
			_id: {
				$ne: req.user._id,
				$nin: currentUser.connections,
			},
		})
			.select("name username profilePicture headline")
			.limit(3);

		res.json(suggestedUser);
	} catch (error) {
		console.error("Error in getSuggestedConnections controller:", error);
		res.status(500).json({ message: "Server error" });
	}
};

export const getPublicProfile = async (req, res) => {
	try {
		const user = await User.findOne({ username: req.params.username }).select("-password").populate('connections');

		if (!user) {
			return res.status(404).json({ message: "User not found" });
		}
       
		res.json(user);
	} catch (error) {
		console.error("Error in getPublicProfile controller:", error);
		res.status(500).json({ message: "Server error" });
	}
};

export const updateProfile = async (req, res) => {
	try {
		const allowedFields = [
			"name",
			"username",
			"headline",
			"about",
			"location",
			"profilePicture",
			"bannerImg",
			"skills",
			"experience",
			"education",
		];



		const updatedData = {};

		for (const field of allowedFields) {
			if (req.body[field]) {
				updatedData[field] = req.body[field];
			}
		}

		// //Upload on cloudinary
		// if (req.body.profilePicture) {
		// 	const result = await cloudinary.uploader.upload(req.body.profilePicture);
		// 	updatedData.profilePicture = result.secure_url;
		// }

		// if (req.body.bannerImg) {
		// 	const result = await cloudinary.uploader.upload(req.body.bannerImg);
		// 	updatedData.bannerImg = result.secure_url;
		// }

		const user = await User.findByIdAndUpdate(req.user._id, { $set: updatedData }, { new: true }).select(
			"-password"
		);

		res.json(user);
	} catch (error) {
		console.error("Error in updateProfile controller:", error);
		res.status(500).json({ message: "Server error" });
	}
};

export const getAllCourses=async(req,res)=>{
	try {
		const userId=req.params.userId;
		const courses=await Course.find({user:userId});
		res.status(200).json({status:'success',courses});
	} catch (error) {
		console.error("Error in getAllCourses controller:", error);
		res.status(500).json({ message: "Server error" });
	}
}

export const addCourse=async(req,res)=>{
	try {
		const {name,duration,fee,isOnline,description}=req.body;
		if(!name || !duration || !fee || !description){
			res.status(400).json({status:"fail",message:"All field are required"});
		}
		const user=await User.findById(req.user._id);
		if(!user) return res.status(404).json({status:"fail",message:"User Not found"});

		const newcourse=new Course({
			user:req.user._id,
			name,
			duration,
			fee,
			isOnline,
			description
		});
        
		const result=await newcourse.save();
		user.courses.push(result._id);
		await user.save();
		res.status(200).json({status:'success',newcourse:result});

	} catch (error) {
		console.error("Error in addCourse controller:", error);
		res.status(500).json({ message: "Server error" });
	}
}


export const updateCourse=async(req,res)=>{
	try {
		const {name,duration,fee,isOnline,description,courseId}=req.body;
		if(!name || !duration || !fee || !description){
			res.status(400).json({status:"fail",message:"All field are required"});
		}
		const result=await Course.findByIdAndUpdate({_id:courseId},{$set:{name,duration,fee,isOnline,description}},{new:true});
	
		res.status(200).json({status:'success',message:"Course Updated",updatedCourse:result});

	} catch (error) {
		console.error("Error in updateCourse controller:", error);
		res.status(500).json({ message: "Server error" });
	}
}

export const deleteCourse=async(req,res)=>{
	try {
		const {courseId}=req.body;

		const result=await Course.findByIdAndDelete({_id:courseId});
		if(result){
			const user=await User.findByIdAndUpdate(req.user._id,{$pull:{courses:courseId}},{new:true});
		}
	
		res.status(200).json({status:'success',message:"Course Updated",updatedCourse:result});

	} catch (error) {
		console.error("Error in updateCourse controller:", error);
		res.status(500).json({ message: "Server error" });
	}}

