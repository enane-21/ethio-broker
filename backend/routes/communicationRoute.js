// // // routes/communicationRoute.js
// // const express = require("express");
// // const router = express.Router();
// // const { protect } = require("../middleware/authMiddleware");
// // const communicationController = require("../controllers/communicationController");

// // router.post("/send", protect, communicationController.sendMessage);
// // router.get(
// //   "/property/:propertyId",
// //   protect,
// //   communicationController.getConversation
// // );

// // module.exports = router;

// const express = require("express");
// const router = express.Router();

// // Import controllers and middleware
// const communicationController = require("../controllers/communicationController");
// const { protect } = require("../middleware/authMiddleware");
// const { upload, handleUploadErrors } = require("../middleware/upload");

// // Apply authentication to all routes
// router.use(protect);

// // Message routes
// router.post(
//   "/send",
//   upload.single("file"),
//   handleUploadErrors,
//   communicationController.sendMessage
// );
// router.get("/conversations", communicationController.getMyConversations);
// router.get("/conversation/:userId", communicationController.getConversation);
// router.patch("/message/:messageId/read", communicationController.markAsRead);
// router.patch(
//   "/conversation/:userId/read",
//   communicationController.markConversationAsRead
// );
// router.get("/unread-count", communicationController.getUnreadCount);

// // Advanced features
// router.patch(
//   "/message/:messageId/reaction",
//   communicationController.addReaction
// );
// router.put("/messages/:messageId/edit", communicationController.editMessage);
// router.delete(
//   "/messages/:messageId/delete",
//   communicationController.deleteMessage
// );
// router.get("/stats", communicationController.getMessageStats);

// // Search
// router.get("/search", communicationController.searchMessages);

// // File handling
// router.get(
//   "/message/:messageId/download",
//   communicationController.downloadFile
// );
// router.get("/download/:messageId/file", communicationController.serveFile);

// module.exports = router;
