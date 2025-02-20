import express from "express";
import { accessChat, createGroupChat, fetchChats } from "../controllers/chat.controller.js";

import { protectRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/",protectRoute ,accessChat);
router.post('/createGroup',protectRoute, createGroupChat);
router.get('/allChats',protectRoute, fetchChats);//Either one-to-one or groups chat means groups

export default router;

////Group related routes////
//Check one by one and move up//



// import express from 'express';
// import { isAuthenticated } from '../middlewares/auth.js';
// import {
//   createGroup,
//   getAllGroups,
//   addToGroup,
//   removeFromGroup,
//   deleteGroup,
//   renameGroup,
//   leaveGroup
// } from '../controllers/groupController.js';

// const router = express.Router();

// // All routes are protected with authentication
// router.use(isAuthenticated);

// router.get('/allGroups', getAllGroups);
// router.put('/add', addToGroup);
// router.put('/remove', removeFromGroup);
// router.delete('/:groupId', deleteGroup);
// router.put('/rename', renameGroup);
// router.put('/leave/:groupId', leaveGroup);

// export default router;
