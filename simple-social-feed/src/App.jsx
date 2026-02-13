import React, { useState } from "react";

const SocialFeed = () => {
  
  const [posts, setPosts] = useState([
    {
      id: 1,
      name: "Dhrishti",
      image: "https://images.pexels.com/photos/30278203/pexels-photo-30278203.jpeg",
      content: "Above all, don’t lie to yourself.",
      timestamp: "2026-02-13 10:00",
      likes: 0,
      liked: false,
    },
    {
      id: 2,
      name: "Samaira",
      image: "https://images.pexels.com/photos/17638538/pexels-photo-17638538.jpeg",
      content: "To live without hope is to cease to live.",
      timestamp: "2026-02-13 11:30",
      likes: 2,
      liked: false,
    },
    {
      id: 3,
      name: "Veer",
      image: "https://images.pexels.com/photos/8431136/pexels-photo-8431136.jpeg",
      content: "Beauty will save the world.",
      timestamp: "2026-02-13 12:15",
      likes: 1,
      liked: false,
    },
  ]);

  const toggleLike = (id) => {
  const updatedPosts = [...posts];

  updatedPosts.forEach((post) => {
    if (post.id === id) {
      
      post.liked = !post.liked;

      if (post.liked) {
        post.likes += 1;
      } else {
        post.likes -= 1;
      }
    }
  });

  setPosts(updatedPosts);
};


  return (
    <div className="feed-container">
      <h1>Social Feed</h1>

      <div className="posts-wrapper">
        {posts.map((post) => (
          <div key={post.id} className="post-card">
            <h3>{post.name}</h3>
            <img src={post.image} />
            <p>{post.content}</p>
            <small>{post.timestamp}</small>
            <div className="like-section">
              <button onClick={() => toggleLike(post.id)}>
                {post.liked ? "❤️ Unlike" : "🤍 Like"}
              </button>
              <span>{post.likes} {post.likes === 1 ? "like" : "likes"}</span>
            </div>
          </div>
          ))}
        </div>
    </div>
  );
};

export default SocialFeed;
