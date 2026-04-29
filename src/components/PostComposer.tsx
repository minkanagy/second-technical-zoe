/**
 * src/components/PostComposer.tsx
 *
 * Modal sheet for creating a new post.
 *
 * The UI is complete. Your task:
 *   - Implement handleSubmit: call createPost() and pass the result to onPostCreated.
 *   - Show a loading state while submitting.
 *   - Show a useful inline error if the request fails (remember: server chaos mode).
 *   - Prevent duplicate submissions if the user taps "Post" twice quickly.
 */

import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Modal,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Post } from "../types";
import { createPost } from "../api/client";
import { colors } from "../constants/colors";

interface PostComposerProps {
  onClose:        () => void;
  onPostCreated:  (post: Post) => void;
}

// In a real app, place would come from a map tap / Places API search.
// For the assignment, use this hardcoded location.
const DEMO_PLACE = {
  place_id:      "ChIJrTLr-GyuEmsRBfy61i59si0",
  place_name:    "Ferry Building Marketplace",
  place_address: "1 Ferry Building, San Francisco, CA",
  latitude:      37.7955,
  longitude:     -122.3937,
};

const MAX_CHARS = 280;

export default function PostComposer({ onClose, onPostCreated }: PostComposerProps) {
  const [body,       setBody]       = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error,      setError]      = useState<string | null>(null);

  const over    = body.length > MAX_CHARS;
  const canPost = body.trim().length > 0 && !over && !submitting;

  const handleSubmit = async () => {
    if (!canPost) return;
    // TODO: implement submission
    // 1. Set submitting = true, clear error.
    // 2. Call createPost() with DEMO_PLACE + body.
    // 3. On success: call onPostCreated(post).
    // 4. On failure: set a friendly error message (don't just dump the raw error).
    // 5. Always set submitting = false when done.
  };

  return (
    <Modal animationType="slide" transparent presentationStyle="overFullScreen">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.overlay}
      >
        <View style={styles.sheet}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={onClose} disabled={submitting}>
              <Text style={styles.cancel}>Cancel</Text>
            </TouchableOpacity>
            <Text style={styles.title}>New Post</Text>
            <TouchableOpacity
              style={[styles.postBtn, !canPost && styles.postBtnDisabled]}
              onPress={handleSubmit}
              disabled={!canPost}
            >
              {submitting
                ? <ActivityIndicator size="small" color={colors.textPrimary} />
                : <Text style={styles.postBtnText}>Post</Text>
              }
            </TouchableOpacity>
          </View>

          {/* Place context */}
          <View style={styles.placeRow}>
            <Text style={styles.pin}>📍</Text>
            <Text style={styles.placeName}>{DEMO_PLACE.place_name}</Text>
          </View>

          {/* Input */}
          <TextInput
            style={styles.input}
            placeholder="What's happening here?"
            placeholderTextColor={colors.textMuted}
            multiline
            value={body}
            onChangeText={setBody}
            autoFocus
          />

          {/* Error */}
          {error && <Text style={styles.error}>{error}</Text>}

          {/* Char count */}
          <Text style={[styles.charCount, over && styles.charOver]}>
            {body.length}/{MAX_CHARS}
          </Text>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.65)",
  },
  sheet: {
    backgroundColor: colors.bgSheet,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 20,
    paddingBottom: 44,
    minHeight: 300,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  cancel: {
    color: colors.textSecond,
    fontSize: 15,
  },
  title: {
    color: colors.textPrimary,
    fontWeight: "700",
    fontSize: 15,
    letterSpacing: 1,
  },
  postBtn: {
    backgroundColor: colors.amber,
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 6,
    minWidth: 60,
    alignItems: "center",
  },
  postBtnDisabled: {
    opacity: 0.35,
  },
  postBtnText: {
    color: colors.textPrimary,
    fontWeight: "700",
    fontSize: 14,
  },
  placeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 12,
  },
  pin: { fontSize: 13 },
  placeName: {
    color: colors.amber,
    fontWeight: "600",
    fontSize: 13,
  },
  input: {
    color: colors.textPrimary,
    fontSize: 16,
    lineHeight: 24,
    minHeight: 100,
    textAlignVertical: "top",
  },
  error: {
    color: colors.error,
    fontSize: 13,
    marginTop: 8,
  },
  charCount: {
    color: colors.textMuted,
    fontSize: 12,
    textAlign: "right",
    marginTop: 8,
  },
  charOver: {
    color: colors.error,
  },
});
