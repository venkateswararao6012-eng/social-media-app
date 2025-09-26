import React, { useContext } from "react";
import Post from "./Post";
import CreatePost from "./CreatePost";
import { PostContext } from "../context/PostContext";
import "./Feed.css";

const Feed = () => {
  const { posts } = useContext(PostContext);

  return (
    <div className="feed">
      <CreatePost currentUser="Alice" /> {/* Simulated logged-in user */}
      {posts.map((post) => (
        <Post key={post.id} {...post} />
      ))}
    </div>
  );
};

export default Feed;
