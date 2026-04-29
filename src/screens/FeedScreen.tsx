/**
 * src/screens/FeedScreen.tsx
 *
 * The main feed. Your tasks:
 *
 * REQUIRED
 *   1. Fetch the first page of posts on mount and display them.
 *   2. Handle loading and error states (the server randomly 500s — handle it).
 *   3. Implement pull-to-refresh.
 *   4. Implement infinite scroll — load more posts when the user nears the bottom.
 *   5. Wire up the "New Post" button to PostComposer; prepend the new post to the feed.
 *   6. Wire up like toggling in PostCard with optimistic UI:
 *        a. Update the UI instantly (before the request completes).
 *        b. Reconcile with the server response when it comes back.
 *        c. Roll back if the request fails — the count should not be wrong.
 *        d. Prevent double-likes from rapid taps.
 *
 * STRETCH
 *   7. Show friend context on each post (see Post type: friend_liker_names).
 *      e.g. "Liked by Camille and 1 other" — only visible when friend_like_count > 0.
 */

import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  View,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Text,
  ActivityIndicator,
  RefreshControl,
  SafeAreaView,
} from "react-native";
import { Post } from "../types";
import { colors } from "../constants/colors";
import PostCard from "../components/PostCard";
import PostComposer from "../components/PostComposer";
import { fetchPosts, toggleLike } from "../api/client";

const PAGE_SIZE = 10;

export default function FeedScreen() {
  const [posts,     setPosts]     = useState<Post[]>([]);
  const [loading,   setLoading]   = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore,   setHasMore]   = useState(true);
  const [error,     setError]     = useState<string | null>(null);
  const [composerVisible, setComposerVisible] = useState(false);

  // Track in-flight like requests so rapid taps don't double-fire
  const pendingLikes = useRef<Set<string>>(new Set());

  // ── TODO 1: load first page ────────────────────────────────────────────────
  const loadInitial = async () => {
    // your code here
  };

  useEffect(() => {
    loadInitial();
  }, []);

  // ── TODO 3: pull-to-refresh ────────────────────────────────────────────────
  const onRefresh = useCallback(async () => {
    // your code here
  }, []);

  // ── TODO 4: infinite scroll ────────────────────────────────────────────────
  const onEndReached = async () => {
    // your code here
    // Hint: use posts.length as the offset for the next page.
    // Don't fetch if already loading or hasMore is false.
  };

  // ── TODO 6: optimistic like ────────────────────────────────────────────────
  const handleLike = async (postId: string) => {
    // your code here
    //
    // Steps:
    //   a. Guard: if pendingLikes has this postId, return early.
    //   b. Add postId to pendingLikes.
    //   c. Snapshot the current post state (for rollback).
    //   d. Optimistically flip viewer_has_liked and update like_count in state.
    //   e. Call toggleLike(postId).
    //   f. On success: reconcile state with the server's like_count.
    //   g. On failure: roll back to the snapshot.
    //   h. Remove postId from pendingLikes in finally.
  };

  // Called by PostComposer on success
  const handlePostCreated = (newPost: Post) => {
    setPosts((prev) => [newPost, ...prev]);
    setComposerVisible(false);
  };

  // ── Render ─────────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={colors.amber} />
      </View>
    );
  }

  if (error && posts.length === 0) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryBtn} onPress={loadInitial}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.wordmark}>DESTIN</Text>
        <TouchableOpacity
          style={styles.postBtn}
          onPress={() => setComposerVisible(true)}
        >
          <Text style={styles.postBtnText}>+ Post</Text>
        </TouchableOpacity>
      </View>

      {/* Non-blocking error banner (for errors after initial load) */}
      {error && (
        <View style={styles.errorBanner}>
          <Text style={styles.errorBannerText}>{error}</Text>
        </View>
      )}

      {/* Feed */}
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PostCard
            post={item}
            onLike={() => handleLike(item.id)}
          />
        )}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.amber}
          />
        }
        onEndReached={onEndReached}
        onEndReachedThreshold={0.3}
        ListFooterComponent={
          loadingMore ? (
            <ActivityIndicator
              size="small"
              color={colors.textMuted}
              style={{ paddingVertical: 20 }}
            />
          ) : null
        }
        ListEmptyComponent={
          <View style={styles.centered}>
            <Text style={styles.emptyText}>No posts yet. Be the first.</Text>
          </View>
        }
        contentContainerStyle={posts.length === 0 ? { flex: 1 } : undefined}
      />

      {/* Composer */}
      {composerVisible && (
        <PostComposer
          onClose={() => setComposerVisible(false)}
          onPostCreated={handlePostCreated}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.bg,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  wordmark: {
    color: colors.textPrimary,
    fontSize: 20,
    fontWeight: "700",
    letterSpacing: 4,
  },
  postBtn: {
    backgroundColor: colors.amber,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 6,
  },
  postBtnText: {
    color: colors.textPrimary,
    fontWeight: "600",
    fontSize: 13,
  },
  errorText: {
    color: colors.error,
    fontSize: 14,
    marginBottom: 12,
    textAlign: "center",
    paddingHorizontal: 24,
  },
  retryBtn: {
    borderWidth: 1,
    borderColor: colors.amber,
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 6,
  },
  retryText: {
    color: colors.amber,
    fontWeight: "600",
  },
  errorBanner: {
    backgroundColor: "#2a0a0a",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.error,
  },
  errorBannerText: {
    color: colors.error,
    fontSize: 12,
    textAlign: "center",
  },
  emptyText: {
    color: colors.textMuted,
    fontSize: 14,
  },
});
