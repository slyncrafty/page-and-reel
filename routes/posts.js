const express = require("express");
const router = express.Router();
const upload = require("../middleware/multer");
const postsController = require("../controllers/posts");
const { ensureAuth, ensureGuest } = require("../middleware/auth");

//Post Routes - simplified for now
router.get("/create", ensureAuth, postsController.getCreatePost);
router.get("/edit/:id", ensureAuth, postsController.getEditPost);
router.get("/:id", postsController.getPost);

router.post("/createPost", ensureAuth, upload.single("file"), postsController.createPost);
router.post("/edit/:id", ensureAuth, upload.single("file"), postsController.updatePost);

router.put("/likePost/:id", ensureAuth, postsController.likePost);

router.delete("/deletePost/:id", ensureAuth, postsController.deletePost);

// Export functions for the app 
module.exports = router;
