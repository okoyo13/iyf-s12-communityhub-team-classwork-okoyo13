
import "./styles.css";
import { useState } from "react";

import Layout from "./components/Layout";
import LikeButton from "./components/LikeButton";
import CreatePost from "./components/CreatePost";
import Stats from "./components/Stats";
import PostList from "./components/PostList";

function App() {
  const [posts, setPosts] = useState([
    {
      id: 1,
      title: "Getting Started with React",
      excerpt: "Components are just functions that return markup.",
      author: "Amina",
      date: "Jan 15, 2026",
      likes: 0,
    },
    {
      id: 2,
      title: "Why Flexbox Clicked For Me",
      excerpt: "It stopped being magic once I understood the main axis.",
      author: "Brian",
      date: "Jan 14, 2026",
      likes: 0,
    },
    {
      id: 3,
      title: "My First Deployment",
      excerpt: "Three clicks in GitHub Pages and it was live on the internet.",
      author: "Cynthia",
      date: "Jan 13, 2026",
      likes: 0,
    },
  ]);

  function handleLike(id) {
    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post.id === id
          ? { ...post, likes: post.likes + 1 }
          : post
      )
    );
  }

  function handleAddPost(newPost) {
    const postToAdd = {
      id: Date.now(),
      title: newPost.title.trim(),
      content: newPost.content.trim(),
      author: "You",
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      likes: 0,
    };

    setPosts((prevPosts) => [postToAdd, ...prevPosts]);
  }

  function handleDelete(id) {
    setPosts((prevPosts) =>
      prevPosts.filter((post) => post.id !== id)
    );
  }

  const totalLikes = posts.reduce(
    (sum, post) => sum + post.likes,
    0
  );

  return (
    <Layout>
      <h2>Latest Posts</h2>

      <section className="counter-demo">
        <h3>Part A: Like Button Practice</h3>
        <LikeButton />
      </section>

      <CreatePost onAddPost={handleAddPost} />

      <Stats
        postCount={posts.length}
        totalLikes={totalLikes}
      />

      <PostList
        posts={posts}
        onLike={handleLike}
        onDelete={handleDelete}
      />
    </Layout>
  );
}

export default App;
