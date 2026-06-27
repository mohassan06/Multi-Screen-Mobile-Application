import { Feather, Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Post } from "../data/posts";

type Props = {
  post: Post;
  onPress: () => void;
};

export default function PostCard({ post, onPress }: Props) {
  const [showLikes, setShowLikes] = useState(false);
  const [showComments, setShowComments] = useState(false);

  return (
    <View style={styles.card}>
      <View style={styles.userRow}>
        <Image source={post.image} style={styles.profileImage} />

        <View>
          <Text style={styles.username}>{post.username}</Text>
          <Text style={styles.location}>{post.location}</Text>
        </View>

        <Text style={styles.dots}>...</Text>
      </View>

      <Pressable onPress={onPress}>
        <Image source={post.image} style={styles.postImage} />
      </Pressable>

      <View style={styles.iconRow}>
        <View style={styles.leftIcons}>
          <Pressable onPress={() => setShowLikes(!showLikes)}>
            <Ionicons name="heart-outline" size={31} color="#111111" />
          </Pressable>

          <Pressable onPress={() => setShowComments(!showComments)}>
            <Ionicons name="chatbubble-outline" size={29} color="#111111" />
          </Pressable>

          <Ionicons name="paper-plane-outline" size={30} color="#111111" />
        </View>

        <Feather name="bookmark" size={30} color="#111111" />
      </View>

      <View style={styles.textArea}>
        {showLikes && (
          <Text style={styles.normalText}>
            <Text style={styles.boldText}>{post.likes}</Text> likes
          </Text>
        )}

        {showComments && (
          <Text style={styles.normalText}>
            <Text style={styles.boldText}>{post.comments.length}</Text> comments
          </Text>
        )}

        <Text style={styles.normalText}>
          <Text style={styles.boldText}>{post.username}</Text> {post.caption}
        </Text>

        <Text style={styles.timeText}>{post.time}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    marginBottom: 18,
  },

  userRow: {
    height: 65,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
  },

  profileImage: {
    width: 42,
    height: 42,
    borderRadius: 21,
    marginRight: 12,
  },

  username: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111111",
  },

  location: {
    fontSize: 14,
    color: "#333333",
  },

  dots: {
    marginLeft: "auto",
    fontSize: 24,
    letterSpacing: 3,
  },

  postImage: {
    width: "100%",
    height: 430,
    resizeMode: "cover",
    backgroundColor: "#dddddd",
  },

  iconRow: {
    height: 52,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  leftIcons: {
    flexDirection: "row",
    gap: 16,
  },

  textArea: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },

  normalText: {
    fontSize: 15,
    color: "#111111",
    marginBottom: 5,
  },

  boldText: {
    fontWeight: "700",
  },

  timeText: {
    fontSize: 12,
    color: "#999999",
  },
});
