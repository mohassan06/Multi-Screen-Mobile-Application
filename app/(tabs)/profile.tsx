import { Ionicons } from "@expo/vector-icons";
import { Image, StyleSheet, Text, View } from "react-native";
import { posts } from "../../data/posts";

export default function ProfileScreen() {
  const myPosts = posts.filter((post) => post.isMyPost);

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Ionicons name="person-circle-outline" size={80} color="#111111" />

        <View style={styles.statsBox}>
          <Text style={styles.number}>{myPosts.length}</Text>
          <Text style={styles.label}>Posts</Text>
        </View>

        <View style={styles.statsBox}>
          <Text style={styles.number}>128</Text>
          <Text style={styles.label}>Followers</Text>
        </View>

        <View style={styles.statsBox}>
          <Text style={styles.number}>84</Text>
          <Text style={styles.label}>Following</Text>
        </View>
      </View>

      <Text style={styles.username}>ootd_everyday</Text>
      <Text style={styles.bio}>
        Simple outfit photos and daily style ideas.
      </Text>

      <View style={styles.grid}>
        {myPosts.map((post) => (
          <Image key={post.id} source={post.image} style={styles.gridImage} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#ffffff",
    paddingTop: 70,
    paddingHorizontal: 16,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  statsBox: {
    alignItems: "center",
  },

  number: {
    fontSize: 18,
    fontWeight: "800",
  },

  label: {
    fontSize: 13,
    color: "#666666",
  },

  username: {
    fontSize: 18,
    fontWeight: "800",
    marginTop: 16,
  },

  bio: {
    fontSize: 15,
    color: "#444444",
    marginTop: 5,
    marginBottom: 20,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  gridImage: {
    width: "47%",
    height: 170,
    borderRadius: 10,
    resizeMode: "cover",
  },
});
