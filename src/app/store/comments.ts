"use client";

import { create } from "zustand";
import axios from "axios";

type Comment = {
  id: number;
  postId: number;
  name: string;
  email: string;
  body: string;
};

type State = {
  commentsByPost: Record<number, Comment[]>;
  loading: boolean;
  error: string | null;
  fetchComments: (postId: number) => Promise<void>;
};

export const useComments = create<State>((set, get) => ({
  commentsByPost: {},
  loading: false,
  error: null,
  fetchComments: async (postId: number) => {
    try {
      set({ loading: true, error: null });
      const { data } = await axios.get<Comment[]>(
        `https://jsonplaceholder.typicode.com/posts/${postId}/comments`
      );

      set({
        commentsByPost: {
          ...get().commentsByPost,
          [postId]: data,
        },
        loading: false,
      });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },
}));
