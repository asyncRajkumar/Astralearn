// import cloudinary from "../lib/cloudinary.js";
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

export const getAllUsers = async (req, res) => {
	try {
		const users = await User.find({}, "-password"); // Exclude password
		res.status(200).json({ status: "success", users });
	} catch (error) {
		res.status(500).json({ status: "error", message: error.message });
	}
};


export const getPublicProfile = async (req, res) => {
	try {
		const user = await User.findOne({ username: req.params.username }).select("-password")
			.populate('connections');
		// .populate('education')
		// .populate('certificate')
		// .populate('experience')
		// .populate('skills')
		// .populate('courses')

		if (!user) {
			return res.status(404).json({ message: "User not found" });
		}

		res.json(user);
	} catch (error) {
		console.error("Error in getPublicProfile controller:", error);
		res.status(500).json({ message: "Server error" });
	}
};

//Profile as of figma design

export const updateBanner = async (req, res) => {
	try {
		const { image } = req.body;
		// //Upload on cloudinary
		// if (req.body.profilePicture) {
		// 	const result = await cloudinary.uploader.upload(req.body.profilePicture);
		// 	updatedData.profilePicture = result.secure_url;
		// }

		// if (req.body.bannerImg) {
		// 	const result = await cloudinary.uploader.upload(req.body.bannerImg);
		// 	updatedData.bannerImg = result.secure_url;
		// }

		const user = await User.findByIdAndUpdate(req.user._id, { $set: { bannerImg: image } }, { new: true }).select(
			"-password"
		);

		res.status(200).json({ status: "success", message: "Banner updated successfully", userData: user });
	} catch (error) {
		console.error("Error in updateBanner controller:", error);
		res.status(500).json({ message: "Server error" });
	}
};

export const updateProfileImage = async (req, res) => {
	try {
		const { image } = req.body;
		// //Upload on cloudinary
		// if (req.body.profilePicture) {
		// 	const result = await cloudinary.uploader.upload(req.body.profilePicture);
		// 	updatedData.profilePicture = result.secure_url;
		// }

		// if (req.body.bannerImg) {
		// 	const result = await cloudinary.uploader.upload(req.body.bannerImg);
		// 	updatedData.bannerImg = result.secure_url;
		// }

		const user = await User.findByIdAndUpdate(req.user._id, { $set: { profilePicture: image } }, { new: true }).select(
			"-password"
		);

		res.status(200).json({ status: "success", message: "Profile Image updated successfully", userData: user });
	} catch (error) {
		console.error("Error in updateProfileImage controller:", error);
		res.status(500).json({ message: "Server error" });
	}
};

export const updateProfileInfo = async (req, res) => {
	try {
		const allowedFields = [
			"name",
			"dream",
			"headline",
			"about",
			"location",
			"phone",
			"universityName",
			"bio"
		];

		console.log("req.data :", req.body)

		const { name, dream, headline, about, location, phone, bio, universityName } = req.body;


		const user = await User.findByIdAndUpdate(req.user._id, { $set: { name, dream, headline, about, location, phone, bio, universityName } }, { new: true }).select(
			"-password"
		);

		res.status(200).json({ status: "success", message: "Profile updated successfully", user });
	} catch (error) {
		console.error("Error in updateProfile controller:", error);
		res.status(500).json({ message: "Server error" });
	}
};

