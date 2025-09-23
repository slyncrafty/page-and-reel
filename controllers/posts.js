const cloudinary = require("../middleware/cloudinary");
const Post = require("../models/Post");
const Comment = require("../models/Comments");
// Export functions
module.exports = {
  // render profile for logged in user 
  getProfile: async (req, res) => {
    try {
      const posts = await Post.find({ user: req.user._id });
      res.render("profile.ejs", { posts: posts, user: req.user });
    } catch (err) {
      console.log(err);
    }
  },
  // Render edit post page
  getEditPost: async (req, res) => {
    try {
      const post = await Post.findById(req.params.id);
      // Check if user owns the post
      if (post.user.toString() !== String(req.user._id)) {
        return res.redirect("/profile");
      }
      res.render("editPost.ejs", { post: post, user: req.user });
    } catch (err) {
      console.log(err);
      res.redirect("/profile");
    }
  },
  // Update post
  updatePost: async (req, res) => {
    try {
      const post = await Post.findById(req.params.id);
      // Check if user owns the post
      if (post.user.toString() !== String(req.user._id)) {
        return res.redirect("/profile");
      }

      let updateData = {
        title: req.body.title,
        caption: req.body.caption,
      };

      // If a new image was uploaded
      if (req.file) {
        // Delete old image from cloudinary
        await cloudinary.uploader.destroy(post.cloudinaryId);
        // Upload new image
        const result = await cloudinary.uploader.upload(req.file.path);
        updateData.image = result.secure_url;
        updateData.cloudinaryId = result.public_id;
      }

      await Post.findByIdAndUpdate(req.params.id, updateData);
      console.log("Post has been updated!");
      res.redirect(`/post/${req.params.id}`);
    } catch (err) {
      console.log(err);
      res.redirect("/profile");
    }
  },
  // Render create post page
  getCreatePost: async (req, res) => {
    try {
      res.render("CreatePost.ejs", { user: req.user });
    } catch (err) {
      console.log(err);
    }
  },
  // Render reviews with all posts
  getReviews: async (req, res) => {
    try {
      const posts = await Post.find().sort({ createdAt: "desc" }).lean();
      res.render("reviews.ejs", { posts: posts, user: req.user || null });
    } catch (err) {
      console.log(err);
    }
  },
  // Render a post with its comments
  getPost: async (req, res) => {
    try {
      const post = await Post.findById(req.params.id);
      if (!post) {
        return res.redirect("/reviews");
      }
      const comments = await Comment.find({post: req.params.id}).sort({ createdAt: "desc" }).populate("user", "userName").lean();
      res.render("post.ejs", { post: post, user: req.user || null, comments: comments });
    } catch (err) {
      console.log(err);
      return res.redirect("/reviews");
    }
  },
  // Create a new post
  createPost: async (req, res) => {
    try {
      let imageUrl = null;
      let cloudinaryId = null;

      // Only upload to cloudinary if image was provided
      if (req.file) {
        const result = await cloudinary.uploader.upload(req.file.path);
        imageUrl = result.secure_url;
        cloudinaryId = result.public_id;
      }

      await Post.create({
        title: req.body.title,
        image: imageUrl,
        cloudinaryId: cloudinaryId,
        caption: req.body.caption,
        likes: 0,
        user: req.user._id,
      });
      console.log("Post has been added!");
      res.redirect("/profile");
    } catch (err) {
      console.log(err);
    }
  },
  // increment the post's like count
  likePost: async (req, res) => {
    try {
      await Post.findOneAndUpdate(
        { _id: req.params.id },
        {
          $inc: { likes: 1 },
        }
      );
      console.log("Likes +1");
      res.redirect(`/post/${req.params.id}`);
    } catch (err) {
      console.log(err);
    }
  },
  // Delete the post
  deletePost: async (req, res) => {
    try {
      // Delete only if the post belongs to the requester
      const post = await Post.findOne({ _id: req.params.id, user: req.user._id });
      if (!post) {
        return res.redirect("/profile");
      }
      if (post.cloudinaryId) {
        await cloudinary.uploader.destroy(post.cloudinaryId);
      }
      await Post.deleteOne({ _id: req.params.id, user: req.user._id });
      await Comment.deleteMany({ post: req.params.id });
      console.log("Deleted Post");
      res.redirect("/profile");
    } catch (err) {
      res.redirect("/profile");
    }
  },
};
