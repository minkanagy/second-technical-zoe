/**
 * src/components/PostCard.tsx
 *
 * Renders a single post. The layout and styles are done.
 *
 * What's left for you:
 *   - The like button calls onLike() — wire that up in FeedScreen.
 *   - STRETCH: Render the friend context label (friend_liker_names).
 *     It's already in the Post type — just show it when friend_like_count > 0.
 *     Suggested format: "Liked by Camille" or "Liked by Camille and 2 others"
 */

import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Post } from "../types";
import { colors } from "../constants/colors";

interface PostCardProps {
  post:   Post;
  onLike: () => void;
}

export default function PostCard({ post, onLike }: PostCardProps) {
  return (
    <View style={styles.card}>
      {/* Author row */}
      <View style={styles.authorRow}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {post.user?.display_name?.[0] ?? "?"}
          </Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.displayName}>{post.user?.display_name ?? "Unknown"}</Text>
          <Text style={styles.username}>@{post.user?.username ?? "—"}</Text>
        </View>
        <Text style={styles.timeAgo}>{getTimeAgo(post.created_at)}</Text>
      </View>

      {/* Place */}
      <View style={styles.placeRow}>
        <Text style={styles.pin}>📍</Text>
        <View>
          <Text style={styles.placeName}>{post.place_name}</Text>
          <Text style={styles.placeAddress}>{post.place_address}</Text>
        </View>
      </View>

      {/* Body */}
      <Text style={styles.body}>{post.body}</Text>

      {/* STRETCH: friend context label goes here */}
      {/* e.g. { post.friend_like_count > 0 && <Text>...</Text> } */}

      {/* Actions */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.likeBtn} onPress={onLike}>
          <Text style={[styles.likeHeart, post.viewer_has_liked && styles.likeHeartActive]}>
            {post.viewer_has_liked ? "🤍" : "🤍"}
          </Text>
          <Text style={[styles.likeCount, post.viewer_has_liked && styles.likeCountActive]}>
            {post.like_count}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function getTimeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60_000);
  if (mins < 1)  return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24)  return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.bgCard,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 10,
  },
  authorRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.amber,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: colors.textPrimary,
    fontWeight: "700",
    fontSize: 15,
  },
  displayName: {
    color: colors.textPrimary,
    fontWeight: "600",
    fontSize: 14,
  },
  username: {
    color: colors.textMuted,
    fontSize: 12,
  },
  timeAgo: {
    color: colors.textMuted,
    fontSize: 12,
  },
  placeRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 6,
  },
  pin: {
    fontSize: 13,
    marginTop: 1,
  },
  placeName: {
    color: colors.amber,
    fontWeight: "600",
    fontSize: 13,
  },
  placeAddress: {
    color: colors.textMuted,
    fontSize: 11,
    marginTop: 1,
  },
  body: {
    color: "#E8E8E8",
    fontSize: 15,
    lineHeight: 22,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginTop: 4,
  },
  likeBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  likeHeart: {
    fontSize: 16,
    opacity: 0.5,
  },
  likeHeartActive: {
    opacity: 1,
  },
  likeCount: {
    color: colors.textMuted,
    fontSize: 13,
    fontWeight: "500",
  },
  likeCountActive: {
    color: colors.liked,
  },
});
