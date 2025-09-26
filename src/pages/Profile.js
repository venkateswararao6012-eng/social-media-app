import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { PostContext } from "../context/PostContext";
import Post from "../components/Post";
import Navbar from "../components/Navbar";
import "./Profile.css";

const Profile = () => {
  const { user } = useContext(AuthContext);
  const { posts } = useContext(PostContext);

  // Filter posts by logged-in user
  const userPosts = posts.filter((post) => post.author === user?.name);

  return (
    <div>
      <Navbar />
      <div className="profile-container">
        <div className="profile-header">
          <h2>{user?.name}’s Profile</h2>
          <p>Email: {user?.email}</p>
        </div>

        <h3>Your Posts</h3>
        <div className="profile-posts">
          {userPosts.length > 0 ? (
            userPosts.map((post) => <Post key={post.id} post={post} />)
          ) : (
            <p>No posts yet. Create one from the Home page!</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
