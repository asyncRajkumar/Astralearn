import Chat from "../models/chat.model.js";

const accessChat = async (req, res) => {
    try {
        // used to either retrieve an existing one-on-one chat between two users or create a new chat if none exists
        const { userId } = req.body;
        console.log("userId :",userId)
        let chat = await Chat.findOne({ isGroupChat: false, users: { $all: [req.user._id, userId] } }).populate('users', '-password').populate('latestMessage');
        if (chat) {
            return res.status(200).json({chat,message: "Webcome back in your chat"});
        }

        // create a new chat 
        chat = await Chat.create({
            chatName: 'Sender',
            isGroupChat: false,
            users: [req.user._id, userId],
        });
        chat = (await chat.populate('users', '-password'));
        res.status(201).json({ chat: chat,message: "New chat started"});
    } catch (error) {
        console.log("accessChat :", error.message);
        res.status(500).json({ status: 'error', message: "Internal Server error!" });
    }
}

const createGroupChat = async (req, res) => {
    try {
        const { name, users } = req.body;
        if (!name || !users || users.length < 2) {
            return res.status(400).json({
              success: false,
              message: "Please provide group name and at least 2 users"
            });
          }
        const groupChat = await Chat.create({
            chatName: name,
            isGroupChat: true,
            users: [...users, req.user._id],
            groupAdmin: req.user._id
        });

        const fullGroupChat = await Chat.findOne({ _id: groupChat._id }).populate('users', '-password').populate('groupAdmin', '-password');
        res.status(201).json({ status: 'success', message: "Group has been created!", fullGroupChat });
    } catch (error) {
        console.log("createGroupChat :", error.message);
        res.status('500').json({ status: 'error', message: "Internal Server error!" });
    }
}

const fetchChats = async (req, res) => {
    try {
        const chats = await Chat.find({
            users: { $elemMatch: { $eq: req.user._id } }
        }).populate('users', '-password')
            .populate('groupAdmin', '-password')
            .populate('latestMessage')//latestMessages
            .sort({ updatedAt: -1 });

        res.status(200).json({status:'success',chats});
    } catch (error) {
        console.log("fetchChats :", error.message);
        res.status('500').json({ status: 'error', message: "Internal Server error!" });
    }
}

export {
    accessChat,
    createGroupChat,
    fetchChats
};


//////// Group related controllers////////
// Check one by one and move up ////


// Create a new group chat
export const createGroup = async (req, res) => {
  try {
    const { name, users } = req.body;

    if (!name || !users || users.length < 2) {
      return res.status(400).json({
        success: false,
        message: "Please provide group name and at least 2 users"
      });
    }

    // Add the current user (group creator) to the users array
    const allUsers = [...users, req.user._id];

    const groupChat = await Chat.create({
      chatName: name,
      users: allUsers,
      isGroupChat: true,
      groupAdmin: req.user._id,
    });

    const fullGroupChat = await Chat.findOne({ _id: groupChat._id })
      .populate("users", "-password")
      .populate("groupAdmin", "-password");

    res.status(201).json({
      success: true,
      chat: fullGroupChat,
    });
  } catch (error) {
    console.error("Create group error:", error);
    res.status(500).json({
      success: false,
      message: "Error creating group chat",
      error: error.message
    });
  }
};

// Get all groups for current user
export const getAllGroups = async (req, res) => {
  try {
    const groups = await Chat.find({
      isGroupChat: true,
      users: { $elemMatch: { $eq: req.user._id } }
    })
      .populate("users", "-password")
      .populate("groupAdmin", "-password")
      .populate("latestMessage")
      .sort({ updatedAt: -1 });

    res.status(200).json({
      success: true,
      groups
    });
  } catch (error) {
    console.error("Get groups error:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching groups",
      error: error.message
    });
  }
};

// Add user to group
export const addToGroup = async (req, res) => {
  try {
    const { groupId, userId } = req.body;

    // Check if the requester is the group admin
    const group = await Chat.findById(groupId);
    if (!group.groupAdmin.equals(req.user._id)) {
      return res.status(403).json({
        success: false,
        message: "Only group admin can add members"
      });
    }

    const updated = await Chat.findByIdAndUpdate(
      groupId,
      { $push: { users: userId } },
      { new: true }
    )
      .populate("users", "-password")
      .populate("groupAdmin", "-password");

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Group not found"
      });
    }

    res.status(200).json({
      success: true,
      chat: updated
    });
  } catch (error) {
    console.error("Add to group error:", error);
    res.status(500).json({
      success: false,
      message: "Error adding user to group",
      error: error.message
    });
  }
};

// Remove user from group
export const removeFromGroup = async (req, res) => {
  try {
    const { groupId, userId } = req.body;

    // Check if the requester is the group admin
    const group = await Chat.findById(groupId);
    if (!group.groupAdmin.equals(req.user._id)) {
      return res.status(403).json({
        success: false,
        message: "Only group admin can remove members"
      });
    }

    // Prevent removing the admin from the group
    if (group.groupAdmin.equals(userId)) {
      return res.status(400).json({
        success: false,
        message: "Group admin cannot be removed"
      });
    }

    const updated = await Chat.findByIdAndUpdate(
      groupId,
      { $pull: { users: userId } },
      { new: true }
    )
      .populate("users", "-password")
      .populate("groupAdmin", "-password");

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Group not found"
      });
    }

    res.status(200).json({
      success: true,
      chat: updated
    });
  } catch (error) {
    console.error("Remove from group error:", error);
    res.status(500).json({
      success: false,
      message: "Error removing user from group",
      error: error.message
    });
  }
};

// Delete group
export const deleteGroup = async (req, res) => {
  try {
    const { groupId } = req.params;

    // Check if the requester is the group admin
    const group = await Chat.findById(groupId);
    if (!group) {
      return res.status(404).json({
        success: false,
        message: "Group not found"
      });
    }

    if (!group.groupAdmin.equals(req.user._id)) {
      return res.status(403).json({
        success: false,
        message: "Only group admin can delete the group"
      });
    }

    await Chat.findByIdAndDelete(groupId);

    res.status(200).json({
      success: true,
      message: "Group deleted successfully"
    });
  } catch (error) {
    console.error("Delete group error:", error);
    res.status(500).json({
      success: false,
      message: "Error deleting group",
      error: error.message
    });
  }
};

// Rename group
export const renameGroup = async (req, res) => {
  try {
    const { groupId, newName } = req.body;

    if (!newName.trim()) {
      return res.status(400).json({
        success: false,
        message: "Group name cannot be empty"
      });
    }

    // Check if the requester is the group admin
    const group = await Chat.findById(groupId);
    if (!group.groupAdmin.equals(req.user._id)) {
      return res.status(403).json({
        success: false,
        message: "Only group admin can rename the group"
      });
    }

    const updated = await Chat.findByIdAndUpdate(
      groupId,
      { chatName: newName },
      { new: true }
    )
      .populate("users", "-password")
      .populate("groupAdmin", "-password");

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Group not found"
      });
    }

    res.status(200).json({
      success: true,
      chat: updated
    });
  } catch (error) {
    console.error("Rename group error:", error);
    res.status(500).json({
      success: false,
      message: "Error renaming group",
      error: error.message
    });
  }
};

// Leave group
export const leaveGroup = async (req, res) => {
  try {
    const { groupId } = req.params;

    const group = await Chat.findById(groupId);
    if (!group) {
      return res.status(404).json({
        success: false,
        message: "Group not found"
      });
    }

    // If admin is leaving, assign new admin if there are other members
    if (group.groupAdmin.equals(req.user._id)) {
      if (group.users.length <= 1) {
        // If admin is the only member, delete the group
        await Chat.findByIdAndDelete(groupId);
        return res.status(200).json({
          success: true,
          message: "Group deleted as you were the last member"
        });
      }

      // Find the next user to be admin (first user who isn't current admin)
      const newAdmin = group.users.find(userId => !userId.equals(req.user._id));
      
      const updated = await Chat.findByIdAndUpdate(
        groupId,
        {
          groupAdmin: newAdmin,
          $pull: { users: req.user._id }
        },
        { new: true }
      )
        .populate("users", "-password")
        .populate("groupAdmin", "-password");

      return res.status(200).json({
        success: true,
        chat: updated,
        message: "Left group and new admin assigned"
      });
    }

    // Regular member leaving
    const updated = await Chat.findByIdAndUpdate(
      groupId,
      { $pull: { users: req.user._id } },
      { new: true }
    )
      .populate("users", "-password")
      .populate("groupAdmin", "-password");

    res.status(200).json({
      success: true,
      chat: updated,
      message: "Left group successfully"
    });
  } catch (error) {
    console.error("Leave group error:", error);
    res.status(500).json({
      success: false,
      message: "Error leaving group",
      error: error.message
    });
  }
};
