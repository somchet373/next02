"use client";

import { usePosts } from "@/app/store/posts";
import { useComments } from "@/app/store/comments";
import { useEffect, useState } from "react";

export default function Page() {
  const { items: posts, loading: postsLoading, error: postsError, fetchData: fetchPosts } = usePosts();
  const { commentsByPost, loading: commentsLoading, error: commentsError, fetchComments } = useComments();

  const [openComments, setOpenComments] = useState<Record<number, boolean>>({});

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const toggleComments = (postId: number) => {
    if (!openComments[postId]) fetchComments(postId);
    setOpenComments((prev) => ({ ...prev, [postId]: !prev[postId] }));
  };

  if (postsLoading) return <p className="text-gray-500 mt-4">กำลังโหลด Posts...</p>;
  if (postsError) return <p className="text-red-500 mt-4">ผิดพลาด: {postsError}</p>;

  return (
    <div className="max-w-3xl mx-auto p-6 text-gray-800">
      <h1 className="text-3xl font-bold mb-6 text-center">Posts</h1>
      <ul className="space-y-6">
        {posts.map((post) => (
          <li key={post.id} className="border rounded-lg p-4 shadow-sm bg-white">
            <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
            <p className="text-gray-700 mb-4">{post.body}</p>

            <button
              onClick={() => toggleComments(post.id)}
              className="mb-3 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
            >
              {openComments[post.id] ? "ซ่อน Comments" : "แสดง Comments"}
            </button>

            {openComments[post.id] && (
              <div className="pl-4 border-l border-gray-300">
                {commentsLoading && !commentsByPost[post.id] ? (
                  <p className="text-gray-500">กำลังโหลด Comments...</p>
                ) : commentsError ? (
                  <p className="text-red-500">ผิดพลาด: {commentsError}</p>
                ) : (
                  <ul className="space-y-2">
                    {commentsByPost[post.id]?.map((comment) => (
                      <li key={comment.id} className="bg-gray-50 p-3 rounded">
                        <p className="font-semibold text-gray-800">{comment.name} <span className="text-sm text-gray-500">({comment.email})</span></p>
                        <p className="text-gray-700">{comment.body}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}