/**
 * src/api/client.ts
 *
 * Implement the three functions below to connect the app to the mock API.
 *
 * Base URL : http://localhost:3001
 * Auth     : Authorization: Bearer mock_usr_001
 *            (any test user ID — see server startup logs for the full list)
 *
 * IMPORTANT — The server has chaos mode enabled.
 * Roughly 1 in 8 requests will randomly return a 500 error.
 * Your implementation should handle this — the user should never see a crash.
 *
 * Endpoints:
 *   GET  /rest/v1/posts              → PostsResponse
 *   GET  /rest/v1/posts/:id          → { data: Post }
 *   POST /rest/v1/posts              → { data: Post }  (201)
 *   POST /rest/v1/posts/:id/like     → LikeResponse    (toggle)
 *   GET  /rest/v1/users/me           → { data: User }
 */

import { Post, PostsResponse, CreatePostInput, LikeResponse } from "../types";

export const BASE_URL = "http://localhost:3001";

// This represents the logged-in user for the demo session.
// In a real app this would come from your auth context.
export const CURRENT_USER_ID = "usr_001";

const authHeaders = {
  "Content-Type":  "application/json",
  "Authorization": `Bearer mock_${CURRENT_USER_ID}`,
};

// ─── TODO 1 ───────────────────────────────────────────────────────────────────
/**
 * Fetch a page of posts from the feed, newest first.
 *
 * @param limit   number of posts per page (use 10 to match the server default)
 * @param offset  number of posts to skip (for pagination)
 * @returns       the full PostsResponse (you need `has_more` for infinite scroll)
 */
export async function fetchPosts(limit = 10, offset = 0): Promise<PostsResponse> {
  throw new Error("fetchPosts not implemented");
}

// ─── TODO 2 ───────────────────────────────────────────────────────────────────
/**
 * Create a new post and return it.
 * The post will be attributed to CURRENT_USER_ID via the auth header.
 *
 * @param input  see CreatePostInput — all fields except image_urls are required
 */
export async function createPost(input: CreatePostInput): Promise<Post> {
  throw new Error("createPost not implemented");
}

// ─── TODO 3 ───────────────────────────────────────────────────────────────────
/**
 * Toggle the current user's like on a post.
 * The server is idempotent — calling it twice undoes the like.
 *
 * Returns the updated like state so the UI can reconcile after the request.
 */
export async function toggleLike(postId: string): Promise<LikeResponse["data"]> {
  throw new Error("toggleLike not implemented");
}
