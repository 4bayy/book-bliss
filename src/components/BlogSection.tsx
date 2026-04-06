import React, { useEffect, useState } from "react";

const BlogSection = () => {
  const [posts, setPosts] = useState<any[]>([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(res => res.json())
      .then(data => setPosts(data.slice(0, 10)));
  }, []);

  console.log("Fetched Posts:", posts); 

  return (
    <div className="mt-12">
      <h2 className="text-2xl font-semibold mb-6">Latest Blogs</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {posts.map((post) => (
          <div key={post.id} className="p-4 border rounded-lg shadow-sm">
            <h3 className="font-medium text-lg">{post.title}</h3>
            <p className="text-sm mt-2 text-gray-600">
              {post.body.substring(0, 100)}...
            </p>
            <button className="mt-3 text-blue-500 text-sm">
              Read more →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogSection;