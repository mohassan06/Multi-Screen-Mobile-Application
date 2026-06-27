import { useLocalSearchParams } from "expo-router";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { posts } from "../data/posts";

export default function PostDetailsScreen() {
  const params = useLocalSearchParams();
  const postId = Number(params.id);

  const post = posts.find((item) => item.id === postId);

  if (!post) {
    return (
      <View style={styles.center}>
        <Text>Post not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen}>
      <Image source={post.image} style={styles.image} />

      <View style={styles.content}>
        <Text style={styles.username}>{post.username}</Text>
        <Text style={styles.location}>{post.location}</Text>

        <Text style={styles.caption}>{post.caption}</Text>

        <Text style={styles.likes}>{post.likes} likes</Text>

        <Text style={styles.sectionTitle}>Comments</Text>

        {post.comments.map((comment, index) => (
          <Text key={index} style={styles.comment}>
            {comment}
          </Text>
        ))}

        <Text style={styles.time}>{post.time}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#ffffff",
  },

  image: {
    width: "100%",
    height: 430,
    resizeMode: "cover",
  },

  content: {
    padding: 16,
  },

  username: {
    fontSize: 22,
    fontWeight: "800",
  },

  location: {
    fontSize: 15,
    color: "#666666",
    marginTop: 3,
  },

  caption: {
    fontSize: 17,
    marginTop: 18,
    lineHeight: 24,
  },

  likes: {
    fontSize: 16,
    fontWeight: "700",
    marginTop: 16,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 22,
    marginBottom: 8,
  },

  comment: {
    fontSize: 16,
    paddingVertical: 5,
  },

  time: {
    fontSize: 13,
    color: "#999999",
    marginTop: 18,
  },

  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
