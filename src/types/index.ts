// ─── Core Destin types ────────────────────────────────────────────────────────

export interface User {
  id:           string;
  username:     string;
  display_name: string;
  avatar_url:   string | null;
}

export interface Post {
  id:           string;
  user_id:      string;
  user:         User | null;         // joined from server
  place_id:     string;
  place_name:   string;
  place_address: string;
  latitude:     number;
  longitude:    number;
  body:         string;
  image_urls:   string[];
  created_at:   string;             // ISO 8601

  // Like state — viewer-specific
  like_count:         number;
  viewer_has_liked:   boolean;      // did the current user like this?

  // Friend context — stretch goal
  friend_like_count:  number;       // how many of your friends liked it
  friend_liker_names: string[];     // their display names (for "liked by Camille + 1 other")
}

export interface PostsResponse {
  data:     Post[];
  count:    number;
  limit:    number;
  offset:   number;
  has_more: boolean;
}

export interface CreatePostInput {
  place_id:      string;
  place_name:    string;
  place_address: string;
  latitude:      number;
  longitude:     number;
  body:          string;
  image_urls?:   string[];
}

export interface LikeResponse {
  data: {
    like_count:         number;
    viewer_has_liked:   boolean;
    friend_like_count:  number;
    friend_liker_names: string[];
  };
}
