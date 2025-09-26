import React, { useState, useContext } from "react";
import { PostContext } from "../context/PostContext";
import { AuthContext } from "../context/AuthContext";
import "./CreatePost.css";

const CreatePost = () => {
  const { createPost } = useContext(PostContext);
  const { user } = useContext(AuthContext);
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (content.trim() === "") return;
    createPost(user?.name || "Guest", content, image);
    setContent("");
    setImage("");
  };

  return (
    <form className="create-post" onSubmit={handleSubmit}>
      <textarea
        placeholder={`What's on your mind, ${user?.name}?`}
        value={content}
        onChange={(e) => setContent(e.target.value)}
      ></textarea>
      <input
        type="text"
        placeholder="Image URL (optional)"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />
      <button type="submit">Post</button>
    </form>
  );
};

export default CreatePost;
