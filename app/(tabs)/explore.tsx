import { Image, StyleSheet, Text, View } from "react-native";
import { posts } from "../../data/posts";

export default function ExploreScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Explore</Text>

      <View style={styles.grid}>
        {posts.map((post) => (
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

  title: {
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 18,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  gridImage: {
    width: "47%",
    height: 170,
    borderRadius: 12,
    resizeMode: "cover",
  },
});
