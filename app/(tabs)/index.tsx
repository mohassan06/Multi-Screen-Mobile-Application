import { router } from "expo-router";
import { FlatList, StyleSheet, Text, View } from "react-native";
import PostCard from "../../components/PostCard";
import { posts } from "../../data/posts";

export default function HomeScreen() {
  return (
    <View style={styles.screen}>
      <View style={styles.topBar}>
        <Text style={styles.logo}>OOTD_EVERYDAY</Text>
      </View>

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <PostCard
            post={item}
            onPress={() =>
              router.push({
                pathname: "/post-details",
                params: { id: item.id },
              })
            }
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#ffffff",
  },

  topBar: {
    height: 105,
    paddingTop: 45,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#eeeeee",
    justifyContent: "center",
  },

  logo: {
    fontSize: 24,
    fontWeight: "800",
    color: "#111111",
  },
});
