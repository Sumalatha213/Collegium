const mongoose = require('mongoose');

const CommentSchema = new mongoose.Schema({
    email: { type: String, required: true },
    comment: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

const PostSchema = new mongoose.Schema({
    email: { type: String, required: true },
    name: { type: String, required: true },
    description: { type: String, required: true },
    photo: { type: String },
    likes: { type: [String], default: [] }, // Array of user emails
    comments: [CommentSchema],
    createdAt: { type: Date, default: Date.now }
});

const Post = mongoose.model('Post', PostSchema);
module.exports = Post;
