import React, { useContext, useState } from "react";
import { PostContext } from "../context/PostContext";
import "./Post.css";

const Post = ({ id, user, content, image, likes, comments }) => {
  const { likePost, addComment } = useContext(PostContext);
  const [newComment, setNewComment] = useState("");

  const handleComment = (e) => {
    e.preventDefault();
    if (newComment.trim()) {
      addComment(id, newComment);
      setNewComment("");
    }
  };

  return (
    <div className="post">
      <h4>{user}</h4>
      <p>{content}</p>
      {image && <img src={image} alt="post" />}
      
      <div className="post-actions">
        <button onClick={() => likePost(id)}>❤️ Like ({likes})</button>
      </div>

      <div className="comments">
        <h5>Comments:</h5>
        {comments.length === 0 && <p>No comments yet</p>}
        {comments.map((c, i) => (
          <p key={i}>💬 {c}</p>
        ))}
      </div>

      <form onSubmit={handleComment} className="comment-form">
        <input
          type="text"
          placeholder="Write a comment..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
        />
        <button type="submit">Post</button>
      </form>
    </div>
  );
};

export default Post;
