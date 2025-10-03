import React, { useEffect, useState } from "react";
import axios from "axios";
import './ProfilesInfo.css';

export default function ProfilePost() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showCommentDialog, setShowCommentDialog] = useState(false);
    const [currentPostId, setCurrentPostId] = useState(null);
    const [comments, setComments] = useState([]);
    const [showImageDialog, setShowImageDialog] = useState(false);
    const [selectedImage, setSelectedImage] = useState("");

      const fetchPosts = async () => {
        const userEmail = localStorage.getItem("email");

        if (userEmail) {
            axios.post("http://localhost:9000/posts", { userEmail })
                .then(response => {
                    setPosts(response.data);
                    setLoading(false);
                })
                .catch(error => {
                    console.error("Error fetching posts:", error);
                    setLoading(false);
                });
        } else {
            console.error("User email not found in local storage.");
            setLoading(false);
        }
    };

    const handleDelete = async (postId) => {
        try {
            const response = await axios.delete(`http://localhost:9000/api/posts/${postId}`);
            if (response.status === 204) {
                setPosts(posts.filter(post => post._id !== postId));
                alert("Post deleted successfully!");
            }
        } catch (error) {
            console.error("Failed to delete post", error.response?.data || error);
            alert("Failed to delete post. Please try again.");
        }
    };

    const handleLike = async (postId) => {
        try {
            await axios.post(`http://localhost:9000/${postId}/like`, { email: localStorage.getItem('email') });
            fetchPosts(); // Refresh posts after liking
        } catch (error) {
            console.error("Failed to like post", error);
            alert("Failed to like the post. Please try again.");
        }
    };

    const handleUnlike = async (postId) => {
        try {
            await axios.post(`http://localhost:9000/${postId}/unlike`, { email: localStorage.getItem('email') });
            fetchPosts(); // Refresh posts after unliking
        } catch (error) {
            console.error("Failed to unlike post", error);
            alert("Failed to unlike the post. Please try again.");
        }
    };

    const handleCommentClick = async (postId) => {
        setCurrentPostId(postId);
        await fetchComments(postId); // Fetch comments for the current post
        setShowCommentDialog(true);
    };

    const fetchComments = async (postId) => {
        try {
            const response = await axios.get(`http://localhost:9000/${postId}/comments`);
            setComments(response.data);
        } catch (error) {
            console.error("Failed to fetch comments", error);
            alert("Failed to fetch comments. Please try again.");
        }
    };

    const handleCommentSubmit = async (event) => {
        event.preventDefault();
        const commentText = event.target.comment.value;

        try {
            await axios.post(`http://localhost:9000/${currentPostId}/comments`, {
                email: localStorage.getItem('email'),
                comment: commentText,
                name: localStorage.getItem('name'), // Assuming you store the username in local storage
            });
            fetchComments(currentPostId); // Refresh comments after adding
            event.target.reset(); // Reset the form
        } catch (error) {
            console.error("Failed to add comment", error);
            alert("Failed to add comment. Please try again.");
        }
    };

    const handleCommentDelete = async (commentId) => {
        try {
            await axios.delete(`http://localhost:9000/${currentPostId}/comments/${commentId}`);
            setComments(comments.filter(comment => comment._id !== commentId));
        } catch (error) {
            console.error("Failed to delete comment", error);
            alert("Failed to delete comment. Please try again.");
        }
    };

    const handleImageClick = (imageUrl) => {
        setSelectedImage(imageUrl);
        setShowImageDialog(true);
    };

    const closeImageDialog = () => {
        setShowImageDialog(false);
        setSelectedImage("");
    };

    useEffect(() => {
        const userEmail = localStorage.getItem("email");

        if (userEmail) {
            axios.post("http://localhost:9000/posts", { userEmail })
                .then(response => {
                    setPosts(response.data);
                    setLoading(false);
                })
                .catch(error => {
                    console.error("Error fetching posts:", error);
                    setLoading(false);
                });
        } else {
            console.error("User email not found in local storage.");
            setLoading(false);
        }
    }, []); 

    return (
        <div className="container bhhha" style={{padding:'0px'}}>
            <div className="Post-Heading">My Posts</div>
            <div className="Post-Showing">
                {loading ? (
                    <p>Loading...</p>
                ) : posts.length > 0 ? (
                    posts.map((post) => (
                        <div className="card" key={post._id} style={{width:'270px'}}>
                            <div className="card-header">
                                {post.photo && (
                                    <img
                                        src={`http://localhost:9000/${post.photo}`}
                                        alt="Post"
                                        onClick={() => handleImageClick(`http://localhost:9000/${post.photo}`)}
                                        style={{ cursor: 'pointer' }}
                                    />
                                )}
                            </div>
                            <div className="card-body">
                                <div className="desp1">
                                    <p>{post.description}</p>
                                </div>
                                <br />
                                <div className="user">
                                    <h6>Username: {post.name}</h6>
                                    <h6>Submitted By: {post.email}</h6>
                                    <div className="user-info">
                                        <h6>Submitted at: {new Date(post.createdAt).toLocaleString()}</h6>
                                    </div>
                                    <div className="Hello111">
                                        <div style={{ marginTop: '10px' }}>
                                            {post.likes.includes(localStorage.getItem('email')) ? (
                                                <i
                                                    className="fa-solid fa-heart"
                                                    onClick={() => handleUnlike(post._id)}
                                                    style={{ color: 'red', cursor: 'pointer' }}
                                                ></i>
                                            ) : (
                                                <i
                                                    className="fa-regular fa-heart"
                                                    onClick={() => handleLike(post._id)}
                                                    style={{ cursor: 'pointer' }}
                                                ></i>
                                            )}
                                            <span style={{ marginLeft: '5px' }}>{post.likes.length}</span>
                                        </div>
                                        <div style={{ marginTop: '10px' }}>
                                            <i
                                                className="fa-regular fa-comment"
                                                onClick={() => handleCommentClick(post._id)}
                                                style={{ cursor: 'pointer', marginLeft: '10px' }}
                                            ></i>
                                            <span style={{ marginLeft: '5px' }}>{post.comments.length}</span>
                                        </div>
                                        {localStorage.getItem('email') === post.email && (
                                            <button
                                                className="custom-btn btn-6"
                                                onClick={() => handleDelete(post._id)}
                                                style={{ width: '50px', marginBottom: '1px', marginLeft: '30px', marginRight: '-40px' }}
                                            >
                                                <span><i className="fa-solid fa-trash"></i></span>
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <p>No posts available.</p>
                )}
            </div>

            {showCommentDialog && (
                <div className="dialog-overlay">
                    <div className="dialog-box">
                        <h2>Comments</h2>
                        <ul className="comments-list">
                            {comments.map((comment) => (
                                <div className="dffnk" key={comment._id}>
                                    <div className="gtrre">
                                        <li style={{ marginLeft: '13px', fontSize: '14px', width: '90%' }}>
                                            <strong>{comment.email}: {comment.comment}</strong>
                                        </li>
                                    </div>
                                    {comment.email === localStorage.getItem('email') && (
                                        <i 
                                            className="fa-solid fa-trash" 
                                            onClick={() => handleCommentDelete(comment._id)} 
                                            style={{ marginTop: '6px' }}
                                        ></i>
                                    )}
                                </div>
                            ))}
                        </ul>
                        <form onSubmit={handleCommentSubmit} className="hnhrw">
                            <input type="text" name="comment" placeholder="Add a comment" style={{ height: '40px' }} />
                            <div className="buton00">
                                <button type="submit" className="custom-btn btn-6" style={{ marginRight: '50px' }}>
                                    <span>Post</span>
                                </button>
                                <button 
                                    type="button" 
                                    className="custom-btn btn-6" 
                                    onClick={() => setShowCommentDialog(false)}
                                >
                                    Close
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {showImageDialog && (
                <div className="dialog-overlay" onClick={closeImageDialog}>
                    <div className="dialog-box" style={{ textAlign: 'center' }}>
                        <img src={selectedImage} alt="Full-size" style={{ maxWidth: '100%', maxHeight: '90vh' }} />
                        <button className="custom-btn btn-6" onClick={closeImageDialog}>Close</button>
                    </div>
                </div>
            )}
        </div>
    );
}
