import React, { createContext, useState } from 'react';

export const PostsContext = createContext();

export const PostsProvider = ({ children }) => {
  const [posts, setPosts] = useState([
    { id: '1', user: 'Alex', text: 'Hello Post It 👋', img: 'https://picsum.photos/400/300?random=1', likes: 12, liked: false },
    { id: '2', user: 'Maria', text: 'My first post!', img: 'https://picsum.photos/400/300?random=2', likes: 34, liked: false },
  ]);

  const addPost = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  const toggleLike = (id) => {
    const updatedPosts = posts.map((post) => {
      if (post.id === id) {
        return { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 };
      }
      return post;
    });
    setPosts(updatedPosts);
  };

  return (
    <PostsContext.Provider value={{ posts, addPost, toggleLike }}>
      {children}
    </PostsContext.Provider>
  );
};
