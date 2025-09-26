import React, { createContext, useState, useEffect } from "react";

export const PostContext = createContext();

export const PostProvider = ({ children }) => {
  const [posts, setPosts] = useState(() => {
    const savedPosts = localStorage.getItem("posts");
    return savedPosts ? JSON.parse(savedPosts) : [];
  });

  const createPost = (author, content, image) => {
    const newPost = {
      id: Date.now(),
      author,
      content,
      image,
      likes: 0,
      comments: [],
      createdAt: new Date().toLocaleString(),
    };
    const updatedPosts = [newPost, ...posts];
    setPosts(updatedPosts);
    localStorage.setItem("posts", JSON.stringify(updatedPosts));
  };

  const likePost = (id) => {
    const updatedPosts = posts.map((post) =>
      post.id === id ? { ...post, likes: post.likes + 1 } : post
    );
    setPosts(updatedPosts);
    localStorage.setItem("posts", JSON.stringify(updatedPosts));
  };

  const addComment = (id, comment) => {
    const updatedPosts = posts.map((post) =>
      post.id === id
        ? { ...post, comments: [...post.comments, comment] }
        : post
    );
    setPosts(updatedPosts);
    localStorage.setItem("posts", JSON.stringify(updatedPosts));
  };

  return (
    <PostContext.Provider value={{ posts, createPost, likePost, addComment }}>
      {children}
    </PostContext.Provider>
  );
};
