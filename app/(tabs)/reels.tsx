import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

export default function ReelsScreen() {
  return (
    <View style={styles.screen}>
      <MaterialCommunityIcons
        name="movie-play-outline"
        size={80}
        color="#111111"
      />

      <Text style={styles.title}>Reels</Text>
      <Text style={styles.text}>
        This screen represents the short video section of the app.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 70,
    paddingHorizontal: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: "800",
    marginTop: 15,
  },

  text: {
    fontSize: 16,
    color: "#666666",
    textAlign: "center",
    marginTop: 8,
  },
});
