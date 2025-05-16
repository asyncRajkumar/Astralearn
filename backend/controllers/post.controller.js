import { sendCommentNotificationEmail } from "../emails/emailHandlers.js";
import cloudinary from "../lib/cloudinary.js";
import Notification from "../models/notification.model.js";
import Post from "../models/post.model.js";
import Comment from "../models/comment.model.js";

export const getFeedPosts = async (req, res) => {
	try {
		const posts = await Post.find({ author: { $in: [...req.user.connections, req.user._id] } })
			.populate("author", "name username profilePicture headline")
			.populate({
				path: "comments",
				populate: { path: "userId", select: "name profilePicture" }
			})
			.sort({ createdAt: -1 });

		res.status(200).json(posts);
	} catch (error) {
		console.error("Error in getFeedPosts controller:", error);
		res.status(500).json({ message: "Server error" });
	}
};

export const createPost = async (req, res) => {
	try {
		const { content, image } = req.body;
		let newPost;
		if (image) {
			// const imgResult = await cloudinary.uploader.upload(image);
			newPost = new Post({
				author: req.user._id,
				content,
				// image: imgResult.secure_url,
				image: image
			});
		} else {
			newPost = new Post({
				author: req.user._id,
				content,
			});
		}


		// //Upload on cloudinary
		// if (image) {
		// 	const imgResult = await cloudinary.uploader.upload(image);
		// 	newPost = new Post({
		// 		author: req.user._id,
		// 		content,
		// 		image: imgResult.secure_url,
		// 	});
		// } else {
		// 	newPost = new Post({
		// 		author: req.user._id,
		// 		content,
		// 	});
		// }

		await newPost.save();

		res.status(201).json(newPost);
	} catch (error) {
		console.error("Error in createPost controller:", error.message);
		res.status(500).json({ message: "Server error" });
	}
};

export const deletePost = async (req, res) => {
	try {
		const postId = req.params.id;
		const userId = req.user._id;

		const post = await Post.findById(postId);

		if (!post) {
			return res.status(404).json({ message: "Post not found" });
		}

		// check if the current user is the author of the post
		if (post.author.toString() !== userId.toString()) {
			return res.status(403).json({ message: "You are not authorized to delete this post" });
		}

		// delete the image from cloudinary as well!
		if (post.image) {
			await cloudinary.uploader.destroy(post.image.split("/").pop().split(".")[0]);
		}

		await Post.findByIdAndDelete(postId);

		res.status(200).json({ message: "Post deleted successfully" });
	} catch (error) {
		console.log("Error in delete post controller", error.message);
		res.status(500).json({ message: "Server error" });
	}
};

export const getPostById = async (req, res) => {
	try {
		const postId = req.params.id;
		const post = await Post.findById(postId)
			.populate("author", "name username profilePicture headline")
			.populate("comments.user", "name profilePicture username headline");

		res.status(200).json(post);
	} catch (error) {
		console.error("Error in getPostById controller:", error);
		res.status(500).json({ message: "Server error" });
	}
};

export const createComment = async (req, res) => {
	try {
		const postId = req.params.id;
		const { content } = req.body;

		// 1. Create the comment document
		const newComment = await Comment.create({
			postId,
			userId: req.user._id,
			text: content,
		});

		// 2. Push the comment's _id to the post's comments array
		await Post.findByIdAndUpdate(
			postId,
			{ $push: { comments: newComment._id } },
			{ new: true }
		);

		// Optionally, populate the comment's user for the response
		await newComment.populate("userId", "name profilePicture");

		// create a notification if the comment owner is not the post owner
		const post = await Post.findById(postId).populate("author", "name email username headline profilePicture");
		if (post.author._id.toString() !== req.user._id.toString()) {
			const newNotification = new Notification({
				recipient: post.author,
				type: "comment",
				relatedUser: req.user._id,
				relatedPost: postId,
			});

			await newNotification.save();

			try {
				const postUrl = process.env.CLIENT_URL + "/post/" + postId;
				await sendCommentNotificationEmail(
					post.author.email,
					post.author.name,
					req.user.name,
					postUrl,
					content
				);
			} catch (error) {
				console.log("Error in sending comment notification email:", error);
			}
		}

		res.status(201).json(newComment);
	} catch (error) {
		console.error("Error in createComment controller:", error);
		res.status(500).json({ message: "Server error" });
	}
};

export const likePost = async (req, res) => {
	try {
		const postId = req.params.id;
		const post = await Post.findById(postId);
		const userId = req.user._id;

		if (post.likes.includes(userId)) {
			// unlike the post
			post.likes = post.likes.filter((id) => id.toString() !== userId.toString());
		} else {
			// like the post
			post.likes.push(userId);
			// create a notification if the post owner is not the user who liked
			if (post.author.toString() !== userId.toString()) {
				const newNotification = new Notification({
					recipient: post.author,
					type: "like",
					relatedUser: userId,
					relatedPost: postId,
				});

				await newNotification.save();
			}
		}

		await post.save();

		res.status(200).json(post);
	} catch (error) {
		console.error("Error in likePost controller:", error);
		res.status(500).json({ message: "Server error" });
	}
};


////////Based on figma design //////
//get user posts with user id 
export const userPosts = async (req,res) => {
	try {
		const { userId } = req.params;
		const posts = await Post.find({author:userId}).populate('author','name type profilePicture bio').sort({createdAt:-1});
		return res.status(200).json({status:"success",posts});
	} catch (error) {
		console.error('userPosts Error:', error);
		res.status(500).json({ status: "error", message: 'Failed to get posts' });
	}
}